import { buildBusinessKnowledgePrompt, SITE_DATA } from '@/Constants/data';
import { ai } from '@/lib/gemini';
import { INTERACTION_BOOKING_TOOLS } from '@/lib/assistant-tools';
import {
  mergeBookingDraft,
  processAndSendBooking,
  type BookingDraft,
  type BookingSource,
  type BookingSubmissionResult,
} from '@/lib/booking';

export interface ChatMessageInput {
  role: 'user' | 'assistant';
  content: string;
}

function buildConversationContext(messages: ChatMessageInput[], draft: BookingDraft): string {
  const safeMessages = messages
    .filter(
      (m) =>
        m &&
        (m.role === 'user' || m.role === 'assistant') &&
        typeof m.content === 'string' &&
        m.content.trim().length > 0
    )
    .slice(-24)
    .map(
      (m) =>
        `${m.role === 'user' ? 'Customer' : 'Assistant'}: ${m.content.trim().slice(0, 2000)}`
    );

  return `CURRENT COLLECTED BOOKING DRAFT:\n${JSON.stringify(draft)}\n\nCONVERSATION TRANSCRIPT:\n${safeMessages.join('\n')}\n\nRespond naturally to the customer's latest message. Remember to call update_booking_details whenever the customer provides or updates any booking details.`;
}

export async function runAssistantTurn(params: {
  messages: ChatMessageInput[];
  bookingDraft: BookingDraft;
  source: BookingSource;
  submissionId?: string;
}): Promise<{
  reply: string;
  bookingDraft: BookingDraft;
  bookingResult: BookingSubmissionResult | null;
}> {
  const { messages, source, submissionId } = params;
  let currentDraft: BookingDraft = { ...params.bookingDraft };
  let bookingResult: BookingSubmissionResult | null = null;

  const channel = source === 'AI Voice' ? 'voice' : 'chat';
  const systemInstruction = buildBusinessKnowledgePrompt(channel);
  const prompt = buildConversationContext(messages, currentDraft);

  let interaction = await ai.interactions.create({
    model: 'gemini-3.5-flash-lite',
    system_instruction: systemInstruction,
    input: prompt,
    tools: INTERACTION_BOOKING_TOOLS,
    store: false,
  });

  const accumulatedSteps: unknown[] = [
    { type: 'user_input', content: [{ type: 'text', text: prompt }] },
  ];

  for (let round = 0; round < 3; round++) {
    const steps = interaction.steps ?? [];
    const functionCalls = steps.filter(
      (step): step is Extract<typeof step, { type: 'function_call' }> =>
        step.type === 'function_call'
    );

    if (functionCalls.length === 0) break;

    const resultSteps = await Promise.all(
      functionCalls.map(async (call) => {
        const args =
          call.arguments && typeof call.arguments === 'object'
            ? (call.arguments as Record<string, unknown>)
            : {};

        if (call.name === 'update_booking_details') {
          currentDraft = mergeBookingDraft(currentDraft, args);
          return {
            type: 'function_result' as const,
            call_id: call.id,
            name: call.name,
            result: JSON.stringify({ ok: true, currentDraft }),
          };
        }

        if (call.name === 'submit_booking_request') {
          if (args.confirmed !== true) {
            return {
              type: 'function_result' as const,
              call_id: call.id,
              name: call.name,
              result: JSON.stringify({
                ok: false,
                error:
                  'Submission blocked: you must read back all details and get explicit customer confirmation first.',
              }),
            };
          }
          currentDraft = mergeBookingDraft(currentDraft, args);
          bookingResult = await processAndSendBooking(
            currentDraft as Record<string, unknown>,
            source,
            submissionId
          );
          return {
            type: 'function_result' as const,
            call_id: call.id,
            name: call.name,
            result: JSON.stringify(bookingResult),
          };
        }

        return {
          type: 'function_result' as const,
          call_id: call.id,
          name: call.name,
          result: JSON.stringify({ ok: false, error: `Unknown tool: ${call.name}` }),
        };
      })
    );

    accumulatedSteps.push(...steps, ...resultSteps);

    interaction = await ai.interactions.create({
      model: 'gemini-3.5-flash-lite',
      system_instruction: systemInstruction,
      input: accumulatedSteps as Parameters<typeof ai.interactions.create>[0]['input'],
      tools: INTERACTION_BOOKING_TOOLS,
      store: false,
    });
  }

  let reply = interaction.output_text?.trim() || '';
  if (!reply && interaction.steps) {
    reply = interaction.steps
      .filter((s) => s.type === 'model_output')
      .flatMap((s) => s.content ?? [])
      .filter((c) => c.type === 'text' && typeof c.text === 'string')
      .map((c) => (c as { type: 'text'; text: string }).text)
      .join('\n')
      .trim();
  }

  if (!reply) {
    reply = SITE_DATA.assistants.chat.errorFallback;
  }

  return {
    reply,
    bookingDraft: currentDraft,
    bookingResult,
  };
}
