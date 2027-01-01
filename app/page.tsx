import Link from 'next/link'
import Image from 'next/image'
import { BreadcrumbJsonLd } from '../components/JsonLd'
import { generateMetadata, getStructuredData } from './utils/seo'
import JsonLd from '../components/JsonLd'
import EventFeed from '@/components/feature/promotion/EventFeed'
import NavAnchor from '@/components/layout/NavAnchor'
import { getCurrentTournament } from '@/data/cherry-blossom-tournaments'
import { PAY_DUES_URL, type NavItem } from '@/data/navigation'

const JOIN_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSfrwiFB_oUzIvE8UHwtv9lz9JAACoPjDpWJ2LCo4xq_P01Atg/viewform'

const WEEK = [
  { day: 'Tue', what: 'Practice' },
  { day: 'Thu', what: 'Practice' },
  { day: 'Sat', what: 'Match day' },
]

const STORIES = [
  {
    title: 'Newcomers and natives, since 1963',
    body: 'Started in 1963 when diplomats posted to DC and locals who wanted a club found each other. Still that mix, which is why walking in knowing nobody is normal here.',
    image: '/assets/pictures/2025_irish_ruck.jpg',
    alt: 'Washington players competing at a ruck',
  },
  {
    title: 'We owe the city something',
    body: 'WRFC started Washington DC Youth Rugby in 2004. It now reaches 100+ kids a year, free, in schools and neighborhoods across all four quadrants, coached by our players.',
    image: '/assets/pictures/huddle_2025_irish.jpg',
    alt: 'The Washington squad in a huddle',
  },
  {
    title: 'Day jobs, then boots on',
    body: 'Almost everyone here works full time. Practice Tuesdays and Thursdays, matches Saturdays, and a social side that is a good part of why people come back.',
    image: '/assets/pictures/2025_irish_lami.jpg',
    alt: 'A Washington player looking to pass',
  },
]

const QUICK_LINKS: NavItem[] = [
  { label: 'New to rugby in DC?', href: '/dc-rugby' },
  { label: 'Fixtures and results', href: '/schedule/game' },
  { label: 'Players', href: '/teams/players' },
  { label: 'Club history', href: '/about/history' },
  { label: 'Donate', href: '/donate' },
]

// Generate metadata for the home page
export const metadata = generateMetadata('home');

export default function Home() {
  const tournament = getCurrentTournament()

  // Additional structured data specific to the home page
  const structuredData = getStructuredData('home', {
    '@type': 'SportsOrganization',
    foundingDate: '1963',
    sport: {
      '@type': 'Sport',
      name: 'Rugby',
      description: 'Rugby Union Football'
    },
    location: {
      '@type': 'Place',
      name: 'Washington, DC',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Washington',
        addressRegion: 'DC',
        addressCountry: 'US'
      }
    }
  });

  return (
    <div className="flex flex-col w-full">
      {/* Structured Data */}
      <BreadcrumbJsonLd 
        items={[
          { name: 'Home', item: '/' }
        ]} 
      />
      <JsonLd type="Organization" data={structuredData} />
      
      {/* Hero */}
      <section className="bg-wrfc-blue text-white">
        <div className="lg:grid lg:grid-cols-2">
          <div className="flex flex-col justify-center px-5 pb-6 pt-4 lg:py-16 lg:pl-[max(1.25rem,calc((100vw-1400px)/2))]">
            <h1 className="font-heading text-[25vw] font-extrabold leading-[.86] sm:text-[8.5rem] md:text-[10rem] lg:text-[clamp(7rem,12.5vw,13rem)]">
              Washington Rugby
            </h1>
            <p className="mt-3 font-heading text-[2.6rem] font-extrabold leading-none md:text-6xl lg:mt-6">Honor. Family. Rugby.</p>
            <p className="mt-2 max-w-md text-lg font-medium leading-snug md:text-2xl">D1/D3 rugby. Capitol Region based, originated in the heart of DC.</p>
          </div>
          <div className="jersey-stripes lg:hidden" aria-hidden="true" />
          <div className="relative h-[15rem] sm:h-[26rem] lg:h-[min(44rem,calc(100vh-13rem))]">
            <Image
              src="/assets/pictures/2025_irish_zach.jpg"
              alt="A Washington player driving through two tacklers"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[52%_40%]"
              priority
            />
          </div>
        </div>
        <div className="grid grid-cols-[3fr_2fr] font-heading text-3xl font-extrabold md:grid-cols-2 md:text-4xl">
          <a
            href="#join"
            className="flex min-h-[4.5rem] items-center justify-center bg-wrfc-red px-2 text-center hover:bg-wrfc-navy focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white"
          >
            Come to a practice
          </a>
          <a
            href={PAY_DUES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[4.5rem] items-center justify-center bg-white px-2 text-center text-wrfc-blue hover:bg-wrfc-navy hover:text-white focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-wrfc-blue"
          >
            Pay dues
          </a>
        </div>
        <div className="container mx-auto grid gap-10 px-5 py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div>
            <h2 className="font-heading text-5xl font-extrabold leading-[.9] md:text-7xl">
              DC&apos;s oldest rugby club. New players welcome.
            </h2>
            <p className="mt-5 max-w-xl text-lg md:text-xl">
              Washington Rugby Football Club was founded in Washington, DC in 1963. We run D1, D3 and social sides, so everyone who commits gets a game. No experience needed.
            </p>
          </div>
          <EventFeed renderedAt={new Date().toISOString()} />
        </div>
      </section>

      {/* The week */}
      <div className="jersey-stripes" aria-hidden="true" />
      <section aria-label="The week" className="bg-white text-wrfc-navy">
        <dl className="container mx-auto grid grid-cols-3 gap-3 px-5 py-8 lg:py-12">
          {WEEK.map(({ day, what }) => (
            <div key={day}>
              <dt className="font-heading text-7xl font-extrabold leading-[.9] text-wrfc-red md:text-9xl">{day}</dt>
              <dd className="text-lg font-medium md:text-2xl">{what}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Cherry Blossom */}
      <div className="jersey-stripes jersey-stripes-blossom" aria-hidden="true" />
      <section className="bg-white text-wrfc-navy">
        <Link
          href="/tournaments/cherry-blossom"
          className="group container mx-auto block px-5 py-12 focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-wrfc-blue lg:py-20"
        >
          <span className="block font-heading text-8xl font-extrabold leading-[.86] text-wrfc-red md:text-[11rem]">
            {tournament.date}
          </span>
          <h2 className="mt-2 font-heading text-5xl font-extrabold leading-[.9] md:text-7xl">Cherry Blossom is back</h2>
          <p className="mt-4 max-w-xl text-lg md:text-xl">
            Our {tournament.edition}th annual tournament.{' '}
            {tournament.datePending ? 'The exact date and venue are still being set. ' : ''}
            <span className="font-semibold underline underline-offset-4 group-hover:text-wrfc-red">See what we know so far</span>
          </p>
        </Link>
      </section>

      {/* The club */}
      <section className="bg-wrfc-blue text-white">
        <div className="container mx-auto grid gap-12 px-5 py-14 md:grid-cols-3 md:gap-8 lg:py-20">
          {STORIES.map(({ title, body, image, alt }) => (
            <article key={title}>
              <div className="relative aspect-[4/3]">
                <Image src={image} alt={alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <h3 className="mt-5 font-heading text-4xl font-extrabold leading-[.95] md:text-4xl">{title}</h3>
              <p className="mt-2">{body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Quick links */}
      <nav aria-label="More from the club" className="bg-wrfc-blue text-white">
        <ul className="container mx-auto px-5 pb-14">
          {QUICK_LINKS.map((item) => (
            <li key={item.href} className="border-t-2 border-white/30">
              <NavAnchor item={item} className="flex min-h-[3.75rem] items-center font-sans text-xl font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-white" />
            </li>
          ))}
        </ul>
      </nav>

      {/* Join */}
      <div className="jersey-stripes" aria-hidden="true" />
      <section id="join" className="scroll-mt-20 bg-white text-wrfc-navy">
        <div className="container mx-auto px-5 py-14 lg:py-20">
          <h2 className="font-heading text-6xl font-extrabold leading-[.9] md:text-8xl">Come to a practice</h2>
          <p className="mb-8 mt-4 max-w-2xl text-lg md:text-xl">
            Plenty of our players had never touched a rugby ball before their first WRFC practice. Others have played
            internationally. Turning up knowing nobody is the ordinary way to join. Fill in the form and someone will be
            in touch before the next session.
          </p>
          <iframe
            src={`${JOIN_FORM_URL}?embedded=true`}
            className="h-[600px] w-full max-w-4xl bg-white md:h-[800px] lg:h-[1000px]"
            loading="lazy"
            title="WRFC Membership Form"
          >
            Loading…
          </iframe>
          <p className="mt-4 text-base md:text-base">
            Having trouble viewing the form?{' '}
            <a href={JOIN_FORM_URL} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
              Open it in a new tab
            </a>
          </p>
        </div>
      </section>
    </div>
  )
}
