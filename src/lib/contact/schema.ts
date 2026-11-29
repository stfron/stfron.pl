import { z } from 'zod';

/** Shared by the form (client) and the server action. Messages are Polish UI copy. */
export const contactSchema = z.object({
  name: z.string().trim().min(1, 'Podaj imię.').max(100, 'Imię jest za długie.'),
  company: z.string().trim().max(150, 'Nazwa firmy jest za długa.').optional().default(''),
  email: z
    .string()
    .trim()
    .min(1, 'Podaj adres e-mail.')
    .max(200, 'Ten adres e-mail wygląda na niepoprawny.')
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Ten adres e-mail wygląda na niepoprawny.'),
  phone: z
    .string()
    .trim()
    .min(1, 'Podaj numer telefonu.')
    .regex(/^\+?[0-9 ()-]{7,20}$/, 'Ten numer wygląda na niepoprawny.')
    .refine((v) => v.replace(/\D/g, '').length >= 7, 'Ten numer wygląda na niepoprawny.'),
  message: z
    .string()
    .trim()
    .min(1, 'Napisz kilka słów o swojej sprawie.')
    .max(5000, 'Wiadomość jest za długa (maks. 5000 znaków).'),
  consent: z.literal(true, 'Zaakceptuj politykę prywatności, żeby wysłać wiadomość.'),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactData = z.output<typeof contactSchema>;
export type ContactField = keyof ContactInput;

/** Order in which fields appear (focus goes to the first invalid one). */
export const FIELD_ORDER: readonly ContactField[] = [
  'name',
  'company',
  'email',
  'phone',
  'message',
  'consent',
];

export type FieldErrors = Partial<Record<ContactField, string>>;

/** Reads the form fields, ignoring anything else (e.g. the honeypot). */
export function readContactForm(form: FormData): ContactInput {
  const text = (key: string) => {
    const value = form.get(key);
    return typeof value === 'string' ? value : '';
  };
  return {
    name: text('name'),
    company: text('company'),
    email: text('email'),
    phone: text('phone'),
    message: text('message'),
    consent: (form.get('consent') === 'on') as true,
  };
}

export function validateContact(
  input: ContactInput,
): { ok: true; data: ContactData } | { ok: false; errors: FieldErrors } {
  const result = contactSchema.safeParse(input);
  if (result.success) return { ok: true, data: result.data };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField;
    errors[field] ??= issue.message;
  }
  return { ok: false, errors };
}

/** Name of the hidden honeypot field. Bots fill it, people never see it. */
export const HONEYPOT_FIELD = 'website';
