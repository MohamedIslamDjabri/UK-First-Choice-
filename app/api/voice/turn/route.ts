import { NextRequest, NextResponse } from 'next/server';
import { SITE_DATA } from '@/Constants/data';
import { audioAi, isGeminiConfigured } from '@/lib/gemini';
import { runAssistantTurn } from '@/lib/assistant-runtime';
import type { BookingDraft } from '@/lib/booking';

export async function POST(req: NextRequest) {
  if (!isGeminiConfigured()) {
    return NextResponse.json(
      {
        error:
          'GEMINI_API_KEY is not configured on the server. Please add your Gemini API key in Settings > Secrets (or .env) to enable the AI Voice Assistant.',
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
    messages?: Array<{ role: 'user' | 'assistant'; content: string }>;
    bookingDraft?: BookingDraft;
    submissionId?: string;
    speak?: boolean;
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
      source: 'AI Voice',
      submissionId:
        typeof record.submissionId === 'string' ? record.submissionId : undefined,
    });

    let audioBase64: string | null = null;
    if (record.speak && result.reply) {
      try {
        const tts = await audioAi.interactions.create({
          model: 'gemini-3.8-flash-lite-tts',
          input: [
            {
              type: 'text',
              text: result.reply.slice(0, 1200),
              annotations: [
                {
                  type: 'speech_metadata',
                  style: 'Warm, calm, professional British receptionist',
                },
              ],
            },
          ],
          response_format: { type: 'audio' },
          generation_config: {
            speech_config: [
              {
                language: 'en-GB',
                voice: SITE_DATA.assistants.voice.presetVoiceName,
              },
            ],
          },
          store: false,
        });
        if (tts.output_audio?.data) {
          audioBase64 = tts.output_audio.data;
        }
      } catch {
        // TTS failure should not block the text reply itself
        audioBase64 = null;
      }
    }

    return NextResponse.json({
      ...result,
      audioBase64,
      audioMimeType: audioBase64 ? 'audio/wav' : null,
    });
  } catch (err) {
    const status = (err as { status?: number })?.status;
    if (status === 429) {
      return NextResponse.json(
        { error: 'Voice assistant rate limit reached. Please try again shortly or call +44 7466 265541.' },
        { status: 429 }
      );
    }
    return NextResponse.json(
      { error: SITE_DATA.assistants.voice.liveUnavailableMessage },
      { status: 502 }
    );
  }
}
