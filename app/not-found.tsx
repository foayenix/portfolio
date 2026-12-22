import Link from 'next/link'
import SiteFrame from '@/components/SiteFrame'
import { COUNTS } from '@/data/projects'

export default function NotFound() {
  return (
    <SiteFrame>
      <section className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <h1 className="display text-[length:var(--text-h1)]">There’s no world here.</h1>
        <p className="prose-body mt-6 text-[length:var(--text-lede)]">
          That page doesn’t exist, or it has moved.
        </p>
        <p className="ui mt-8 flex flex-wrap gap-3 text-[1.0625rem]">
          <Link
            href="/"
            className="flex h-12 items-center rounded-full bg-[var(--brass-deep)] px-6 text-[var(--on-brass)] transition-opacity hover:opacity-90"
          >
            Go to the dial
          </Link>
          <Link
            href="/work"
            className="flex h-12 items-center rounded-full border-2 border-[var(--ink)] px-6 hover:bg-[var(--paper-hi)]"
          >
            See all {COUNTS.builds}
          </Link>
        </p>
      </section>
    </SiteFrame>
  )
}
