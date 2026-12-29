'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { SITE_DATA } from '@/Constants/data';

export function QuickQuoteForm() {
  const router = useRouter();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState(SITE_DATA.forms.serviceOptions[0]?.value || 'roofing');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!fullName.trim() && !phone.trim() && !message.trim()) {
      setError('Please enter your name, phone number, or a brief project summary to continue.');
      return;
    }
    setError(null);
    const params = new URLSearchParams();
    if (fullName.trim()) params.set('name', fullName.trim());
    if (phone.trim()) params.set('phone', phone.trim());
    if (service) params.set('service', service);
    if (message.trim()) params.set('message', message.trim());
    router.push(`/get-a-quote?${params.toString()}`);
  };

  const { labels, placeholders, serviceOptions } = SITE_DATA.forms;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="quick-name"
            className="block text-[13px] font-semibold text-deep-navy mb-1.5"
          >
            {labels.fullName}
          </label>
          <input
            id="quick-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder={placeholders.fullName}
            className="w-full px-3.5 py-2.5 text-[15px] text-light-on-background bg-pure-white border border-light-outline-variant rounded focus:outline-none focus:border-deep-navy focus:ring-2 focus:ring-deep-navy/15"
          />
        </div>

        <div>
          <label
            htmlFor="quick-phone"
            className="block text-[13px] font-semibold text-deep-navy mb-1.5"
          >
            {labels.phone}
          </label>
          <input
            id="quick-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={placeholders.phone}
            className="w-full px-3.5 py-2.5 text-[15px] text-light-on-background bg-pure-white border border-light-outline-variant rounded focus:outline-none focus:border-deep-navy focus:ring-2 focus:ring-deep-navy/15"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="quick-service"
          className="block text-[13px] font-semibold text-deep-navy mb-1.5"
        >
          {labels.service}
        </label>
        <select
          id="quick-service"
          name="service"
          value={service}
          onChange={(e) => setService(e.target.value)}
          className="w-full px-3.5 py-2.5 text-[15px] text-light-on-background bg-pure-white border border-light-outline-variant rounded focus:outline-none focus:border-deep-navy focus:ring-2 focus:ring-deep-navy/15"
        >
          {serviceOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="quick-message"
          className="block text-[13px] font-semibold text-deep-navy mb-1.5"
        >
          {labels.projectSummary}
        </label>
        <textarea
          id="quick-message"
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={placeholders.projectSummary}
          className="w-full px-3.5 py-2.5 text-[15px] text-light-on-background bg-pure-white border border-light-outline-variant rounded focus:outline-none focus:border-deep-navy focus:ring-2 focus:ring-deep-navy/15 resize-y"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-error">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="btn-motion w-full bg-bright-orange hover:bg-bright-orange-hover text-deep-navy font-semibold text-[15px] py-3 px-6 rounded shadow-[0_3px_12px_rgba(245,130,32,0.2)] hover:shadow-[0_6px_18px_rgba(245,130,32,0.3)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-navy"
      >
        {SITE_DATA.home.quoteSection.submitLabel}
      </button>
    </form>
  );
}
