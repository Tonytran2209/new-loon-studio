# Contact form operations

Production form: POST `/api/contact`. Vercel secrets: `SANITY_API_WRITE_TOKEN`, `RESEND_API_KEY`. Sender: `Loon Studio <website@loonlab.co>` (verified domain). No browser secrets.

Sanity → **Thông báo liên hệ**: enabled, recipient (default tony@bon.cx), subject and introduction; templates support `{{name}}` and `{{service}}`. Changes apply immediately with liveEdit. **Yêu cầu liên hệ** shows submission and notification status.

Submission IDs use `contacts.<random UUID>`, settings ID `contact.settings`. Dotted IDs are private under default Sanity public-dataset access controls. Never move these records to root IDs. The editorial webhook excludes contact types and namespaces. Website builds never fetch these records. Do not export PII to public assets.

Confirmation means the enquiry is stored. Email status is separate: sent = provider accepted, not proof of inbox delivery. Inspect Resend logs for delivered/bounced. Failed notifications remain visible in Sanity; there is no background email retry job. A retry of the same request within 23 hours attempts email again with Resend idempotency. Do not manually replay beyond the provider's 24-hour idempotency window without checking logs.

API validates fields and service allowlist, same-site origin, payload size, honeypot; max 5 stored submissions/IP hash/hour. Rate limiting is best effort under simultaneous requests. No raw IP is stored. Identical request IDs cannot overwrite prior submissions. Owner can delete contact records through authenticated Sanity APIs when handling a deletion request.

After changing environment values redeploy production. Never commit token values. Test with a labelled enquiry, confirm private Sanity record + Resend status, then check anonymous Query/Doc APIs do not return the record.

## Form templates

Sanity → **Mẫu form liên hệ** creates, duplicates and publishes form templates. Three starter forms are seeded: Project enquiry, Collaboration, General contact. Fields support text/email/tel/textarea/select/checkbox, labels, placeholders, helper text, required, hidden, order, half/full desktop width and character limits. Keep a visible required `email` field of type email; `name`, `service`, `message` are optional semantic summary keys. Other keys become snapshot answers. Maximum 20 fields, 30 select options; no custom HTML, scripts or CSS.

Choose the published form under **Trang chủ → Banner CTA → Mẫu form sử dụng**. The shared CTA on every page reads this selection. Publish templates/selection; private notification settings use liveEdit and take effect without Publish. Runtime GET `/api/contact` returns an explicit public projection; drafts, private recipients and email templates are never exposed. Form schema changes require the visitor to reload before submitting. Existing submissions retain form ID/title/revision and answer label/value snapshots. Use Yêu cầu theo mẫu form to filter by template. Global request payload limit remains 16 KB.

**Thông báo liên hệ → Thông báo riêng theo mẫu** sets optional recipient, subject and introduction overrides for each form. Empty override values fall back to the defaults. All fields stay in private `contact.settings`. Email sender remains the verified domain. The existing rate limit is shared across forms.

## Required and character limits

Each field has **Bắt buộc điền trước khi gửi**. For text/tel/textarea, choose **Không giới hạn ký tự** or **Tùy chỉnh tối thiểu / tối đa**. Custom mode accepts a minimum (blank/0 = none), and an optional maximum (blank = no field maximum). Optional fields may remain empty even when a minimum is configured; if filled they must satisfy it. Required whitespace-only values are rejected. Email remains required and has its normal 254-character maximum. Checkbox and select use required/allowed-choice validation, not character counts. The API and browser apply the same rules; the 16 KB overall request limit remains enforced.

Existing forms are migrated without changing their required flags, content or existing min/max values. Fields with existing limits use custom mode; fields without limits use none. Hidden min/max values are ignored in none mode and retained for later re-enabling.

## Notification design

`server/contact-email.mjs` renders table-based email HTML with Loon's #146EF5 action blue, #171717 text, #595959 metadata, #F5F6F8 surfaces, 10px CTA radius and 44px button height. Typography uses Inter with Arial/Helvetica fallback; email clients may substitute fonts and simplify rounded corners. Intro and subject remain controlled by private notification settings.

The header uses the supplied `assets/brand/loon-trademark.svg` artwork (no typed wordmark). `loon-trademark-email.png` is a 276px rendering of that exact SVG, displayed at 56px and embedded as a CID inline attachment for mail-client compatibility. Include this asset in the Vercel Function bundle. Do not replace with an unrelated logo or remote tracking image.

Received time uses Asia/Ho_Chi_Minh (GMT+7). Answers keep their original labels/order and are HTML escaped. The CTA opens the authenticated Sanity edit intent for the private submission. A plain-text alternative and reply-to address are preserved. There are no tracking pixels or scripts.
