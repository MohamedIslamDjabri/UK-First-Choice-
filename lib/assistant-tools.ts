import { Type, type FunctionDeclaration } from '@google/genai';

const BOOKING_FIELD_DESCRIPTIONS = {
  fullName: 'Customer full name.',
  phone: 'Customer telephone number (UK or international).',
  email: 'Customer email address.',
  propertyAddress: 'Street address (house number/name and street).',
  postcode: 'UK postcode (e.g. CF14 1AB).',
  service:
    'One of: roofing, roof-repairs, guttering-and-fascias, property-maintenance, loft-conversions, extensions, general.',
  issueDescription: 'Clear description of the roofing or property issue or work required.',
  preferredDate: 'Preferred inspection date requested by the customer (not confirmed).',
  preferredTime: 'Preferred inspection time requested by the customer (not confirmed).',
  additionalNotes: 'Optional access, parking, landlord, or extra notes.',
};

// Lowercase JSON Schema tools for ai.interactions.create (Chat & Voice text fallback)
export const INTERACTION_BOOKING_TOOLS = [
  {
    type: 'function' as const,
    name: 'update_booking_details',
    description:
      'Saves or updates any customer booking/quotation details gathered naturally during the conversation so the on-screen summary stays accurate.',
    parameters: {
      type: 'object',
      properties: {
        fullName: { type: 'string', description: BOOKING_FIELD_DESCRIPTIONS.fullName },
        phone: { type: 'string', description: BOOKING_FIELD_DESCRIPTIONS.phone },
        email: { type: 'string', description: BOOKING_FIELD_DESCRIPTIONS.email },
        propertyAddress: {
          type: 'string',
          description: BOOKING_FIELD_DESCRIPTIONS.propertyAddress,
        },
        postcode: { type: 'string', description: BOOKING_FIELD_DESCRIPTIONS.postcode },
        service: { type: 'string', description: BOOKING_FIELD_DESCRIPTIONS.service },
        issueDescription: {
          type: 'string',
          description: BOOKING_FIELD_DESCRIPTIONS.issueDescription,
        },
        preferredDate: {
          type: 'string',
          description: BOOKING_FIELD_DESCRIPTIONS.preferredDate,
        },
        preferredTime: {
          type: 'string',
          description: BOOKING_FIELD_DESCRIPTIONS.preferredTime,
        },
        additionalNotes: {
          type: 'string',
          description: BOOKING_FIELD_DESCRIPTIONS.additionalNotes,
        },
      },
    },
  },
  {
    type: 'function' as const,
    name: 'submit_booking_request',
    description:
      'Submits the validated inspection/quotation request to the business email handler. ONLY call this after reading back all details and receiving explicit customer confirmation (confirmed=true).',
    parameters: {
      type: 'object',
      properties: {
        confirmed: {
          type: 'boolean',
          description:
            'Must be true only after the customer explicitly confirmed the summary.',
        },
        fullName: { type: 'string', description: BOOKING_FIELD_DESCRIPTIONS.fullName },
        phone: { type: 'string', description: BOOKING_FIELD_DESCRIPTIONS.phone },
        email: { type: 'string', description: BOOKING_FIELD_DESCRIPTIONS.email },
        propertyAddress: {
          type: 'string',
          description: BOOKING_FIELD_DESCRIPTIONS.propertyAddress,
        },
        postcode: { type: 'string', description: BOOKING_FIELD_DESCRIPTIONS.postcode },
        service: { type: 'string', description: BOOKING_FIELD_DESCRIPTIONS.service },
        issueDescription: {
          type: 'string',
          description: BOOKING_FIELD_DESCRIPTIONS.issueDescription,
        },
        preferredDate: {
          type: 'string',
          description: BOOKING_FIELD_DESCRIPTIONS.preferredDate,
        },
        preferredTime: {
          type: 'string',
          description: BOOKING_FIELD_DESCRIPTIONS.preferredTime,
        },
        additionalNotes: {
          type: 'string',
          description: BOOKING_FIELD_DESCRIPTIONS.additionalNotes,
        },
      },
      required: ['confirmed'],
    },
  },
];

// Live API FunctionDeclarations (gemini-4-live uses @google/genai Type enum)
export const LIVE_BOOKING_TOOLS: FunctionDeclaration[] = [
  {
    name: 'update_booking_details',
    description:
      'Saves or updates any customer booking or quotation details captured verbally during the voice call so the caller can see them on screen.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        fullName: { type: Type.STRING, description: BOOKING_FIELD_DESCRIPTIONS.fullName },
        phone: { type: Type.STRING, description: BOOKING_FIELD_DESCRIPTIONS.phone },
        email: { type: Type.STRING, description: BOOKING_FIELD_DESCRIPTIONS.email },
        propertyAddress: {
          type: Type.STRING,
          description: BOOKING_FIELD_DESCRIPTIONS.propertyAddress,
        },
        postcode: { type: Type.STRING, description: BOOKING_FIELD_DESCRIPTIONS.postcode },
        service: { type: Type.STRING, description: BOOKING_FIELD_DESCRIPTIONS.service },
        issueDescription: {
          type: Type.STRING,
          description: BOOKING_FIELD_DESCRIPTIONS.issueDescription,
        },
        preferredDate: {
          type: Type.STRING,
          description: BOOKING_FIELD_DESCRIPTIONS.preferredDate,
        },
        preferredTime: {
          type: Type.STRING,
          description: BOOKING_FIELD_DESCRIPTIONS.preferredTime,
        },
        additionalNotes: {
          type: Type.STRING,
          description: BOOKING_FIELD_DESCRIPTIONS.additionalNotes,
        },
      },
    },
  },
  {
    name: 'submit_booking_request',
    description:
      'Submits the inspection appointment request email to the business. ONLY call after reading back all details verbally and getting explicit caller confirmation.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        confirmed: {
          type: Type.BOOLEAN,
          description: 'Must be true only after the caller verbally confirms the summary.',
        },
        fullName: { type: Type.STRING, description: BOOKING_FIELD_DESCRIPTIONS.fullName },
        phone: { type: Type.STRING, description: BOOKING_FIELD_DESCRIPTIONS.phone },
        email: { type: Type.STRING, description: BOOKING_FIELD_DESCRIPTIONS.email },
        propertyAddress: {
          type: Type.STRING,
          description: BOOKING_FIELD_DESCRIPTIONS.propertyAddress,
        },
        postcode: { type: Type.STRING, description: BOOKING_FIELD_DESCRIPTIONS.postcode },
        service: { type: Type.STRING, description: BOOKING_FIELD_DESCRIPTIONS.service },
        issueDescription: {
          type: Type.STRING,
          description: BOOKING_FIELD_DESCRIPTIONS.issueDescription,
        },
        preferredDate: {
          type: Type.STRING,
          description: BOOKING_FIELD_DESCRIPTIONS.preferredDate,
        },
        preferredTime: {
          type: Type.STRING,
          description: BOOKING_FIELD_DESCRIPTIONS.preferredTime,
        },
        additionalNotes: {
          type: Type.STRING,
          description: BOOKING_FIELD_DESCRIPTIONS.additionalNotes,
        },
      },
      required: ['confirmed'],
    },
  },
];
