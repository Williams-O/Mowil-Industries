import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import dotenv from 'dotenv';
import express, { NextFunction, Request, Response } from 'express';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import { dispatchEnquiryNotifications } from './server/notifications';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DB_PATH = path.join(DATA_DIR, 'mowil.db');
const PRIVATE_UPLOAD_DIR = path.resolve(process.cwd(), 'private_uploads');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(PRIVATE_UPLOAD_DIR, { recursive: true });

// Initialize SQLite database with strict schema matching blueprint data model
const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS rfq_submissions (
    id TEXT PRIMARY KEY,
    reference_code TEXT UNIQUE NOT NULL,
    created_at TEXT NOT NULL,
    full_name TEXT NOT NULL,
    organisation TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    service_category TEXT NOT NULL,
    description TEXT NOT NULL,
    attachment_path TEXT,
    attachment_original_name TEXT,
    status TEXT NOT NULL DEFAULT 'New',
    privacy_acknowledged INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS contact_messages (
    id TEXT PRIMARY KEY,
    reference_code TEXT UNIQUE NOT NULL,
    created_at TEXT NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject_category TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'New',
    privacy_acknowledged INTEGER NOT NULL
  );
`);

const APPROVED_SERVICES = new Set([
  'General Procurement',
  'Logistics & Distribution',
  'Oil & Gas Procurement',
  'Construction Materials Supply',
  'Importation & Exportation',
  'Industrial Equipment Supply',
  'Other Procurement Services',
]);

const APPROVED_CONTACT_SUBJECTS = new Set([
  'General Business Enquiry',
  'Supplier / Vendor Partnership',
  'Corporate Information Request',
  'Compliance & Onboarding Query',
  'Other Enquiry',
]);

const ALLOWED_EXTENSION_MAP: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
};

const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10 MB

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^\+?[\d\s().-]{7,25}$/;

function sanitizeText(input: unknown, maxLength: number): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLength);
}

function generateReferenceCode(prefix: 'RFQ' | 'ENQ'): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `MWL-${prefix}-${datePart}-${randomPart}`;
}

function matchesExpectedMagicBytes(ext: string, buffer: Buffer): boolean {
  if (buffer.length < 4) return false;
  if (ext === '.pdf') {
    return buffer.subarray(0, 4).toString('ascii') === '%PDF';
  }
  if (ext === '.png') {
    return (
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47
    );
  }
  if (ext === '.jpg' || ext === '.jpeg') {
    return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (ext === '.docx' || ext === '.xlsx') {
    // OOXML files are ZIP containers starting with PK\x03\x04
    return buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04;
  }
  return false;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_UPLOAD_BYTES,
    files: 1,
  },
});

const insertRfqStmt = db.prepare(`
  INSERT INTO rfq_submissions (
    id, reference_code, created_at, full_name, organisation, email, phone,
    service_category, description, attachment_path, attachment_original_name,
    status, privacy_acknowledged
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', ?)
`);

const insertContactStmt = db.prepare(`
  INSERT INTO contact_messages (
    id, reference_code, created_at, full_name, email, subject_category,
    message, status, privacy_acknowledged
  ) VALUES (?, ?, ?, ?, ?, ?, ?, 'New', ?)
`);

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(express.json({ limit: '100kb' }));

  app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {
    const parseErr = err as { type?: string; status?: number };
    if (
      err instanceof SyntaxError &&
      parseErr.status === 400 &&
      ('body' in err || parseErr.type === 'entity.parse.failed')
    ) {
      res.status(400).json({ success: false, error: 'Invalid JSON payload.' });
      return;
    }
    if (parseErr?.type === 'entity.too.large' || parseErr?.status === 413) {
      res.status(413).json({ success: false, error: 'Request payload exceeds size limit.' });
      return;
    }
    if (req.path.startsWith('/api/')) {
      console.error('Unhandled API middleware error on', req.path);
      res.status(500).json({ success: false, error: 'Internal server error.' });
      return;
    }
    next(err);
  });

  const submissionLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      error: 'Too many submissions from this network. Please wait a few minutes before retrying.',
    },
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'mowil-industries-api' });
  });

  app.post(
    '/api/rfq',
    submissionLimiter,
    (req: Request, res: Response, next: NextFunction) => {
      upload.single('attachment')(req, res, (err: unknown) => {
        if (err instanceof multer.MulterError) {
          if (err.code === 'LIMIT_FILE_SIZE') {
            res.status(400).json({
              success: false,
              error: 'Attachment exceeds the 10 MB size limit.',
              fieldErrors: { attachment: 'Attachment exceeds the 10 MB size limit.' },
            });
            return;
          }
          res.status(400).json({
            success: false,
            error: 'Invalid file upload payload.',
            fieldErrors: { attachment: 'Could not process the attached file.' },
          });
          return;
        }
        if (err) {
          res.status(400).json({ success: false, error: 'Upload processing error.' });
          return;
        }
        next();
      });
    },
    async (req: Request, res: Response) => {
      const honeypot = sanitizeText(req.body?.companyWebsite, 100);
      if (honeypot.length > 0) {
        // Silently reject bot spam without disclosing honeypot logic
        res.status(400).json({ success: false, error: 'Unable to validate submission.' });
        return;
      }

      const fullName = sanitizeText(req.body?.fullName, 120);
      const organisation = sanitizeText(req.body?.organisation, 160);
      const email = sanitizeText(req.body?.email, 160).toLowerCase();
      const phone = sanitizeText(req.body?.phone, 30);
      const serviceCategory = sanitizeText(req.body?.serviceCategory, 100);
      const description = sanitizeText(req.body?.description, 4000);
      const privacyAcknowledged =
        req.body?.privacyAcknowledged === true || req.body?.privacyAcknowledged === 'true';

      const fieldErrors: Record<string, string> = {};

      if (fullName.length < 2) {
        fieldErrors.fullName = 'Full name is required (minimum 2 characters).';
      }
      if (organisation.length < 2) {
        fieldErrors.organisation = 'Organisation name is required.';
      }
      if (!EMAIL_REGEX.test(email)) {
        fieldErrors.email = 'Valid email address is required.';
      }
      if (!PHONE_REGEX.test(phone)) {
        fieldErrors.phone = 'Valid telephone number is required.';
      }
      if (!APPROVED_SERVICES.has(serviceCategory)) {
        fieldErrors.serviceCategory = 'Please select an approved service category.';
      }
      if (description.length < 20) {
        fieldErrors.description = 'Requirement description must be at least 20 characters.';
      }
      if (!privacyAcknowledged) {
        fieldErrors.privacyAcknowledged = 'Privacy acknowledgement is required.';
      }

      let storedAttachmentRelPath: string | null = null;
      let originalFileName: string | null = null;

      if (req.file) {
        const ext = path.extname(req.file.originalname || '').toLowerCase();
        const expectedMime = ALLOWED_EXTENSION_MAP[ext];
        const providedMime = (req.file.mimetype || '').toLowerCase();

        if (!expectedMime || (providedMime && providedMime !== expectedMime && providedMime !== 'application/octet-stream')) {
          fieldErrors.attachment = 'Unsupported file type. Allowed: PDF, DOCX, XLSX, JPG, PNG.';
        } else if (!matchesExpectedMagicBytes(ext, req.file.buffer)) {
          fieldErrors.attachment =
            'Uploaded file signature does not match its extension. Please upload an authentic PDF, DOCX, XLSX, JPG, or PNG.';
        } else {
          const nonGuessableName = `${crypto.randomUUID()}${ext}`;
          const destinationPath = path.resolve(PRIVATE_UPLOAD_DIR, nonGuessableName);
          if (!destinationPath.startsWith(PRIVATE_UPLOAD_DIR + path.sep)) {
            res.status(400).json({ success: false, error: 'Invalid upload destination.' });
            return;
          }
          if (Object.keys(fieldErrors).length === 0) {
            fs.writeFileSync(destinationPath, req.file.buffer, { mode: 0o600 });
            storedAttachmentRelPath = nonGuessableName;
            originalFileName = sanitizeText(path.basename(req.file.originalname || 'attachment'), 180);
          }
        }
      }

      if (Object.keys(fieldErrors).length > 0) {
        res.status(400).json({
          success: false,
          error: 'Please correct the highlighted fields and try again.',
          fieldErrors,
        });
        return;
      }

      const id = crypto.randomUUID();
      const referenceCode = generateReferenceCode('RFQ');
      const createdAt = new Date().toISOString();

      insertRfqStmt.run(
        id,
        referenceCode,
        createdAt,
        fullName,
        organisation,
        email,
        phone,
        serviceCategory,
        description,
        storedAttachmentRelPath,
        originalFileName,
        1
      );

      dispatchEnquiryNotifications({
        type: 'rfq.submitted',
        referenceCode,
        createdAt,
        fullName,
        organisation,
        email,
        phone,
        serviceCategory,
        description,
        attachmentOriginalName: originalFileName,
      });

      res.status(201).json({
        success: true,
        referenceCode,
        submittedAt: createdAt,
        attachmentStored: Boolean(storedAttachmentRelPath),
        message: 'RFQ recorded securely.',
      });
    }
  );

  app.post('/api/contact', submissionLimiter, async (req: Request, res: Response) => {
    const honeypot = sanitizeText(req.body?.companyWebsite, 100);
    if (honeypot.length > 0) {
      res.status(400).json({ success: false, error: 'Unable to validate submission.' });
      return;
    }

    const fullName = sanitizeText(req.body?.fullName, 120);
    const email = sanitizeText(req.body?.email, 160).toLowerCase();
    const subjectCategory = sanitizeText(req.body?.subjectCategory, 100);
    const message = sanitizeText(req.body?.message, 3000);
    const privacyAcknowledged =
      req.body?.privacyAcknowledged === true || req.body?.privacyAcknowledged === 'true';

    const fieldErrors: Record<string, string> = {};
    if (fullName.length < 2) {
      fieldErrors.fullName = 'Full name is required (minimum 2 characters).';
    }
    if (!EMAIL_REGEX.test(email)) {
      fieldErrors.email = 'Valid email address is required.';
    }
    if (!APPROVED_CONTACT_SUBJECTS.has(subjectCategory)) {
      fieldErrors.subjectCategory = 'Please select a valid enquiry category.';
    }
    if (message.length < 15) {
      fieldErrors.message = 'Message must be at least 15 characters.';
    }
    if (!privacyAcknowledged) {
      fieldErrors.privacyAcknowledged = 'Privacy acknowledgement is required.';
    }

    if (Object.keys(fieldErrors).length > 0) {
      res.status(400).json({
        success: false,
        error: 'Please correct the highlighted fields and try again.',
        fieldErrors,
      });
      return;
    }

    const id = crypto.randomUUID();
    const referenceCode = generateReferenceCode('ENQ');
    const createdAt = new Date().toISOString();

    insertContactStmt.run(
      id,
      referenceCode,
      createdAt,
      fullName,
      email,
      subjectCategory,
      message,
      1
    );

    dispatchEnquiryNotifications({
      type: 'contact.submitted',
      referenceCode,
      createdAt,
      fullName,
      email,
      subjectCategory,
      message,
    });

    res.status(201).json({
      success: true,
      referenceCode,
      submittedAt: createdAt,
      message: 'Enquiry recorded securely.',
    });
  });

  // Block unknown /api routes with JSON 404
  app.use('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ success: false, error: 'Endpoint not found.' });
  });

  app.use('/api', (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error('API route error:', err instanceof Error ? err.message : 'Unknown error');
    res.status(500).json({ success: false, error: 'Internal server error.' });
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mowil Industries Nig. Ltd. server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
