import { Metadata } from 'next';
import Link from 'next/link';
import JoinConversion from '@/components/feature/membership/JoinConversion';
import { generateSEOMetadata } from '@/app/utils/seo';

export const metadata: Metadata = {
  ...generateSEOMetadata({
    title: 'Thanks for Getting in Touch',
    description: 'We have your details and will be in touch before the next session.',
    path: '/membership/thanks',
  }),
  robots: { index: false },
};

export default function JoinThanksPage() {
  return (
    <div className="container mx-auto max-w-2xl px-4 py-16 text-center">
      <JoinConversion />
      <h1 className="mb-6 text-4xl font-bold">We&apos;ve got your details</h1>
      <p className="mb-8 text-lg text-gray-700 dark:text-gray-200">
        Someone from the club will be in touch before the next session with where and when to turn up. Bring trainers or
        cleats, shorts and water. You don&apos;t need to pay anything first.
      </p>
      <div className="flex flex-col justify-center gap-4 sm:flex-row">
        <a
          href="https://discord.gg/XPkXVEySsh"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-wrfc-red px-8 py-4 font-bold text-white hover:opacity-90"
        >
          Meet the team on Discord
        </a>
        <Link href="/faq" className="rounded-lg border border-gray-400 px-8 py-4 font-bold hover:bg-gray-100 dark:hover:bg-gray-800">
          Common questions
        </Link>
      </div>
    </div>
  );
}
