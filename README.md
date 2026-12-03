# Mowil Industries Nig. Ltd. — Corporate Website & RFQ Platform

Corporate web application and Request for Quotation (RFQ) intake system for **Mowil Industries Nig. Ltd.**, built with React, TypeScript, Tailwind CSS, Express, and SQLite.

## Pages Included

1. **Home** (`/`) — Positioning, company introduction, seven service categories, target industries, service principles, five-stage workflow, and RFQ callout.
2. **About Us** (`/about`) — Company overview, mission, vision, core values, operating approach, and management placeholder notice.
3. **Services** (`/services` & `/services/:slug`) — Overview and dedicated detail views for all seven approved procurement and logistics categories.
4. **Industries We Serve** (`/industries`) — Six target market sectors explicitly presented as target industries rather than past client claims.
5. **Corporate Profile** (`/corporate-profile`) — Pending downloadable PDF profile status, registration/compliance placeholders, and pre-launch verification matrix.
6. **Projects & Experience** (`/projects-experience`) — Operational methodology and reserved slots for future verified projects and testimonials.
7. **Contact & Request a Quote** (`/contact`) — Validated RFQ form (with optional private BOQ/specification upload), general contact form, placeholder-guarded WhatsApp section, and corporate directory.
8. **Privacy Notice** (`/privacy-notice`) & **404 Page** (`*`).

## Local Setup

```bash
npm install
cp .env.example .env
npm run dev
```

The server listens on `http://localhost:3000`.

## Build & Verification

```bash
npm run lint
npm run build
npm start
```

## Security & Data Handling

- **Private Storage**: Uploaded RFQ attachments (`PDF`, `DOCX`, `XLSX`, `JPG`, `PNG`, max `10 MB`) are checked by extension, MIME type, and file magic bytes, renamed with UUIDs, and saved to `private_uploads/` outside public static directories.
- **SQLite Storage**: Submissions are stored in `data/mowil.db` using parameterized queries. No public read, list, edit, or delete endpoints are exposed.
- **Spam & Rate Controls**: Both `/api/rfq` and `/api/contact` enforce IP rate limiting (`15` requests / `15` minutes) and honeypot checks.

## Pre-Launch Configuration

Before connecting the production domain (`mowilindustries.com`), review `src/data/company.ts`, `docs/content-checklist.md`, and `docs/deployment-checklist.md` to supply confirmed registration numbers, office address, official email/telephone/WhatsApp details, and the approved Company Profile PDF.
