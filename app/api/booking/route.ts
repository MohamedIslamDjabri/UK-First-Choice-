import { NextRequest, NextResponse } from 'next/server';
import { processAndSendBooking, type BookingSource } from '@/lib/booking';

export async function POST(req: NextRequest) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request.' },
      { status: 400 }
    );
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json(
      { ok: false, error: 'Invalid booking payload.' },
      { status: 400 }
    );
  }

  const record = body as Record<string, unknown>;
  if (record.confirmed !== true) {
    return NextResponse.json(
      { ok: false, error: 'Please confirm your details before submitting the request.' },
      { status: 400 }
    );
  }

  const source: BookingSource =
    record.source === 'AI Voice' ? 'AI Voice' : 'AI Chat';

  const result = await processAndSendBooking(record, source, record.submissionId);
  if (!result.ok) {
    return NextResponse.json(result, { status: result.errors ? 400 : 502 });
  }

  return NextResponse.json(result);
}
