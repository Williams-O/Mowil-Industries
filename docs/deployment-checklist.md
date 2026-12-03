# Deployment & QA Launch Checklist — Mowil Industries Nig. Ltd.

Mark each item **Passed**, **Failed**, or **N/A** before connecting the production domain.

- [ ] All seven pages (`Home`, `About Us`, `Services`, `Industries`, `Corporate Profile`, `Projects & Experience`, `Contact / RFQ`) load cleanly and display `Mowil Industries Nig. Ltd.`.
- [ ] Navigation works across desktop (`>=1024px`), tablet (`640–1023px`), and mobile (`<640px`).
- [ ] Mobile menu opens, closes via button or `Escape` key, and closes automatically upon route selection.
- [ ] All `"Request a Quote"` and `"Discuss a Requirement"` calls to action route accurately to `/contact#rfq`.
- [ ] RFQ required fields, email/phone formats, privacy checkbox, and optional attachment rules validate on both client and server.
- [ ] General contact form validation, loading state, success reference code, and error states work properly.
- [ ] Unsupported file types and files over `10 MB` are rejected cleanly on client and server.
- [ ] Public visitors cannot list, read, download, or modify stored RFQ/contact records or private attachments.
- [ ] Official WhatsApp link is enabled only with an approved company-managed number.
- [ ] Approved Company Profile PDF download works (or remains clearly marked pending approval).
- [ ] All imagery uses verified local assets with descriptive `alt` text and does not imply ownership of non-company sites.
- [ ] Per-page `<title>`, `<meta name="description">`, `robots.txt`, and `sitemap.xml` are verified.
- [ ] HTTPS is enforced in production and zero secrets exist in client code or Git history.
- [ ] `npm run lint` and `npm run build` pass without errors.
