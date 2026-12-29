'use client';

import { useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ClipboardList,
  Copy,
  Phone,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SITE_DATA } from '@/Constants/data';
import { ARCHITECTURAL_EASE } from '@/components/MotionPrimitives';
import { getServiceLabel } from '@/lib/validation';
import type {
  BookingDraft,
  BookingSource,
  BookingSubmissionResult,
} from '@/lib/booking';

const REQUIRED_FIELDS: Array<keyof BookingDraft> = [
  'fullName',
  'phone',
  'email',
  'propertyAddress',
  'postcode',
  'service',
  'issueDescription',
  'preferredDate',
  'preferredTime',
];

interface BookingSummaryCardProps {
  title: string;
  draft: BookingDraft;
  source: BookingSource;
  bookingResult: BookingSubmissionResult | null;
  submitting: boolean;
  onConfirmSubmit: () => void;
  unconfirmedNotice: string;
  confirmLabel: string;
}

export function BookingSummaryCard({
  title,
  draft,
  source,
  bookingResult,
  submitting,
  onConfirmSubmit,
  unconfirmedNotice,
  confirmLabel,
}: BookingSummaryCardProps) {
  const [copied, setCopied] = useState(false);
  const { bookingLabels, bookingMessages } = SITE_DATA.assistants;

  const filledCount = REQUIRED_FIELDS.filter(
    (field) => typeof draft[field] === 'string' && draft[field]!.trim().length > 0
  ).length;

  const isComplete = filledCount === REQUIRED_FIELDS.length;
  const hasAnyValue = Object.values(draft).some(
    (value) => typeof value === 'string' && value.trim().length > 0
  );

  if (!hasAnyValue && !bookingResult) return null;

  const copySummary = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  if (bookingResult?.ok && bookingResult.mode === 'delivered') {
    return (
      <div className="bg-[#F2FBF5] border border-success/40 rounded-md p-3.5 text-xs space-y-2">
        <div className="flex items-start gap-2">
          <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-deep-navy">
              {bookingMessages.deliveredTitle}
            </p>
            <p className="text-dark-grey mt-0.5 leading-relaxed">
              {bookingMessages.deliveredBody}
            </p>
            {bookingResult.reference && (
              <p className="font-mono text-[11px] text-deep-navy mt-1">
                Ref: {bookingResult.reference}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (bookingResult?.ok && bookingResult.mode === 'duplicate') {
    return (
      <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-3.5 text-xs">
        <p className="font-semibold text-deep-navy">Already Submitted</p>
        <p className="text-dark-grey mt-0.5 leading-relaxed">
          {bookingMessages.duplicateBody}
        </p>
      </div>
    );
  }

  if (bookingResult?.ok && bookingResult.mode === 'unconfigured') {
    return (
      <div className="bg-[#FFF8F1] border border-warning/40 rounded-md p-3.5 text-xs space-y-2.5">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-warning shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold text-deep-navy">
              {bookingMessages.unconfiguredTitle}
            </p>
            <p className="text-dark-grey mt-0.5 leading-relaxed">
              {bookingMessages.unconfiguredBody}
            </p>
          </div>
        </div>
        {bookingResult.summaryText && (
          <pre className="bg-pure-white border border-light-outline-variant rounded p-2 text-[11px] font-mono text-deep-navy whitespace-pre-wrap break-words max-h-32 overflow-y-auto">
            {bookingResult.summaryText}
          </pre>
        )}
        <div className="flex flex-wrap gap-2">
          <a
            href={SITE_DATA.company.phoneHref}
            className="inline-flex items-center gap-1.5 bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold px-3 py-1.5 rounded tabular-nums transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            Call {SITE_DATA.company.phoneDisplay}
          </a>
          {bookingResult.summaryText && (
            <button
              type="button"
              onClick={() => copySummary(bookingResult.summaryText!)}
              className="inline-flex items-center gap-1.5 bg-deep-navy text-pure-white font-semibold px-3 py-1.5 rounded cursor-pointer hover:bg-deep-navy-dark transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? bookingMessages.copiedLabel : bookingMessages.copySummaryLabel}
            </button>
          )}
        </div>
      </div>
    );
  }

  const rows: Array<[string, string | undefined]> = [
    [bookingLabels.fullName, draft.fullName],
    [bookingLabels.phone, draft.phone],
    [bookingLabels.email, draft.email],
    [bookingLabels.propertyAddress, draft.propertyAddress],
    [bookingLabels.postcode, draft.postcode],
    [bookingLabels.service, draft.service ? getServiceLabel(draft.service) : undefined],
    [bookingLabels.issueDescription, draft.issueDescription],
    [bookingLabels.preferredDate, draft.preferredDate],
    [bookingLabels.preferredTime, draft.preferredTime],
    [bookingLabels.additionalNotes, draft.additionalNotes],
  ];

  const progressRatio = Math.min(1, filledCount / REQUIRED_FIELDS.length);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.28, ease: ARCHITECTURAL_EASE }}
      className="bg-light-surface border border-light-outline-variant rounded-md p-3.5 space-y-2.5"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-deep-navy">
          <ClipboardList className="w-3.5 h-3.5 text-bright-orange shrink-0" aria-hidden="true" />
          <span>{title}</span>
        </div>
        <span className="font-mono text-[11px] text-dark-grey tabular-nums">
          {filledCount}/{REQUIRED_FIELDS.length} required · {source}
        </span>
      </div>

      {/* Subtle animated progress bar */}
      <div
        aria-hidden="true"
        className="w-full h-1 bg-light-outline-variant/60 rounded-full overflow-hidden"
      >
        <motion.div
          className="h-full bg-bright-orange origin-left rounded-full"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progressRatio }}
          transition={{ duration: 0.35, ease: ARCHITECTURAL_EASE }}
        />
      </div>

      <dl className="grid grid-cols-1 gap-1 text-[12px] max-h-36 overflow-y-auto pr-1">
        {rows
          .filter(([, val]) => Boolean(val))
          .map(([label, val]) => (
            <div key={label} className="flex gap-1.5">
              <dt className="font-semibold text-deep-navy shrink-0">{label}:</dt>
              <dd className="text-dark-grey break-words min-w-0">{val}</dd>
            </div>
          ))}
      </dl>

      {bookingResult && !bookingResult.ok && (
        <p role="alert" className="text-[11.5px] font-medium text-error">
          {bookingResult.error ||
            Object.values(bookingResult.errors || {}).join(' ') ||
            bookingMessages.errorBody}
        </p>
      )}

      {isComplete && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: ARCHITECTURAL_EASE }}
          className="pt-2 border-t border-light-outline-variant space-y-2"
        >
          <p className="text-[11px] leading-snug text-dark-grey">
            {unconfirmedNotice}
          </p>
          <button
            type="button"
            disabled={submitting}
            onClick={onConfirmSubmit}
            className="btn-motion w-full bg-bright-orange hover:bg-bright-orange-hover disabled:opacity-60 text-deep-navy font-semibold text-xs py-2.5 px-3 rounded cursor-pointer"
          >
            {submitting ? 'Submitting request...' : confirmLabel}
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
