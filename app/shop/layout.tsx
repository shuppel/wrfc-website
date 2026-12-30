import { Metadata } from 'next';
import { generateSEOMetadata } from '../utils/seo';

export const metadata: Metadata = generateSEOMetadata({
  title: 'Team Shop',
  description: 'Buy Washington Rugby Football Club kit and supporter gear from the official O\'Neills team store.',
  path: '/shop',
});

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return children;
}
