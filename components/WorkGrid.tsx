'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import {
  ALL_TAGS,
  BY_ORIGIN,
  ORIGIN,
  ORIGIN_ORDER,
  PROJECTS,
  VENTURE_STATE,
  type Origin,
} from '@/data/projects'
import StatusTag from './StatusTag'

export default function WorkGrid() {
  // Two questions, asked separately: why it was built, and what it is.
  const [origin, setOrigin] = useState<Origin | null>(null)
  const [tag, setTag] = useState<string | null>(null)

  const pool = useMemo(() => (origin ? BY_ORIGIN[origin] : PROJECTS), [origin])
  const shown = useMemo(
    () => (tag ? pool.filter((p) => p.tags.includes(tag)) : pool),
    [pool, tag],
  )

  return (
    <>
      <div className="sticky top-14 z-30 border-y border-[var(--rule)] bg-[color-mix(in_oklab,var(--paper)_92%,transparent)] backdrop-blur-md">
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div
            role="group"
            aria-label="Filter by why it was built"
            className="-mx-1 flex gap-1 overflow-x-auto pt-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <FilterButton on={origin === null} onClick={() => setOrigin(null)}>
              Everything {PROJECTS.length}
            </FilterButton>
            {ORIGIN_ORDER.map((o) => (
              <FilterButton
                key={o}
                on={origin === o}
                onClick={() => setOrigin(origin === o ? null : o)}
              >
                {ORIGIN[o].label} {BY_ORIGIN[o].length}
              </FilterButton>
            ))}
          </div>

          <div
            role="group"
            aria-label="Filter by kind"
            className="-mx-1 flex gap-1 overflow-x-auto py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <FilterButton on={tag === null} onClick={() => setTag(null)}>
              Any kind
            </FilterButton>
            {ALL_TAGS.map((t) => {
              const n = pool.filter((p) => p.tags.includes(t)).length
              if (n === 0 && tag !== t) return null
              return (
                <FilterButton key={t} on={tag === t} onClick={() => setTag(tag === t ? null : t)}>
                  {t} {n}
                </FilterButton>
              )
            })}
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-[1440px] px-5 md:px-10">
        <p aria-live="polite" className="sr-only">
          {shown.length} {shown.length === 1 ? 'build' : 'builds'} shown
        </p>

        {shown.length === 0 && (
          <p className="py-16 text-[var(--ink-2)]">
            Nothing is both of those.{' '}
            <button
              type="button"
              onClick={() => setTag(null)}
              className="text-[var(--ink)] underline decoration-[var(--flo)] decoration-2 underline-offset-4"
            >
              Clear the kind
            </button>
            .
          </p>
        )}

        <div className="grid border-[var(--rule)] md:grid-cols-2 xl:grid-cols-3">
          {shown.map((p) => (
            <article
              key={p.slug}
              className="group relative border-b border-[var(--rule)] md:max-xl:[&:nth-child(odd)]:border-r xl:[&:not(:nth-child(3n))]:border-r"
            >
              {/* The ink bar: a swatch of the second plate, shown only while
                  this entry is the one being read. */}
              <span
                aria-hidden
                className="absolute left-0 top-0 h-full w-[3px] origin-top scale-y-0 bg-[var(--flo)] transition-transform duration-300 group-hover:scale-y-100 group-focus-within:scale-y-100"
              />

              <Link href={`/work/${p.slug}`} className="block h-full px-5 py-7 md:px-7">
                <p className="ui mb-2 text-[length:var(--text-micro)] text-[var(--ink-2)]">
                  {ORIGIN[p.origin].label}
                  {p.venture?.state && ` · ${VENTURE_STATE[p.venture.state]}`}
                </p>
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="display text-[1.4rem]">{p.name}</h2>
                  <span className="mono shrink-0 text-[length:var(--text-micro)] text-[var(--ink-2)]">
                    {p.year}
                  </span>
                </div>

                <div className="mt-2.5">
                  <StatusTag status={p.status} />
                </div>

                <p className="mt-2.5 text-[0.9375rem] leading-[1.6] text-[var(--ink-2)]">
                  {p.oneLiner}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <li
                      key={t}
                      className="ui border border-[var(--rule)] px-1.5 py-0.5 text-[0.6875rem] text-[var(--ink-2)]"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <p className="mono mt-4 text-[length:var(--text-micro)] leading-[1.8] text-[var(--ink-2)]">
                  {p.stack.slice(0, 4).join('  /  ')}
                  {p.stack.length > 4 && ` / +${p.stack.length - 4}`}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

function FilterButton({
  on,
  onClick,
  children,
}: {
  on: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={`ui shrink-0 whitespace-nowrap border px-2.5 py-1 text-[0.75rem] transition-colors ${
        on
          ? 'border-[var(--flo-deep)] bg-[var(--flo-deep)] text-[var(--on-flo)]'
          : 'border-[var(--rule)] text-[var(--ink-2)] hover:border-[var(--ink-2)] hover:text-[var(--ink)]'
      }`}
    >
      {children}
    </button>
  )
}
