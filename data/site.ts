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

  // Two answers to "what do you do", for two readers. `title` is what somebody
  // who makes a clock, a compass and a magazine is, and it leads the site.
  // `role` is the job, in the words a recruiter searches for, and it leads the
  // About page and the structured data.
  title: 'inventor',
  role: 'AI Engineer · Full-stack Developer',
  location: 'United Kingdom',

  // The canonical address. Both this and foayenix.vercel.app serve the site;
  // this is the one printed in metadata, the sitemap and the share card.
  url: 'https://felixayeni.vercel.app',

  // The first thing the homepage says. Each sentence is one of the worlds on
  // the dial: JÍBẸ́WÀ, Uspass, Sanko.
  opening:
    'A clock with 32 worlds inside it. A compass for two people. A notebook for healers that listens.',

  // The search-result and share-card sentence. What I make, then what I can be
  // hired for.
  description:
    'Inventor in the UK. A clock with 32 worlds inside it, a compass for two people, a notebook for healers that listens. AI engineer and full-stack developer, open to a job or client work.',

  // The claim the rest of the site has to back up. Keep it literal.
  lede: 'I build software you can check. You can inspect the records, reproduce the results, and keep using the apps with the network off.',

  // The person, before the software. The site used to describe the builds
  // and never who made them or why. The paragraph about what the builds have
  // in common is not here: the About page makes that argument twelve times over,
  // from the builds themselves.
  bio: [
    'I’m an AI engineer and full-stack developer in the United Kingdom. I work across web, iOS and Flutter, on agents, games and developer tooling.',
    'Most of what I build starts as a problem I have. I wanted a training log that would not nag me, a backtester for a trading bot that had gone live without one, and somewhere to keep the AI answers worth rereading. Nobody asked for those. I built them because I wanted them to exist.',
    'I also build for clients, mostly small businesses that need to run their own site or stock without calling a developer. And I start ventures. Sanko is still going and Proper is just starting; others have closed, and each one says so. All three kinds are in the catalogue, labelled as what they are.',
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
