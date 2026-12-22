// The one place personal details live. Nothing here is invented: the contact
// details come from foayenix/cv-site or the GitHub API, and the prose makes no
// claim the catalogue does not back.
//
// The bio used to say everything here was finished end to end, which the
// catalogue itself contradicted: a prototype and an experiment are listed as
// such, and several builds deliberately have no login. Completion is now a
// per-build fact, carried by `status` in data/projects.ts, and this file says
// nothing about it.

export const SITE = {
  name: 'Felix Ayeni',

  // Two answers to "what do you do", for two readers. `title` is the old trade
  // that made clocks, compasses and dials, and it leads the site. On its own it
  // can be heard as guitars, so the line under it always says "out of software".
  // `role` is the job, in the words a recruiter searches for, and it is in the
  // About page and the structured data.
  title: 'instrument maker',
  role: 'AI Engineer · Full-stack Developer',
  location: 'United Kingdom',

  // The canonical address. Both this and foayenix.vercel.app serve the site;
  // this is the one printed in metadata, the sitemap and the share card.
  url: 'https://felixayeni.vercel.app',

  // The first thing the homepage says. After the first sentence, each one is a
  // world on the dial: JÍBẸ́WÀ, Uspass, Sanko.
  opening:
    'I make mine out of software. A clock with 32 worlds inside it. A compass for two people. A notebook for healers that listens.',

  // The search-result and share-card sentence. What I make, then what I can be
  // hired for.
  description:
    'I make instruments out of software: a clock with 32 worlds inside it, a compass for two people, a notebook for healers that listens. AI engineer and full-stack developer in the UK, open to a job or client work.',

  // Why the title is the title. It sits under the About page's heading.
  lede: 'Clocks and compasses used to come from instrument makers. It’s still the best name I have for what I do, except that mine are made of software.',

  // The person, before the software. The site used to describe the builds
  // and never who made them or why. The paragraph about what the builds have
  // in common is not here: the About page makes that argument twelve times over,
  // from the builds themselves.
  bio: [
    'I’m an AI engineer and full-stack developer in the United Kingdom. I work across web, iOS and Flutter, on agents, games and developer tools.',
    'Most of what I make starts as something I want and can’t find. I had a trading bot running with no way to test it, so I built the test. I wanted somewhere to keep the AI answers worth rereading, so I built a shelf. Nobody asked for those.',
    'I like an instrument you can check. Where I can, I keep the records open, show how a number was reached, and let the thing work with the network off.',
    'I also build for other people. A wine bar, a bracelet shop, a podcast studio and a tailor are all in here. And I start ventures. Sanko, the notebook for healers, is still going, and Proper is just starting. Others have closed, and each one says so.',
  ],

  // The hiring route, said plainly rather than implied by a contact link.
  hiring: {
    headline: 'Open to employment and to client work.',
    roles: ['AI Engineer', 'Full-stack Engineer', 'Software Engineer'],
    body: 'I’m looking for a role building AI systems or full-stack products, and I take on client work alongside it. Tell me what you need built and roughly when, and I’ll reply within a few days.',
  },

  email: 'foayenix@gmail.com',
  phone: '07365 017665',
  phoneHref: 'tel:+447365017665',
  github: 'https://github.com/foayenix',

  // Set these and the buttons appear; leave them empty and nothing renders.
  // No placeholder URL is ever put here: a dead CV link costs more than a
  // missing one.
  cv: '',
  linkedin: '',
}

/** A mailto that opens with the build named, for the ones nobody can open. */
export function walkthroughHref(buildName: string) {
  return `mailto:${SITE.email}?subject=${encodeURIComponent(`Walkthrough: ${buildName}`)}`
}
