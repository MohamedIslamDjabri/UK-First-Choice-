import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import { SITE_DATA } from '@/Constants/data';
import { cleanText, getServiceLabel } from '@/lib/validation';

export type BookingSource = 'AI Chat' | 'AI Voice';

export interface BookingDraft {
  fullName?: string;
  phone?: string;
  email?: string;
  propertyAddress?: string;
  postcode?: string;
  service?: string;
  issueDescription?: string;
  preferredDate?: string;
  preferredTime?: string;
  additionalNotes?: string;
}

export interface ValidatedBooking {
  fullName: string;
  phone: string;
  email: string;
  propertyAddress: string;
  postcode: string;
  service: string;
  issueDescription: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
  source: BookingSource;
  submissionId: string;
}

export type BookingErrors = Partial<Record<keyof BookingDraft, string>>;

export interface BookingSubmissionResult {
  ok: boolean;
  mode?: 'delivered' | 'unconfigured' | 'duplicate';
  provider?: 'resend' | 'smtp';
  reference?: string;
  errors?: BookingErrors;
  error?: string;
  summaryText?: string;
  booking?: ValidatedBooking;
}

const ALLOWED_SERVICE_VALUES = new Set(
  SITE_DATA.forms.serviceOptions.map((option) => option.value)
);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\+?[0-9\s()-]{9,20}$/;
const UK_POSTCODE_OR_AREA_REGEX =
  /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$|^[A-Za-z]{1,2}\d[A-Za-z\d]?(?:\s*,?\s*[A-Za-z\s'-]{2,40})?$|^[A-Za-z\s'-]{3,60}$/;

// In-memory deduplication store (prevents duplicate submissions within a 15-minute window)
const recentSubmissions = new Map<string, { timestamp: number; reference: string }>();
const DEDUP_WINDOW_MS = 15 * 60 * 1000;

function pruneOldSubmissions() {
  const now = Date.now();
  for (const [key, entry] of recentSubmissions.entries()) {
    if (now - entry.timestamp > DEDUP_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
}

export function normalizeServiceSlug(input: string): string {
  const value = input.trim().toLowerCase();
  if (ALLOWED_SERVICE_VALUES.has(value)) return value;
  if (value.includes('repair') || value.includes('leak') || value.includes('tile')) {
    return 'roof-repairs';
  }
  if (value.includes('gutter') || value.includes('fascia') || value.includes('soffit')) {
    return 'guttering-and-fascias';
  }
  if (value.includes('loft') || value.includes('dormer')) return 'loft-conversions';
  if (value.includes('exten')) return 'extensions';
  if (value.includes('maint') || value.includes('masonry') || value.includes('point')) {
    return 'property-maintenance';
  }
  if (value.includes('roof') || value.includes('slate')) return 'roofing';
  if (value.includes('general')) return 'general';
  return value;
}

export function mergeBookingDraft(
  existing: BookingDraft,
  updates: Record<string, unknown>
): BookingDraft {
  const next: BookingDraft = { ...existing };
  const stringFields: Array<keyof BookingDraft> = [
    'fullName',
    'phone',
    'email',
    'propertyAddress',
    'postcode',
    'service',
    'issueDescription',
    'preferredDate',
    'preferredTime',
    'additionalNotes',
  ];

  for (const key of stringFields) {
    const raw = updates[key];
    if (typeof raw === 'string' && raw.trim().length > 0) {
      next[key] =
        key === 'service'
          ? normalizeServiceSlug(cleanText(raw, 80))
          : cleanText(raw, key === 'issueDescription' || key === 'additionalNotes' ? 2000 : 200);
    }
  }
  return next;
}

export function validateBooking(
  raw: Record<string, unknown>,
  source: BookingSource,
  submissionIdRaw?: unknown
): { data: ValidatedBooking; errors: BookingErrors; isValid: boolean } {
  const serviceInput = cleanText(raw.service, 80);
  const normalizedService = serviceInput ? normalizeServiceSlug(serviceInput) : '';

  const fullName = cleanText(raw.fullName, 120);
  const phone = cleanText(raw.phone, 40);
  const email = cleanText(raw.email, 160);
  const propertyAddress = cleanText(raw.propertyAddress, 240);
  const postcode = cleanText(raw.postcode, 40).toUpperCase();
  const issueDescription = cleanText(raw.issueDescription, 2000);
  const preferredDate = cleanText(raw.preferredDate, 100);
  const preferredTime = cleanText(raw.preferredTime, 100);
  const additionalNotes = cleanText(raw.additionalNotes, 1500);
  const submissionId =
    cleanText(submissionIdRaw, 120) ||
    crypto
      .createHash('sha256')
      .update(
        `${email.toLowerCase()}|${phone.replace(/\D/g, '')}|${postcode}|${normalizedService}|${preferredDate}|${preferredTime}`
      )
      .digest('hex')
      .slice(0, 24);

  const errors: BookingErrors = {};

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Please provide your full name.';
  }
  if (!phone || !PHONE_REGEX.test(phone) || phone.replace(/\D/g, '').length < 9) {
    errors.phone = 'Please provide a valid UK or international telephone number.';
  }
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.email = 'Please provide a valid email address.';
  }
  if (!propertyAddress || propertyAddress.length < 4) {
    errors.propertyAddress = 'Please provide the property street address.';
  }
  if (!postcode || !UK_POSTCODE_OR_AREA_REGEX.test(postcode) || postcode.length < 3) {
    errors.postcode = 'Please provide a valid UK postcode (e.g. CF14 1AB).';
  }
  if (!normalizedService || !ALLOWED_SERVICE_VALUES.has(normalizedService)) {
    errors.service = 'Please confirm which service is required.';
  }
  if (!issueDescription || issueDescription.length < 6) {
    errors.issueDescription = 'Please briefly describe the roofing or property issue.';
  }
  if (!preferredDate) {
    errors.preferredDate = 'Please share a preferred appointment date.';
  }
  if (!preferredTime) {
    errors.preferredTime = 'Please share a preferred appointment time (e.g. morning or 2pm).';
  }

  return {
    data: {
      fullName,
      phone,
      email,
      propertyAddress,
      postcode,
      service: normalizedService,
      issueDescription,
      preferredDate,
      preferredTime,
      additionalNotes,
      source,
      submissionId,
    },
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

export function formatBookingSummary(booking: Partial<BookingDraft> & { source?: BookingSource }): string {
  const { bookingLabels } = SITE_DATA.assistants;
  const lines = [
    `${SITE_DATA.company.name} — Inspection Appointment Request`,
    booking.source ? `Source: ${booking.source}` : '',
    `${bookingLabels.fullName}: ${booking.fullName || 'Not provided'}`,
    `${bookingLabels.phone}: ${booking.phone || 'Not provided'}`,
    `${bookingLabels.email}: ${booking.email || 'Not provided'}`,
    `${bookingLabels.propertyAddress}: ${booking.propertyAddress || 'Not provided'}`,
    `${bookingLabels.postcode}: ${booking.postcode || 'Not provided'}`,
    `${bookingLabels.service}: ${booking.service ? getServiceLabel(booking.service) : 'Not provided'}`,
    `${bookingLabels.issueDescription}: ${booking.issueDescription || 'Not provided'}`,
    `${bookingLabels.preferredDate}: ${booking.preferredDate || 'Not provided'} (Preferred — subject to confirmation)`,
    `${bookingLabels.preferredTime}: ${booking.preferredTime || 'Not provided'} (Preferred — subject to confirmation)`,
    booking.additionalNotes ? `${bookingLabels.additionalNotes}: ${booking.additionalNotes}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getNotificationRecipient(): string | null {
  const envEmail =
    process.env.BOOKING_NOTIFICATION_EMAIL?.trim() || process.env.CONTACT_EMAIL?.trim();
  if (envEmail && EMAIL_REGEX.test(envEmail)) return envEmail;

  const placeholder = SITE_DATA.assistants.notificationEmailPlaceholder.trim();
  if (placeholder && !placeholder.includes('PLACEHOLDER') && EMAIL_REGEX.test(placeholder)) {
    return placeholder;
  }
  return null;
}

function buildBookingEmailHtml(booking: ValidatedBooking, reference: string): string {
  const serviceLabel = getServiceLabel(booking.service);
  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 14px;border-bottom:1px solid #D0D4DC;color:#092653;font-weight:600;width:36%;font-size:14px;">${escapeHtml(label)}</td>
      <td style="padding:10px 14px;border-bottom:1px solid #D0D4DC;color:#1B1C1C;font-size:14px;">${escapeHtml(value).replaceAll('\n', '<br/>')}</td>
    </tr>`;

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;border:1px solid #D0D4DC;border-radius:6px;overflow:hidden;background:#FFFFFF;">
    <div style="background:#092653;color:#FFFFFF;padding:22px 24px;">
      <p style="margin:0 0 6px;color:#F58220;font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;">${escapeHtml(booking.source)} Enquiry</p>
      <h1 style="margin:0;font-size:22px;line-height:1.25;">${escapeHtml(SITE_DATA.assistants.notificationSubjectPrefix)}</h1>
      <p style="margin:8px 0 0;color:#E8EBEF;font-size:13px;">Reference: ${escapeHtml(reference)} &nbsp;|&nbsp; Preferred appointment request (unconfirmed)</p>
    </div>
    <table style="width:100%;border-collapse:collapse;">
      ${row('Full Name', booking.fullName)}
      ${row('Phone Number', booking.phone)}
      ${row('Email Address', booking.email)}
      ${row('Property Address', booking.propertyAddress)}
      ${row('Postcode', booking.postcode)}
      ${row('Service Required', serviceLabel)}
      ${row('Issue / Work Description', booking.issueDescription)}
      ${row('Preferred Date', `${booking.preferredDate} (Subject to confirmation)`)}
      ${row('Preferred Time', `${booking.preferredTime} (Subject to confirmation)`)}
      ${row('Additional Notes', booking.additionalNotes || 'None provided')}
      ${row('Enquiry Source', booking.source)}
    </table>
    <div style="padding:16px 24px;background:#F5F6F8;color:#555555;font-size:12px;line-height:1.5;">
      This request was submitted via the website ${escapeHtml(booking.source)} Assistant for ${escapeHtml(SITE_DATA.company.name)} (${escapeHtml(SITE_DATA.company.phoneDisplay)}). Please contact the customer directly to confirm availability and arrange the inspection.
    </div>
  </div>`;
}

export async function processAndSendBooking(
  raw: Record<string, unknown>,
  source: BookingSource,
  submissionId?: unknown
): Promise<BookingSubmissionResult> {
  pruneOldSubmissions();

  const validation = validateBooking(raw, source, submissionId);
  if (!validation.isValid) {
    return {
      ok: false,
      errors: validation.errors,
      error: 'Some required booking details are missing or invalid.',
    };
  }

  const booking = validation.data;
  const dedupKey = booking.submissionId;
  const summaryText = formatBookingSummary(booking);

  const existing = recentSubmissions.get(dedupKey);
  if (existing) {
    return {
      ok: true,
      mode: 'duplicate',
      reference: existing.reference,
      summaryText,
      booking,
    };
  }

  const recipientEmail = getNotificationRecipient();
  const reference = `FC-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const serviceLabel = getServiceLabel(booking.service);
  const subject = `${SITE_DATA.assistants.notificationSubjectPrefix} — ${serviceLabel} (${booking.postcode}) [${booking.source}]`;
  const html = buildBookingEmailHtml(booking, reference);

  // Option A: Resend HTTPS API
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const resendFrom = process.env.RESEND_FROM_EMAIL?.trim();
  if (recipientEmail && resendApiKey && resendFrom) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: resendFrom,
          to: [recipientEmail],
          reply_to: booking.email,
          subject,
          html,
          text: summaryText,
        }),
      });

      if (!response.ok) {
        return {
          ok: false,
          error: SITE_DATA.assistants.bookingMessages.errorBody,
          summaryText,
          booking,
        };
      }

      const payload = (await response.json()) as { id?: string };
      const finalRef = payload.id || reference;
      recentSubmissions.set(dedupKey, { timestamp: Date.now(), reference: finalRef });

      return {
        ok: true,
        mode: 'delivered',
        provider: 'resend',
        reference: finalRef,
        summaryText,
        booking,
      };
    } catch {
      return {
        ok: false,
        error: SITE_DATA.assistants.bookingMessages.errorBody,
        summaryText,
        booking,
      };
    }
  }

  // Option B: SMTP via Nodemailer
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPortRaw = Number(process.env.SMTP_PORT || '587');
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpFrom = process.env.SMTP_FROM_EMAIL?.trim() || smtpUser;
  const smtpSecure = process.env.SMTP_SECURE === 'true' || smtpPortRaw === 465;

  if (recipientEmail && smtpHost && smtpUser && smtpPass && smtpFrom) {
    try {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: Number.isFinite(smtpPortRaw) ? smtpPortRaw : 587,
        secure: smtpSecure,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      const info = await transporter.sendMail({
        from: smtpFrom,
        to: recipientEmail,
        replyTo: booking.email,
        subject,
        text: summaryText,
        html,
      });

      const finalRef = info.messageId || reference;
      recentSubmissions.set(dedupKey, { timestamp: Date.now(), reference: finalRef });

      return {
        ok: true,
        mode: 'delivered',
        provider: 'smtp',
        reference: finalRef,
        summaryText,
        booking,
      };
    } catch {
      return {
        ok: false,
        error: SITE_DATA.assistants.bookingMessages.errorBody,
        summaryText,
        booking,
      };
    }
  }

  // Neither email provider is configured yet — return honest unconfigured status (do NOT fake delivery!)
  return {
    ok: true,
    mode: 'unconfigured',
    summaryText,
    booking,
  };
}
