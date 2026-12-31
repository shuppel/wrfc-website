/**
 * Site structure: four sections plus a short utility list. The header, mobile
 * menu and footer all read from here, so a page only needs adding once.
 */
export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavSection {
  label: string;
  href: string;
  /** One line shown under the section in the mobile menu. */
  summary: string;
  items: NavItem[];
}

export const navSections: NavSection[] = [
  {
    label: 'Play',
    href: '/membership',
    summary: 'New here, practice, membership',
    items: [
      { label: 'Join the club', href: '/membership' },
      { label: 'Practice', href: '/schedule/practice' },
      { label: 'Common questions', href: '/faq' },
      { label: 'New to rugby in DC?', href: '/dc-rugby' },
      { label: 'Rugby near you', href: '/local' },
    ],
  },
  {
    label: 'Matches',
    href: '/schedule',
    summary: 'Fixtures, results, events, film',
    items: [
      { label: 'Fixtures and results', href: '/schedule/game' },
      { label: 'Events', href: '/schedule/events' },
      { label: 'Film room', href: '/media/film' },
    ],
  },
  {
    label: 'Cherry Blossom',
    href: '/tournaments/cherry-blossom',
    summary: '2027 tournament, past years',
    items: [
      { label: '2027 tournament', href: '/tournaments/cherry-blossom' },
      { label: 'Past tournaments', href: '/tournaments' },
    ],
  },
  {
    label: 'Club',
    href: '/about',
    summary: 'People, history, honors, news, sponsors',
    items: [
      { label: 'About WRFC', href: '/about' },
      { label: 'Players', href: '/teams/players' },
      { label: 'Coaches', href: '/teams/coaches' },
      { label: 'Executive committee', href: '/executive-committee' },
      { label: 'History', href: '/about/history' },
      { label: 'Championships', href: '/about/championships' },
      { label: 'Hall of Fame', href: '/about/hall-of-fame' },
      { label: 'Player commendations', href: '/about/international-players' },
      { label: 'Alumni', href: '/alumni' },
      { label: 'News', href: '/blog' },
      { label: 'Social media', href: '/media/social' },
      { label: 'Sponsors', href: '/sponsors' },
    ],
  },
];

export const PAY_DUES_URL = 'https://www.zeffy.com/en-US/ticketing/wrfc-player-dues';

export const payDues: NavItem = { label: 'Pay dues', href: PAY_DUES_URL, external: true };

export const utilityLinks: NavItem[] = [
  payDues,
  { label: 'Shop', href: '/shop' },
  { label: 'Donate', href: '/donate' },
  { label: 'Contact', href: '/contact' },
];
