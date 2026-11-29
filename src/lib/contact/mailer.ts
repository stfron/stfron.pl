import type { ContactData } from './schema';

/**
 * Sends contact form messages. The e-mail provider is not chosen yet (see
 * TODO.md); until then CONTACT_DELIVERY=log writes messages to the server log.
 * In production without a configured delivery the form reports an error
 * instead of pretending the message was sent.
 */
export interface Mailer {
  send(message: ContactData): Promise<void>;
}

export class MailerNotConfiguredError extends Error {
  constructor() {
    super('Contact delivery is not configured (set CONTACT_DELIVERY).');
  }
}

const logMailer: Mailer = {
  async send(message) {
    console.info('[contact] New message (CONTACT_DELIVERY=log):', {
      to: process.env.CONTACT_TO_EMAIL,
      ...message,
    });
  },
};

export function getMailer(env: NodeJS.ProcessEnv = process.env): Mailer {
  const delivery = env.CONTACT_DELIVERY ?? (env.NODE_ENV === 'production' ? '' : 'log');
  switch (delivery) {
    case 'log':
      return logMailer;
    // TODO: add the chosen provider (e.g. Resend or SMTP) here.
    default:
      return {
        send: () => Promise.reject(new MailerNotConfiguredError()),
      };
  }
}
