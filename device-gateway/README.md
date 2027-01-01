# SecurePrint Local Gateway — Milestone 3 foundation

This is a **local-development foundation**, not a production kiosk service. It introduces a small Node.js service that can be run beside a kiosk UI without a cloud database.

## Run locally

Requires Node.js 22.

```bash
cd device-gateway
npm run check
npm start
```

The service binds to `127.0.0.1:8787` by default. Check `http://127.0.0.1:8787/health`.

To bind to a LAN interface for controlled development testing, set `GATEWAY_HOST=0.0.0.0`. **Do not expose this HTTP development server to public or untrusted networks.** Phone-to-kiosk use requires a properly configured HTTPS endpoint, trusted device identity, firewalling and an explicit origin policy before browser integration.

## Endpoints

- `GET /health` — local service health.
- `POST /api/sessions` — create a short-lived session and six-digit pairing code.
- `POST /api/sessions/:sessionId/pair` — exchange the pairing code for a short-lived bearer token.
- `PUT /api/sessions/:sessionId/document` — send a PDF as the raw request body with `Authorization: Bearer <token>`.
- `DELETE /api/sessions/:sessionId` — close a session and release its in-memory document buffer.

Sessions expire after three minutes. Pairing codes are single-use. The gateway accepts PDF files up to 15 MiB and keeps the received bytes in process memory only until session expiry, explicit deletion or process shutdown.

## Important limitations

- No database, cloud storage, user account or third-party service is used.
- This is not yet connected to the React kiosk UI or phone UI.
- It does not create a Wi-Fi access point, captive portal, QR code or real network.
- It does not send jobs to a physical printer.
- It does not scan files for malware or validate PDF safety beyond checking the PDF header.
- It does not provide TLS, CORS/origin policy, robust rate limiting, durable audit events, device identity or production-grade authentication.
- In-memory cleanup is not certified secure erasure; operating-system memory, swap, logs and printer spool lifecycle are outside this service's control.

Do not use real customer documents or describe this service as secure/production-ready. The next implementation step is to run it on selected kiosk hardware behind a locally trusted HTTPS gateway, add network isolation and abuse controls, then connect the phone and kiosk interfaces.
