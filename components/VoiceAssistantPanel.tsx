'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import {
  MessageSquare,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { SITE_DATA } from '@/Constants/data';
import { BookingSummaryCard } from '@/components/BookingSummaryCard';
import { ARCHITECTURAL_EASE } from '@/components/MotionPrimitives';
import {
  calculateRmsLevel,
  float32ToPcm16Base64,
  pcm16Base64ToFloat32,
} from '@/lib/audio-pcm';
import type { BookingDraft, BookingSubmissionResult } from '@/lib/booking';
import { cn } from '@/lib/utils';

type VoiceStatus =
  | 'idle'
  | 'connecting'
  | 'listening'
  | 'speaking'
  | 'thinking'
  | 'fallback'
  | 'ended'
  | 'error';

interface TranscriptEntry {
  id: string;
  speaker: 'caller' | 'receptionist';
  text: string;
}

interface VoiceAssistantPanelProps {
  bookingDraft: BookingDraft;
  setBookingDraft: React.Dispatch<React.SetStateAction<BookingDraft>>;
  bookingResult: BookingSubmissionResult | null;
  setBookingResult: React.Dispatch<React.SetStateAction<BookingSubmissionResult | null>>;
  submissionId: string;
  onSwitchToChat: () => void;
  onClose: () => void;
}

export function VoiceAssistantPanel({
  bookingDraft,
  setBookingDraft,
  bookingResult,
  setBookingResult,
  submissionId,
  onSwitchToChat,
  onClose,
}: VoiceAssistantPanelProps) {
  const { voice } = SITE_DATA.assistants;

  const [status, setStatus] = useState<VoiceStatus>('idle');
  const [muted, setMuted] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<TranscriptEntry[]>([]);
  const [showTextFallback, setShowTextFallback] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [speakReplies, setSpeakReplies] = useState(true);
  const [fallbackLoading, setFallbackLoading] = useState(false);
  const [submittingBooking, setSubmittingBooking] = useState(false);

  // Refs for callbacks to prevent stale closures inside onaudioprocess / ws handlers
  const wsRef = useRef<WebSocket | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const nextStartTimeRef = useRef(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const mutedRef = useRef(false);
  const activeCallRef = useRef(false);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const idCounterRef = useRef(0);
  const fallbackAudioRef = useRef<HTMLAudioElement | null>(null);

  const nextId = (prefix: string) => {
    idCounterRef.current += 1;
    return `${prefix}-${idCounterRef.current}`;
  };

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [transcript, bookingResult, errorMessage]);

  const stopOutputPlayback = useCallback(() => {
    for (const source of activeSourcesRef.current) {
      try {
        source.stop();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    activeSourcesRef.current = [];
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    }
    if (fallbackAudioRef.current) {
      fallbackAudioRef.current.pause();
      fallbackAudioRef.current = null;
    }
  }, []);

  const cleanupCall = useCallback(() => {
    activeCallRef.current = false;
    stopOutputPlayback();

    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current.onaudioprocess = null;
      processorRef.current = null;
    }
    if (micStreamRef.current) {
      for (const track of micStreamRef.current.getTracks()) {
        track.stop();
      }
      micStreamRef.current = null;
    }
    if (inputCtxRef.current) {
      void inputCtxRef.current.close().catch(() => {});
      inputCtxRef.current = null;
    }
    if (outputCtxRef.current) {
      void outputCtxRef.current.close().catch(() => {});
      outputCtxRef.current = null;
    }
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // Ignore close errors
      }
      wsRef.current = null;
    }
    setAudioLevel(0);
  }, [stopOutputPlayback]);

  useEffect(() => {
    return () => {
      cleanupCall();
    };
  }, [cleanupCall]);

  const appendTranscript = useCallback(
    (speaker: 'caller' | 'receptionist', chunk: string) => {
      const cleaned = chunk.trim();
      if (!cleaned) return;
      setTranscript((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.speaker === speaker && last.text.length < 360) {
          return [
            ...prev.slice(0, -1),
            { ...last, text: `${last.text} ${cleaned}`.replace(/\s+/g, ' ').trim() },
          ];
        }
        return [...prev, { id: nextId(speaker), speaker, text: cleaned }];
      });
    },
    []
  );

  const playPcmChunk = useCallback((base64Data: string) => {
    let ctx = outputCtxRef.current;
    if (!ctx) {
      ctx = new AudioContext({ sampleRate: 24000 });
      outputCtxRef.current = ctx;
      nextStartTimeRef.current = ctx.currentTime;
    }
    if (ctx.state === 'suspended') {
      void ctx.resume().catch(() => {});
    }

    const samples = pcm16Base64ToFloat32(base64Data);
    if (samples.length === 0) return;

    const audioBuffer = ctx.createBuffer(1, samples.length, 24000);
    audioBuffer.copyToChannel(samples, 0);

    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(ctx.destination);

    const startTime = Math.max(nextStartTimeRef.current, ctx.currentTime + 0.02);
    nextStartTimeRef.current = startTime + audioBuffer.duration;

    activeSourcesRef.current.push(source);
    source.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter((s) => s !== source);
      if (activeSourcesRef.current.length === 0 && activeCallRef.current) {
        setStatus('listening');
      }
    };
    source.start(startTime);
    setStatus('speaking');
  }, []);

  const startVoiceCall = async () => {
    if (activeCallRef.current) return;
    setErrorMessage(null);
    setShowTextFallback(false);
    setStatus('connecting');

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia) {
      setErrorMessage(voice.micUnavailableMessage);
      setShowTextFallback(true);
      setStatus('fallback');
      return;
    }

    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        },
      });
    } catch (err) {
      const name = (err as { name?: string })?.name;
      setErrorMessage(
        name === 'NotAllowedError' || name === 'PermissionDeniedError'
          ? voice.micDeniedMessage
          : voice.micUnavailableMessage
      );
      setShowTextFallback(true);
      setStatus('fallback');
      return;
    }

    micStreamRef.current = stream;

    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${wsProtocol}//${window.location.host}/api/live`;
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;
    activeCallRef.current = true;

    let readyReceived = false;

    ws.onopen = () => {
      ws.send(
        JSON.stringify({
          type: 'init',
          submissionId,
          draft: bookingDraft,
        })
      );
    };

    ws.onmessage = (event) => {
      let msg: Record<string, unknown>;
      try {
        msg = JSON.parse(String(event.data)) as Record<string, unknown>;
      } catch {
        return;
      }

      if (msg.type === 'ready') {
        readyReceived = true;
        setStatus('listening');

        try {
          const inputCtx = new AudioContext({ sampleRate: 16000 });
          const outputCtx = new AudioContext({ sampleRate: 24000 });
          inputCtxRef.current = inputCtx;
          outputCtxRef.current = outputCtx;
          nextStartTimeRef.current = outputCtx.currentTime;

          const source = inputCtx.createMediaStreamSource(stream);
          const processor = inputCtx.createScriptProcessor(4096, 1, 1);
          processorRef.current = processor;

          source.connect(processor);
          processor.connect(inputCtx.destination);

          processor.onaudioprocess = (audioEvent) => {
            if (!activeCallRef.current || ws.readyState !== WebSocket.OPEN) return;
            const channel = audioEvent.inputBuffer.getChannelData(0);
            if (mutedRef.current) {
              setAudioLevel(0);
              return;
            }
            setAudioLevel(calculateRmsLevel(channel));
            const base64 = float32ToPcm16Base64(channel);
            ws.send(JSON.stringify({ type: 'audio', data: base64 }));
          };
        } catch {
          setErrorMessage(voice.micUnavailableMessage);
          setShowTextFallback(true);
          cleanupCall();
          setStatus('fallback');
        }
        return;
      }

      if (msg.type === 'audio' && typeof msg.data === 'string') {
        playPcmChunk(msg.data);
        return;
      }

      if (msg.type === 'input_transcript' && typeof msg.text === 'string') {
        appendTranscript('caller', msg.text);
        return;
      }

      if (msg.type === 'output_transcript' && typeof msg.text === 'string') {
        appendTranscript('receptionist', msg.text);
        return;
      }

      if (msg.type === 'interrupted') {
        stopOutputPlayback();
        if (activeCallRef.current) setStatus('listening');
        return;
      }

      if (msg.type === 'turn_complete') {
        if (activeSourcesRef.current.length === 0 && activeCallRef.current) {
          setStatus('listening');
        }
        return;
      }

      if (msg.type === 'draft' && msg.draft && typeof msg.draft === 'object') {
        setBookingDraft(msg.draft as BookingDraft);
        return;
      }

      if (msg.type === 'booking_result' && msg.result && typeof msg.result === 'object') {
        setBookingResult(msg.result as BookingSubmissionResult);
        return;
      }

      if (msg.type === 'error') {
        setErrorMessage(
          typeof msg.message === 'string' ? msg.message : voice.liveUnavailableMessage
        );
        setShowTextFallback(true);
        cleanupCall();
        setStatus('fallback');
      }
    };

    ws.onerror = () => {
      if (!readyReceived) {
        setErrorMessage(voice.liveUnavailableMessage);
        setShowTextFallback(true);
        cleanupCall();
        setStatus('fallback');
      }
    };

    ws.onclose = () => {
      if (!activeCallRef.current) return;
      cleanupCall();
      if (!readyReceived) {
        setErrorMessage(voice.liveUnavailableMessage);
        setShowTextFallback(true);
        setStatus('fallback');
      } else {
        setStatus('ended');
      }
    };
  };

  const endVoiceCall = () => {
    cleanupCall();
    setStatus('ended');
  };

  const sendFallbackText = async (event: FormEvent) => {
    event.preventDefault();
    const trimmed = textInput.trim();
    if (!trimmed || fallbackLoading) return;

    // If a live call IS connected, forward typed text directly into the Live session
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN && activeCallRef.current) {
      appendTranscript('caller', trimmed);
      wsRef.current.send(JSON.stringify({ type: 'text', text: trimmed }));
      setTextInput('');
      return;
    }

    setErrorMessage(null);
    const callerEntry: TranscriptEntry = {
      id: nextId('caller'),
      speaker: 'caller',
      text: trimmed,
    };
    const nextTranscript = [...transcript, callerEntry];
    setTranscript(nextTranscript);
    setTextInput('');
    setFallbackLoading(true);
    setStatus('thinking');

    try {
      const response = await fetch('/api/voice/turn', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextTranscript.map((item) => ({
            role: item.speaker === 'caller' ? 'user' : 'assistant',
            content: item.text,
          })),
          bookingDraft,
          submissionId,
          speak: speakReplies,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        bookingDraft?: BookingDraft;
        bookingResult?: BookingSubmissionResult | null;
        audioBase64?: string | null;
        audioMimeType?: string | null;
        error?: string;
      };

      if (!response.ok) {
        setErrorMessage(data.error || voice.liveUnavailableMessage);
        setStatus('fallback');
        return;
      }

      if (data.bookingDraft) setBookingDraft(data.bookingDraft);
      if (data.bookingResult) setBookingResult(data.bookingResult);

      if (data.reply) {
        setTranscript((prev) => [
          ...prev,
          { id: nextId('receptionist'), speaker: 'receptionist', text: data.reply! },
        ]);
      }

      if (speakReplies && data.audioBase64) {
        stopOutputPlayback();
        const audio = new Audio(
          `data:${data.audioMimeType || 'audio/wav'};base64,${data.audioBase64}`
        );
        fallbackAudioRef.current = audio;
        setStatus('speaking');
        audio.onended = () => {
          fallbackAudioRef.current = null;
          setStatus('fallback');
        };
        audio.onerror = () => {
          fallbackAudioRef.current = null;
          setStatus('fallback');
        };
        await audio.play().catch(() => {
          setStatus('fallback');
        });
      } else {
        setStatus('fallback');
      }
    } catch {
      setErrorMessage(voice.liveUnavailableMessage);
      setStatus('fallback');
    } finally {
      setFallbackLoading(false);
    }
  };

  const handleConfirmBooking = async () => {
    if (submittingBooking) return;
    setSubmittingBooking(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...bookingDraft,
          confirmed: true,
          source: 'AI Voice',
          submissionId,
        }),
      });
      const result = (await response.json()) as BookingSubmissionResult;
      setBookingResult(result);

      if (result.ok && result.mode === 'delivered') {
        appendTranscript(
          'receptionist',
          SITE_DATA.assistants.bookingMessages.deliveredBody
        );
      } else if (result.ok && result.mode === 'unconfigured') {
        appendTranscript(
          'receptionist',
          SITE_DATA.assistants.bookingMessages.unconfiguredBody
        );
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

  const isCallActive =
    status === 'connecting' || status === 'listening' || status === 'speaking';

  const statusLabel = voice.statuses[status];

  return (
    <div
      role="dialog"
      aria-label={voice.title}
      className="flex flex-col w-full h-full bg-pure-white rounded-lg border border-light-outline-variant shadow-[0_18px_48px_rgba(9,38,83,0.22)] overflow-hidden"
    >
      {/* Header */}
      <div className="bg-deep-navy text-pure-white px-4 py-3.5 flex items-center justify-between gap-3 shrink-0">
        <div className="min-w-0">
          <h2 className="font-display text-[19px] leading-tight text-pure-white truncate">
            {voice.title}
          </h2>
          <p className="text-[11.5px] text-pure-white/75 truncate mt-0.5">
            {voice.subtitle}
          </p>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              cleanupCall();
              onSwitchToChat();
            }}
            className="inline-flex items-center gap-1 bg-pure-white/10 hover:bg-pure-white/20 text-pure-white text-[11px] font-semibold px-2.5 py-1.5 rounded transition-colors cursor-pointer whitespace-nowrap"
          >
            <MessageSquare className="w-3.5 h-3.5 text-bright-orange" aria-hidden="true" />
            <span className="hidden sm:inline">{voice.switchToChatLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              cleanupCall();
              onClose();
            }}
            aria-label="Close voice assistant"
            className="inline-flex items-center justify-center w-8 h-8 rounded hover:bg-pure-white/15 text-pure-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Receptionist visual stage with acoustic halo & waveform visualizer */}
      <div className="bg-deep-navy/95 text-pure-white px-5 py-5 flex flex-col items-center text-center border-t border-pure-white/10 shrink-0">
        <div className="relative flex items-center justify-center w-24 h-24 mb-2.5">
          {/* Concentric acoustic halo rings during active call */}
          {(status === 'speaking' || status === 'listening' || status === 'connecting') && (
            <>
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-1 rounded-full border-2 acoustic-ring pointer-events-none',
                  status === 'speaking'
                    ? 'border-bright-orange/65'
                    : status === 'listening'
                      ? 'border-success/55'
                      : 'border-pure-white/35'
                )}
              />
              <span
                aria-hidden="true"
                className={cn(
                  'absolute inset-1 rounded-full border acoustic-ring [animation-delay:1s] pointer-events-none',
                  status === 'speaking'
                    ? 'border-bright-orange/45'
                    : status === 'listening'
                      ? 'border-success/40'
                      : 'border-pure-white/25'
                )}
              />
            </>
          )}

          <div
            className="relative flex items-center justify-center w-20 h-20 rounded-full bg-pure-white/10 border border-pure-white/20"
            style={{
              transform: isCallActive
                ? `scale(${1 + Math.min(0.16, audioLevel * 0.16)})`
                : 'scale(1)',
              transition: 'transform 120ms ease-out',
            }}
          >
            <div
              className={cn(
                'w-14 h-14 rounded-full flex items-center justify-center transition-colors duration-300',
                status === 'speaking'
                  ? 'bg-bright-orange text-deep-navy shadow-[0_0_24px_rgba(245,130,32,0.45)]'
                  : status === 'listening'
                    ? 'bg-success text-pure-white shadow-[0_0_20px_rgba(27,110,58,0.4)]'
                    : 'bg-pure-white/15 text-bright-orange'
              )}
            >
              <AnimatePresence mode="wait" initial={false}>
                {muted && isCallActive ? (
                  <motion.span
                    key="mic-off"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.16 }}
                  >
                    <MicOff className="w-6 h-6" aria-hidden="true" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="phone"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Phone className="w-6 h-6" aria-hidden="true" />
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Live waveform / audio visualizer */}
        <div
          aria-hidden="true"
          className="h-5 flex items-end justify-center gap-1 mb-2"
        >
          {[0.45, 0.78, 1, 0.72, 0.92, 0.62, 0.42].map((weight, i) => {
            const isSpeaking = status === 'speaking';
            const isListening = status === 'listening' && !muted;
            const isThinking = status === 'thinking' || status === 'connecting';

            if (isSpeaking) {
              return (
                <span
                  key={i}
                  className="w-1 h-5 rounded-full bg-bright-orange voice-bar"
                  style={{ animationDelay: `${i * 95}ms` }}
                />
              );
            }

            if (isListening) {
              const dynamicScale = Math.max(0.24, Math.min(1, audioLevel * 1.35 * weight + 0.22));
              return (
                <span
                  key={i}
                  className="w-1 h-5 rounded-full bg-success origin-bottom transition-transform duration-100 ease-out"
                  style={{ transform: `scaleY(${dynamicScale})` }}
                />
              );
            }

            if (isThinking) {
              return (
                <span
                  key={i}
                  className="w-1 h-3.5 rounded-full bg-pure-white/60 voice-bar"
                  style={{ animationDelay: `${i * 120}ms` }}
                />
              );
            }

            return (
              <span
                key={i}
                className="w-1 h-1.5 rounded-full bg-pure-white/25 transition-all duration-300"
              />
            );
          })}
        </div>

        {/* Smooth status label crossfade */}
        <div className="min-h-[18px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={statusLabel}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: ARCHITECTURAL_EASE }}
              className="text-xs font-semibold tracking-wide text-bright-orange"
            >
              {statusLabel}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Call controls */}
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
          {!isCallActive ? (
            <button
              type="button"
              onClick={() => void startVoiceCall()}
              className="btn-motion inline-flex items-center gap-2 bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold text-xs px-4 py-2.5 rounded shadow-[0_3px_12px_rgba(245,130,32,0.28)] cursor-pointer"
            >
              <Mic className="w-4 h-4" aria-hidden="true" />
              <span>{voice.startLabel}</span>
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setMuted((prev) => !prev)}
                className={cn(
                  'btn-motion inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2.5 rounded border cursor-pointer',
                  muted
                    ? 'bg-pure-white text-deep-navy border-pure-white'
                    : 'bg-pure-white/10 text-pure-white border-pure-white/25 hover:bg-pure-white/20'
                )}
              >
                {muted ? (
                  <>
                    <MicOff className="w-4 h-4" aria-hidden="true" />
                    <span>{voice.unmuteLabel}</span>
                  </>
                ) : (
                  <>
                    <Mic className="w-4 h-4" aria-hidden="true" />
                    <span>{voice.muteLabel}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={endVoiceCall}
                className="btn-motion inline-flex items-center gap-1.5 bg-error hover:bg-error/90 text-pure-white font-semibold text-xs px-4 py-2.5 rounded cursor-pointer"
              >
                <PhoneOff className="w-4 h-4" aria-hidden="true" />
                <span>{voice.endLabel}</span>
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setShowTextFallback((prev) => !prev)}
            className="btn-motion inline-flex items-center gap-1.5 bg-pure-white/10 hover:bg-pure-white/20 text-pure-white border border-pure-white/20 text-xs font-medium px-3 py-2.5 rounded cursor-pointer"
          >
            {showTextFallback ? voice.textFallbackHideLabel : voice.textFallbackToggleLabel}
          </button>
        </div>
      </div>

      {/* Live transcript & booking summary */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#F8F9FB]">
        {transcript.length === 0 && (
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
            className="text-[13px] leading-relaxed text-dark-grey bg-pure-white border border-light-outline-variant rounded-md p-3.5"
          >
            {voice.welcomePrompt}
          </motion.p>
        )}

        <AnimatePresence>
          {errorMessage && (
            <motion.p
              key="voice-error"
              role="alert"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="text-xs font-medium text-warning bg-[#FFF8F1] border border-warning/35 rounded px-3 py-2 leading-relaxed"
            >
              {errorMessage}
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence initial={false}>
          {transcript.map((entry) => (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.22, ease: ARCHITECTURAL_EASE }}
              className={
                entry.speaker === 'caller' ? 'flex justify-end' : 'flex justify-start'
              }
            >
              <div
                className={
                  entry.speaker === 'caller'
                    ? 'max-w-[85%] bg-deep-navy text-pure-white rounded-lg rounded-br-sm px-3 py-2 text-[13px] leading-relaxed shadow-[0_2px_8px_rgba(9,38,83,0.12)]'
                    : 'max-w-[88%] bg-pure-white text-light-on-background border border-light-outline-variant rounded-lg rounded-bl-sm px-3 py-2 text-[13px] leading-relaxed shadow-[0_2px_8px_rgba(9,38,83,0.04)]'
                }
              >
                <span className="block text-[10px] font-semibold uppercase tracking-wide opacity-70 mb-0.5">
                  {entry.speaker === 'caller' ? 'You' : 'Receptionist'}
                </span>
                {entry.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        <BookingSummaryCard
          title={voice.bookingCardTitle}
          draft={bookingDraft}
          source="AI Voice"
          bookingResult={bookingResult}
          submitting={submittingBooking}
          onConfirmSubmit={() => void handleConfirmBooking()}
          unconfirmedNotice={voice.unconfirmedNotice}
          confirmLabel={voice.confirmButtonLabel}
        />

        <div ref={scrollEndRef} />
      </div>

      {/* Text input fallback (or mid-call typing) */}
      <AnimatePresence>
        {(showTextFallback || isCallActive) && (
          <motion.div
            key="voice-text-input"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2, ease: ARCHITECTURAL_EASE }}
            className="border-t border-light-outline-variant bg-pure-white p-3 space-y-2 shrink-0"
          >
            {!isCallActive && (
              <div className="flex items-center justify-between gap-2 text-[11px] text-dark-grey px-0.5">
                <span className="truncate">{voice.textFallbackNotice}</span>
                <button
                  type="button"
                  onClick={() => setSpeakReplies((prev) => !prev)}
                  className="inline-flex items-center gap-1 font-semibold text-deep-navy hover:text-light-accent-text shrink-0 cursor-pointer transition-colors"
                >
                  {speakReplies ? (
                    <Volume2 className="w-3.5 h-3.5 text-bright-orange" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5 text-dark-grey" />
                  )}
                  <span>{voice.speakRepliesLabel}</span>
                </button>
              </div>
            )}

            <form onSubmit={sendFallbackText} className="flex items-center gap-2">
              <label htmlFor="voice-fallback-input" className="sr-only">
                {voice.textFallbackPlaceholder}
              </label>
              <input
                id="voice-fallback-input"
                type="text"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                disabled={fallbackLoading}
                placeholder={voice.textFallbackPlaceholder}
                className="flex-1 min-w-0 px-3 py-2 text-[13.5px] text-light-on-background bg-light-surface border border-light-outline-variant rounded transition-colors focus:outline-none focus:border-deep-navy focus:ring-2 focus:ring-deep-navy/15 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={fallbackLoading || !textInput.trim()}
                aria-label="Send message"
                className="btn-motion inline-flex items-center justify-center w-9 h-9 rounded bg-bright-orange hover:bg-bright-orange-hover disabled:opacity-50 text-deep-navy cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
