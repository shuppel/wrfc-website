import Link from 'next/link'
import type { TournamentYear } from '@/data/cherry-blossom-tournaments'
import { getHistoricalTournaments } from '@/data/cherry-blossom-tournaments'

const CBT_EMAIL = 'cbt-chair@washingtonrugby.org'

/**
 * Save-the-date page for an edition whose registration isn't open. Everything
 * comes from /data/cherry-blossom-tournaments.ts; once `registrationOpen` is
 * true the full tournament page takes over.
 */
export default function CherryBlossomStub({ tournament }: { tournament: TournamentYear }) {
  const { year, edition, date, datePending, location, divisions, feesConfirmed, registrationOpens } = tournament
  const winners = getHistoricalTournaments().filter((t) => t.champions?.length)
  const mailto = `mailto:${CBT_EMAIL}?subject=${encodeURIComponent(`Cherry Blossom ${year}: tell me when entry opens`)}`

  return (
    <div className="bg-white text-wrfc-navy">
      <div className="jersey-stripes jersey-stripes-blossom" aria-hidden="true" />
      <section className="container mx-auto grid gap-10 px-5 py-10 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <div>
          <h1 className="font-heading text-[23vw] font-extrabold leading-[.86] text-wrfc-red sm:text-9xl lg:text-[10rem]">
            Cherry Blossom {year}
          </h1>
          <p className="mt-5 max-w-lg text-xl md:text-2xl">
            The {edition}th annual tournament, hosted by Washington Rugby since 1968. Details are still being set.
          </p>
        </div>

        <div className="lg:pt-4">
          <dl>
            <Fact label="When">
              {date}
              {datePending && <Pending>Exact date to be confirmed</Pending>}
            </Fact>
            <Fact label="Where">
              {location.address}
              <Pending>{location.name}</Pending>
            </Fact>
            <Fact label="Brackets">
              <ul>
                {divisions.map((division) => (
                  <li key={division.name} className="mb-2 last:mb-0">
                    {division.name}
                    <Pending>{division.description}</Pending>
                  </li>
                ))}
              </ul>
            </Fact>
            <Fact label="Entry">
              Not open yet
              <Pending>
                {registrationOpens ? `Opens ${registrationOpens}. ` : ''}
                {feesConfirmed === false ? 'Fees to be announced' : ''}
              </Pending>
            </Fact>
          </dl>
        </div>
      </section>

      <a
        href={mailto}
        className="flex min-h-[3.75rem] items-center justify-center bg-wrfc-red px-5 text-center font-heading text-3xl font-extrabold text-white hover:bg-wrfc-navy focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-white"
      >
        Email us to hear when entry opens
      </a>
      <p className="px-5 py-4 text-center text-base md:text-base">{CBT_EMAIL}</p>

      <div className="jersey-stripes jersey-stripes-blossom" aria-hidden="true" />
      <section className="bg-wrfc-blue text-white">
        <div className="container mx-auto px-5 py-14 lg:py-20">
          <h2 className="font-heading text-6xl font-extrabold leading-[.9] md:text-7xl">Past winners</h2>
          <ul className="mt-6">
            {winners.map((edition) =>
              edition.champions?.map((champion) => (
                <li key={`${edition.year}-${champion.division}`} className="border-t-2 border-white/30">
                  <Link href={`/tournaments/cherry-blossom/${edition.year}`} className="flex items-center gap-6 py-5 hover:underline">
                    <span className="font-heading text-6xl font-extrabold leading-none">{edition.year}</span>
                    <span>
                      <span className="block text-xl font-semibold">{champion.team}</span>
                      <span className="block text-wrfc-blue-50">
                        {champion.division}
                        {champion.runnerUp ? `, over ${champion.runnerUp}` : ''}
                      </span>
                    </span>
                  </Link>
                </li>
              ))
            )}
          </ul>
        </div>
      </section>
    </div>
  )
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-4 border-t-2 border-wrfc-navy/20 py-4 text-lg md:text-xl">
      <dt>{label}</dt>
      <dd className="font-semibold">{children}</dd>
    </div>
  )
}

function Pending({ children }: { children: React.ReactNode }) {
  return <span className="block text-base font-normal">{children}</span>
}
