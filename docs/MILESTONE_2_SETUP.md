# Milestone 2 — Private print experience and phone-to-kiosk connectivity

## Product objective
Demonstrate the customer experience without requiring a database, cloud account, payment gateway or physical printer. The key innovation is a kiosk that creates a temporary, isolated Wi-Fi network so a customer can send a document from their own phone and print through a private session.

## Included in this milestone
- Browser-side PDF signature/parser checks, page count and native preview.
- Page-range selection, copies, colour mode and single/double-sided settings.
- A local-only print preparation flow with clearly illustrative pricing.
- Phone ↔ kiosk pairing experience with a kiosk SSID, one-time pairing code and QR-code placement.
- Phone-side document selection and a simulated transfer/review journey.
- Local mock-printer animation that never sends a hardware command.
- Privacy explanations covering session isolation, encrypted transfer, expiry and cleanup as design requirements.

## Important: what is and is not live
The current Wi-Fi pairing, QR graphic, pairing code and phone-to-kiosk transfer are a browser simulation. They do not create a real hotspot, establish a local network connection, or transfer a file between separate devices. The document intake page reads a selected PDF locally in the browser. No database or Supabase project is needed for this milestone.

No physical printer, payment service or live document storage is connected. Do not describe any simulated control as operational.

## Target real-device architecture
1. Kiosk DeviceOS starts a dedicated Wi-Fi access point or uses a controlled local-network gateway.
2. Kiosk displays a QR code containing a short-lived local pairing URL and a one-time session token. Do not encode the Wi-Fi password or document itself in a public QR.
3. Customer joins the kiosk network and opens the local pairing page.
4. Kiosk and phone mutually establish a short-lived authenticated session. Pairing tokens are single-use, kiosk-scoped and expire quickly.
5. Phone transfers the document over an encrypted local connection (for example HTTPS on the local gateway with a device certificate or pinned trust model).
6. Kiosk validates file type/size, scans and parses the document in a controlled service, then presents a preview and print settings.
7. Customer explicitly confirms the print job. A local printer agent sends the job to the attached printer.
8. Session closes, temporary credentials expire, and the document is securely removed from all temporary locations under a tested retention policy.

## Privacy and security requirements
- Isolate customer traffic from kiosk administration and printer-management networks.
- Do not expose documents through public URLs or shared cloud folders.
- Use per-session authorization, one-time pairing, rate limits and short expiry.
- Encrypt transfer in transit; protect temporary files at rest where applicable.
- Validate file content server-side and malware-scan before printing.
- Avoid retaining document names or contents in application logs.
- Ensure cleanup covers browser cache, gateway temp files, print spool, printer storage and backups as applicable.
- Only claim secure deletion after the complete lifecycle has been implemented and independently tested.

## Next engineering steps
- Select kiosk hardware and Wi-Fi access-point strategy.
- Build the local pairing gateway and captive-portal/local web experience.
- Implement QR generation with a short-lived signed pairing payload.
- Build a secure local transfer service and file validation pipeline.
- Implement the printer agent for supported printer models.
- Add observable session expiry and verified cleanup tests.

## Pricing
Any rates shown in the prototype are illustrative only. Confirm actual per-page pricing, taxes and payment flow before enabling customer billing.
