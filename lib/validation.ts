import { SITE_DATA } from '@/Constants/data';

export type EnquiryMode = 'contact' | 'quote';

export interface EnquiryPayload {
  fullName: string;
  phone: string;
  email: string;
  postcode: string;
  service: string;
  message: string;
  contactMethod?: 'telephone' | 'email' | 'either';
}

export type FieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

const ALLOWED_SERVICE_VALUES = new Set(
  SITE_DATA.forms.serviceOptions.map((option) => option.value)
);

const ALLOWED_CONTACT_METHODS = new Set(['telephone', 'email', 'either']);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^\+?[0-9\s()-]{9,20}$/;
// Accepts full UK postcodes (e.g. CF14 1AB) or short area/district prefixes (e.g. CF11, Cardiff)
const UK_POSTCODE_OR_AREA_REGEX =
  /^[A-Za-z]{1,2}\d[A-Za-z\d]?\s*\d[A-Za-z]{2}$|^[A-Za-z]{1,2}\d[A-Za-z\d]?(?:\s*,?\s*[A-Za-z\s'-]{2,40})?$|^[A-Za-z\s'-]{3,60}$/;

export function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function validateEnquiry(
  raw: Record<string, unknown>,
  mode: EnquiryMode
): { data: EnquiryPayload; errors: FieldErrors; isValid: boolean } {
  const { validation } = SITE_DATA.forms;

  const data: EnquiryPayload = {
    fullName: cleanText(raw.fullName, 120),
    phone: cleanText(raw.phone, 40),
    email: cleanText(raw.email, 160),
    postcode: cleanText(raw.postcode, 120),
    service: cleanText(raw.service, 60),
    message: cleanText(raw.message, 3000),
    contactMethod:
      mode === 'quote' && ALLOWED_CONTACT_METHODS.has(cleanText(raw.contactMethod, 20))
        ? (cleanText(raw.contactMethod, 20) as 'telephone' | 'email' | 'either')
        : mode === 'quote'
          ? 'telephone'
          : undefined,
  };

  const errors: FieldErrors = {};

  if (!data.fullName || data.fullName.length < 2) {
    errors.fullName = validation.nameRequired;
  }

  if (!data.phone) {
    errors.phone = validation.phoneRequired;
  } else if (!PHONE_REGEX.test(data.phone) || data.phone.replace(/\D/g, '').length < 9) {
    errors.phone = validation.phoneInvalid;
  }

  if (!data.email) {
    errors.email = validation.emailRequired;
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.email = validation.emailInvalid;
  }

  if (!data.postcode) {
    errors.postcode = validation.postcodeRequired;
  } else if (!UK_POSTCODE_OR_AREA_REGEX.test(data.postcode) || data.postcode.length < 3) {
    errors.postcode = validation.postcodeInvalid;
  }

  if (!data.service || !ALLOWED_SERVICE_VALUES.has(data.service)) {
    errors.service = validation.serviceRequired;
  }

  if (!data.message || data.message.length < 10) {
    errors.message = validation.messageRequired;
  }

  return {
    data,
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

export function getServiceLabel(value: string): string {
  return (
    SITE_DATA.forms.serviceOptions.find((option) => option.value === value)?.label || value
  );
}
