# SecurePrint Bharat

**Privacy-first self-service document printing platform — structured prototype.**

SecurePrint Bharat is being developed as a connected platform for customer-facing print kiosks, operations management, remote document intake and secure printer-device orchestration.

🌐 **Current production deployment:** https://secureprint-bharat.vercel.app/  
📦 **Repository:** https://github.com/Ayanpal98/secureprint-bharat

## Current status

The repository is being reorganized from a single-file HTML concept demo into a modular React + TypeScript + Vite application.

### Milestone 1 prototype surfaces
- **Overview:** sample operational metrics, recent jobs and device summary.
- **Print jobs:** searchable local sample job records.
- **Kiosk devices:** illustrative device inventory and health states.
- **Privacy center:** privacy design baseline with clear implementation status.
- **Kiosk simulator:** local sample customer journey that can add a job to the in-memory dashboard.

> **Prototype disclosure:** All metrics, transactions, device states and kiosk actions are simulated. The application does not upload or store customer documents, collect payments, communicate with WhatsApp or DigiLocker, control physical printers, or perform verified deletion. No compliance certification is implied.

## Tech stack

- React 18
- TypeScript
- Vite
- Lucide React
- Custom responsive CSS

## Run locally

Requirements: Node.js 22.13 or later.

    npm install
    npm run dev

Create a production build:

    npm run build
    npm run preview

## Project structure

    .
    ├── docs/
    │   ├── ARCHITECTURE.md
    │   └── PRODUCT_PLAN.md
    ├── src/
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── styles.css
    ├── index.html
    ├── package.json
    ├── tsconfig.app.json
    ├── tsconfig.json
    ├── vercel.json
    └── vite.config.ts

## Roadmap

1. Product foundation and honest interactive prototype.
2. Document intake, PDF processing and print-job orchestration.
3. Identity, sandbox payments and verified print release.
4. Privacy lifecycle, cleanup evidence and security review.
5. Authenticated device agent and controlled physical kiosk pilot.

See [Product Plan](docs/PRODUCT_PLAN.md) and [Architecture](docs/ARCHITECTURE.md).

## Product truth policy

Use precise labels: **Implemented**, **Prototype**, **Planned**, **Integrated** and **Certified**. Do not describe simulated workflows as live integrations. Do not claim document erasure without verified evidence from the storage or device layer.
