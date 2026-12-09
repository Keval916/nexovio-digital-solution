import type { Metadata } from 'next';
import AgencyPartnership from '@/src/views/AgencyPartnership';
import { SITE_URL, generatePageMetadata, BRAND_LOGO_SQUARE } from '@/src/lib/seo';

export const metadata: Metadata = generatePageMetadata({
  title: 'White-Label Web Development Partner | Scale Delivery | Nexovio',
  description:
    'Hire Nexovio as your white-label web development partner to build your agency\'s active client projects—custom Next.js web apps, mobile apps, UI/UX, and AI under NDA.',
  keywords: [
    'white-label web development partner',
    'white-label software development',
    'agency development partner',
    'outsourced web development team',
    'white-label development services',
    'white-label mobile app development',
    'white-label UI/UX design',
    'white-label AI development',
  ],
  path: '/agency-partnership',
  ogImage: '/images/agency-partnership/agency-global-delivery-workflow.jpg',
});

const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/agency-partnership#service`,
      name: 'White-Label Web Development & Engineering for Agencies',
      serviceType:
        'White-label web development, custom software development, mobile app development, UI/UX design, and technical execution hired by client-facing agencies',
      url: `${SITE_URL}/agency-partnership`,
      description:
        'Agencies hire Nexovio Digital Solutions as their confidential in-house white-label engineering team to build and deliver active client projects.',
      provider: {
        '@id': `${SITE_URL}/#organization`,
        '@type': 'Organization',
        name: 'Nexovio Digital Solutions',
        url: SITE_URL,
        logo: `${SITE_URL}${BRAND_LOGO_SQUARE}`,
      },
      areaServed: [
        { '@type': 'Country', name: 'United States' },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'United Kingdom' },
        { '@type': 'Country', name: 'Australia' },
        { '@type': 'Country', name: 'United Arab Emirates' },
        { '@type': 'Country', name: 'India' },
        { '@type': 'Place', name: 'Europe' },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${SITE_URL}/agency-partnership#breadcrumb`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Agency Partnership',
          item: `${SITE_URL}/agency-partnership`,
        },
      ],
    },
  ],
};

export default function AgencyPartnershipPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <AgencyPartnership />
    </>
  );
}
