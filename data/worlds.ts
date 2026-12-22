import { PROJECTS } from './projects'

// The builds that have a world of their own on the dial, in the order the
// dial reaches them, and the two colours each world is made of.
//
// The same pair paints the world on the homepage, the dot beside the build in
// the list, and the top of its own page, so a visitor who follows a link
// arrives in the colour they left. The opening and the list are worlds too,
// but they are not builds, so they are only on the homepage.

export type World = {
  /** The build. Must exist in data/projects.ts. */
  slug: string
  /** The ground the world is painted on. */
  ground: string
  /** The ink on it. At least 4.5:1 against the ground. */
  ink: string
  /** The dot in the list, where the ground would not show up on the page. */
  dot?: string
}

export const WORLDS: World[] = [
  { slug: 'jibewa', ground: '#1c1d20', ink: '#ffffff' },
  { slug: 'uspass', ground: '#2e3cf5', ink: '#ffffff' },
  { slug: 'quire', ground: '#f5efe6', ink: '#5c1b20', dot: '#5c1b20' },
  { slug: 'sanko', ground: '#080840', ink: '#ffffff' },
  { slug: 'left-running', ground: '#b34700', ink: '#ffffff' },
  { slug: 'proper', ground: '#ffffff', ink: '#0b0b0b', dot: '#0b0b0b' },
  { slug: 'football-frenzy', ground: '#050a10', ink: '#cdff4f', dot: '#8ccc00' },
  { slug: 'dansville-accessories', ground: '#f4b9c0', ink: '#3b0d18', dot: '#e58a96' },
  { slug: 'tesi', ground: '#17513b', ink: '#ffffff' },
  { slug: 'meanwhile', ground: '#bd1b0a', ink: '#ffffff' },
]

for (const { slug } of WORLDS) {
  if (!PROJECTS.some((p) => p.slug === slug)) {
    throw new Error(`data/worlds.ts: no build named "${slug}"`)
  }
}

export const getWorld = (slug: string) => WORLDS.find((w) => w.slug === slug)
