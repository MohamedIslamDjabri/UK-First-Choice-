import { NextRequest, NextResponse } from 'next/server';
import { SITE_DATA } from '@/Constants/data';
import { isGeminiConfigured } from '@/lib/gemini';
import { runAssistantTurn, type ChatMessageInput } from '@/lib/assistant-runtime';
import type { BookingDraft } from '@/lib/booking';

export async function POST(req: NextRequest) {
  if (!isGeminiConfigured()) {
    return NextResponse.json(
      {
        error:
          'GEMINI_API_KEY is not configured on the server. Please add your Gemini API key in Settings > Secrets (or .env) to enable the AI Chat Assistant.',
      },
      { status: 503 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request format.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }

  const record = body as {
    messages?: ChatMessageInput[];
    bookingDraft?: BookingDraft;
    submissionId?: string;
  };

  if (!Array.isArray(record.messages) || record.messages.length === 0) {
    return NextResponse.json({ error: 'Please send a message.' }, { status: 400 });
  }

  try {
    const result = await runAssistantTurn({
      messages: record.messages,
      bookingDraft:
        record.bookingDraft && typeof record.bookingDraft === 'object'
          ? record.bookingDraft
          : {},
      source: 'AI Chat',
      submissionId:
        typeof record.submissionId === 'string' ? record.submissionId : undefined,
    });
    return NextResponse.json(result);
  } catch (err) {
    const status = (err as { status?: number })?.status;
    if (status === 429) {
      return NextResponse.json(
        {
          error:
            'The assistant is busy right now (rate limit reached). Please try again shortly or call +44 7466 265541.',
        },
        { status: 429 }
      );
    }
    if (status === 401 || status === 403) {
      return NextResponse.json(
        {
          error:
            'The server Gemini API key could not be authorised. Please check Settings > Secrets.',
        },
        { status: 502 }
      );
    }
    return NextResponse.json(
      { error: SITE_DATA.assistants.chat.errorFallback },
      { status: 502 }
    );
  }
}
