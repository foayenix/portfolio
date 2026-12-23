import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  ORIGIN,
  PROJECTS,
  STATUS,
  VENTURE_STATE,
  getProject,
  type CaseStudy,
} from '@/data/projects'
import { IN_ORDER } from '@/data/shelves'
import { walkthroughHref } from '@/data/site'
import { getWorld } from '@/data/worlds'
import StatusTag from '@/components/StatusTag'
import Diagram from '@/components/Diagram'
import LivePreview from '@/components/LivePreview'
import StoryVisual from '@/components/StoryVisual'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) return {}
  return {
    title: p.name,
    description: `${STATUS[p.status].label}. ${p.oneLiner}`,
    alternates: { canonical: `/work/${p.slug}` },
  }
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()

  const i = IN_ORDER.findIndex((x) => x.slug === p.slug)
  const prev = IN_ORDER[i - 1]
  const next = IN_ORDER[i + 1]
  const world = getWorld(p.slug)
  const cs = p.caseStudy

  // Builds that share the most ground with this one, so a reader who liked the
  // local-first argument is one click from the rest of it.
  const related = PROJECTS.filter((x) => x.slug !== p.slug)
    .map((x) => ({ p: x, overlap: x.tags.filter((t) => p.tags.includes(t)).length }))
    .filter((x) => x.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap || b.p.year - a.p.year)
    .slice(0, 3)

  return (
    <article>
      {/* A build with a world on the dial opens in that world's colours. The
          header sets the page's own variables, so everything inside it, the
          status label included, follows without knowing. */}
      <header
        className={world ? 'bg-[var(--paper)] text-[var(--ink)]' : undefined}
        style={
          world &&
          ({
            '--paper': world.ground,
            '--ink': world.ink,
            '--ink-2': world.ink,
            '--rule': `color-mix(in srgb, ${world.ink} 45%, transparent)`,
            '--brass-deep': world.ink,
            '--on-brass': world.ground,
          } as CSSProperties)
        }
      >
        <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-6 md:px-10 md:pb-16 md:pt-8">
          <p className="ui flex flex-wrap gap-x-8 text-[1.0625rem]">
            <Link
              href="/work"
              className="flex min-h-11 items-center underline-offset-[5px] hover:underline"
            >
              Back to the list
            </Link>
            {world && (
              <Link
                href={`/#${p.slug}`}
                className="flex min-h-11 items-center underline-offset-[5px] hover:underline"
              >
                See it on the dial
              </Link>
            )}
          </p>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
            <div>
              <h1 className="display text-[length:var(--text-h1)]">{p.name}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                <StatusTag status={p.status} size="md" />
                <p className="ui text-[1rem] text-[var(--ink-2)]">
                  {ORIGIN[p.origin].label}
                  {p.venture?.state && `, ${VENTURE_STATE[p.venture.state].toLowerCase()}`}
                  {' · '}
                  {p.tags.join(', ')}
                </p>
              </div>
            </div>

            <p className="ui text-[length:var(--text-lede)] leading-[1.42] lg:pt-3">{p.oneLiner}</p>
          </div>
        </div>
      </header>

      {/* Show before tell: what it looks like, then what it is made of, because
          that is the first question about a build nobody can open; then the
          running build, then the build as a picture, and only then the
          paragraphs. */}
      {p.shots && p.shots.length > 0 && (
        <section aria-labelledby="screens" className="mx-auto max-w-[1440px] px-5 pb-10 md:px-10">
          <div className="pt-10">
            <h2 id="screens" className="sr-only">
              What it looks like
            </h2>
            <div className={`grid gap-6 ${p.shots.length > 1 ? 'md:grid-cols-2' : ''}`}>
              {p.shots.map((shot) => (
                <figure
                  key={shot.src}
                  // A phone screen or a cover is taller than it is wide, and at
                  // full width it would be the whole page.
                  className={
                    (shot.h ?? 0) > (shot.w ?? 1)
                      ? 'max-w-[380px]'
                      : p.shots!.length > 1
                        ? undefined
                        : 'max-w-[1000px]'
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.w ?? 1920}
                    height={shot.h ?? 1200}
                    className="h-auto w-full rounded-[14px]"
                  />
                  {shot.caption && (
                    <figcaption className="mt-2 text-[1.0625rem] text-[var(--ink-2)]">
                      {shot.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
      {p.diagram && (
        <section aria-label={`${p.name}: the architecture`} className="mx-auto max-w-[1440px] px-5 pt-10 md:px-10">
          <Diagram name={p.diagram.name} alt={p.diagram.alt} />
        </section>
      )}

      {p.live && <LivePreview name={p.name} url={p.live} liveAs={p.liveAs} ownTab={p.ownTab} />}
      {p.story && <StoryVisual name={p.name} story={p.story} />}

      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div
          className={`grid gap-10 py-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16 ${
            p.live || p.story || p.shots?.length ? 'mt-12 border-t border-[var(--rule)]' : ''
          }`}
        >
          {/* The assertion: the one paragraph on the page making a claim. */}
          <section className="self-start">
            <h2 className="ui text-[length:var(--text-micro)] text-[var(--ink-2)]">
              {p.story ? 'In more detail' : 'What makes it worth reading'}
            </h2>
            <p className="prose-body mt-3 text-[1.1875rem] leading-[1.62]">{p.signature}</p>
          </section>

          <aside className="space-y-8 lg:pt-1">
            {/* Where the build actually got to, above the stack, because it is
                the first thing a reader needs and the easiest thing to fudge. */}
            <section>
              <h2 className="ui text-[length:var(--text-micro)] text-[var(--ink-2)]">
                Where it got to
              </h2>
              <p className="mt-2.5 text-[1.0625rem] leading-[1.6]">{STATUS[p.status].blurb}</p>
              {p.statusNote && (
                <p className="mt-2.5 text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">
                  {p.statusNote}
                </p>
              )}
              {p.venture?.note && (
                <p className="mt-2.5 text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">
                  {p.venture.note}
                </p>
              )}
              <p className="mono mt-3 text-[length:var(--text-micro)] text-[var(--ink-2)]">
                Built {p.year}
              </p>
            </section>

            <section>
              <h2 className="ui text-[length:var(--text-micro)] text-[var(--ink-2)]">Built with</h2>
              <ul className="mt-3 border-t border-[var(--rule)]">
                {p.stack.map((s) => (
                  <li
                    key={s}
                    className="mono border-b border-[var(--rule)] py-1.5 text-[0.9375rem]"
                  >
                    {s}
                  </li>
                ))}
              </ul>
              {p.stackNote && (
                <p className="mt-3 text-[1rem] italic leading-[1.6] text-[var(--ink-2)]">
                  {p.stackNote}
                </p>
              )}
            </section>

            {/* Every build ends in something a reader can do. Where there is
                nothing to open, that is a walkthrough, and the page asks for
                it rather than leaving a gap where the buttons would be. */}
            {!p.live && !p.source && (
              <section>
                <h2 className="ui text-[length:var(--text-micro)] text-[var(--ink-2)]">
                  See it running
                </h2>
                <p className="mt-2.5 text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">
                  {p.site
                    ? 'The build itself is not public.'
                    : 'There is no public link for this one.'}{' '}
                  I’ll show it to you on a call, code included.
                </p>
                <a
                  href={walkthroughHref(p.name)}
                  className="ui mt-3 inline-flex h-11 items-center rounded-full bg-[var(--brass-deep)] px-5 text-[0.9375rem] text-[var(--on-brass)] transition-opacity hover:opacity-90"
                >
                  Ask for a walkthrough
                </a>
              </section>
            )}

            {(p.live || p.source || p.site) && (
              <section>
                <h2 className="ui text-[length:var(--text-micro)] text-[var(--ink-2)]">Go and look</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.live && (
                    <a
                      href={p.live}
                      className="ui flex h-11 items-center rounded-full bg-[var(--brass-deep)] px-5 text-[0.9375rem] text-[var(--on-brass)] transition-opacity hover:opacity-90"
                    >
                      Open the live site
                    </a>
                  )}
                  {p.site && (
                    <a
                      href={p.site.url}
                      className="ui flex h-11 items-center rounded-full bg-[var(--brass-deep)] px-5 text-[0.9375rem] text-[var(--on-brass)] transition-opacity hover:opacity-90"
                    >
                      {p.site.label}
                    </a>
                  )}
                  {p.source && (
                    <a
                      href={p.source}
                      className="ui flex h-11 items-center rounded-full border border-[var(--ink)] px-5 text-[0.9375rem] transition-colors hover:border-[var(--brass)] hover:text-[var(--brass-deep)]"
                    >
                      Read the source
                    </a>
                  )}
                </div>
                {p.site && (
                  <p className="mt-2.5 text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">{p.site.note}</p>
                )}
              </section>
            )}
          </aside>
        </div>
      </div>

      {/* The case study: the questions a reviewer would otherwise have to ask,
          answered in the order they would ask them. Only the builds that can
          answer all of them carry one. */}
      {cs && (
        <section
          aria-labelledby="case-study"
          className="mx-auto max-w-[1440px] px-5 md:px-10"
        >
          {p.story ? (
            <details className="group border-t border-[var(--rule)] pt-10">
              <summary className="flex cursor-pointer list-none items-baseline justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <div>
                  <h2 id="case-study" className="display text-[length:var(--text-h2)]">
                    The technical story
                  </h2>
                  <span className="mt-2 block text-[1.0625rem] text-[var(--ink-2)]">
                    For developers and hiring panels: what was hard, what it cost, how to check it.
                  </span>
                </div>
                <span className="ui shrink-0 rounded-full border border-[var(--ink)] px-4 py-1.5 text-[0.9375rem] group-open:hidden">
                  Read it
                </span>
                <span className="ui hidden shrink-0 rounded-full border border-[var(--ink)] px-4 py-1.5 text-[0.9375rem] group-open:inline">
                  Close
                </span>
              </summary>
              <CaseStudyBody cs={cs} />
            </details>
          ) : (
            <>
              <h2
                id="case-study"
                className="display border-t border-[var(--rule)] pt-10 text-[length:var(--text-h2)]"
              >
                The case study
              </h2>
              <CaseStudyBody cs={cs} />
            </>
          )}
        </section>
      )}

      {related.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 pt-16 md:px-10">
          <h2 className="display border-t border-[var(--rule)] pt-10 text-[1.5rem]">
            Shares ground with
          </h2>
          <div className="mt-6 grid md:grid-cols-3">
            {related.map(({ p: r }) => (
              <Link
                key={r.slug}
                href={`/work/${r.slug}`}
                className="group border-t-[3px] border-[var(--rule)] py-5 transition-colors hover:border-[var(--brass)] md:mr-8"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
                  <h3 className="display text-[1.2rem] transition-colors group-hover:text-[var(--brass-deep)]">
                    {r.name}
                  </h3>
                  <StatusTag status={r.status} />
                </div>
                <p className="mt-2 text-[1.0625rem] leading-[1.6] text-[var(--ink-2)]">
                  {r.oneLiner}
                </p>
                <p className="ui mt-3 text-[0.875rem] text-[var(--ink-2)]">
                  {r.tags.filter((t) => p.tags.includes(t)).join(', ')}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      <nav
        aria-label="Other builds"
        className="mx-auto grid max-w-[1440px] border-t border-[var(--rule)] px-5 md:grid-cols-2 md:px-10"
      >
        {prev ? (
          <Link
            href={`/work/${prev.slug}`}
            className="group border-b border-[var(--rule)] py-7 md:border-b-0 md:border-r md:pr-8"
          >
            <span className="ui text-[length:var(--text-micro)] text-[var(--ink-2)]">Previous</span>
            <span className="display mt-1.5 block text-[1.4rem] transition-colors group-hover:text-[var(--brass-deep)]">
              {prev.name}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/work/${next.slug}`}
            className="group py-7 md:pl-8 md:text-right"
          >
            <span className="ui text-[length:var(--text-micro)] text-[var(--ink-2)]">Next</span>
            <span className="display mt-1.5 block text-[1.4rem] transition-colors group-hover:text-[var(--brass-deep)]">
              {next.name}
            </span>
          </Link>
        )}
      </nav>
    </article>
  )
}

/** The six answers, in the order a reviewer would ask the questions. */
function CaseStudyBody({ cs }: { cs: CaseStudy }) {
  return (
    <div className="mt-8 grid gap-x-16 gap-y-10 lg:grid-cols-2">
      <Answer q="Who needed this?" a={cs.problem} />
      <Answer q="What did I build?" a={cs.role} />
      <Answer q="What was hard?" a={cs.hard} />
      <Answer q="Why this architecture, and what did it cost?" a={cs.decision} />

      <section>
        <h3 className="ui border-t-[3px] border-[var(--brass)] pt-4 text-[1.0625rem]">
          How to check it
        </h3>
        <ol className="prose-body mt-3 space-y-2.5">
          {cs.verify.map((step, n) => (
            <li key={step} className="flex gap-3 text-[1.0625rem] leading-[1.6]">
              <span className="mono shrink-0 pt-[0.3em] text-[length:var(--text-micro)] text-[var(--ink-2)]">
                {String(n + 1).padStart(2, '0')}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      <Answer q="What is not there?" a={cs.limits} />
    </div>
  )
}

/** One question a reviewer would ask, and the answer, in that order. */
function Answer({ q, a }: { q: string; a: string }) {
  return (
    <section>
      <h3 className="ui border-t-[3px] border-[var(--rule)] pt-4 text-[1.0625rem]">{q}</h3>
      <p className="prose-body mt-3 text-[1.0625rem] leading-[1.68]">{a}</p>
    </section>
  )
}
