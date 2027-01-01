import http from "node:http";
import { randomBytes, randomInt, timingSafeEqual } from "node:crypto";

const HOST = process.env.GATEWAY_HOST || "127.0.0.1";
const PORT = Number(process.env.GATEWAY_PORT || 8787);
const SESSION_TTL_MS = 3 * 60 * 1000;
const MAX_DOCUMENT_BYTES = 15 * 1024 * 1024;
const sessions = new Map();

const json = (res, status, body, extraHeaders = {}) => {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
    ...extraHeaders,
  });
  res.end(JSON.stringify(body));
};

const readJson = async (req, limit = 4096) => {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > limit) throw Object.assign(new Error("Request body too large"), { status: 413 });
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch {
    throw Object.assign(new Error("Invalid JSON body"), { status: 400 });
  }
};

const newCode = () => String(randomInt(100000, 1000000));
const safeEqual = (a, b) => {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && timingSafeEqual(left, right);
};

const cleanupExpired = () => {
  const now = Date.now();
  for (const [id, session] of sessions) {
    if (session.expiresAt <= now) sessions.delete(id);
  }
};

const handleRequest = async (req, res) => {
  cleanupExpired();
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && url.pathname === "/health") {
    return json(res, 200, { ok: true, service: "secureprint-local-gateway", mode: "local-development", activeSessions: sessions.size });
  }

  if (req.method === "POST" && url.pathname === "/api/sessions") {
    const id = randomBytes(12).toString("hex");
    const code = newCode();
    const expiresAt = Date.now() + SESSION_TTL_MS;
    sessions.set(id, { code, token: null, expiresAt, document: null, state: "waiting_for_phone" });
    return json(res, 201, { sessionId: id, pairingCode: code, expiresAt, expiresInSeconds: SESSION_TTL_MS / 1000 });
  }

  const pairMatch = url.pathname.match(/^\/api\/sessions\/([a-f0-9]{24})\/pair$/);
  if (req.method === "POST" && pairMatch) {
    const session = sessions.get(pairMatch[1]);
    if (!session) return json(res, 404, { error: "session_not_found_or_expired" });
    const body = await readJson(req);
    if (!safeEqual(body.code || "", session.code)) return json(res, 401, { error: "invalid_pairing_code" });
    if (session.token) return json(res, 409, { error: "session_already_paired" });
    session.token = randomBytes(32).toString("base64url");
    session.code = null;
    session.state = "paired";
    return json(res, 200, { paired: true, accessToken: session.token, expiresAt: session.expiresAt });
  }

  const docMatch = url.pathname.match(/^\/api\/sessions\/([a-f0-9]{24})\/document$/);
  if (req.method === "PUT" && docMatch) {
    const session = sessions.get(docMatch[1]);
    if (!session) return json(res, 404, { error: "session_not_found_or_expired" });
    const supplied = (req.headers.authorization || "").replace(/^Bearer\s+/i, "");
    if (!session.token || !safeEqual(supplied, session.token)) return json(res, 401, { error: "unauthorized" });
    if (session.document) return json(res, 409, { error: "document_already_received" });
    if (Number(req.headers["content-length"] || 0) > MAX_DOCUMENT_BYTES) return json(res, 413, { error: "document_too_large" });

    const chunks = [];
    let size = 0;
    for await (const chunk of req) {
      size += chunk.length;
      if (size > MAX_DOCUMENT_BYTES) return json(res, 413, { error: "document_too_large" });
      chunks.push(chunk);
    }
    const document = Buffer.concat(chunks);
    if (document.length < 5 || document.subarray(0, 5).toString("ascii") !== "%PDF-") {
      return json(res, 415, { error: "pdf_required" });
    }
    session.document = document;
    session.state = "document_received";
    return json(res, 202, { received: true, bytes: document.length, state: session.state });
  }

  if (req.method === "DELETE" && url.pathname.startsWith("/api/sessions/")) {
    const id = url.pathname.split("/")[3];
    if (!sessions.has(id)) return json(res, 404, { error: "session_not_found_or_expired" });
    sessions.delete(id);
    return json(res, 200, { closed: true });
  }

  return json(res, 404, { error: "not_found" });
};

const server = http.createServer((req, res) => {
  handleRequest(req, res).catch((error) => {
    if (res.headersSent) return res.destroy();
    const status = Number.isInteger(error.status) ? error.status : 500;
    return json(res, status, { error: status === 500 ? "internal_error" : error.message });
  });
});

server.listen(PORT, HOST, () => {
  process.stdout.write(`SecurePrint local gateway listening on http://${HOST}:${PORT}\n`);
});

const shutdown = () => {
  for (const session of sessions.values()) session.document = null;
  sessions.clear();
  server.close(() => process.exit(0));
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
