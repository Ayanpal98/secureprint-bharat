# Milestone 4 — Browser ↔ local gateway integration

## Delivered
- Kiosk creates a short-lived session and displays its ID and one-time code.
- Kiosk polls status using a kiosk-scoped bearer token.
- Phone pairs once, receives a phone-scoped token and uploads a PDF directly to the gateway.
- Kiosk retrieves the received PDF and closes the session.
- Separate kiosk/phone tokens, three-minute expiry, one-time pairing, 15 MiB limit and basic PDF header check.
- Configurable CORS allowlist via GATEWAY_ALLOWED_ORIGINS; defaults permit local Vite/preview origins only.
- No database, cloud storage or external service.

## Local test
1. Run `cd device-gateway && npm start`.
2. In another terminal run `npm run dev`.
3. Open the local app on the kiosk and choose **Kiosk screen**.
4. Create a session. On a phone connected to the controlled test network, choose **Customer phone**, enter the kiosk's reachable gateway address, session ID and pairing code.
5. Upload a non-sensitive test PDF. Confirm receipt on kiosk, retrieve it, then close the session.

## Network and browser limitations
- No Wi-Fi access point, DHCP, captive portal, firewall or printer network is configured.
- A separate phone cannot reach 127.0.0.1; use the kiosk's LAN address.
- The gateway is plain HTTP and has no production TLS. Mobile browsers may block HTTPS-page requests to HTTP local-network addresses. Use a trusted local HTTPS setup; do not bypass browser security.
- Configure GATEWAY_ALLOWED_ORIGINS with the exact frontend origin for controlled testing. Do not use wildcard origins.
- Do not expose the gateway to public/untrusted networks or use real customer documents.

## Security boundary
Bearer tokens are ephemeral session credentials, not production device identity. Pairing has no rate limiting or brute-force protection. PDF signature checking is not malware scanning. HTTP transport is not encrypted. Buffer release is not certified secure erasure. No physical printer commands are sent.

## Validation
Run `npm run check` in device-gateway and `npm run build` at repository root. This is development integration, not a production-ready privacy or printing system.
