'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SITE } from '@/data/site'
import Mark from './Mark'
import ThemeToggle from './ThemeToggle'

export default function Nav({ builds }: { builds: number }) {
  const pathname = usePathname()

  const links = [
    { href: '/work', label: `All ${builds}`, wide: false },
    { href: '/ledger', label: 'Ledger', wide: true },
    { href: '/profile', label: 'About', wide: false },
  ]

  return (
    <header className="sticky top-0 z-40 bg-[color-mix(in_oklab,var(--paper)_94%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 md:px-10">
        <Link href="/" className="ui group flex min-h-11 items-center gap-2.5 text-[1.125rem]">
          <Mark className="transition-transform duration-500 group-hover:rotate-45 motion-reduce:transition-none" />
          <span className="max-[359px]:sr-only">{SITE.name}</span>
        </Link>

        <nav aria-label="Site" className="flex items-center gap-4 sm:gap-6">
          {links.map((l) => {
            const active = pathname.startsWith(l.href)
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`ui min-h-11 items-center text-[1.0625rem] underline-offset-[6px] hover:underline ${
                  l.wide ? 'hidden sm:flex' : 'flex'
                } ${active ? 'underline decoration-[var(--brass)] decoration-[3px]' : ''}`}
              >
                {l.label}
              </Link>
            )
          })}

          <ThemeToggle />

          <a
            href={`mailto:${SITE.email}`}
            className="ui hidden h-10 items-center rounded-full bg-[var(--brass-deep)] px-5 text-[1rem] text-[var(--on-brass)] transition-opacity hover:opacity-90 md:flex"
          >
            Get in touch
          </a>
        </nav>
      </div>
    </header>
  )
}
