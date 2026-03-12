import crypto from 'crypto';

export type TelephonyMetadata = { 
  leadId: string; 
  campaignId?: string; 
  [key: string]: any; 
};

/**
 * Starts an outbound call using ElevenLabs.
 * 
 * TODO: Replace with the actual ElevenLabs outbound call URL when moving to production.
 * Placeholder for URL: https://api.elevenlabs.io/v1/convai/conversation/initiate-outbound-call
 */
export async function startOutboundCall(
  phoneNumber: string, 
  metadata: TelephonyMetadata
): Promise<{ callId: string }> {
  if (!phoneNumber || phoneNumber.trim() === '') {
    throw new Error('Phone number is required and cannot be empty.');
  }

  const apiKey = process.env.ELEVENLABS_API_KEY;
  if (!apiKey) {
    throw new Error('ELEVENLABS_API_KEY is missing from process.env');
  }

  // Returning a mock call ID for now as we are not hitting the real API yet
  return { 
    callId: crypto.randomUUID() 
  };
}
