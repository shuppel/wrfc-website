import { generateMetadata } from '../utils/seo';
import { Metadata } from 'next';

// Enhanced metadata with additional SEO properties
export const metadata: Metadata = {
  ...generateMetadata('contact'),
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    }
  },
  alternates: {
    canonical: 'https://washingtonrugby.org/contact',
    languages: {
      'en-US': 'https://washingtonrugby.org/contact',
    },
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <div itemScope itemType="https://schema.org/ContactPage">
        {children}
      </div>
    </>
  );
} 