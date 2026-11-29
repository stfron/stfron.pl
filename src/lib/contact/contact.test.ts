import { describe, expect, it } from 'vitest';
import { getMailer, MailerNotConfiguredError } from './mailer';
import { createRateLimiter } from './rate-limit';
import { readContactForm, validateContact, type ContactInput } from './schema';

const valid: ContactInput = {
  name: 'Anna',
  company: '',
  email: 'anna@firma.pl',
  phone: '+48 600 100 200',
  message: 'Mamy proces w Excelu.',
  consent: true,
};

describe('validateContact', () => {
  it('accepts a valid message', () => {
    expect(validateContact(valid)).toMatchObject({ ok: true, data: { name: 'Anna' } });
  });

  it('returns Polish messages for empty required fields', () => {
    const result = validateContact({
      name: ' ',
      email: '',
      phone: '',
      message: '',
      consent: false as true,
    });
    expect(result).toEqual({
      ok: false,
      errors: {
        name: 'Podaj imię.',
        email: 'Podaj adres e-mail.',
        phone: 'Podaj numer telefonu.',
        message: 'Napisz kilka słów o swojej sprawie.',
        consent: 'Zaakceptuj politykę prywatności, żeby wysłać wiadomość.',
      },
    });
  });

  it('rejects malformed e-mail and phone', () => {
    const result = validateContact({ ...valid, email: 'anna@', phone: '12ab' });
    expect(result).toEqual({
      ok: false,
      errors: {
        email: 'Ten adres e-mail wygląda na niepoprawny.',
        phone: 'Ten numer wygląda na niepoprawny.',
      },
    });
  });

  it('accepts common phone formats', () => {
    for (const phone of ['600100200', '+48 600-100-200', '(22) 123 45 67']) {
      expect(validateContact({ ...valid, phone }).ok).toBe(true);
    }
  });
});

describe('readContactForm', () => {
  it('maps the checkbox and ignores extra fields', () => {
    const form = new FormData();
    form.set('name', 'Jan');
    form.set('consent', 'on');
    form.set('website', 'spam');
    expect(readContactForm(form)).toMatchObject({ name: 'Jan', consent: true, email: '' });
  });
});

describe('createRateLimiter', () => {
  it('allows `limit` hits per window per key', () => {
    const check = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect(check('ip', 0).allowed).toBe(true);
    expect(check('ip', 1).allowed).toBe(true);
    expect(check('ip', 2)).toEqual({ allowed: false, retryAfterMs: 998 });
    expect(check('other', 2).allowed).toBe(true);
    expect(check('ip', 1000).allowed).toBe(true);
  });
});

describe('getMailer', () => {
  it('logs in development by default', async () => {
    await expect(getMailer({ NODE_ENV: 'development' }).send(valid as never)).resolves.toBe(
      undefined,
    );
  });

  it('refuses to fake delivery in production without configuration', async () => {
    await expect(getMailer({ NODE_ENV: 'production' }).send(valid as never)).rejects.toBeInstanceOf(
      MailerNotConfiguredError,
    );
  });
});
