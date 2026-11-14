import Link from 'next/link'
import { SITE } from '@/data/site'
import {
  BY_ORIGIN,
  COUNTS,
  FLAGSHIPS,
  ORIGIN,
  ORIGIN_ORDER,
  YEARS,
} from '@/data/projects'
import Catalogue from '@/components/Catalogue'
import StatusTag from '@/components/StatusTag'

export default function Home() {
  return (
    <>
      {/* Who I am and how I work, before what I have made. A reader deciding
          whether to keep reading needs the role, the place and whether I am
          available, in that order, and all of it above the fold. */}
      <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-12 md:px-10 md:pb-16 md:pt-16">
        <p className="ui flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8125rem] text-[var(--ink-2)]">
          <span aria-hidden className="h-[7px] w-[7px] bg-[var(--flo)]" />
          <span className="text-[var(--ink)]">Open to roles and client work</span>
          <span aria-hidden>·</span>
          <span>{SITE.location}</span>
        </p>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
          <h1 className="display text-[length:var(--text-h1)]">
            AI engineer and
            <br />
            full-stack developer.
          </h1>

          <div className="lg:pt-2">
            <p className="text-[length:var(--text-lede)] leading-[1.5]">{SITE.lede}</p>
            <p className="mt-4 max-w-[46ch] leading-[1.6] text-[var(--ink-2)]">
              {COUNTS.builds} builds since {YEARS.first}, across web, iOS, Flutter and AI agents.{' '}
              {SITE.thesis}
            </p>

            {/* The three reasons a build exists, as the way into the list. They
                replace a row of totals that told a reader how much there was
                and nothing about why. */}
            <ul className="mt-8 grid max-w-md grid-cols-3 border-t border-[var(--rule)]">
              {ORIGIN_ORDER.map((o) => (
                <li key={o}>
                  <a
                    href={`#${o}`}
                    className="group block pt-4 transition-colors hover:text-[var(--flo-deep)]"
                  >
                    <span className="ui block text-[length:var(--text-micro)] text-[var(--ink-2)] group-hover:text-[var(--flo-deep)]">
                      {ORIGIN[o].short}
                    </span>
                    <span className="display mt-1 block text-[1.5rem]">
                      {BY_ORIGIN[o].length}
                      <span className="sr-only"> builds</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              <a
                href={`mailto:${SITE.email}`}
                className="ui flex h-9 items-center bg-[var(--flo-deep)] px-3.5 text-[0.8125rem] font-medium text-[var(--on-flo)] transition-opacity hover:opacity-90"
              >
                Get in touch
              </a>
              <Link
                href="/profile"
                className="ui flex h-9 items-center border border-[var(--ink)] px-3.5 text-[0.8125rem] transition-colors hover:border-[var(--flo)] hover:text-[var(--flo-deep)]"
              >
                About me
              </Link>
              <a
                href={SITE.github}
                className="ui flex h-9 items-center border border-[var(--ink)] px-3.5 text-[0.8125rem] transition-colors hover:border-[var(--flo)] hover:text-[var(--flo-deep)]"
              >
                GitHub
              </a>
              {SITE.cv && (
                <a
                  href={SITE.cv}
                  className="ui flex h-9 items-center border border-[var(--ink)] px-3.5 text-[0.8125rem] transition-colors hover:border-[var(--flo)] hover:text-[var(--flo-deep)]"
                >
                  CV
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Three to read first: one of each kind, so nobody has to guess which
          of thirty is worth their five minutes. */}
      <section aria-labelledby="start-here" className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-t border-[var(--rule)] pt-10">
          <h2 id="start-here" className="display text-[length:var(--text-h2)]">
            Start with these three.
          </h2>
          <p className="max-w-[44ch] text-[0.9375rem] leading-[1.6] text-[var(--ink-2)]">
            One of each kind. Each is written up as a case study: the problem, the part
            that was hard, the architecture decision and what it cost, and how to check
            the claims.
          </p>
        </div>

        <div className="mt-8 grid gap-x-px gap-y-10 md:grid-cols-3">
          {FLAGSHIPS.map((p) => (
            <article
              key={p.slug}
              className="flex flex-col border-t-[3px] border-[var(--flo)] pt-5 md:pr-8"
            >
              <p className="ui text-[length:var(--text-micro)] text-[var(--flo-deep)]">
                {ORIGIN[p.origin].label}
              </p>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                <h3 className="display text-[1.5rem]">{p.name}</h3>
                <StatusTag status={p.status} />
              </div>

              <p className="mt-3 text-[0.9375rem] leading-[1.65]">{p.oneLiner}</p>

              {p.caseStudy && (
                <p className="mt-3 text-[0.9375rem] leading-[1.65] text-[var(--ink-2)]">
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
                  className="ui inline-flex h-9 items-center border border-[var(--ink)] px-3.5 text-[0.8125rem] transition-colors hover:border-[var(--flo-deep)] hover:bg-[var(--flo-deep)] hover:text-[var(--on-flo)]"
                >
                  Read the case study
                </Link>
                {p.live && (
                  <a
                    href={p.live}
                    className="ui inline-flex h-9 items-center border border-[var(--rule)] px-3.5 text-[0.8125rem] transition-colors hover:border-[var(--flo)] hover:text-[var(--flo-deep)]"
                  >
                    Open it
                  </a>
                )}
                {p.source && (
                  <a
                    href={p.source}
                    className="ui inline-flex h-9 items-center border border-[var(--rule)] px-3.5 text-[0.8125rem] transition-colors hover:border-[var(--flo)] hover:text-[var(--flo-deep)]"
                  >
                    Source
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="catalogue" className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 id="catalogue" className="display text-[length:var(--text-h2)]">
            Everything, by why I built it.
          </h2>
          <p className="max-w-[44ch] text-[0.9375rem] leading-[1.6] text-[var(--ink-2)]">
            Move down the list to read each one. Or{' '}
            <Link
              href="/work"
              className="text-[var(--ink)] underline decoration-[var(--flo)] decoration-2 underline-offset-4 hover:text-[var(--flo-deep)]"
            >
              filter the work by what it is
            </Link>
            .
          </p>
        </div>

        <div className="mt-8">
          <Catalogue />
        </div>
      </section>
    </>
  )
}
