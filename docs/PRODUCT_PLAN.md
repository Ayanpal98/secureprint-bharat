# SecurePrint Bharat — Product Plan

**Product stage:** Structured interactive prototype  
**Current release:** Milestone 1 — Product foundation  
**Deployment strategy:** Existing Vercel project, protected through a feature branch and pull request  
**Product principle:** Demonstrate honestly; never represent simulated operations as live services.

## Product vision

SecurePrint Bharat is a privacy-first self-service document printing platform for public and institutional environments in India. The long-term product connects a customer kiosk experience, an operations command center, remote document intake and a managed printer-device layer.

## Target users

- People who need to print documents without handing files to a shop operator.
- Institutions that want convenient, managed printing access for students, staff or visitors.
- Kiosk operators who need visibility into print jobs, device health and service incidents.
- SecurePrint administrators who manage locations, pricing, devices and operational policies.

## Product surfaces

1. Kiosk experience: language, document intake, preview, print options, price, payment, job status and receipt.
2. Command center: overview, print jobs, device fleet, privacy controls, operational events and later reporting.
3. SecurePrint Connect: mobile-first document intake and short-lived print release codes.
4. Device agent: authenticated device registration, printer health, job polling, print execution and confirmed job outcomes.

## Milestone 1 scope — Product foundation

### Included
- React + TypeScript + Vite application foundation.
- Responsive admin command center.
- Overview with explicitly labelled sample metrics and activity.
- Print-job list with search.
- Kiosk device inventory with simulated device states.
- Privacy center that distinguishes design requirements from implemented controls.
- Customer kiosk simulator with a local-only sample workflow.
- Existing Vercel project compatibility through Vite build output and SPA rewrite.
- Product scope and architecture documentation.

### Explicitly not included
- Real customer document uploads or persistent document storage.
- Live UPI collection, payment verification or refunds.
- WhatsApp Business integration.
- DigiLocker authorization or document retrieval.
- E-stamp issuance.
- Physical printer communication or device authentication.
- Actual secure deletion, erasure certificates or compliance certification.
- Production authentication, roles or multi-tenant authorization.

## Milestone 1 acceptance criteria

- [ ] npm install completes.
- [ ] npm run build completes without TypeScript errors.
- [ ] Overview, jobs, devices, privacy and kiosk screens render.
- [ ] Search filters print jobs.
- [ ] Kiosk simulator can create a local sample job.
- [ ] No simulated payment or deletion is represented as real.
- [ ] Layout works on desktop and mobile widths.
- [ ] Existing production domain is not changed until preview review and explicit release approval.

## Delivery roadmap

### Milestone 2 — Print workflow and document handling
- Define accepted file types, maximum file size and page-count rules.
- Implement secure upload API and temporary object storage.
- Add PDF inspection, page selection and print configuration.
- Add durable print-job state machine and idempotency.
- Add a mock printer adapter with deterministic success/failure simulation.

### Milestone 3 — Identity, payments and release control
- Add customer session and kiosk-scoped authentication.
- Integrate a payment provider in sandbox mode first.
- Verify payment server-side using signed webhooks.
- Release a print job only after verified payment or an explicitly configured institutional credit flow.
- Add duplicate webhook protection, cancellation and refund states.

### Milestone 4 — Privacy and security controls
- Threat model and data-flow inventory.
- Encryption in transit and at rest.
- Short-lived, scoped document access.
- Session expiry and abandoned-job cleanup.
- Deletion orchestration across object storage, queues, temporary files and device spoolers.
- Tamper-evident operational audit events.
- Independent security review before external privacy or compliance claims.

### Milestone 5 — Physical kiosk pilot
- Select printer hardware and kiosk compute platform.
- Build a signed, authenticated local device agent.
- Implement heartbeat, printer status, paper/toner telemetry and job acknowledgement.
- Test offline operation, retry handling and power-loss recovery.
- Run a controlled institutional pilot with consent, support and incident procedures.

## Product truth policy

Every screen and pitch must distinguish Implemented, Prototype, Planned, Integrated and Certified. Never claim that a file was erased merely because a timer elapsed. An erasure event must be backed by a verified storage/device outcome.
