import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_SERVICES = new Set<string>([
  'Air Duct Cleaning — $249',
  'Dryer Vent Cleaning — $199',
  'Chimney Cleaning — $249',
  'HVAC Cleaning — $299',
]);

const ALLOWED_PROPERTY_TYPES = new Set<string>(['Residential', 'Commercial']);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ZIP_REGEX = /^[A-Za-z0-9 -]{3,12}$/;
const PHONE_REGEX = /^[0-9+().\-\sx]{7,30}$/;
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

interface BookingPayload {
  fullName: string;
  email: string;
  phone: string;
  zipCode: string;
  service: string;
  preferredDate: string;
  propertyType: string;
  message: string;
}

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateLimitMap = new Map<string, RateBucket>();
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX_REQUESTS) {
    return false;
  }
  entry.count += 1;
  return true;
}

function stripHeaderBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim();
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validateBooking(body: unknown): { data?: BookingPayload; error?: string } {
  if (!body || typeof body !== 'object') {
    return { error: 'Invalid request payload.' };
  }

  const raw = body as Record<string, unknown>;
  const fullName = typeof raw.fullName === 'string' ? stripHeaderBreaks(raw.fullName) : '';
  const email = typeof raw.email === 'string' ? stripHeaderBreaks(raw.email) : '';
  const phone = typeof raw.phone === 'string' ? stripHeaderBreaks(raw.phone) : '';
  const zipCode = typeof raw.zipCode === 'string' ? stripHeaderBreaks(raw.zipCode) : '';
  const service = typeof raw.service === 'string' ? stripHeaderBreaks(raw.service) : '';
  const preferredDate =
    typeof raw.preferredDate === 'string' ? stripHeaderBreaks(raw.preferredDate) : '';
  const propertyType =
    typeof raw.propertyType === 'string' ? stripHeaderBreaks(raw.propertyType) : '';
  const message = typeof raw.message === 'string' ? raw.message.trim().slice(0, 1500) : '';

  if (fullName.length < 2 || fullName.length > 100) {
    return { error: 'Please enter your full name (2–100 characters).' };
  }
  if (!EMAIL_REGEX.test(email) || email.length > 160) {
    return { error: 'Please enter a valid email address.' };
  }
  if (phone && !PHONE_REGEX.test(phone)) {
    return { error: 'Please enter a valid phone number or leave it blank.' };
  }
  if (!ZIP_REGEX.test(zipCode)) {
    return { error: 'Please enter a valid ZIP or postal code.' };
  }
  if (!ALLOWED_SERVICES.has(service)) {
    return { error: 'Please select one of the available services.' };
  }
  if (!DATE_REGEX.test(preferredDate)) {
    return { error: 'Please select a valid preferred service date.' };
  }
  const parsedDate = new Date(`${preferredDate}T00:00:00Z`);
  if (Number.isNaN(parsedDate.getTime())) {
    return { error: 'Please select a valid calendar date.' };
  }
  const todayUtc = new Date();
  todayUtc.setUTCHours(0, 0, 0, 0);
  if (parsedDate.getTime() < todayUtc.getTime() - 24 * 60 * 60 * 1000) {
    return { error: 'Preferred date cannot be in the past.' };
  }
  if (!ALLOWED_PROPERTY_TYPES.has(propertyType)) {
    return { error: 'Property type must be Residential or Commercial.' };
  }

  return {
    data: {
      fullName,
      email,
      phone,
      zipCode,
      service,
      preferredDate,
      propertyType,
      message,
    },
  };
}

function getEmailConfiguration(): {
  configured: boolean;
  provider: 'resend' | 'smtp' | 'none';
  recipient: string;
  fromAddress: string;
} {
  const recipient = (process.env.BOOKING_TO_EMAIL ?? '').trim();
  const hasValidRecipient = EMAIL_REGEX.test(recipient);
  const resendKey = (process.env.RESEND_API_KEY ?? '').trim();
  const smtpHost = (process.env.SMTP_HOST ?? '').trim();
  const smtpUser = (process.env.SMTP_USER ?? '').trim();
  const smtpPass = (process.env.SMTP_PASS ?? '').trim();
  const customFrom = (process.env.BOOKING_FROM_EMAIL ?? '').trim();

  if (hasValidRecipient && resendKey) {
    return {
      configured: true,
      provider: 'resend',
      recipient,
      fromAddress: customFrom || 'Noble Air Duct Cleaning <onboarding@resend.dev>',
    };
  }

  if (hasValidRecipient && smtpHost && smtpUser && smtpPass) {
    return {
      configured: true,
      provider: 'smtp',
      recipient,
      fromAddress: customFrom || smtpUser,
    };
  }

  return {
    configured: false,
    provider: 'none',
    recipient: '',
    fromAddress: '',
  };
}

function buildEmailContent(booking: BookingPayload, referenceId: string) {
  const subject = `[Noble Booking ${referenceId}] ${booking.service} — ${booking.zipCode}`;

  const text = [
    `New Booking Request (${referenceId})`,
    '----------------------------------------',
    `Service:        ${booking.service}`,
    `Property Type:  ${booking.propertyType}`,
    `Preferred Date: ${booking.preferredDate}`,
    `ZIP Code:       ${booking.zipCode}`,
    '',
    `Customer Name:  ${booking.fullName}`,
    `Customer Email: ${booking.email}`,
    `Phone Number:   ${booking.phone || 'Not provided'}`,
    '',
    'Additional Message:',
    booking.message || 'None provided',
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; background:#080D09; color:#F4F7F4; padding:24px; border-radius:12px;">
      <h2 style="color:#B5FF35; margin:0 0 12px 0;">New Booking Request (${escapeHtml(referenceId)})</h2>
      <p style="margin:0 0 16px 0; color:#9BA89E;">Submitted via Noble Air Duct Cleaning website</p>
      <table style="width:100%; border-collapse:collapse; font-size:14px;">
        <tr><td style="padding:8px 0; color:#9BA89E;">Service</td><td style="padding:8px 0; font-weight:bold;">${escapeHtml(booking.service)}</td></tr>
        <tr><td style="padding:8px 0; color:#9BA89E;">Property Type</td><td style="padding:8px 0;">${escapeHtml(booking.propertyType)}</td></tr>
        <tr><td style="padding:8px 0; color:#9BA89E;">Preferred Date</td><td style="padding:8px 0;">${escapeHtml(booking.preferredDate)}</td></tr>
        <tr><td style="padding:8px 0; color:#9BA89E;">ZIP Code</td><td style="padding:8px 0;">${escapeHtml(booking.zipCode)}</td></tr>
        <tr><td style="padding:8px 0; color:#9BA89E;">Full Name</td><td style="padding:8px 0;">${escapeHtml(booking.fullName)}</td></tr>
        <tr><td style="padding:8px 0; color:#9BA89E;">Customer Email</td><td style="padding:8px 0;">${escapeHtml(booking.email)}</td></tr>
        <tr><td style="padding:8px 0; color:#9BA89E;">Phone Number</td><td style="padding:8px 0;">${escapeHtml(booking.phone || 'Not provided')}</td></tr>
      </table>
      <div style="margin-top:16px; padding:12px; background:#0E1510; border:1px solid #243127; border-radius:8px;">
        <div style="color:#9BA89E; font-size:12px; margin-bottom:6px;">Additional Message</div>
        <div style="white-space:pre-wrap; font-size:14px;">${escapeHtml(booking.message || 'None provided')}</div>
      </div>
    </div>
  `;

  return { subject, text, html };
}

async function sendBookingEmail(booking: BookingPayload, referenceId: string) {
  const config = getEmailConfiguration();
  if (!config.configured) {
    return { sent: false as const, reason: 'not_configured' as const };
  }

  const { subject, text, html } = buildEmailContent(booking, referenceId);

  if (config.provider === 'resend') {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${(process.env.RESEND_API_KEY ?? '').trim()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: config.fromAddress,
        to: [config.recipient],
        reply_to: booking.email,
        subject,
        text,
        html,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.error('Resend booking email failed:', response.status, errorText.slice(0, 200));
      return { sent: false as const, reason: 'delivery_failed' as const };
    }

    return { sent: true as const };
  }

  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPort === 465;

  const transporter = nodemailer.createTransport({
    host: (process.env.SMTP_HOST ?? '').trim(),
    port: Number.isFinite(smtpPort) ? smtpPort : 587,
    secure: smtpSecure,
    auth: {
      user: (process.env.SMTP_USER ?? '').trim(),
      pass: (process.env.SMTP_PASS ?? '').trim(),
    },
  });

  await transporter.sendMail({
    from: config.fromAddress,
    to: config.recipient,
    replyTo: booking.email,
    subject,
    text,
    html,
  });

  return { sent: true as const };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);
  const isProduction = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  app.post('/api/bookings', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({
        emailed: false,
        configured: true,
        message: 'Too many booking attempts. Please wait a few minutes or message us on Instagram.',
      });
      return;
    }

    const validation = validateBooking(req.body);
    if (!validation.data) {
      res.status(400).json({
        emailed: false,
        configured: true,
        message: validation.error || 'Please check your booking details.',
      });
      return;
    }

    const referenceId = `NBL-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;

    try {
      const result = await sendBookingEmail(validation.data, referenceId);

      if (!result.sent) {
        if (result.reason === 'not_configured') {
          res.status(503).json({
            emailed: false,
            configured: false,
            referenceId,
            message:
              'Email delivery is not configured on the server yet (BOOKING_TO_EMAIL and Resend or SMTP credentials are required). Your booking was NOT emailed—please configure server mail secrets or send your request directly via Instagram DM.',
          });
          return;
        }

        res.status(502).json({
          emailed: false,
          configured: true,
          referenceId,
          message:
            'The mail server could not deliver this request right now. Please try again shortly or message @noble_ductcleaning on Instagram.',
        });
        return;
      }

      res.status(200).json({
        emailed: true,
        configured: true,
        referenceId,
        message:
          'Your booking request has been received and emailed to the Noble Air Duct Cleaning team.',
      });
    } catch (error) {
      console.error('Booking email error:', error instanceof Error ? error.message : 'Unknown error');
      res.status(502).json({
        emailed: false,
        configured: true,
        referenceId,
        message:
          'We encountered an error sending your booking email. Please try again or reach out via Instagram DM.',
      });
    }
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Noble Air Duct Cleaning server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
