# Arogyix Hospital Management Software landing page

Static multi-page HTML landing page built for a Vercel deployment and future GTM learning.

## Files
- `index.html` — landing page
- `thank-you.html` — post-submission page
- `assets/css/style.css` — responsive styling
- `assets/js/config.js` — client phone, WhatsApp and form endpoint configuration
- `assets/js/main.js` — interactions and GTM-friendly dataLayer events
- `assets/Arogyix-Hospital-Management-Brochure.pdf` — draft brochure

## Before publishing for the client
1. Get client approval for the page, content, branding and offer.
2. Update `assets/js/config.js` with the approved phone number, WhatsApp number and a secure form endpoint.
3. Replace the draft brochure with a client-approved brochure if available.
4. Confirm every listed feature is currently available and worded accurately.
5. Add the client's actual GTM container snippets in `index.html` and on `thank-you.html` if you want GTM on that page too.
6. Test phone, WhatsApp, brochure download, form delivery and mobile layout.
7. Do not use invented customer counts, testimonials, certifications, awards or performance claims.

## Form configuration
The form is intentionally not connected by default. It will not pretend to collect leads. Configure a secure endpoint in `assets/js/config.js` before launch. For example, use a client-approved form service or CRM endpoint. Confirm data handling, access, retention and privacy notice with the client.

The form sends these fields: name, email, phone, organisation, city, facility, interest and consent. Do not collect patient or medical information.

## GTM events prepared in the page
- `phone_click`, `demo_phone_click`
- `whatsapp_click`, `whatsapp_float_click`
- `brochure_download`
- `hero_demo_click`, `features_demo_click`, `process_demo_click`, `final_demo_click`, `mobile_demo_click`
- `lead_form_start`
- `generate_lead` (only after a configured form endpoint confirms success)
- `lead_form_config_missing`

These are dataLayer custom events, ready for us to map to GTM triggers later. Avoid counting every CTA click as a lead conversion.
