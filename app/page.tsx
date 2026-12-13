import type { Metadata } from 'next'

import { CardPlayground } from '@/components/card-playground'
import { SITE_URL } from '@/lib/site'

export const metadata: Metadata = { title: 'GitHub Profile Card · KITS' }

// Tells search engines what the page is: a free web app that makes GitHub profile cards.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'KITS GitHub Profile Card',
  url: SITE_URL,
  description: 'A GitHub profile card you can drop into any README, with a playground to design it.',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Any',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
}

export default function Page() {
  return (
    <main className='mx-auto flex max-w-6xl flex-col gap-10 p-2 pt-1 pb-6 sm:p-6 sm:pt-4 sm:pb-12'>
      <script
        type='application/ld+json'
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <h1 className='sr-only'>GitHub Profile Card</h1>
      <CardPlayground />
    </main>
  )
}
