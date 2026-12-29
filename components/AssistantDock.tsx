'use client';

import { useState } from 'react';
import { MessageSquare, Mic } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_DATA } from '@/Constants/data';
import { ChatAssistantPanel, type ChatMessage } from '@/components/ChatAssistantPanel';
import { VoiceAssistantPanel } from '@/components/VoiceAssistantPanel';
import { ARCHITECTURAL_EASE } from '@/components/MotionPrimitives';
import type { BookingDraft, BookingSubmissionResult } from '@/lib/booking';

type ActiveMode = 'closed' | 'chat' | 'voice';

function makeSubmissionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `sub-${Math.random().toString(36).slice(2, 12)}`;
}

export function AssistantDock() {
  const { chat, voice } = SITE_DATA.assistants;
  const [mode, setMode] = useState<ActiveMode>('closed');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: chat.welcomeMessage,
    },
  ]);
  const [bookingDraft, setBookingDraft] = useState<BookingDraft>({});
  const [bookingResult, setBookingResult] = useState<BookingSubmissionResult | null>(null);
  const [submissionId, setSubmissionId] = useState<string>('session-initial');

  const ensureSubmissionId = () => {
    if (submissionId === 'session-initial') {
      const next = makeSubmissionId();
      setSubmissionId(next);
      return next;
    }
    return submissionId;
  };

  const openChat = () => {
    ensureSubmissionId();
    setMode('chat');
  };

  const openVoice = () => {
    ensureSubmissionId();
    setMode('voice');
  };

  const resetSession = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: chat.welcomeMessage,
      },
    ]);
    setBookingDraft({});
    setBookingResult(null);
    setSubmissionId(makeSubmissionId());
  };

  return (
    <>
      <AnimatePresence mode="wait">
        {mode !== 'closed' && (
          <motion.div
            key={mode}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
            className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-5 sm:right-5 z-[60] sm:w-[400px] h-[min(640px,calc(100dvh-2rem))] origin-bottom-right"
          >
            {mode === 'chat' ? (
              <ChatAssistantPanel
                messages={messages}
                setMessages={setMessages}
                bookingDraft={bookingDraft}
                setBookingDraft={setBookingDraft}
                bookingResult={bookingResult}
                setBookingResult={setBookingResult}
                submissionId={submissionId}
                onReset={resetSession}
                onSwitchToVoice={openVoice}
                onClose={() => setMode('closed')}
              />
            ) : (
              <VoiceAssistantPanel
                bookingDraft={bookingDraft}
                setBookingDraft={setBookingDraft}
                bookingResult={bookingResult}
                setBookingResult={setBookingResult}
                submissionId={submissionId}
                onSwitchToChat={openChat}
                onClose={() => setMode('closed')}
              />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating bottom-right launcher buttons */}
      <AnimatePresence>
        {mode === 'closed' && (
          <motion.div
            key="assistant-launchers"
            initial={{ opacity: 0, y: 14, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
            className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col sm:flex-row items-end sm:items-center gap-2.5"
          >
            <button
              type="button"
              onClick={openVoice}
              aria-label={voice.buttonAriaLabel}
              className="btn-motion group relative inline-flex items-center gap-2 bg-deep-navy hover:bg-deep-navy-dark text-pure-white font-semibold text-[13.5px] px-4 py-3 rounded-full shadow-[0_10px_26px_rgba(9,38,83,0.28)] border border-pure-white/15 cursor-pointer whitespace-nowrap"
            >
              <Mic
                className="w-4 h-4 text-bright-orange shrink-0 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>{voice.buttonLabel}</span>
            </button>

            <button
              type="button"
              onClick={openChat}
              aria-label={chat.buttonAriaLabel}
              className="btn-motion fab-float fab-pulse group relative inline-flex items-center gap-2 bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold text-[13.5px] px-4 py-3 rounded-full shadow-[0_10px_26px_rgba(9,38,83,0.24)] cursor-pointer whitespace-nowrap"
            >
              <MessageSquare
                className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>{chat.buttonLabel}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
