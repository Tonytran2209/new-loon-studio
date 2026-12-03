# Contact form operations

Production form: POST `/api/contact`. Vercel secrets: `SANITY_API_WRITE_TOKEN`, `RESEND_API_KEY`. Sender: `Loon Studio <website@loonlab.co>` (verified domain). No browser secrets.

Sanity → **Thông báo liên hệ**: enabled, recipient (default tony@bon.cx), subject and introduction; templates support `{{name}}` and `{{service}}`. Changes apply immediately with liveEdit. **Yêu cầu liên hệ** shows submission and notification status.

Submission IDs use `contacts.<random UUID>`, settings ID `contact.settings`. Dotted IDs are private under default Sanity public-dataset access controls. Never move these records to root IDs. The editorial webhook excludes contact types and namespaces. Website builds never fetch these records. Do not export PII to public assets.

Confirmation means the enquiry is stored. Email status is separate: sent = provider accepted, not proof of inbox delivery. Inspect Resend logs for delivered/bounced. Failed notifications remain visible in Sanity; there is no background email retry job. A retry of the same request within 23 hours attempts email again with Resend idempotency. Do not manually replay beyond the provider's 24-hour idempotency window without checking logs.

API validates fields and service allowlist, same-site origin, payload size, honeypot; max 5 stored submissions/IP hash/hour. Rate limiting is best effort under simultaneous requests. No raw IP is stored. Identical request IDs cannot overwrite prior submissions. Owner can delete contact records through authenticated Sanity APIs when handling a deletion request.

After changing environment values redeploy production. Never commit token values. Test with a labelled enquiry, confirm private Sanity record + Resend status, then check anonymous Query/Doc APIs do not return the record.
