'use client'

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from 'react'
import s from './Dial.module.css'

/**
 * The homepage: a stack of full-screen worlds and one brass dial.
 *
 * Turning the dial, pressing it, scrolling, swiping and the arrow keys are all
 * the same movement. Underneath there is an ordinary scroll position, and the
 * whole picture is a function of it: `p` is how many worlds have been turned
 * through, world k opens as a circle growing out of the dial while p goes from
 * k - 1 to k, and the dial has turned that share of a full circle, so its
 * pointer always rests on one of the marks around it.
 *
 * The worlds are server-rendered children marked with `data-world`. This
 * component only paints them, straight onto the elements, because a scroll
 * that went through React state would render the page sixty times a second.
 * Without JavaScript they fall back to a plain page, one world under another
 * (see the <noscript> at the end).
 */

/** Share of the screen's height between two worlds. */
const TRAVEL = 0.6
/** How far off a world a scroll may stop before the dial carries on to the next. */
const NUDGE = 0.12

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n))

type Engine = {
  step: number
  p: number
  /** The world the dial last settled on, or is on its way to. */
  at: number
  /** Where the visitor's own movement began, so a pause is read the way they were going. */
  from: number
  /** Which way the wheel last went: 1 on, -1 back, 0 when it was not the wheel. */
  heading: number
  moving: boolean
  touching: boolean
  turned: boolean
  drag: { angle: number; sum: number; from: number } | null
  frame: number
  timer: ReturnType<typeof setTimeout> | undefined
  cx: number
  cy: number
  r0: number
  reach: number
}

export default function Dial({
  stops,
  children,
}: {
  /** The worlds in order. `id` is the part after # in the address. */
  stops: { id: string; name: string }[]
  children: ReactNode
}) {
  const last = stops.length - 1
  /** Degrees of dial between two worlds: one mark to the next. */
  const degrees = 360 / stops.length
  const [cur, setCur] = useState(0)

  const root = useRef<HTMLDivElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const dial = useRef<HTMLDivElement>(null)
  const engine = useRef<Engine>({
    step: 0, p: 0, at: 0, from: 0, heading: 0, moving: false, touching: false, turned: false, drag: null,
    frame: 0, timer: undefined, cx: 0, cy: 0, r0: 0, reach: 0,
  })

  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const paint = useCallback(() => {
    const e = engine.current
    const el = root.current
    const sc = scroller.current
    if (!e.step || !el || !sc) return

    const p = clamp(sc.scrollTop / e.step, 0, last)
    const near = Math.round(p)
    const still = calm()
    e.p = p

    const worlds = el.querySelectorAll<HTMLElement>('[data-world]')
    worlds.forEach((w, k) => {
      let open = k === 0 ? 1 : clamp(p - k + 1, 0, 1)
      if (open > 0.996) open = 1
      if (still) open = open >= 0.5 ? 1 : 0
      // A world with the next one fully open on top of it costs nothing to hide.
      const buried = k < last && p - k > 0.997
      const inner = e.r0 * 0.6
      const r = inner + (e.reach - inner) * Math.pow(open, 1.35)
      w.style.visibility = open > 0.004 && !buried ? 'visible' : 'hidden'
      w.style.clipPath =
        open === 1 ? 'none' : `circle(${r.toFixed(1)}px at ${e.cx.toFixed(1)}px ${e.cy.toFixed(1)}px)`
      w.style.setProperty('--open', still ? '1' : open.toFixed(3))
      w.inert = k !== near
    })

    el.querySelectorAll<HTMLElement>('[data-turns]').forEach((t) => {
      t.style.transform = `rotate(${(p * degrees).toFixed(2)}deg)`
    })

    // The marks around the dial take the ink of whichever world is behind them.
    const behind = still ? near : p % 1 > 0.16 ? Math.ceil(p) : Math.floor(p)
    el.style.setProperty('--dial-ink', worlds[behind]?.dataset.ink ?? '#ffffff')

    // The clock has a dial of its own, and the picture is placed so that it
    // sits exactly under this one. There, this one steps aside, unless the
    // picture never arrived.
    const clock = el.querySelector<HTMLImageElement>('img[data-own-dial]')
    const away =
      clock && clock.naturalWidth > 0
        ? Math.min(1, Math.abs(p - Number(clock.dataset.ownDial)) * 7)
        : 1
    el.querySelectorAll<HTMLElement | SVGElement>('[data-fades]').forEach((f) => {
      f.style.opacity = String(away)
    })

    setCur(near)
  }, [last, degrees])

  const stop = useCallback(() => {
    const e = engine.current
    cancelAnimationFrame(e.frame)
    if (e.moving && scroller.current) e.from = scroller.current.scrollTop / e.step
    e.moving = false
    e.heading = 0
  }, [])

  const go = useCallback(
    (to: number) => {
      const e = engine.current
      const sc = scroller.current
      if (!sc || !e.step) return
      const k = clamp(to, 0, last)
      stop()
      clearTimeout(e.timer)
      e.at = k

      const from = sc.scrollTop
      const end = k * e.step
      const far = Math.abs(end - from) / e.step
      if (calm() || far < 0.01) {
        e.from = k
        sc.scrollTop = end
        return
      }

      const ms = 420 + 620 * Math.min(2, far)
      const t0 = performance.now()
      e.moving = true
      const tick = (t: number) => {
        const x = clamp((t - t0) / ms, 0, 1)
        const eased = x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
        sc.scrollTop = from + (end - from) * eased
        if (x < 1) e.frame = requestAnimationFrame(tick)
        else {
          e.from = k
          e.moving = false
        }
      }
      e.frame = requestAnimationFrame(tick)
    },
    [last, stop],
  )

  /** Once a scroll has come to rest between two worlds, finish the turn. */
  const settle = useCallback(() => {
    const e = engine.current
    clearTimeout(e.timer)
    if (e.moving || e.drag || e.touching) return
    e.timer = setTimeout(() => {
      const sc = scroller.current
      if (!sc || Math.abs(sc.scrollTop - e.at * e.step) < 1.5) return
      const d = e.heading || e.p - e.from
      if (d > 0) go(Math.ceil(e.p - NUDGE))
      else if (d < 0) go(Math.floor(e.p + NUDGE))
      else go(Math.round(e.p))
    }, 150)
  }, [go])

  // Before the first paint, so a link to /#tokasi opens on Tokasi.
  useLayoutEffect(() => {
    const e = engine.current
    const el = root.current!
    const sc = scroller.current!
    const hash = decodeURIComponent(window.location.hash.slice(1))
    // Tokasi was called Quire, and links to /#quire are still out there.
    const wanted = stops.findIndex((x) => x.id === (hash === 'quire' ? 'tokasi' : hash))
    if (wanted > 0) e.at = wanted
    // Someone may have scrolled before this script arrived. Keep their place.
    else if (sc.scrollTop > 0) e.at = clamp(Math.round(sc.scrollTop / (el.clientHeight * TRAVEL)), 0, last)

    const measure = () => {
      if (!el.clientWidth || !el.clientHeight) return
      const a = el.getBoundingClientRect()
      const b = dial.current!.getBoundingClientRect()
      e.cx = b.left + b.width / 2 - a.left
      e.cy = b.top + b.height / 2 - a.top
      e.r0 = b.width / 2
      e.reach = Math.hypot(e.cx, e.cy) + 4
      e.step = el.clientHeight * TRAVEL
      e.from = e.at
      sc.scrollTop = e.at * e.step
      paint()
    }

    const onScroll = () => {
      paint()
      settle()
    }
    const onWheel = (w: WheelEvent) => {
      stop()
      e.heading = Math.sign(w.deltaY)
    }
    const onTouch = () => {
      e.touching = true
      stop()
    }
    const onRelease = () => {
      e.touching = false
      settle()
    }

    measure()
    const resized = new ResizeObserver(measure)
    resized.observe(el)
    sc.addEventListener('scroll', onScroll, { passive: true })
    sc.addEventListener('wheel', onWheel, { passive: true })
    sc.addEventListener('touchstart', onTouch, { passive: true })
    sc.addEventListener('touchend', onRelease, { passive: true })
    sc.addEventListener('touchcancel', onRelease, { passive: true })
    const clock = el.querySelector('img[data-own-dial]')
    clock?.addEventListener('load', paint)

    return () => {
      resized.disconnect()
      sc.removeEventListener('scroll', onScroll)
      sc.removeEventListener('wheel', onWheel)
      sc.removeEventListener('touchstart', onTouch)
      sc.removeEventListener('touchend', onRelease)
      sc.removeEventListener('touchcancel', onRelease)
      clock?.removeEventListener('load', paint)
      clearTimeout(e.timer)
      stop()
    }
  }, [paint, settle, stop, stops, last])

  // Keep the address in step, so Back returns to the world a visitor left
  // from and any world can be linked to. It replaces the entry rather than
  // adding one: turning through twelve worlds should not take twelve Backs to undo.
  useEffect(() => {
    const t = setTimeout(() => {
      const { pathname, search, hash } = window.location
      const want = cur === 0 ? '' : `#${stops[cur].id}`
      if (hash !== want) window.history.replaceState(window.history.state, '', pathname + search + want)
    }, 400)
    return () => clearTimeout(t)
  }, [cur, stops])

  const onKey = useCallback(
    (e: KeyboardEvent | ReactKeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const { at } = engine.current
      const to = (
        {
          ArrowRight: at + 1, ArrowDown: at + 1, PageDown: at + 1,
          ArrowLeft: at - 1, ArrowUp: at - 1, PageUp: at - 1,
          Home: 0, End: last,
        } as Record<string, number>
      )[e.key]
      if (to === undefined) return
      e.preventDefault()
      go(to)
    },
    [go, last],
  )

  // The arrow keys work wherever the focus is. There is nothing else on the
  // page for them to move.
  useEffect(() => {
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onKey])

  const angle = (e: ReactPointerEvent) => {
    const b = dial.current!.getBoundingClientRect()
    return (
      (Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180) / Math.PI
    )
  }

  const onDown = (e: ReactPointerEvent<HTMLButtonElement>) => {
    const g = engine.current
    stop()
    clearTimeout(g.timer)
    g.turned = false
    g.drag = { angle: angle(e), sum: 0, from: scroller.current!.scrollTop }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  const onMove = (e: ReactPointerEvent) => {
    const g = engine.current
    if (!g.drag) return
    const now = angle(e)
    let by = now - g.drag.angle
    if (by > 180) by -= 360
    if (by < -180) by += 360
    g.drag.angle = now
    g.drag.sum += by
    // A press always wobbles a little. Past five degrees it is a turn.
    if (Math.abs(g.drag.sum) > 5) {
      g.turned = true
      scroller.current!.scrollTop = g.drag.from + (g.drag.sum / degrees) * g.step
    }
  }

  const onUp = () => {
    const g = engine.current
    if (!g.drag) return
    g.drag = null
    if (g.turned) go(Math.round(g.p))
    else settle()
  }

  const onPress = () => {
    const g = engine.current
    if (g.turned) {
      g.turned = false
      return
    }
    go(g.at < last ? g.at + 1 : 0)
  }

  // Every world repeats the name at the top left, as a link home. Here, home
  // is this page, so it turns the dial back instead of loading it again.
  const onHome = (e: ReactMouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    if (!(e.target as HTMLElement).closest('[data-home]')) return
    e.preventDefault()
    go(0)
  }

  const next = cur < last ? stops[cur + 1].name : null
  const hint = cur === 0 ? 'Turn it, or press it' : next ? `Next: ${next}` : 'Back to the start'

  return (
    <div ref={root} className={s.root} data-dial-root>
      <div ref={scroller} className={s.scroller} data-scroller>
        <div className={s.pin} data-pin>
          <main id="main" className={s.stage} data-stage onClick={onHome}>
            {children}

            <div ref={dial} className={s.dial} data-dial>
              <svg data-fades className={s.ticks} viewBox="-130 -130 260 260" aria-hidden="true">
                {stops.map((x, k) => (
                  <path key={x.id} d="M0-126V-114" transform={`rotate(${(k * 360) / stops.length})`} />
                ))}
              </svg>
              <button
                type="button"
                className={s.knob}
                aria-label={next ? `Dial. Next: ${next}` : 'Dial. Back to the start'}
                onClick={onPress}
                onPointerDown={onDown}
                onPointerMove={onMove}
                onPointerUp={onUp}
                onPointerCancel={onUp}
              >
                <span data-fades className={s.face}>
                  <span data-turns className={s.grip} />
                  <span className={s.shade} />
                  <span className={s.rim} />
                  <span className={s.metal} />
                  <span data-turns className={s.pointer} />
                </span>
              </button>
            </div>
            <p className={s.hint} data-hint aria-hidden="true">
              {hint}
            </p>
            <p className="sr-only" role="status">
              {stops[cur].name}, {cur + 1} of {stops.length}
            </p>
          </main>
        </div>
        <div className={s.track} data-track aria-hidden="true" style={{ height: `${last * TRAVEL * 100 + 100}cqh` }} />
      </div>

      {/* No JavaScript, no dial: the worlds stack in the same scroller. It keeps
          its size, which is what their layouts are chosen by. */}
      <noscript>
        <style>{`
          [data-pin],[data-stage]{position:static!important;height:auto!important;overflow:visible!important}
          [data-world]{position:relative!important;height:100cqh!important;visibility:visible!important}
          [data-dial],[data-hint],[data-track]{display:none!important}
        `}</style>
      </noscript>
    </div>
  )
}
