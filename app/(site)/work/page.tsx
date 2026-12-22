import type { Metadata } from 'next'
import Link from 'next/link'
import { COUNTS, STATUS, getProject } from '@/data/projects'
import { SHELVES } from '@/data/shelves'
import { getWorld } from '@/data/worlds'

export const metadata: Metadata = {
  title: `All ${COUNTS.builds}`,
  description: `${COUNTS.builds} things Felix Ayeni has made, grouped by what they are for, each with how far it got.`,
  alternates: { canonical: '/work' },
}

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-5 md:px-10">
      <header className="flex flex-wrap items-end gap-x-16 gap-y-6 pt-10 md:pt-12">
        <h1 className="display text-[clamp(4.5rem,11.6vw,12.5rem)] leading-[0.92]">
          All {COUNTS.builds}
        </h1>
        <div className="ui max-w-[46ch] pb-2 text-[1.3125rem] leading-[1.42]">
          <p>
            Everything I’ve made, grouped by what it’s for. A coloured dot means it has a world on
            the dial.
          </p>
          <p>
            I’m open to a job or client work.{' '}
            <Link href="/profile#hire" className="font-extrabold underline underline-offset-[5px]">
              See what I’m looking for
            </Link>
          </p>
        </div>
      </header>

      {SHELVES.map((shelf) => (
        <section
          key={shelf.id}
          id={shelf.id}
          aria-labelledby={`${shelf.id}-name`}
          className="grid scroll-mt-20 gap-3 pt-14 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-10"
        >
          <h2 id={`${shelf.id}-name`} className="display pt-1.5 text-[1.875rem] leading-[1.05]">
            {shelf.name}
          </h2>
          <ul>
            {shelf.items.map(([slug, line]) => {
              const p = getProject(slug)!
              const world = getWorld(slug)
              return (
                <li key={slug}>
                  {/* The whole row is the link, so there is no small target to
                      hit and no second link to the same place. */}
                  <Link
                    href={`/work/${slug}`}
                    prefetch={false}
                    className="group ui grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-6 py-2 text-[1.1875rem] md:min-h-[52px] md:grid-cols-[minmax(0,320px)_minmax(0,1fr)_auto] md:gap-x-7 md:py-2"
                  >
                    <span className="display flex items-center gap-3 text-[1.5rem] leading-tight underline-offset-[5px] group-hover:underline">
                      {p.name}
                      {world && (
                        <span
                          aria-hidden="true"
                          className="h-[18px] w-[18px] shrink-0 rounded-full border-[1.5px] border-[var(--dot-edge)]"
                          style={{ background: world.dot ?? world.ground }}
                        />
                      )}
                    </span>
                    <span className="leading-[1.3] max-md:col-span-2 max-md:row-start-2 max-md:pb-2">
                      {line}
                    </span>
                    <span className="text-[1.0625rem] text-[var(--ink-2)] md:min-w-[9.5rem] md:text-right">
                      {STATUS[p.status].label}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </div>
  )
}
