import { NextRequest, NextResponse } from 'next/server';
import { ENTRY, GOOGLE_FORM_SUBMIT_URL, MOVING_HELP, POSITIONS } from '@/data/join-form';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

const fail = (message: string, status: number) => NextResponse.json({ ok: false, message }, { status });

export async function POST(request: NextRequest) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail('Something went wrong reading the form. Please try again.', 400);
  }

  const text = (name: string, max = 200) => {
    const value = form.get(name);
    return typeof value === 'string' ? value.trim().slice(0, max) : '';
  };
  const choices = (name: string, allowed: string[]) => allowed.filter(option => form.getAll(name).includes(option));

  // Hidden from people, so only bots fill it in. Look successful and drop it.
  if (text('website')) return NextResponse.json({ ok: true });

  const email = text('email');
  if (!text('firstName') || !text('lastName')) return fail('Please enter your first and last name.', 400);
  if (!EMAIL.test(email)) return fail('Please enter a valid email address.', 400);

  const answers = new URLSearchParams();
  const add = (entry: string, value: string) => value && answers.append(`entry.${entry}`, value);

  // The Google Form asks for the email twice: once itself, once as a question.
  answers.append('emailAddress', email);
  add(ENTRY.email, email);
  add(ENTRY.firstName, text('firstName'));
  add(ENTRY.lastName, text('lastName'));
  add(ENTRY.phone, text('phone'));
  add(ENTRY.experience, text('experience', 500));
  add(ENTRY.notes, text('notes', 3000));
  choices('positions', POSITIONS).forEach(option => add(ENTRY.positions, option));
  choices('movingHelp', MOVING_HELP).forEach(option => add(ENTRY.movingHelp, option));
  if (form.get('mailingList')) add(ENTRY.mailingList, 'Yes');

  const born = DATE.exec(text('dateOfBirth'));
  if (born) {
    add(`${ENTRY.dateOfBirth}_year`, born[1]);
    add(`${ENTRY.dateOfBirth}_month`, String(Number(born[2])));
    add(`${ENTRY.dateOfBirth}_day`, String(Number(born[3])));
  }

  try {
    const response = await fetch(GOOGLE_FORM_SUBMIT_URL, {
      method: 'POST',
      body: answers,
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });
    // Google answers 400 if it rejects any answer, and sends people to a
    // sign-in page if the form stops being public.
    if (!response.ok || !response.url.includes('/formResponse')) {
      throw new Error(`Google Forms answered ${response.status} at ${new URL(response.url).pathname}`);
    }
  } catch (error) {
    console.error('Join form was not saved:', error);
    return fail('Sorry, that did not go through.', 502);
  }

  return NextResponse.json({ ok: true });
}
