import { GoogleGenAI } from '@google/genai';

function createClient(apiVersion?: 'v1beta') {
  return new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    ...(apiVersion ? { apiVersion } : {}),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Default Interactions API client (gemini-helium)
export const ai = createClient();

// Dedicated v1beta client for Gemini Live API (gemini-4-live)
export const liveAi = createClient('v1beta');

// Dedicated v1beta client for TTS & transcription (gemini-3.8-flash-lite-tts / gemini-3.5-transcribe)
export const audioAi = createClient('v1beta');

export function isGeminiConfigured(): boolean {
  return Boolean(process.env.GEMINI_API_KEY?.trim());
}
