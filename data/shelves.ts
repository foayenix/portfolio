import { PROJECTS, type Project } from './projects'

// The whole catalogue, sorted by what each thing is for.
//
// data/projects.ts says why a build exists and what it is made of. Neither is
// what a visitor asks first, which is "what does it do for somebody". So the
// list on /work is grouped here, by hand, and each build gets one line of a
// few plain words.
//
// Every build is on exactly one shelf. That is checked below when the site is
// built, so a new entry in data/projects.ts that nobody shelved fails the
// build instead of quietly going missing from the list.

export type Shelf = {
  id: string
  name: string
  /** [slug, what it does in under ten words] */
  items: [slug: string, line: string][]
}

export const SHELVES: Shelf[] = [
  {
    id: 'home',
    name: 'Home and people',
    items: [
      ['jibewa', 'A bedside clock with 32 living worlds'],
      ['uspass', 'A compass for two people'],
      ['uspace', 'Rewrites the heated message you’re about to send'],
      ['plave', 'Turns a wishlist into a savings plan'],
      ['housemate', 'Runs a shared house without the group-chat chaos'],
      ['pact', 'Keeps what you agreed as a living record'],
      ['pank', 'Says when you can afford the big thing'],
      ['artisan', 'Finds a local tradesperson'],
    ],
  },
  {
    id: 'medicine',
    name: 'Traditional medicine',
    items: [
      ['sanko', 'Practitioners’ records, kept by WhatsApp'],
      ['sanko-atlas', 'Finds the plant behind a local name'],
      ['sanko-africa', 'Sanko’s own site, with a demo to try'],
      ['sanko-funding-radar', 'Finds grants for Sanko, with sources and deadlines'],
      ['sanko-vision-demo', 'One record, seen by four different people'],
      ['the-deposit-ledger', 'Logs daily research and a medicinal-plant corpus'],
      ['yemkem-school', 'A herbal-medicine school’s courses and public pages'],
      ['ybs', 'Stock and sales for a herbal-medicine maker'],
      ['yemkem-apothecary', 'A shop design for a Lagos herbal house'],
    ],
  },
  {
    id: 'body',
    name: 'Health and body',
    items: [
      ['sett', 'A calm record of everything you train'],
      ['iris', 'Turns a photo of your iris into art'],
      ['sana', 'Finds credible complementary-medicine practitioners'],
      ['pal', 'Photograph a gym machine, learn how to use it'],
      ['fast-journal', 'A daily check-in that works offline'],
    ],
  },
  {
    id: 'reading',
    name: 'Reading and study',
    items: [
      ['quire', 'A thesis on one canvas, threaded to its sources'],
      ['meanwhile', 'Magazines that companies publish and readers collect'],
      ['fathom', 'Finds how deep you understand something, then tutors the gap'],
      ['shelf', 'A reading library for AI answers worth keeping'],
      ['study-local', 'Turns a text, PDF or video into a study plan'],
      ['ai-engineering-commons', 'A community knowledge hub for AI engineers'],
      ['xbm', 'Makes your X bookmarks searchable'],
      ['fieldwork', 'My own study portal for AI and robotics'],
    ],
  },
  {
    id: 'builders',
    name: 'Tools for builders',
    items: [
      ['left-running', 'Shows what your Mac is still running after you stop'],
      ['proper', 'Reads a codebase built with AI and reports its health'],
      ['tesi', 'Keeps a project outside any one AI chat'],
      ['edo', 'Tests a website like a real user before launch'],
      ['bob', 'Can software draw a house an engineer would sign off?'],
      ['tbot', 'Tests a currency-trading bot against the past'],
      ['investment-os', 'Tests Bitcoin ideas with pretend money'],
      ['portfolio', 'The site you’re on'],
    ],
  },
  {
    id: 'time',
    name: 'Time and work',
    items: [
      ['margin', 'Time budgets, and whether they happened'],
      ['trueday', 'Tracks your day from the lock screen'],
      ['bishop', 'Sorts your inbox and shows where it goes'],
      ['tower', 'A founder’s workspace where each floor is a venture'],
    ],
  },
  {
    id: 'play',
    name: 'Play',
    items: [
      ['football-frenzy', 'Five-a-side football with seasons, wages and ageing'],
      ['i-am', 'A timed riddle game with a leaderboard'],
    ],
  },
  {
    id: 'places',
    name: 'Shops, venues and communities',
    items: [
      ['crescent-moon', 'A wine bar’s site, and the app behind it'],
      ['dansville-accessories', 'A bracelet shop its owner runs from a phone'],
      ['dansville-catering', 'One family, five businesses, in Colchester'],
      ['arena-lounge', 'A restaurant site its owner can edit'],
      ['cork-podcast-studio', 'A podcast studio’s bookings and whole working day'],
      ['nazarites', 'A student-led Christian community’s site'],
      ['desi-tailors', 'A bespoke South Asian tailor in Barking'],
    ],
  },
]

const SHELVED = SHELVES.flatMap((s) => s.items.map(([slug]) => slug))

{
  const known = new Set(PROJECTS.map((p) => p.slug))
  const unknown = SHELVED.filter((slug) => !known.has(slug))
  const twice = SHELVED.filter((slug, i) => SHELVED.indexOf(slug) !== i)
  const missing = [...known].filter((slug) => !SHELVED.includes(slug))
  if (unknown.length || twice.length || missing.length) {
    throw new Error(
      `data/shelves.ts: ${[
        unknown.length && `no build named ${unknown.join(', ')}`,
        twice.length && `shelved twice: ${twice.join(', ')}`,
        missing.length && `not on any shelf: ${missing.join(', ')}`,
      ]
        .filter(Boolean)
        .join('; ')}`,
    )
  }
}

/** Every build in the order the list shows it, which is the order a reader pages through. */
export const IN_ORDER: Project[] = SHELVED.map((slug) => PROJECTS.find((p) => p.slug === slug)!)
