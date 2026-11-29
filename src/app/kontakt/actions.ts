'use server';

import { headers } from 'next/headers';
import { getMailer } from '@/lib/contact/mailer';
import { createRateLimiter } from '@/lib/contact/rate-limit';
import {
  HONEYPOT_FIELD,
  readContactForm,
  validateContact,
  type FieldErrors,
} from '@/lib/contact/schema';

export type ContactState =
  | { status: 'idle' }
  | { status: 'invalid'; errors: FieldErrors }
  | { status: 'sent'; name: string; email: string }
  | { status: 'failed'; reason: 'error' | 'rate-limited' };

// 5 messages per 10 minutes per IP address.
const rateLimit = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

async function clientIp() {
  const h = await headers();
  return h.get('x-forwarded-for')?.split(',')[0]?.trim() || h.get('x-real-ip') || 'unknown';
}

export async function sendContactMessage(
  _prev: ContactState,
  form: FormData,
): Promise<ContactState> {
  const input = readContactForm(form);

  // Honeypot filled in: pretend success so bots learn nothing.
  const honeypot = form.get(HONEYPOT_FIELD);
  if (typeof honeypot === 'string' && honeypot.trim() !== '') {
    return { status: 'sent', name: input.name.trim(), email: input.email.trim() };
  }

  const result = validateContact(input);
  if (!result.ok) return { status: 'invalid', errors: result.errors };

  if (!rateLimit(await clientIp()).allowed) {
    return { status: 'failed', reason: 'rate-limited' };
  }

  try {
    await getMailer().send(result.data);
  } catch (error) {
    console.error('[contact] Sending failed:', error);
    return { status: 'failed', reason: 'error' };
  }

  return { status: 'sent', name: result.data.name, email: result.data.email };
}
