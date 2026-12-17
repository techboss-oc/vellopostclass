/**
 * Central campaign configuration for the Vellopost 100 Free Scholarship Initiative.
 * Replace WHATSAPP_GROUP_URL with the official WhatsApp community invite link.
 */
export const WHATSAPP_GROUP_URL = 'https://chat.whatsapp.com/DW9C7m2oYGt2lWw5D4VQk8?s=cl&p=i&iam=2';

export const VELLOPOST_WEBSITE_URL = 'https://vellopost.com';

export const SCHOLARSHIP_LIMIT = 100;

/**
 * Analytics-ready event tracking placeholder for CTA clicks.
 * Wire this to Meta Pixel, GA4, or your preferred analytics provider when ready.
 */
export function trackCTAClick(location: string, label: string): void {
  if (typeof window !== 'undefined' && import.meta.env.DEV) {
    console.info('[Vellopost Analytics] CTA Click:', {
      location,
      label,
      destination: WHATSAPP_GROUP_URL,
      timestamp: new Date().toISOString(),
    });
  }
}

