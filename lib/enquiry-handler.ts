import { NextRequest, NextResponse } from 'next/server';
import { SITE_DATA } from '@/Constants/data';
import { getServiceLabel, validateEnquiry, type EnquiryMode } from '@/lib/validation';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export async function handleEnquirySubmission(req: NextRequest, mode: EnquiryMode) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request format.' },
      { status: 400 }
    );
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid request body.' },
      { status: 400 }
    );
  }

  const result = validateEnquiry(rawBody as Record<string, unknown>, mode);
  if (!result.isValid) {
    return NextResponse.json(
      { ok: false, errors: result.errors },
      { status: 400 }
    );
  }

  const { data } = result;
  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const recipientEmail = process.env.CONTACT_EMAIL?.trim();
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim();

  if (!resendApiKey || !recipientEmail || !fromEmail) {
    return NextResponse.json({
      ok: true,
      mode: 'unconfigured',
    });
  }

  const serviceLabel = getServiceLabel(data.service);
  const subject = `${mode === 'quote' ? 'Quote Request' : 'Website Enquiry'} — ${serviceLabel} (${data.postcode})`;
  const html = `
    <h2>${escapeHtml(mode === 'quote' ? 'New Quote Request' : 'New Website Enquiry')}</h2>
    <p><strong>Business:</strong> ${escapeHtml(SITE_DATA.company.name)}</p>
    <p><strong>Name:</strong> ${escapeHtml(data.fullName)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(data.phone)}</p>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Postcode / Area:</strong> ${escapeHtml(data.postcode)}</p>
    <p><strong>Service:</strong> ${escapeHtml(serviceLabel)}</p>
    ${
      data.contactMethod
        ? `<p><strong>Preferred Contact Method:</strong> ${escapeHtml(data.contactMethod)}</p>`
        : ''
    }
    <p><strong>Details:</strong><br/>${escapeHtml(data.message).replaceAll('\n', '<br/>')}</p>
  `;

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [recipientEmail],
        reply_to: data.email,
        subject,
        html,
      }),
    });

    if (!emailResponse.ok) {
      return NextResponse.json(
        {
          ok: false,
          error: SITE_DATA.forms.messages.errorFallback,
        },
        { status: 502 }
      );
    }

    const emailData = (await emailResponse.json()) as { id?: string };
    return NextResponse.json({
      ok: true,
      mode: 'delivered',
      reference: emailData.id || undefined,
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: SITE_DATA.forms.messages.errorFallback,
      },
      { status: 502 }
    );
  }
}
