import { MetadataRoute } from 'next'
import { getAllAlumniSlugs } from '@/data/alumni'
import { getAllBlogSlugs } from '@/data/blog'
import { cherryBlossomTournaments } from '@/data/cherry-blossom-tournaments'
import { pastPlayers, squadPlayers } from '@/data/roster'

const BASE_URL = 'https://washingtonrugby.org'

// No lastModified, changeFrequency or priority: Google ignores the last two,
// and stamping every page with the build date teaches it to ignore the first.
const PAGES = [
  '',
  '/dc-rugby',
  '/faq',
  '/membership',
  '/about',
  '/about/history',
  '/about/championships',
  '/about/hall-of-fame',
  '/about/hall-of-fame/us-eagles',
  '/about/international-players',
  '/schedule',
  '/schedule/practice',
  '/schedule/game',
  '/schedule/events',
  '/tournaments',
  '/teams',
  '/teams/coaches',
  '/teams/players',
  '/executive-committee',
  '/alumni',
  '/alumni/spotlights',
  '/blog',
  '/media',
  '/media/film',
  '/media/social',
  '/sponsors',
  '/donate',
  '/shop',
  '/contact',
  '/local',
  '/local/capitol-hill',
  '/local/georgetown',
  '/privacy',
  '/terms',
]

export default function sitemap(): MetadataRoute.Sitemap {
  // 2023 has a page but no entry in the tournament data.
  const tournamentYears = [...cherryBlossomTournaments.map(t => t.year), 2023]

  return [
    ...PAGES,
    ...tournamentYears.map(year => `/tournaments/cherry-blossom/${year}`),
    ...getAllBlogSlugs().map(slug => `/blog/${slug}`),
    ...getAllAlumniSlugs().map(slug => `/alumni/spotlights/${slug}`),
    ...[...squadPlayers, ...pastPlayers].map(player => `/teams/players/${player.slug}`),
  ].map(path => ({ url: `${BASE_URL}${path}` }))
}
