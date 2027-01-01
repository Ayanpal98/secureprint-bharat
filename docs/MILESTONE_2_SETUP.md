# Milestone 2 — Document intake setup

## Included in this branch
- Browser-side PDF signature and parser checks.
- PDF page count and native browser preview.
- Page-range selection, copies, colour mode and single/double-sided configuration.
- Illustrative price calculation (not a quotation or payment).
- Supabase Auth anonymous kiosk session support.
- Private Storage upload and persistent print-job/document metadata.
- A local mock-printer animation that never sends a hardware command.

## Required Supabase setup
A dedicated SecurePrint Supabase project has not yet been provisioned. Do not reuse another ATSFY product's database.

1. Create a dedicated Supabase project in the India region.
2. Enable Anonymous Sign-Ins in Authentication settings.
3. Apply the SQL in supabase/bootstrap.sql in the SQL Editor.
4. Add these Vercel environment variables: VITE_SUPABASE_URL and VITE_SUPABASE_PUBLISHABLE_KEY.
5. Redeploy the Vercel preview after setting the variables.

Never add a service-role or secret key to browser code or a VITE_ variable.

## Storage and access model
- Bucket: secureprint-documents (private).
- Maximum file size: 5 MiB.
- Allowed content type: application/pdf.
- Object path: {auth.uid()}/{job_id}/document.pdf.
- Storage RLS limits upload, read and delete to the authenticated session's own folder.
- Anonymous Auth must be enabled for kiosk sessions. Policies still check auth.uid() ownership.

## Important limitations
- Browser PDF inspection is a user-experience validation, not malware scanning or authoritative server-side validation.
- This milestone does not create payment intents or verify payments.
- Mock printer state is local-only; no physical device is contacted.
- There is no automatic object expiry or verified deletion worker yet. The lifecycle field is not proof of erasure.
- The initial pricing display reuses illustrative prototype rates only. Confirm actual commercial pricing before enabling customer billing.

## Verification checklist
- [ ] Dedicated SecurePrint project created.
- [ ] Anonymous Sign-Ins enabled.
- [ ] Bootstrap SQL applied without errors.
- [ ] RLS and private bucket policies are active.
- [ ] Vercel environment variables are set for Preview and Production as intended.
- [ ] A test upload is visible only to its originating anonymous session.
- [ ] Another session cannot read or list the document.
- [ ] Deletion is tested manually before any deletion claim is made.
