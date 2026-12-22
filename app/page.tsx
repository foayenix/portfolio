import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import Dial from '@/components/Dial'
import { COUNTS } from '@/data/projects'
import { IN_ORDER } from '@/data/shelves'
import { getWorld } from '@/data/worlds'
import { SITE } from '@/data/site'
import s from './worlds.module.css'

// The worlds, in the order the dial turns to them. Each is a plain
// server-rendered section; components/Dial.tsx does the turning.
//
// A new world is a section here, a line in STOPS, and its colours in
// data/worlds.ts. The dial counts them for itself.

// When a screen is upright enough for worlds.module.css to stack each world.
const UPRIGHT = '(orientation: portrait), (max-width: 700px) and (min-height: 521px)'

const REST = IN_ORDER.filter((p) => !getWorld(p.slug))

const STOPS = [
  { id: 'start', name: SITE.name },
  { id: 'jibewa', name: 'JÍBẸ́WÀ' },
  { id: 'uspass', name: 'Uspass' },
  { id: 'sanko', name: 'Sanko' },
  { id: 'quire', name: 'Quire' },
  { id: 'left-running', name: 'Left Running' },
  { id: 'meanwhile', name: 'Meanwhile' },
  { id: 'more', name: `${REST.length} more` },
]

function World({
  id,
  label,
  className,
  children,
}: {
  id: string
  label: string
  className: string
  children: ReactNode
}) {
  const k = STOPS.findIndex((x) => x.id === id)
  const colours = getWorld(id)
  // Everything past the first waits, hidden, for the dial to open it.
  const style: CSSProperties | undefined = k > 0 ? { visibility: 'hidden' } : undefined
  return (
    <section
      data-world={id}
      data-ink={colours?.ink ?? (id === 'more' ? '#1d2735' : '#ffffff')}
      aria-label={label}
      className={`${s.world} ${className}`}
      style={style}
    >
      {children}
      <nav aria-label="Site" className={s.nav}>
        {k > 0 && (
          <Link href="/" data-home>
            {SITE.name}
          </Link>
        )}
        <Link href="/work">All {COUNTS.builds}</Link>
        <Link href="/profile">About</Link>
      </nav>
    </section>
  )
}

/* The pictures are plain <img>: they are already the size they are shown at,
   and the clock's has to load as itself for the dial to know it is there. */
/* eslint-disable @next/next/no-img-element */

export default function Home() {
  return (
    <Dial stops={STOPS}>
      <World id="start" label={`${SITE.name}, ${SITE.title}`} className={s.opening}>
        <picture className={s.shot}>
          <source media={UPRIGHT} srcSet="/worlds/whale-tall.webp" />
          <img
            className={s.art}
            src="/worlds/whale-wide.webp"
            alt="A whale carrying a village on its back above misty mountains."
            fetchPriority="high"
          />
        </picture>
        <div className={s.wash} aria-hidden="true" />
        <div className={s.copy}>
          <h1 className={s.big}>
            {SITE.name}, {SITE.title}
          </h1>
          <p className={s.text}>{SITE.opening} Turn the dial.</p>
          <p className={s.links}>
            <Link href="/profile#hire">Open to a job or client work</Link>
          </p>
        </div>
        <p className={`${s.caption} ${s.wideOnly}`}>
          This whale lives in the clock. It is one of the 32.
        </p>
      </World>

      <World id="jibewa" label="JÍBẸ́WÀ" className={s.jibewa}>
        <img
          className={s.art}
          data-own-dial="1"
          src="/worlds/clock.webp"
          alt="Render of a bedside clock with a moonlit sea on its screen and one brushed metal dial."
          decoding="async"
        />
        <div className={s.copy}>
          <h2 className={s.big} lang="yo">
            JÍBẸ́WÀ
          </h2>
          <p className={s.text}>
            The bedside clock I’m building. One dial, and 32 living worlds to wake up to. The
            software runs today. The body is still a render.
          </p>
          <p className={s.links}>
            <a href="https://jibewa.com">Visit jibewa.com</a>
            <Link href="/work/jibewa">How it’s made</Link>
          </p>
        </div>
      </World>

      <World id="uspass" label="Uspass" className={s.uspass}>
        <div className={s.copy}>
          <h2 className={s.big}>A compass for two people</h2>
          <p className={`${s.text} ${s.wideOnly}`}>
            Uspass points at your person and tells you how far away they are. Poke them, send a
            line, or leave ten seconds of your voice. Your exact location never leaves the phone.
          </p>
          <p className={s.links}>
            <a href="https://uspass.vercel.app">Open Uspass</a>
            <Link href="/work/uspass">How it works</Link>
          </p>
        </div>
        <picture className={s.shot}>
          <source media={UPRIGHT} srcSet="/worlds/uspass-ring.webp" />
          <img
            className={s.phone}
            src="/worlds/uspass.webp"
            alt="Uspass on a phone: a compass ring with a dotted line pointing to Sam, 2.0 miles away, north-east."
            decoding="async"
          />
        </picture>
      </World>

      <World id="sanko" label="Sanko" className={s.sanko}>
        <div className={s.columns}>
          <div>
            <ul className={`${s.big} ${s.names}`}>
              <li>
                <span lang="yo">Ewúro</span>
                <small>Yorùbá</small>
              </li>
              <li>
                <span lang="ig">Onugbu</span>
                <small>Igbo</small>
              </li>
              <li>
                <span lang="ha">Shuwaka</span>
                <small>Hausa</small>
              </li>
              <li>
                <span>Bitter leaf</span>
                <small>English</small>
              </li>
            </ul>
            <p className={s.filed}>One plant. Sanko files it as Vernonia amygdalina.</p>
          </div>
          <div className={s.about}>
            <h2 className={s.big}>Sanko</h2>
            <p className={s.text}>
              Practitioners of African traditional medicine send a WhatsApp message in their own
              language. Sanko turns it into a record they won’t lose.
            </p>
            <p className={`${s.text} ${s.stage}`}>
              Built, not yet in use.
              <span className={s.wideOnly}> The pilot is waiting on a WhatsApp number.</span>
            </p>
            <p className={s.links}>
              <Link href="/work/sanko">How Sanko works</Link>
            </p>
          </div>
        </div>
      </World>

      <World id="quire" label="Quire" className={s.quire}>
        <div className={s.copy}>
          <h2 className={s.big}>Quire</h2>
          <div className={s.beside}>
            <p className={s.text}>
              A thesis on one canvas. Papers, highlights and your own chapters, with a thread from
              what you wrote back to what you read.
            </p>
            <p className={s.links}>
              <a href="https://myquire.vercel.app">Try Quire</a>
              <Link href="/work/quire">How it works</Link>
            </p>
          </div>
        </div>
        <picture className={s.shot}>
          <source media={UPRIGHT} srcSet="/worlds/quire-tall.webp" />
          <img
            className={s.canvas}
            src="/worlds/quire-wide.webp"
            alt="The Quire canvas: source papers joined by curved red threads to the paragraphs that cite them."
            decoding="async"
          />
        </picture>
      </World>

      <World id="left-running" label="Left Running" className={s.left}>
        <img
          className={s.window}
          src="/worlds/left-running.webp"
          alt="A Left Running window listing the apps, local models and servers using memory on a Mac."
          decoding="async"
        />
        <div className={s.copy}>
          <h2 className={s.big}>
            <span>You finished coding.</span>
            <span>Your Mac didn’t.</span>
          </h2>
        </div>
        <div className={s.beside}>
          <p className={s.text}>
            Left Running finds the servers, containers and local AI models still awake on your Mac,
            and shows what stopping each one would do.
          </p>
          <p className={s.links}>
            <a href="https://left-running.vercel.app">Try the demo</a>
            <Link href="/work/left-running">How it works</Link>
          </p>
        </div>
      </World>

      <World id="meanwhile" label="Meanwhile" className={s.meanwhile}>
        <div className={s.shot}>
          <img
            className={s.art}
            src="/worlds/meanwhile.webp"
            alt="Magazine cover art: yellow steps climbing through a red arch to a blue sky."
            decoding="async"
          />
        </div>
        <div className={s.wash} aria-hidden="true" />
        <div className={s.copy}>
          <h2 className={s.big}>Meanwhile</h2>
          <p className={s.text}>
            Companies publish their own magazines. You follow the ones you like and keep the issues
            on a shelf.
          </p>
          <p className={s.text}>
            Working, and still private. The cover is from an example issue.
          </p>
          <p className={s.links}>
            <Link href="/work/meanwhile">How it works</Link>
          </p>
        </div>
      </World>

      <World id="more" label={`${REST.length} more`} className={s.rest}>
        <div className={s.copy}>
          <h2 className={s.big}>{REST.length} more</h2>
          <p className={s.names}>
            {REST.map((p, i) => (
              <span key={p.slug}>
                {i > 0 && ', '}
                <Link href={`/work/${p.slug}`} prefetch={false}>
                  {p.name}
                </Link>
              </span>
            ))}
            .
          </p>
          <p className={s.links}>
            <Link href="/work">See all {COUNTS.builds} as a list</Link>
          </p>
        </div>
      </World>
    </Dial>
  )
}
