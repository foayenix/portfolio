import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE } from '@/data/site'
import {
  BY_ORIGIN,
  COUNTS,
  ORIGIN,
  ORIGIN_ORDER,
  PROJECTS,
  STACK_COUNTS,
  STATUS,
  VENTURE_STATE,
  type Status,
} from '@/data/projects'
import { PORTRAIT } from '@/data/portrait'
import StatusTag from '@/components/StatusTag'

export const metadata: Metadata = {
  title: 'About',
  description: SITE.description,
  alternates: { canonical: '/profile' },
}

/** Three arguments the builds keep making, each cited from the builds themselves. */
const PRINCIPLES = [
  {
    heading: 'A record you can check',
    body: 'A log that flatters you is not much use. SETT ships with no streaks, badges or confetti, and shows its reasoning for every suggested set. tbot throws out a strategy that peeked at tomorrow. Bob prints a regulation value only once someone has verified it. Proper scores a codebase from a deterministic scan, and keeps the explanation layer where it cannot reach the finding underneath.',
    cites: ['sett', 'tbot', 'bob', 'proper'],
  },
  {
    heading: 'It works with the network off',
    body: 'Most of what I build runs on your own machine with your own keys, and keeps running when the connection drops. Quire is a full thesis canvas with no login and no cloud. The Deposit Ledger is one SQLite file. Shelf stores notes as plain Markdown so the library outlives the app that made it.',
    cites: ['quire', 'the-deposit-ledger', 'shelf'],
  },
  {
    heading: 'Enforced, not implied',
    body: 'A rule that lives only in the interface is a suggestion. Sanko scopes every tool to the practitioner calling it, in the query and not in the prompt. Plave hides gift reservations from the list owner with a row-level security policy in the database. Football Frenzy re-simulates every match server-side from a seed and a decision log, so nobody has to take the client’s word for the result.',
    cites: ['sanko', 'plave', 'football-frenzy'],
  },
]

/** The stack names that turn up in at least this many builds. */
const STACK_FLOOR = 3

export default function ProfilePage() {
  const stack = STACK_COUNTS.filter((s) => s.n >= STACK_FLOOR)

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-14 md:px-10 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <div>
            <p className="ui text-[0.8125rem] text-[var(--ink-2)]">
              {SITE.name} · {SITE.role}
            </p>
            <h1 className="display mt-4 text-[length:var(--text-h1)]">
              I build for
              <br />
              myself first.
            </h1>
            <div className="prose-body mt-8 text-[1.0625rem]">
              {SITE.bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* The hiring route, stated rather than left to be inferred from a
              contact link. Roles first, because that is the question a reader
              arrives with. */}
          <aside className="lg:pt-3">
            <section className="border-t-[3px] border-[var(--flo)] pt-4">
              <h2 className="display text-[1.3rem]">{SITE.hiring.headline}</h2>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {SITE.hiring.roles.map((r) => (
                  <li
                    key={r}
                    className="ui border border-[var(--rule)] px-2 py-0.5 text-[0.75rem] text-[var(--ink-2)]"
                  >
                    {r}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-[0.9375rem] leading-[1.65] text-[var(--ink-2)]">
                {SITE.hiring.body}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={`mailto:${SITE.email}`}
                  className="ui flex h-9 items-center bg-[var(--flo-deep)] px-3.5 text-[0.8125rem] font-medium text-[var(--on-flo)] transition-opacity hover:opacity-90"
                >
                  Email me
                </a>
                {SITE.cv && (
                  <a
                    href={SITE.cv}
                    className="ui flex h-9 items-center border border-[var(--ink)] px-3.5 text-[0.8125rem] transition-colors hover:border-[var(--flo)] hover:text-[var(--flo-deep)]"
                  >
                    Download my CV
                  </a>
                )}
                {SITE.linkedin && (
                  <a
                    href={SITE.linkedin}
                    className="ui flex h-9 items-center border border-[var(--ink)] px-3.5 text-[0.8125rem] transition-colors hover:border-[var(--flo)] hover:text-[var(--flo-deep)]"
                  >
                    LinkedIn
                  </a>
                )}
                <a
                  href={SITE.github}
                  className="ui flex h-9 items-center border border-[var(--ink)] px-3.5 text-[0.8125rem] transition-colors hover:border-[var(--flo)] hover:text-[var(--flo-deep)]"
                >
                  GitHub
                </a>
              </div>
            </section>

            <dl className="mt-8 border-t border-[var(--rule)]">
              {[
                { k: 'Role', v: SITE.role },
                { k: 'Based', v: SITE.location },
                { k: 'Catalogued', v: `${COUNTS.builds} builds, ${PORTRAIT.from} to ${PORTRAIT.to}` },
                { k: 'Source public', v: `${COUNTS.source} builds` },
                { k: 'Live to open', v: `${COUNTS.live} builds` },
                { k: 'Email', v: SITE.email },
              ].map((row) => (
                <div
                  key={row.k}
                  className="flex items-baseline justify-between gap-6 border-b border-[var(--rule)] py-2.5"
                >
                  <dt className="ui text-[0.75rem] text-[var(--ink-2)]">{row.k}</dt>
                  <dd className="text-right text-[0.9375rem]">{row.v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* The three reasons a build exists, each with the builds that show it.
          This is the part of the story the catalogue could not tell on its
          own: the same person, working three different ways. */}
      <section aria-labelledby="three-ways" className="mx-auto max-w-[1440px] px-5 md:px-10">
        <h2
          id="three-ways"
          className="display border-t border-[var(--rule)] pt-10 text-[length:var(--text-h2)]"
        >
          Three ways I work
        </h2>

        <div className="mt-8 grid gap-x-px gap-y-10 md:grid-cols-3">
          {ORIGIN_ORDER.map((o) => (
            <section key={o} className="border-t-[3px] border-[var(--flo)] pt-5 md:pr-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="display text-[1.3rem]">{ORIGIN[o].label}</h3>
                <span className="mono text-[length:var(--text-micro)] text-[var(--ink-2)]">
                  {BY_ORIGIN[o].length} builds
                </span>
              </div>
              <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[var(--ink-2)]">
                {ORIGIN[o].blurb}
              </p>
              <ul className="mt-4 border-t border-[var(--rule)]">
                {BY_ORIGIN[o].map((p) => (
                  <li key={p.slug} className="border-b border-[var(--rule)]">
                    <Link
                      href={`/work/${p.slug}`}
                      className="group flex items-baseline justify-between gap-4 py-2"
                    >
                      <span className="ui text-[0.9375rem] transition-colors group-hover:text-[var(--flo-deep)]">
                        {p.name}
                      </span>
                      <span className="ui shrink-0 text-[0.6875rem] text-[var(--ink-2)]">
                        {p.venture?.state
                          ? VENTURE_STATE[p.venture.state]
                          : p.status === 'live'
                            ? 'Live'
                            : `${p.tags[0]} · ${p.year}`}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {/* Counted from the stack lines of the builds, not kept by hand, so it
          cannot list something the catalogue does not use. */}
      <section aria-labelledby="stack" className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-[var(--rule)] pt-10">
          <h2 id="stack" className="display text-[length:var(--text-h2)]">
            What I work in
          </h2>
          <p className="max-w-[44ch] text-[0.9375rem] leading-[1.6] text-[var(--ink-2)]">
            Counted from the builds themselves. The number is how many of the{' '}
            {COUNTS.builds} use it.
          </p>
        </div>

        <ul className="mt-8 flex flex-wrap gap-2">
          {stack.map((s) => (
            <li
              key={s.name}
              className="mono flex items-baseline gap-2 border border-[var(--rule)] px-2.5 py-1.5 text-[0.8125rem]"
            >
              {s.name}
              <span className="text-[length:var(--text-micro)] text-[var(--ink-2)]">{s.n}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10">
        <h2 className="display border-t border-[var(--rule)] pt-10 text-[length:var(--text-h2)]">
          What the builds keep arguing
        </h2>

        <div className="mt-8 grid gap-x-px gap-y-10 md:grid-cols-3">
          {PRINCIPLES.map((pr) => (
            <section key={pr.heading} className="border-t-[3px] border-[var(--flo)] pt-5 md:pr-8">
              <h3 className="display text-[1.3rem]">{pr.heading}</h3>
              <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[var(--ink-2)]">{pr.body}</p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                {pr.cites.map((slug) => {
                  const p = PROJECTS.find((x) => x.slug === slug)
                  if (!p) return null
                  return (
                    <li key={slug}>
                      <Link
                        href={`/work/${slug}`}
                        className="ui text-[0.8125rem] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:decoration-[var(--flo)] hover:text-[var(--flo-deep)]"
                      >
                        {p.name}
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </section>
          ))}
        </div>
      </section>

      {/* The key to the labels. It sits last because it is reference, and
          it used to be the second thing a reader met. */}
      <section aria-labelledby="status-key" className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-[var(--rule)] pt-10">
          <h2 id="status-key" className="display text-[length:var(--text-h2)]">
            What the labels mean
          </h2>
          <p className="max-w-[44ch] text-[0.9375rem] leading-[1.6] text-[var(--ink-2)]">
            Every build says how far it got. I don’t quote usage or revenue figures
            anywhere on this site.
          </p>
        </div>

        <dl className="mt-8 border-t border-[var(--rule)]">
          {(Object.keys(STATUS) as Status[]).map((s) => {
            const n = PROJECTS.filter((p) => p.status === s).length
            return (
              <div
                key={s}
                className="grid gap-2 border-b border-[var(--rule)] py-3.5 md:grid-cols-[12rem_1fr_4rem] md:items-baseline md:gap-6"
              >
                <dt>
                  <StatusTag status={s} size="md" />
                </dt>
                <dd className="text-[0.9375rem] leading-[1.6] text-[var(--ink-2)]">
                  {STATUS[s].blurb}
                </dd>
                <dd className="mono text-[length:var(--text-micro)] text-[var(--ink-2)] md:text-right">
                  {n} {n === 1 ? 'build' : 'builds'}
                </dd>
              </div>
            )
          })}
        </dl>
      </section>
    </>
  )
}
