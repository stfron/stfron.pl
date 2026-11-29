'use client';

import Link from 'next/link';
import { useActionState, useEffect, useRef, useState } from 'react';
import { sendContactMessage, type ContactState } from '@/app/kontakt/actions';
import { getDictionary } from '@/i18n';
import {
  FIELD_ORDER,
  HONEYPOT_FIELD,
  readContactForm,
  validateContact,
  type ContactField,
  type FieldErrors,
} from '@/lib/contact/schema';
import buttons from '../ui/buttons.module.css';
import styles from './ContactForm.module.css';

const INITIAL: ContactState = { status: 'idle' };

function focusFirstError(form: HTMLFormElement | null, errors: FieldErrors) {
  const first = FIELD_ORDER.find((f) => errors[f]);
  if (first) form?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
}

/**
 * Contact form. Validates in the browser with the same schema as the server
 * action, focuses the first invalid field and swaps into a confirmation after
 * sending. Works without JavaScript too (plain form POST to the action).
 */
export function ContactForm() {
  const t = getDictionary().contact;
  const [state, action, pending] = useActionState(sendContactMessage, INITIAL);
  const [clientErrors, setClientErrors] = useState<FieldErrors | null>(null);
  const [formKey, setFormKey] = useState(0);
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLDivElement>(null);
  const [dismissedState, setDismissedState] = useState<ContactState | null>(null);

  const serverErrors = state.status === 'invalid' ? state.errors : {};
  const errors: FieldErrors = clientErrors ?? serverErrors;
  const sent = state.status === 'sent' && dismissedState !== state;

  // Focus the first invalid field after a server-side validation error.
  useEffect(() => {
    if (state.status === 'invalid') focusFirstError(formRef.current, state.errors);
  }, [state]);

  useEffect(() => {
    if (sent) confirmationRef.current?.focus();
  }, [sent]);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    const result = validateContact(readContactForm(new FormData(event.currentTarget)));
    if (!result.ok) {
      event.preventDefault();
      setClientErrors(result.errors);
      focusFirstError(formRef.current, result.errors);
    } else {
      setClientErrors(null);
    }
  }

  if (sent) {
    return (
      <div ref={confirmationRef} tabIndex={-1} className={`${styles.card} ${styles.sent}`}>
        <p className={styles.sentTitle}>{t.sentTitle}</p>
        <p className={styles.sentLine}>{t.sentThanks.replace('{name}', state.name)}</p>
        <p className={styles.sentMuted}>{t.sentReply.replace('{email}', state.email)}</p>
        <button
          type="button"
          className={styles.again}
          onClick={() => {
            setDismissedState(state);
            setClientErrors(null);
            setFormKey((k) => k + 1);
          }}
        >
          {t.sendAnother}
        </button>
      </div>
    );
  }

  const describedBy = (field: ContactField) => (errors[field] ? `blad-${field}` : undefined);
  const invalid = (field: ContactField) => (errors[field] ? true : undefined);
  const error = (field: ContactField) =>
    errors[field] ? (
      <span id={`blad-${field}`} className={styles.error}>
        {errors[field]}
      </span>
    ) : null;

  const textField = (
    field: Exclude<ContactField, 'message' | 'consent'>,
    type: string,
    autoComplete: string,
    required = true,
  ) => (
    <div className={styles.field}>
      <label htmlFor={`pole-${field}`} className={styles.label}>
        {t.fields[field]}{' '}
        {required ? (
          <span aria-hidden="true" className={styles.req}>
            *
          </span>
        ) : (
          <span className={styles.optional}>{t.optional}</span>
        )}
      </label>
      <input
        id={`pole-${field}`}
        name={field}
        type={type}
        autoComplete={autoComplete}
        required={required}
        aria-invalid={invalid(field)}
        aria-describedby={describedBy(field)}
        className={styles.input}
      />
      {error(field)}
    </div>
  );

  return (
    <form
      key={formKey}
      ref={formRef}
      action={action}
      onSubmit={onSubmit}
      noValidate
      aria-label={t.formLabel}
      className={styles.card}
    >
      <div className={styles.row}>
        {textField('name', 'text', 'given-name')}
        {textField('company', 'text', 'organization', false)}
      </div>
      <div className={styles.row}>
        {textField('email', 'email', 'email')}
        {textField('phone', 'tel', 'tel')}
      </div>

      <div className={styles.field}>
        <label htmlFor="pole-message" className={styles.label}>
          {t.fields.message}{' '}
          <span aria-hidden="true" className={styles.req}>
            *
          </span>
        </label>
        <textarea
          id="pole-message"
          name="message"
          rows={6}
          required
          placeholder={t.messagePlaceholder}
          aria-invalid={invalid('message')}
          aria-describedby={describedBy('message')}
          className={styles.input}
        />
        {error('message')}
      </div>

      {/* Honeypot: hidden from people and assistive tech, filled in by bots. */}
      <div className={styles.honeypot} aria-hidden="true">
        <label htmlFor={`pole-${HONEYPOT_FIELD}`}>{t.honeypot}</label>
        <input
          id={`pole-${HONEYPOT_FIELD}`}
          name={HONEYPOT_FIELD}
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div className={styles.field}>
        <div className={styles.consent}>
          <input
            id="pole-consent"
            name="consent"
            type="checkbox"
            required
            aria-invalid={invalid('consent')}
            aria-describedby={describedBy('consent')}
            className={styles.checkbox}
          />
          <label htmlFor="pole-consent">
            {t.consentBefore}
            <Link href="/polityka-prywatnosci" className={styles.link}>
              {t.consentLink}
            </Link>
            {t.consentAfter}{' '}
            <span aria-hidden="true" className={styles.req}>
              *
            </span>
          </label>
        </div>
        {error('consent')}
      </div>

      {state.status === 'failed' ? (
        <p role="alert" className={styles.failed}>
          {state.reason === 'rate-limited' ? t.rateLimited : t.failed}
        </p>
      ) : null}

      <div className={styles.submitRow}>
        <button type="submit" className={buttons.dark} disabled={pending}>
          {pending ? t.sending : t.submit}
        </button>
        <span className={styles.required}>
          <span aria-hidden="true" className={styles.req}>
            *
          </span>{' '}
          {t.required}
        </span>
      </div>
    </form>
  );
}
