import { ImageResponse } from 'next/og'
import { SITE } from '@/data/site'
import { BY_ORIGIN, ORIGIN, ORIGIN_ORDER } from '@/data/projects'

// The card a link to this site unfurls into. Without it a shared link is a
// bare line of text, which is how most people will first meet the site.
export const alt = `${SITE.name}, ${SITE.role}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'
// Prerendered, so the static export can write it to a file.
export const dynamic = 'force-static'

const PAPER = '#e6e5df'
const INK = '#12233d'
const INK_2 = '#4e5c72'
const FLO = '#e0316b'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: PAPER,
          color: INK,
          padding: '64px 72px',
          borderTop: `14px solid ${FLO}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 30, fontWeight: 600 }}>
          <div style={{ display: 'flex', position: 'relative', width: 30, height: 30, marginRight: 18 }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: 21, height: 21, background: INK }} />
            <div style={{ position: 'absolute', left: 9, top: 9, width: 21, height: 21, background: FLO }} />
          </div>
          {SITE.name}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              fontSize: 92,
              fontWeight: 700,
              letterSpacing: -3.5,
              lineHeight: 1,
            }}
          >
            <span>AI engineer and</span>
            <span>full-stack developer.</span>
          </div>
          <div style={{ display: 'flex', marginTop: 28, fontSize: 32, color: INK_2 }}>
            AI agents, local-first apps, and the software a business runs on.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            borderTop: `2px solid ${INK}`,
            paddingTop: 22,
            fontSize: 26,
          }}
        >
          {ORIGIN_ORDER.map((o) => (
            <div key={o} style={{ display: 'flex', alignItems: 'baseline', marginRight: 56 }}>
              <span style={{ fontSize: 44, fontWeight: 700, marginRight: 12 }}>
                {BY_ORIGIN[o].length}
              </span>
              <span style={{ color: INK_2 }}>{ORIGIN[o].short.toLowerCase()}</span>
            </div>
          ))}
          <div style={{ display: 'flex', marginLeft: 'auto', color: INK_2, alignSelf: 'flex-end' }}>
            {SITE.location}
          </div>
        </div>
      </div>
    ),
    size,
  )
}
