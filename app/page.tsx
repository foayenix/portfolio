import Link from 'next/link'
import { Caveat } from 'next/font/google'
import { SITE } from '@/data/site'
import { COUNTS, getProject } from '@/data/projects'
import LocalClock from '@/components/LocalClock'
import './desk.css'

const pencil = Caveat({ subsets: ['latin'], weight: '500' })

// The screenprint is an art atlas. Only objects are drawn from it.
// Links, text, time, focus states and mobile composition are native HTML.
const objects = [
  ['sanko', 'Sanko', 'My father’s medicine book', '/notes'],
  ['meanwhile', 'Meanwhile', 'A magazine studio', '/gallery/meanwhile'],
  ['jibewa', 'JÍBẸ́WÀ', 'A clock with one dial', '/gallery/jibewa'],
  ['ayeni', 'AYENI', 'Botanical drinks', '/gallery/ayeni'],
  ['proper', 'Proper', 'A map of your code', '/gallery/proper'],
]
const newWork = ['womi', 'tesi', 'sanko-field', 'tower', 'omitutu', 'the-sound-no-one-hears']

export default function Home() {
  return (
    <>
      <section className="desk" aria-label="Felix’s worktable">
        <nav aria-label="Main">
          <Link href="/" aria-label="Felix Ayeni home" className="autograph">
            <svg viewBox="0 0 100 80" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M6 23L66 6M29 12Q19 32 12 72M6 47L51 31M24 68Q59 42 86 10L82 69M44 50L97 39"/>
            </svg>
          </Link>
          <Link href="/work">All work</Link>
          <Link href="/notes">Notes</Link>
          <Link href="/profile">About</Link>
          <a href={`mailto:${SITE.email}`}>Contact <span className="upRight" aria-hidden>→</span></a>
        </nav>
        <div className="hello">
          <h1>Felix Ayeni</h1>
          <p>Creative technologist &amp; inventor</p>
          <span className={pencil.className}>Pick something up
            <svg viewBox="0 0 74 52" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" aria-hidden>
              <path d="M55 2Q61 28 18 46M17 36L16 47L31 46"/>
            </svg>
          </span>
        </div>
        <span className="prop sprig" aria-hidden />
        <span className="prop leaf" aria-hidden />
        <span className="prop clip" aria-hidden />
        {objects.map(([id, name, hint, href]) => (
          <Link className={`prop ${id}`} href={href} key={id} aria-label={`${name} · ${hint}`}>
            <span className="print" aria-hidden>
              {id === 'jibewa' && <LocalClock />}
            </span>
            <span className="caption">{name} · {hint} <span className="upRight" aria-hidden>→</span></span>
          </Link>
        ))}
      </section>
      <section className="fresh">
        <div>
          <h2>On my desk lately</h2>
          <Link href="/gallery/jibewa">Visit the gallery <span className="upRight" aria-hidden>→</span></Link>
        </div>
        {newWork.map(slug => {
          const p = getProject(slug)!
          return <Link key={slug} href={`/work/${slug}`}><strong>{p.name}</strong><span>{p.oneLiner}</span><b aria-hidden><span className="upRight" aria-hidden>→</span></b></Link>
        })}
        <Link className="seeAll" href="/work">All {COUNTS.builds} projects <span className="upRight" aria-hidden>→</span></Link>
      </section>
    </>
  )
}
