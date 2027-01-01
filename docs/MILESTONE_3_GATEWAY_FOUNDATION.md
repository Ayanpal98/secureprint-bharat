# Milestone 3 — Local kiosk gateway foundation

## Objective

Move beyond the browser-only pairing simulation by creating a separately runnable local service that can become the kiosk's controlled phone-intake gateway. Preserve the database-free architecture.

## Delivered in this stage

- A standalone Node.js 22 service under `device-gateway/`.
- Ephemeral in-memory print sessions with a three-minute expiry.
- Six-digit one-time pairing code exchanged for a session-scoped bearer token.
- Authenticated raw-PDF intake with a 15 MiB request limit and basic PDF signature check.
- Explicit session close and process-shutdown buffer release.
- Health endpoint and local run instructions.

## Not delivered

The gateway is not yet connected to the React UI, does not create a Wi-Fi hotspot, does not provide TLS or a captive portal, and does not communicate with a physical printer. The current code is a development scaffold and must not be exposed to untrusted networks or used with real customer documents.

No malware scanning, certified deletion, production-grade authentication, device identity, robust rate limiting, or audited privacy controls are implemented. A PDF header check is not a security scan.

## Next engineering sequence

1. Select kiosk hardware and supported operating system.
2. Configure a dedicated access point and isolate customer, administration and printer networks.
3. Put the gateway behind locally trusted HTTPS with an explicit origin policy and device identity.
4. Connect the kiosk and phone UI to the gateway using short-lived session credentials.
5. Add server-side document inspection and malware scanning in a controlled environment.
6. Implement a printer-agent adapter for selected printer models, initially behind a disabled feature flag.
7. Test session expiry, memory/disk cleanup, spooler retention and failure recovery before making privacy claims.

## Validation

Run `npm run check` inside `device-gateway/`. A successful syntax check validates only JavaScript syntax, not deployment security or end-to-end phone/printer operation.
