import { createServer, type IncomingMessage } from 'node:http';
import { parse } from 'node:url';
import next from 'next';
import { WebSocketServer, type WebSocket } from 'ws';
import { Modality, type LiveServerMessage } from '@google/genai';
import { buildBusinessKnowledgePrompt, SITE_DATA } from './Constants/data';
import { isGeminiConfigured, liveAi } from './lib/gemini';
import { LIVE_BOOKING_TOOLS } from './lib/assistant-tools';
import { mergeBookingDraft, processAndSendBooking, type BookingDraft } from './lib/booking';

const dev = process.env.NODE_ENV !== 'production';
const hostname = '0.0.0.0';
const port = Number(process.env.PORT || '3000');

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

function isAllowedOrigin(req: IncomingMessage): boolean {
  const origin = req.headers.origin;
  if (!origin) return true; // Non-browser clients / same-origin proxy checks
  const hostHeader = (req.headers['x-forwarded-host'] || req.headers.host || '')
    .toString()
    .split(',')[0]
    .trim()
    .toLowerCase();
  if (!hostHeader) return false;
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host.toLowerCase() === hostHeader;
  } catch {
    return false;
  }
}

function safeSend(ws: WebSocket, payload: Record<string, unknown>) {
  if (ws.readyState === ws.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

app.prepare().then(() => {
  const server = createServer((req, res) => {
    const parsedUrl = parse(req.url || '/', true);
    handle(req, res, parsedUrl);
  });

  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (req, socket, head) => {
    const { pathname } = parse(req.url || '/', true);
    if (pathname !== '/api/live') {
      // Allow Next.js internal dev upgrade handlers or drop gracefully
      return;
    }

    if (!isAllowedOrigin(req)) {
      socket.write('HTTP/1.1 403 Forbidden\r\n\r\n');
      socket.destroy();
      return;
    }

    wss.handleUpgrade(req, socket, head, (ws) => {
      wss.emit('connection', ws, req);
    });
  });

  wss.on('connection', async (clientWs: WebSocket) => {
    if (!isGeminiConfigured()) {
      safeSend(clientWs, {
        type: 'error',
        code: 'unconfigured',
        message:
          'GEMINI_API_KEY is not configured on the server. Please add it in Settings > Secrets to enable live voice calls.',
      });
      clientWs.close(1011, 'GEMINI_API_KEY missing');
      return;
    }

    let bookingDraft: BookingDraft = {};
    let submissionId = '';
    let closed = false;
    let liveSession: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;

    const cleanup = () => {
      if (closed) return;
      closed = true;
      try {
        liveSession?.close();
      } catch {
        // Ignore close errors
      }
      liveSession = null;
    };

    try {
      const session = await liveAi.live.connect({
        model: 'gemini-4-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: SITE_DATA.assistants.voice.presetVoiceName,
              },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          systemInstruction: buildBusinessKnowledgePrompt('voice'),
          tools: [{ functionDeclarations: LIVE_BOOKING_TOOLS }],
        },
        callbacks: {
          onopen: () => {
            safeSend(clientWs, { type: 'ready' });
          },
          onmessage: async (message: LiveServerMessage) => {
            const content = message.serverContent;

            // Stream 24kHz PCM model audio chunks
            for (const part of content?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data) {
                safeSend(clientWs, {
                  type: 'audio',
                  data: part.inlineData.data,
                });
              }
            }

            // Live transcripts for both caller and receptionist
            if (content?.inputTranscription?.text) {
              safeSend(clientWs, {
                type: 'input_transcript',
                text: content.inputTranscription.text,
              });
            }
            if (content?.outputTranscription?.text) {
              safeSend(clientWs, {
                type: 'output_transcript',
                text: content.outputTranscription.text,
              });
            }

            // Interruption / barge-in support
            if (content?.interrupted) {
              safeSend(clientWs, { type: 'interrupted' });
            }

            if (content?.turnComplete) {
              safeSend(clientWs, { type: 'turn_complete' });
            }

            // Real-time tool calling for booking draft & confirmed email submission
            for (const call of message.toolCall?.functionCalls ?? []) {
              const args =
                call.args && typeof call.args === 'object'
                  ? (call.args as Record<string, unknown>)
                  : {};

              if (call.name === 'update_booking_details') {
                bookingDraft = mergeBookingDraft(bookingDraft, args);
                safeSend(clientWs, { type: 'draft', draft: bookingDraft });
                liveSession?.sendToolResponse({
                  functionResponses: [
                    {
                      id: call.id,
                      name: call.name,
                      response: { ok: true, currentDraft: bookingDraft },
                    },
                  ],
                });
              } else if (call.name === 'submit_booking_request') {
                if (args.confirmed !== true) {
                  liveSession?.sendToolResponse({
                    functionResponses: [
                      {
                        id: call.id,
                        name: call.name,
                        response: {
                          ok: false,
                          error:
                            'Please read back all details and get explicit verbal confirmation before submitting.',
                        },
                      },
                    ],
                  });
                  continue;
                }

                bookingDraft = mergeBookingDraft(bookingDraft, args);
                safeSend(clientWs, { type: 'draft', draft: bookingDraft });

                const result = await processAndSendBooking(
                  bookingDraft as Record<string, unknown>,
                  'AI Voice',
                  submissionId || undefined
                );
                safeSend(clientWs, { type: 'booking_result', result });

                liveSession?.sendToolResponse({
                  functionResponses: [
                    {
                      id: call.id,
                      name: call.name,
                      response: {
                        ok: result.ok,
                        mode: result.mode,
                        reference: result.reference,
                        errors: result.errors,
                        error: result.error,
                      },
                    },
                  ],
                });
              }
            }
          },
          onerror: () => {
            safeSend(clientWs, {
              type: 'error',
              message: SITE_DATA.assistants.voice.liveUnavailableMessage,
            });
          },
          onclose: () => {
            safeSend(clientWs, { type: 'closed' });
            cleanup();
          },
        },
      });

      if (closed) {
        session.close();
        return;
      }

      liveSession = session;

      // Prompt the receptionist to greet the caller naturally as soon as the call opens
      session.sendRealtimeInput({
        text: 'A caller has just connected to UK’s First Choice Property Solutions. Greet them warmly as our Cardiff receptionist and ask how you can help today.',
      });
    } catch {
      safeSend(clientWs, {
        type: 'error',
        code: 'connect_failed',
        message: SITE_DATA.assistants.voice.liveUnavailableMessage,
      });
      clientWs.close(1011, 'Live session failed');
      return;
    }

    clientWs.on('message', async (rawData) => {
      if (!liveSession || closed) return;
      let msg: Record<string, unknown>;
      try {
        msg = JSON.parse(rawData.toString()) as Record<string, unknown>;
      } catch {
        return;
      }

      if (msg.type === 'init') {
        if (typeof msg.submissionId === 'string') {
          submissionId = msg.submissionId.slice(0, 120);
        }
        if (msg.draft && typeof msg.draft === 'object') {
          bookingDraft = mergeBookingDraft(
            bookingDraft,
            msg.draft as Record<string, unknown>
          );
        }
        return;
      }

      if (msg.type === 'audio' && typeof msg.data === 'string') {
        liveSession.sendRealtimeInput({
          audio: {
            data: msg.data,
            mimeType: 'audio/pcm;rate=16000',
          },
        });
        return;
      }

      if (msg.type === 'text' && typeof msg.text === 'string' && msg.text.trim()) {
        liveSession.sendRealtimeInput({
          text: msg.text.trim().slice(0, 1500),
        });
        return;
      }

      if (msg.type === 'draft_sync' && msg.draft && typeof msg.draft === 'object') {
        bookingDraft = mergeBookingDraft(
          bookingDraft,
          msg.draft as Record<string, unknown>
        );
      }
    });

    clientWs.on('close', cleanup);
    clientWs.on('error', cleanup);
  });

  server.listen(port, hostname, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
