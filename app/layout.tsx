import type { Metadata } from 'next'
import { DM_Mono, Ojuju } from 'next/font/google'
import { SITE } from '@/data/site'
import './globals.css'

// One voice for the whole site, chosen because it has the marked letters that
// JÍBẸ́WÀ and Ewúro are spelled with. Only Latin is preloaded; the browser
// fetches the rest when a page uses it.
const ojuju = Ojuju({
  subsets: ['latin'],
  variable: '--font-ojuju',
  display: 'swap',
})

const dmMono = DM_Mono({
  subsets: ['latin'],
  variable: '--font-dm-mono',
  weight: '400',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name}, ${SITE.title}`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  alternates: { canonical: '/' },
  openGraph: {
    title: `${SITE.name}, ${SITE.title}`,
    description: SITE.description,
    type: 'website',
    siteName: SITE.name,
    locale: 'en_GB',
    url: SITE.url,
  },
  // The share card is app/opengraph-image.jpg; this makes it the large one.
  twitter: { card: 'summary_large_image' },
}

// Who this site is about, in the form a search engine reads. Every value is
// already printed somewhere on the page.
const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  jobTitle: SITE.role,
  description: SITE.description,
  url: SITE.url,
  email: `mailto:${SITE.email}`,
  address: { '@type': 'PostalAddress', addressCountry: 'GB' },
  sameAs: [SITE.github, SITE.linkedin].filter(Boolean),
}

// Set the theme before first paint so the page never flashes the wrong colours.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t)}}catch(e){}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${ojuju.variable} ${dmMono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
      </head>
      <body>
        <a
          href="#main"
          className="ui sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--brass-deep)] focus:px-4 focus:py-2 focus:text-[var(--on-brass)]"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}
