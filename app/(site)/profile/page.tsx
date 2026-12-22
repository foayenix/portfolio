import type { Metadata } from 'next'
import Link from 'next/link'
import { SITE } from '@/data/site'
import {
  BY_ORIGIN,
  COUNTS,
  FLAGSHIPS,
  ORIGIN,
  ORIGIN_ORDER,
  PROJECTS,
  STACK_COUNTS,
  STATUS,
  VENTURE_STATE,
  type Status,
} from '@/data/projects'
import { DECIDED, PORTRAIT, SURFACES, inWords } from '@/data/portrait'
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
            <p className="ui text-[0.9375rem] text-[var(--ink-2)]">
              {SITE.name}, {SITE.title}
            </p>
            <h1 className="display mt-4 text-[length:var(--text-h1)]">
              I build for
              <br />
              myself first.
            </h1>
            <p className="ui mt-8 max-w-[44ch] text-[length:var(--text-lede)] leading-[1.42]">
              {SITE.lede}
            </p>
            <div className="prose-body mt-6 text-[1.0625rem]">
              {SITE.bio.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* The hiring route, stated rather than left to be inferred from a
              contact link. Roles first, because that is the question a reader
              arrives with. */}
          <aside className="lg:pt-3">
            <section id="hire" className="scroll-mt-24 border-t-[3px] border-[var(--brass)] pt-4">
              <h2 className="display text-[1.3rem]">{SITE.hiring.headline}</h2>

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {SITE.hiring.roles.map((r) => (
                  <li
                    key={r}
                    className="ui rounded-full border border-[var(--ink-2)] px-3 py-0.5 text-[0.9375rem] text-[var(--ink-2)]"
                  >
                    {r}
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-[1.0625rem] leading-[1.65] text-[var(--ink-2)]">
                {SITE.hiring.body}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={`mailto:${SITE.email}`}
                  className="ui flex h-11 items-center rounded-full bg-[var(--brass-deep)] px-5 text-[0.9375rem] text-[var(--on-brass)] transition-opacity hover:opacity-90"
                >
                  Email me
                </a>
                {SITE.cv && (
                  <a
                    href={SITE.cv}
                    className="ui flex h-11 items-center rounded-full border border-[var(--ink)] px-5 text-[0.9375rem] transition-colors hover:border-[var(--brass)] hover:text-[var(--brass-deep)]"
                  >
                    Download my CV
                  </a>
                )}
                {SITE.linkedin && (
                  <a
                    href={SITE.linkedin}
                    className="ui flex h-11 items-center rounded-full border border-[var(--ink)] px-5 text-[0.9375rem] transition-colors hover:border-[var(--brass)] hover:text-[var(--brass-deep)]"
                  >
                    LinkedIn
                  </a>
                )}
                <a
                  href={SITE.github}
                  className="ui flex h-11 items-center rounded-full border border-[var(--ink)] px-5 text-[0.9375rem] transition-colors hover:border-[var(--brass)] hover:text-[var(--brass-deep)]"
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
                  <dt className="ui text-[0.875rem] text-[var(--ink-2)]">{row.k}</dt>
                  <dd className="text-right text-[1.0625rem]">{row.v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>

      {/* Three to read first, so nobody has to guess which of the list is worth
          their five minutes. */}
      <section aria-labelledby="start-here" className="mx-auto max-w-[1440px] px-5 pb-16 md:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-[var(--rule)] pt-10">
          <h2 id="start-here" className="display text-[length:var(--text-h2)]">
            Start with these three.
          </h2>
          <p className="max-w-[44ch] text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">
            Each is written up in full: the problem, the part that was hard, the architecture
            decision and what it cost, and how to check every claim on the page.
          </p>
        </div>

        <div className="mt-8 grid gap-x-px gap-y-10 md:grid-cols-3">
          {FLAGSHIPS.map((p) => (
            <article
              key={p.slug}
              className="flex flex-col border-t-[3px] border-[var(--brass)] pt-5 md:pr-8"
            >
              <p className="ui text-[length:var(--text-micro)] text-[var(--brass-deep)]">
                {ORIGIN[p.origin].label}
                {p.venture?.state && ` · ${VENTURE_STATE[p.venture.state]}`}
              </p>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 className="display text-[1.5rem]">{p.name}</h3>
                <StatusTag status={p.status} />
              </div>

              <p className="mt-3 text-[1.0625rem] leading-[1.65]">{p.oneLiner}</p>

              {p.caseStudy && (
                <p className="mt-3 text-[1.0625rem] leading-[1.65] text-[var(--ink-2)]">
                  {p.caseStudy.hard}
                </p>
              )}

              <p className="mono mt-4 text-[length:var(--text-micro)] leading-[1.8] text-[var(--ink-2)]">
                {p.stack.slice(0, 4).join('  /  ')}
                {p.stack.length > 4 && ` / +${p.stack.length - 4}`}
              </p>

              {/* The proof is one click from the card, not two. */}
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                <Link
                  href={`/work/${p.slug}`}
                  className="ui inline-flex h-11 items-center rounded-full border border-[var(--ink)] px-5 text-[0.9375rem] transition-colors hover:border-[var(--brass-deep)] hover:bg-[var(--brass-deep)] hover:text-[var(--on-brass)]"
                >
                  Read the case study
                </Link>
                {p.live && (
                  <a
                    href={p.live}
                    className="ui inline-flex h-11 items-center rounded-full border border-[var(--ink)] px-5 text-[0.9375rem] transition-colors hover:border-[var(--brass)] hover:text-[var(--brass-deep)]"
                  >
                    Open it
                  </a>
                )}
                {p.source && (
                  <a
                    href={p.source}
                    className="ui inline-flex h-11 items-center rounded-full border border-[var(--ink)] px-5 text-[0.9375rem] transition-colors hover:border-[var(--brass)] hover:text-[var(--brass-deep)]"
                  >
                    Source
                  </a>
                )}
              </div>
            </article>
          ))}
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
            <section key={o} className="border-t-[3px] border-[var(--brass)] pt-5 md:pr-8">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="display text-[1.3rem]">{ORIGIN[o].label}</h3>
                <span className="mono text-[length:var(--text-micro)] text-[var(--ink-2)]">
                  {BY_ORIGIN[o].length} builds
                </span>
              </div>
              <p className="mt-3 text-[1.0625rem] leading-[1.65] text-[var(--ink-2)]">
                {ORIGIN[o].blurb}
              </p>
              <ul className="mt-4 border-t border-[var(--rule)]">
                {BY_ORIGIN[o].map((p) => (
                  <li key={p.slug} className="border-b border-[var(--rule)]">
                    <Link
                      href={`/work/${p.slug}`}
                      className="group flex items-baseline justify-between gap-4 py-2"
                    >
                      <span className="ui text-[1.0625rem] transition-colors group-hover:text-[var(--brass-deep)]">
                        {p.name}
                      </span>
                      <span className="ui shrink-0 text-[0.875rem] text-[var(--ink-2)]">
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
          <p className="max-w-[44ch] text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">
            Counted from the builds themselves. The number is how many of the{' '}
            {COUNTS.builds} use it.
          </p>
        </div>

        <ul className="mt-8 flex flex-wrap gap-2">
          {stack.map((s) => (
            <li
              key={s.name}
              className="mono flex items-baseline gap-2 rounded-full border border-[var(--rule)] px-3.5 py-1.5 text-[0.9375rem]"
            >
              {s.name}
              <span className="text-[length:var(--text-micro)] text-[var(--ink-2)]">{s.n}</span>
            </li>
          ))}
        </ul>

        <p className="mt-6 max-w-[62ch] text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">
          {PORTRAIT.technologies} named technologies in all. By where the work runs:{' '}
          {SURFACES.map((s) => `${s.surface} ${s.builds}`).join(', ')}. A build is counted only
          where it named the thing in its own stack, so each number is a floor.
        </p>
      </section>

      {/* What the three have in common, once you have looked at them. Every
          row names the build the decision was taken in and links to it,
          because a pattern asserted is worth nothing and a pattern you can
          check is the whole argument. */}
      <section aria-labelledby="pattern" className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-[var(--rule)] pt-10">
          <h2 id="pattern" className="display text-[length:var(--text-h2)]">
            The same decision, {inWords(PORTRAIT.decisions)} times.
          </h2>
          <p className="max-w-[44ch] text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">
            These {PORTRAIT.decisions} builds have nothing else in common: a training log, a backtester, a
            stock system, a bedside clock. In each one the software declines to tell its user what
            they would rather hear. Every line below names the mechanism that does it, so you can
            open the build and check rather than take my word for it.
          </p>
        </div>

        <ul className="mt-8 grid border-t border-[var(--rule)] md:grid-cols-2 md:gap-x-12">
          {DECIDED.map(({ slug, decision, project }) => (
            <li key={slug} className="border-b border-[var(--rule)]">
              <Link href={`/work/${slug}`} className="group flex gap-4 py-4">
                <span className="mono w-[7.5rem] shrink-0 text-[length:var(--text-micro)] leading-[1.7] text-[var(--ink-2)] transition-colors group-hover:text-[var(--brass-deep)]">
                  {project.name}
                </span>
                <span className="text-[1.0625rem] leading-[1.65]">{decision}</span>
              </Link>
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
            <section key={pr.heading} className="border-t-[3px] border-[var(--brass)] pt-5 md:pr-8">
              <h3 className="display text-[1.3rem]">{pr.heading}</h3>
              <p className="mt-3 text-[1.0625rem] leading-[1.65] text-[var(--ink-2)]">{pr.body}</p>
              <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1">
                {pr.cites.map((slug) => {
                  const p = PROJECTS.find((x) => x.slug === slug)
                  if (!p) return null
                  return (
                    <li key={slug}>
                      <Link
                        href={`/work/${slug}`}
                        className="ui text-[0.9375rem] underline decoration-[var(--rule)] underline-offset-4 transition-colors hover:decoration-[var(--brass)] hover:text-[var(--brass-deep)]"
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
          <p className="max-w-[44ch] text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">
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
                <dd className="text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">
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
