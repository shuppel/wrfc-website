'use client';

import { FormEvent, ReactNode, useState } from 'react';
import { GOOGLE_FORM_URL, MOVING_HELP, POSITIONS } from '@/data/join-form';
import { JOIN_SENT_KEY } from './JoinConversion';

const fieldClass =
  'mt-1 w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-base text-gray-900 outline-none focus:ring-2 focus:ring-wrfc-navy dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:focus:ring-white';
const labelClass = 'block font-semibold text-gray-900 dark:text-white';

export default function JoinForm() {
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    setError('');

    try {
      const response = await fetch('/api/join', { method: 'POST', body: new FormData(event.currentTarget) });
      const result: { ok: boolean; message?: string } = await response.json();
      if (!result.ok) throw new Error(result.message);
    } catch (problem) {
      const known = problem instanceof Error && !(problem instanceof TypeError) && !(problem instanceof SyntaxError);
      setError((known && problem.message) || 'Sorry, that did not go through.');
      setSending(false);
      return;
    }

    try {
      sessionStorage.setItem(JOIN_SENT_KEY, '1');
    } catch {
      // Private browsing can block storage. The ad just goes uncounted.
    }
    window.location.assign('/membership/thanks');
  }

  return (
    <form
      onSubmit={submit}
      className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-lg dark:border-gray-700 dark:bg-gray-800 md:p-8"
    >
      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="First name" name="firstName" autoComplete="given-name" required />
        <Field label="Last name" name="lastName" autoComplete="family-name" required />
      </div>
      <Field label="Email" name="email" type="email" autoComplete="email" required />
      <Field label="Phone (optional)" name="phone" type="tel" autoComplete="tel" />
      <Field label="Any rugby experience? (optional)" name="experience" hint="None is fine. Plenty of us started here." />

      <details className="rounded-lg border border-gray-200 p-4 dark:border-gray-700">
        <summary className="cursor-pointer font-semibold text-gray-900 dark:text-white">Tell us more (optional)</summary>
        <div className="mt-6 space-y-6">
          <Field label="Date of birth" name="dateOfBirth" type="date" autoComplete="bday" />
          <Choices legend="Positions you play" name="positions" options={POSITIONS} />
          <Choices legend="Need help moving to DC?" name="movingHelp" options={MOVING_HELP} />
          <div>
            <label htmlFor="notes" className={labelClass}>
              Anything else we should know?
            </label>
            <textarea id="notes" name="notes" rows={4} maxLength={3000} className={fieldClass} />
          </div>
        </div>
      </details>

      <Check name="mailingList" value="Yes">
        Email me about practices and games
      </Check>

      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {error && (
        <p role="alert" className="rounded-lg border border-red-300 bg-red-50 p-4 text-red-800 dark:bg-red-950 dark:text-red-100">
          {error} You can also use{' '}
          <a href={GOOGLE_FORM_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
            our Google Form
          </a>{' '}
          or email{' '}
          <a href="mailto:welcome@washingtonrugby.org" className="font-semibold underline">
            welcome@washingtonrugby.org
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={sending}
        className="w-full rounded-lg bg-wrfc-red px-8 py-4 text-lg font-bold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {sending ? 'Sending…' : 'Send'}
      </button>
    </form>
  );
}

function Field({ label, name, hint, ...input }: { label: string; name: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={name} className={labelClass}>
        {label}
      </label>
      {hint && (
        <p id={`${name}-hint`} className="text-sm text-gray-600 dark:text-gray-300">
          {hint}
        </p>
      )}
      <input id={name} name={name} maxLength={200} aria-describedby={hint && `${name}-hint`} className={fieldClass} {...input} />
    </div>
  );
}

function Choices({ legend, name, options }: { legend: string; name: string; options: string[] }) {
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <div className="mt-2 grid gap-x-6 sm:grid-cols-2">
        {options.map(option => (
          <Check key={option} name={name} value={option}>
            {option}
          </Check>
        ))}
      </div>
    </fieldset>
  );
}

function Check({ name, value, children }: { name: string; value: string; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center gap-3 py-2 text-gray-800 dark:text-gray-100">
      <input type="checkbox" name={name} value={value} className="h-5 w-5 shrink-0 accent-wrfc-red" />
      {children}
    </label>
  );
}
