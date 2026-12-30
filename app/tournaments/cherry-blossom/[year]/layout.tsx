import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { generateSEOMetadata } from '@/app/utils/seo';
import { getTournamentByYear } from '@/data/cherry-blossom-tournaments';

type YearParams = { params: { year: string } };

// 2023 has a page but no entry in the tournament data.
const isKnownYear = (year: string) => year === '2023' || Boolean(getTournamentByYear(Number(year)));

export async function generateMetadata({ params: { year } }: YearParams): Promise<Metadata> {
  // Otherwise every made-up year is a real, indexable page.
  if (!isKnownYear(year)) notFound();

  return generateSEOMetadata({
    title: `${year} Cherry Blossom Rugby Tournament`,
    description: `Cherry Blossom Rugby Tournament ${year}, hosted by Washington Rugby Football Club. View teams, results, brackets, and tournament details.`,
    path: `/tournaments/cherry-blossom/${year}`,
  });
}

export default function CherryBlossomYearLayout({ children, params }: YearParams & { children: React.ReactNode }) {
  if (!isKnownYear(params.year)) notFound();
  return children;
}
