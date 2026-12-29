'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Mic,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_DATA } from '@/Constants/data';
import { BookingSummaryCard } from '@/components/BookingSummaryCard';
import { ARCHITECTURAL_EASE } from '@/components/MotionPrimitives';
import type { BookingDraft, BookingSubmissionResult } from '@/lib/booking';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatAssistantPanelProps {
  messages: ChatMessage[];
  setMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>;
  bookingDraft: BookingDraft;
  setBookingDraft: React.Dispatch<React.SetStateAction<BookingDraft>>;
  bookingResult: BookingSubmissionResult | null;
  setBookingResult: React.Dispatch<React.SetStateAction<BookingSubmissionResult | null>>;
  submissionId: string;
  onReset: () => void;
  onSwitchToVoice: () => void;
  onClose: () => void;
}

export function ChatAssistantPanel({
  messages,
  setMessages,
  bookingDraft,
  setBookingDraft,
  bookingResult,
  setBookingResult,
  submissionId,
  onReset,
  onSwitchToVoice,
  onClose,
}: ChatAssistantPanelProps) {
  const { chat } = SITE_DATA.assistants;
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [submittingBooking, setSubmittingBooking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const idCounterRef = useRef(0);

  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}-${idCounterRef.current}`;
  };

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading, bookingResult]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: nextId('u'),
      role: 'user',
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, content: m.content })),
          bookingDraft,
          submissionId,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        bookingDraft?: BookingDraft;
        bookingResult?: BookingSubmissionResult | null;
        error?: string;
      };

      if (!response.ok) {
        setError(data.error || chat.errorFallback);
        setLoading(false);
        return;
      }

      if (data.bookingDraft) {
        setBookingDraft(data.bookingDraft);
      }
      if (data.bookingResult) {
        setBookingResult(data.bookingResult);
      }

      setMessages((prev) => [
        ...prev,
        {
          id: nextId('a'),
          role: 'assistant',
          content: data.reply || chat.errorFallback,
        },
      ]);
    } catch {
      setError(chat.errorFallback);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    void sendMessage(input);
  };

  const handleConfirmBooking = async () => {
    if (submittingBooking) return;
    setSubmittingBooking(true);
    setError(null);

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...bookingDraft,
          confirmed: true,
          source: 'AI Chat',
          submissionId,
        }),
      });

      const result = (await response.json()) as BookingSubmissionResult;
      setBookingResult(result);

      if (result.ok && result.mode === 'delivered') {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId('a'),
            role: 'assistant',
            content: SITE_DATA.assistants.bookingMessages.deliveredBody,
          },
        ]);
      } else if (result.ok && result.mode === 'unconfigured') {
        setMessages((prev) => [
          ...prev,
          {
            id: nextId('a'),
            role: 'assistant',
            content: SITE_DATA.assistants.bookingMessages.unconfiguredBody,
          },
        ]);
      }
    } catch {
      setBookingResult({
        ok: false,
        error: SITE_DATA.assistants.bookingMessages.errorBody,
      });
    } finally {
      setSubmittingBooking(false);
    }
  };

  const showQuickPrompts = messages.length === 1 && !loading;

  return (
    <div
      role="dialog"
      aria-label={chat.title}
      className="flex flex-col w-full h-full bg-pure-white rounded-lg border border-light-outline-variant shadow-[0_18px_48px_rgba(9,38,83,0.22)] overflow-hidden"
    >
      {/* Navy header */}
      <div className="bg-deep-navy text-pure-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <h2 className="font-display text-[19px] leading-tight text-pure-white truncate">
            {chat.title}
          </h2>
          <p className="text-[11.5px] text-pure-white/75 truncate mt-0.5">
            {chat.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onSwitchToVoice}
            title={chat.switchToVoiceLabel}
            className="inline-flex items-center gap-1 bg-pure-white/10 hover:bg-pure-white/20 text-pure-white text-[11px] font-semibold px-2.5 py-1.5 rounded transition-colors cursor-pointer whitespace-nowrap"
          >
            <Mic className="w-3.5 h-3.5 text-bright-orange" aria-hidden="true" />
            <span className="hidden sm:inline">{chat.switchToVoiceLabel}</span>
          </button>
          <button
            type="button"
            onClick={onReset}
            title={chat.resetLabel}
            aria-label={chat.resetLabel}
            className="inline-flex items-center justify-center w-8 h-8 rounded hover:bg-pure-white/15 text-pure-white/85 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={chat.closeLabel}
            className="inline-flex items-center justify-center w-8 h-8 rounded hover:bg-pure-white/15 text-pure-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5 bg-[#F8F9FB]">
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
              className={
                message.role === 'user' ? 'flex justify-end' : 'flex justify-start'
              }
            >
              <div
                className={
                  message.role === 'user'
                    ? 'max-w-[85%] bg-deep-navy text-pure-white rounded-lg rounded-br-sm px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-wrap shadow-[0_2px_8px_rgba(9,38,83,0.12)]'
                    : 'max-w-[88%] bg-pure-white text-light-on-background border border-light-outline-variant rounded-lg rounded-bl-sm px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-wrap shadow-[0_2px_8px_rgba(9,38,83,0.04)]'
                }
              >
                {message.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        <AnimatePresence>
          {showQuickPrompts && (
            <motion.div
              key="quick-prompts"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.24, delay: 0.1, ease: ARCHITECTURAL_EASE }}
              className="pt-1 flex flex-wrap gap-2"
            >
              {chat.quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => void sendMessage(prompt)}
                  className="btn-motion text-left text-[12px] font-medium text-deep-navy bg-pure-white hover:bg-light-surface-container-low border border-light-outline-variant hover:border-bright-orange/60 px-3 py-1.5 rounded cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {loading && (
            <motion.div
              key="typing-indicator"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
              className="flex justify-start"
            >
              <div className="bg-pure-white border border-light-outline-variant rounded-lg rounded-bl-sm px-3.5 py-2.5 inline-flex items-center gap-2 text-xs text-dark-grey shadow-[0_2px_8px_rgba(9,38,83,0.04)]">
                <span className="inline-flex gap-1 items-center" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rounded-full bg-bright-orange typing-dot" />
                  <span className="w-1.5 h-1.5 rounded-full bg-bright-orange typing-dot [animation-delay:160ms]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-bright-orange typing-dot [animation-delay:320ms]" />
                </span>
                <span>{chat.typingLabel}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <BookingSummaryCard
          title={chat.bookingCardTitle}
          draft={bookingDraft}
          source="AI Chat"
          bookingResult={bookingResult}
          submitting={submittingBooking}
          onConfirmSubmit={() => void handleConfirmBooking()}
          unconfirmedNotice={chat.unconfirmedNotice}
          confirmLabel={chat.confirmButtonLabel}
        />

        <AnimatePresence>
          {error && (
            <motion.p
              key="chat-error"
              role="alert"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-xs font-medium text-error bg-[#FDF2F2] border border-error/30 rounded px-3 py-2"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>

        <div ref={scrollEndRef} />
      </div>

      {/* Input form */}
      <form
        onSubmit={handleSubmit}
        className="border-t border-light-outline-variant bg-pure-white p-3 flex items-center gap-2 shrink-0"
      >
        <label htmlFor="chat-assistant-input" className="sr-only">
          {chat.inputPlaceholder}
        </label>
        <input
          id="chat-assistant-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          placeholder={chat.inputPlaceholder}
          className="flex-1 min-w-0 px-3 py-2.5 text-[14px] text-light-on-background bg-light-surface border border-light-outline-variant rounded transition-colors focus:outline-none focus:border-deep-navy focus:ring-2 focus:ring-deep-navy/15 disabled:opacity-60"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          aria-label={chat.sendLabel}
          className="btn-motion inline-flex items-center justify-center w-10 h-10 rounded bg-bright-orange hover:bg-bright-orange-hover disabled:opacity-50 text-deep-navy cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
        </button>
      </form>
    </div>
  );
}
