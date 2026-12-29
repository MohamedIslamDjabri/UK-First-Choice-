'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ImagePlus,
  Mail,
  Phone,
} from 'lucide-react';
import { SITE_DATA } from '@/Constants/data';
import {
  getServiceLabel,
  validateEnquiry,
  type EnquiryMode,
  type EnquiryPayload,
  type FieldErrors,
} from '@/lib/validation';
import { cn } from '@/lib/utils';

interface EnquiryFormProps {
  mode: EnquiryMode;
  initialValues?: Partial<EnquiryPayload>;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'delivered'; reference?: string }
  | { status: 'unconfigured'; summaryText: string }
  | { status: 'error'; message: string };

export function EnquiryForm({ mode, initialValues }: EnquiryFormProps) {
  const { labels, placeholders, serviceOptions, contactMethodOptions, messages } =
    SITE_DATA.forms;

  const validInitialService = serviceOptions.some(
    (opt) => opt.value === initialValues?.service
  )
    ? initialValues?.service || serviceOptions[0].value
    : serviceOptions[0].value;

  const [values, setValues] = useState<EnquiryPayload>({
    fullName: initialValues?.fullName || '',
    phone: initialValues?.phone || '',
    email: initialValues?.email || '',
    postcode: initialValues?.postcode || '',
    service: validInitialService,
    message: initialValues?.message || '',
    contactMethod: mode === 'quote' ? initialValues?.contactMethod || 'telephone' : undefined,
  });

  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  const updateField = <K extends keyof EnquiryPayload>(
    key: K,
    value: EnquiryPayload[K]
  ) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files || files.length === 0) {
      setSelectedFiles([]);
      return;
    }
    setSelectedFiles(Array.from(files).slice(0, 6).map((file) => file.name));
  };

  const buildSummaryText = (data: EnquiryPayload) => {
    const lines = [
      `${mode === 'quote' ? 'Quote Request' : 'Enquiry'} — ${SITE_DATA.company.name}`,
      `Name: ${data.fullName}`,
      `Phone: ${data.phone}`,
      `Email: ${data.email}`,
      `Postcode / Area: ${data.postcode}`,
      `Service: ${getServiceLabel(data.service)}`,
    ];
    if (mode === 'quote' && data.contactMethod) {
      lines.push(`Preferred Contact: ${data.contactMethod}`);
    }
    lines.push(`Details: ${data.message}`);
    if (selectedFiles.length > 0) {
      lines.push(`Local photos noted (not uploaded): ${selectedFiles.join(', ')}`);
    }
    return lines.join('\n');
  };

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateEnquiry(values as unknown as Record<string, unknown>, mode);

    if (!result.isValid) {
      setErrors(result.errors);
      setSubmitState({ status: 'idle' });
      return;
    }

    setErrors({});
    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch(mode === 'quote' ? '/api/quote' : '/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(result.data),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        mode?: 'delivered' | 'unconfigured';
        reference?: string;
        errors?: FieldErrors;
        error?: string;
      };

      if (!response.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
          setSubmitState({ status: 'idle' });
          return;
        }
        setSubmitState({
          status: 'error',
          message: payload.error || messages.errorFallback,
        });
        return;
      }

      if (payload.mode === 'delivered') {
        setSubmitState({ status: 'delivered', reference: payload.reference });
      } else {
        setSubmitState({
          status: 'unconfigured',
          summaryText: buildSummaryText(result.data),
        });
      }
    } catch {
      setSubmitState({
        status: 'error',
        message: messages.errorFallback,
      });
    }
  };

  if (submitState.status === 'delivered') {
    return (
      <div
        role="status"
        className="bg-pure-white border border-success/40 rounded-md p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-success shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl text-deep-navy">
              {messages.deliveredTitle}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-dark-grey">
              {messages.deliveredBody}
            </p>
            {submitState.reference && (
              <p className="mt-2 font-mono text-xs text-deep-navy">
                Reference: {submitState.reference}
              </p>
            )}
          </div>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href={SITE_DATA.company.phoneHref}
            className="inline-flex items-center gap-2 bg-deep-navy text-pure-white font-mono text-xs font-medium px-4 py-2.5 rounded tabular-nums"
          >
            <Phone className="w-4 h-4 text-bright-orange" aria-hidden="true" />
            {SITE_DATA.company.phoneDisplay}
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitState({ status: 'idle' });
              setValues({
                fullName: '',
                phone: '',
                email: '',
                postcode: '',
                service: serviceOptions[0].value,
                message: '',
                contactMethod: mode === 'quote' ? 'telephone' : undefined,
              });
              setSelectedFiles([]);
            }}
            className="inline-flex items-center gap-2 border border-light-outline-variant text-deep-navy font-semibold text-sm px-4 py-2.5 rounded hover:bg-light-surface-container-low cursor-pointer"
          >
            {messages.resetButtonLabel}
          </button>
        </div>
      </div>
    );
  }

  if (submitState.status === 'unconfigured') {
    const mailtoHref = SITE_DATA.company.email
      ? `mailto:${encodeURIComponent(SITE_DATA.company.email)}?subject=${encodeURIComponent(
          `${mode === 'quote' ? 'Quote Request' : 'Enquiry'} - ${getServiceLabel(values.service)}`
        )}&body=${encodeURIComponent(submitState.summaryText)}`
      : null;

    return (
      <div
        role="status"
        className="bg-light-surface-container-low border border-warning/40 rounded-md p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-start gap-3">
          <AlertCircle className="w-6 h-6 text-warning shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <h3 className="font-display text-2xl text-deep-navy">
              {messages.unconfiguredTitle}
            </h3>
            <p className="mt-2 text-[15px] leading-relaxed text-dark-grey">
              {messages.unconfiguredBody}
            </p>
          </div>
        </div>

        <pre className="bg-pure-white border border-light-outline-variant rounded p-4 text-xs font-mono text-deep-navy whitespace-pre-wrap break-words leading-relaxed">
          {submitState.summaryText}
        </pre>

        <div className="flex flex-wrap gap-3">
          <a
            href={SITE_DATA.company.phoneHref}
            className="inline-flex items-center gap-2 bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold text-sm px-5 py-2.5 rounded transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call {SITE_DATA.company.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => handleCopy(submitState.summaryText)}
            className="inline-flex items-center gap-2 bg-deep-navy hover:bg-deep-navy-dark text-pure-white font-semibold text-sm px-5 py-2.5 rounded transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{messages.copiedButtonLabel}</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{messages.copyButtonLabel}</span>
              </>
            )}
          </button>

          {mailtoHref && (
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 border border-light-outline-variant bg-pure-white text-deep-navy font-semibold text-sm px-5 py-2.5 rounded hover:bg-light-surface-container-low transition-colors"
            >
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{messages.emailAppButtonLabel}</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => setSubmitState({ status: 'idle' })}
            className="inline-flex items-center border border-light-outline-variant bg-pure-white text-deep-navy font-semibold text-sm px-4 py-2.5 rounded hover:bg-light-surface-container-low cursor-pointer"
          >
            {messages.resetButtonLabel}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {mode === 'quote' && (
        <div className="border-b border-light-outline-variant pb-2">
          <h2 className="font-display text-[24px] text-deep-navy">
            {SITE_DATA.quotePage.stepOneHeading}
          </h2>
        </div>
      )}

      {mode === 'contact' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              id="contact-name"
              label={labels.fullName}
              error={errors.fullName}
              required
            >
              <input
                id="contact-name"
                type="text"
                autoComplete="name"
                value={values.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder={placeholders.fullNameContact}
                aria-invalid={Boolean(errors.fullName)}
                className={inputClass(Boolean(errors.fullName))}
              />
            </FormField>

            <FormField id="contact-phone" label={labels.phone} error={errors.phone} required>
              <input
                id="contact-phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder={placeholders.phone}
                aria-invalid={Boolean(errors.phone)}
                className={inputClass(Boolean(errors.phone))}
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField id="contact-email" label={labels.email} error={errors.email} required>
              <input
                id="contact-email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder={placeholders.email}
                aria-invalid={Boolean(errors.email)}
                className={inputClass(Boolean(errors.email))}
              />
            </FormField>

            <FormField id="contact-service" label={labels.service} error={errors.service} required>
              <select
                id="contact-service"
                value={values.service}
                onChange={(e) => updateField('service', e.target.value)}
                aria-invalid={Boolean(errors.service)}
                className={inputClass(Boolean(errors.service))}
              >
                {serviceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </FormField>
          </div>

          <FormField
            id="contact-postcode"
            label={labels.postcodeAddress}
            error={errors.postcode}
            required
          >
            <input
              id="contact-postcode"
              type="text"
              autoComplete="postal-code"
              value={values.postcode}
              onChange={(e) => updateField('postcode', e.target.value)}
              placeholder={placeholders.postcodeAddress}
              aria-invalid={Boolean(errors.postcode)}
              className={inputClass(Boolean(errors.postcode))}
            />
          </FormField>

          <FormField id="contact-message" label={labels.message} error={errors.message} required>
            <textarea
              id="contact-message"
              rows={5}
              value={values.message}
              onChange={(e) => updateField('message', e.target.value)}
              placeholder={placeholders.message}
              aria-invalid={Boolean(errors.message)}
              className={cn(inputClass(Boolean(errors.message)), 'resize-y')}
            />
          </FormField>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField id="quote-name" label={labels.fullName} error={errors.fullName} required>
              <input
                id="quote-name"
                type="text"
                autoComplete="name"
                value={values.fullName}
                onChange={(e) => updateField('fullName', e.target.value)}
                placeholder={placeholders.fullName}
                aria-invalid={Boolean(errors.fullName)}
                className={inputClass(Boolean(errors.fullName))}
              />
            </FormField>

            <FormField id="quote-phone" label={labels.phone} error={errors.phone} required>
              <input
                id="quote-phone"
                type="tel"
                autoComplete="tel"
                value={values.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder={placeholders.phone}
                aria-invalid={Boolean(errors.phone)}
                className={inputClass(Boolean(errors.phone))}
              />
            </FormField>

            <FormField id="quote-email" label={labels.email} error={errors.email} required>
              <input
                id="quote-email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder={placeholders.email}
                aria-invalid={Boolean(errors.email)}
                className={inputClass(Boolean(errors.email))}
              />
            </FormField>

            <FormField id="quote-postcode" label={labels.postcode} error={errors.postcode} required>
              <input
                id="quote-postcode"
                type="text"
                autoComplete="postal-code"
                value={values.postcode}
                onChange={(e) => updateField('postcode', e.target.value)}
                placeholder={placeholders.postcode}
                aria-invalid={Boolean(errors.postcode)}
                className={cn(inputClass(Boolean(errors.postcode)), 'font-mono')}
              />
            </FormField>
          </div>

          <div className="border-b border-light-outline-variant pb-2 pt-2">
            <h2 className="font-display text-[24px] text-deep-navy">
              {SITE_DATA.quotePage.stepTwoHeading}
            </h2>
          </div>

          <div className="space-y-4">
            <FormField id="quote-service" label={labels.service} error={errors.service} required>
              <select
                id="quote-service"
                value={values.service}
                onChange={(e) => updateField('service', e.target.value)}
                aria-invalid={Boolean(errors.service)}
                className={inputClass(Boolean(errors.service))}
              >
                {serviceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </FormField>

            <FormField
              id="quote-message"
              label={labels.projectDescription}
              hint={labels.projectDescriptionHint}
              error={errors.message}
              required
            >
              <textarea
                id="quote-message"
                rows={5}
                value={values.message}
                onChange={(e) => updateField('message', e.target.value)}
                placeholder={placeholders.projectDescription}
                aria-invalid={Boolean(errors.message)}
                className={cn(inputClass(Boolean(errors.message)), 'resize-y')}
              />
            </FormField>

            <div>
              <label
                htmlFor="quote-photos"
                className="block text-[13px] font-semibold text-deep-navy mb-1.5"
              >
                {SITE_DATA.quotePage.photoUploadLabel}
              </label>
              <label
                htmlFor="quote-photos"
                className="flex flex-col items-center justify-center gap-2 border border-dashed border-light-outline rounded-md bg-light-surface-container-low/60 px-6 py-7 text-center cursor-pointer hover:border-deep-navy transition-colors"
              >
                <ImagePlus className="w-6 h-6 text-deep-navy" aria-hidden="true" />
                <span className="text-sm text-dark-grey">
                  {SITE_DATA.quotePage.photoUploadHint}
                </span>
                <input
                  id="quote-photos"
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
              {selectedFiles.length > 0 && (
                <p className="mt-2 text-xs font-medium text-deep-navy">
                  Selected: {selectedFiles.join(', ')}
                </p>
              )}
              <p className="mt-1.5 text-xs text-dark-grey">
                {SITE_DATA.quotePage.photoUploadNote}
              </p>
            </div>
          </div>

          <div className="border-b border-light-outline-variant pb-2 pt-2">
            <h2 className="font-display text-[24px] text-deep-navy">
              {SITE_DATA.quotePage.stepThreeHeading}
            </h2>
          </div>

          <fieldset>
            <legend className="sr-only">{labels.contactMethod}</legend>
            <div className="flex flex-wrap items-center gap-6">
              {contactMethodOptions.map((option) => (
                <label
                  key={option.value}
                  className="inline-flex items-center gap-2 text-[15px] text-deep-navy font-medium cursor-pointer"
                >
                  <input
                    type="radio"
                    name="contactMethod"
                    value={option.value}
                    checked={values.contactMethod === option.value}
                    onChange={() => updateField('contactMethod', option.value)}
                    className="w-4 h-4 accent-deep-navy"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </>
      )}

      {submitState.status === 'error' && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-4 rounded border border-error/40 bg-[#FDF2F2] text-sm text-error"
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-semibold">{messages.errorTitle}</p>
            <p className="mt-0.5">{submitState.message}</p>
          </div>
        </div>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitState.status === 'submitting'}
          className="btn-motion inline-flex items-center justify-center bg-bright-orange hover:bg-bright-orange-hover disabled:opacity-65 text-deep-navy font-semibold text-[15px] px-7 py-3 rounded shadow-[0_3px_12px_rgba(245,130,32,0.2)] hover:shadow-[0_6px_18px_rgba(245,130,32,0.3)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy"
        >
          {submitState.status === 'submitting'
            ? messages.submitting
            : mode === 'quote'
              ? SITE_DATA.quotePage.submitLabel
              : SITE_DATA.contactPage.submitLabel}
        </button>
      </div>
    </form>
  );
}

function inputClass(hasError: boolean) {
  return cn(
    'w-full px-3.5 py-2.5 text-[15px] text-light-on-background bg-pure-white border rounded transition-colors focus:outline-none focus:ring-2',
    hasError
      ? 'border-error focus:border-error focus:ring-error/15'
      : 'border-light-outline-variant focus:border-deep-navy focus:ring-deep-navy/15'
  );
}

function FormField({
  id,
  label,
  hint,
  error,
  required,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-[13px] font-semibold text-deep-navy mb-1"
      >
        {label}
        {required && (
          <span className="text-light-accent-text ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {hint && <p className="text-xs text-dark-grey mb-1.5">{hint}</p>}
      {children}
      {error && (
        <p role="alert" className="mt-1 text-xs font-medium text-error">
          {error}
        </p>
      )}
    </div>
  );
}
