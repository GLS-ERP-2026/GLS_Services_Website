import { useState, type FormEvent } from 'react';
import { contactInfo } from '../data/contact';

/**
 * Sends a form through the visitor's own email app: checks the required
 * fields, then opens a new email to GLS with every answer filled in. The site
 * is static and has no server to send mail, so the visitor presses Send
 * themselves. To move to a form service, replace the body of handleSubmit.
 *
 * Each field's `data-label` is its heading in the email; fields without one,
 * and fields left empty, are skipped.
 */
export function useMailForm(buildSubject: (data: FormData) => string, footer = '') {
  const [message, setMessage] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const lines = Array.from(form.querySelectorAll<HTMLInputElement>('[data-label]'))
      .map((field) => [field.dataset.label, String(data.get(field.name) ?? '').trim().replace(/\r?\n/g, '\r\n')])
      .filter(([, value]) => value)
      .map(([label, value]) => `${label}: ${value}`);
    const body = [...lines, ...(footer ? ['', footer] : [])].join('\r\n');

    window.location.href = `mailto:${contactInfo.emails[0]}?subject=${encodeURIComponent(
      buildSubject(data),
    )}&body=${encodeURIComponent(body)}`;
    // The form keeps its contents, in case no email app opens.
    setMessage(
      `Your email app should now be open with your details filled in. Press Send there to reach us. If nothing opened, please email ${contactInfo.emails[0]} or call ${contactInfo.phone}.`,
    );
  }

  return { message, handleSubmit };
}
