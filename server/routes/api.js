import { Router } from 'express';
import mongoose from 'mongoose';
import { appendFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { Enquiry } from '../models/index.js';

const router = Router();
const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'data');

const dbReady = () => mongoose.connection.readyState === 1;

router.get('/health', (_req, res) => res.json({ ok: true, database: dbReady() ? 'connected' : 'offline' }));

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s-]{7,18}$/;

function validateEnquiry(body = {}) {
  const clean = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 160).toLowerCase(),
    phone: clean(body.phone, 20),
    project: clean(body.project, 120),
    subject: clean(body.subject, 60),
    message: clean(body.message, 2000),
    consent: body.consent === true,
  };
  const errors = {};
  if (data.name.length < 2) errors.name = 'Please enter your full name.';
  if (!EMAIL.test(data.email)) errors.email = 'Please enter a valid email address.';
  if (!PHONE.test(data.phone)) errors.phone = 'Please enter a valid phone number.';
  if (!data.consent) errors.consent = 'Please accept to be contacted.';
  return { data, errors };
}

router.post('/enquiries', async (req, res, next) => {
  try {
    const { data, errors } = validateEnquiry(req.body);
    if (Object.keys(errors).length) return res.status(422).json({ error: 'Validation failed', fields: errors });

    if (dbReady()) {
      await Enquiry.create(data);
    } else {
      // Development fallback: keep enquiries in a local file when MongoDB is offline.
      await mkdir(dataDir, { recursive: true });
      await appendFile(
        path.join(dataDir, 'enquiries.jsonl'),
        JSON.stringify({ ...data, createdAt: new Date().toISOString() }) + '\n'
      );
    }
    res.status(201).json({ ok: true, message: 'Thank you. Our team will get in touch with you shortly.' });
  } catch (err) {
    next(err);
  }
});

export default router;
