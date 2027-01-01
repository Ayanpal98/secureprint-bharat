# SecurePrint Bharat — Initial Architecture

## Milestone 1 application structure

    Browser
      └── React + TypeScript + Vite
          ├── Command Center
          │   ├── Overview
          │   ├── Print Jobs
          │   ├── Kiosk Devices
          │   └── Privacy Center
          └── Kiosk Simulator
              └── Local in-memory demo state

The Milestone 1 prototype has no backend and does not persist data. Refreshing the page resets locally created sample jobs.

## Target architecture (later milestones)

    Customer Web / Kiosk UI / Operator Console
                      |
                 HTTPS API
                      |
            Application Services
            ├── Identity & Sessions
            ├── Document Intake
            ├── Print Job Orchestrator
            ├── Pricing & Payments
            ├── Privacy Lifecycle
            └── Device Registry
              |       |        |
           Storage  Postgres  Queue
              |                |
         Cleanup Worker   Device Gateway
                               |
                        Authenticated Agent
                               |
                          Local Printer

## Proposed platform components

- Frontend: React, TypeScript and Vite.
- Hosting: Existing Vercel project; preview deployments should be reviewed before production promotion.
- Application data: Supabase Postgres in a later milestone.
- Identity: Supabase Auth or a reviewed equivalent, with kiosk-specific credentials separated from human users.
- Temporary document storage: private object storage with short-lived access, lifecycle enforcement and server-side cleanup.
- Background work: durable job queue / worker for document processing, retries and cleanup.
- Device connectivity: authenticated outbound connection from kiosk agent to a device gateway; do not expose printer ports directly to the public internet.
- Payments: provider-hosted or tokenized checkout with server-side webhook verification.

## Core domain entities to formalize

- organizations: institution or operator tenant.
- locations: physical deployment location.
- kiosks: registered kiosk identity and configuration.
- printers: printer model, capabilities and current state.
- print_jobs: job state, pricing snapshot, page/copy settings and timestamps.
- document_objects: private object reference, checksum, expiry and lifecycle state; avoid storing document contents in relational rows.
- payment_attempts: provider reference, amount, currency and verified status.
- privacy_events: lifecycle events and evidence references, not document contents.
- device_events: heartbeat, consumable, fault and job acknowledgement events.

## Print-job state machine

    created -> awaiting_upload -> uploaded -> awaiting_payment
            -> authorized -> queued -> printing -> completed
                                          |          |
                                          v          v
                                        failed   cleanup_pending
                                                    |
                                                    v
                                                  cleaned

Transitions must be validated server-side. Payment authorization and print completion are separate events. A cleanup failure must be visible and retryable; it must never be silently represented as success.

## Security boundaries

- Browser state is untrusted.
- Kiosk identity is not customer identity.
- A print code must be high entropy, short-lived, single-use and rate-limited.
- Document download URLs must be scoped and expire quickly.
- Payment status must come from verified provider callbacks or server-side verification.
- Device commands must be authenticated, authorized, sequenced and auditable.
- Logs must not contain document contents, OTPs, payment credentials or reusable access tokens.

## Current implementation truth

The first milestone is a front-end-only prototype with in-memory sample data. No API, database, storage bucket, payment gateway, WhatsApp, DigiLocker or printer agent is connected.
