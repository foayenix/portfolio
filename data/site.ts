// The one place personal details live. Nothing here is invented: the contact
// details come from foayenix/cv-site or the GitHub API, and the prose makes no
// claim the catalogue does not back.
//
// The site used to describe the software and never the person who made it. A
// reader hiring someone wants to know how they work before what they shipped,
// so the bio now says that first: for myself, for clients, and as ventures.
// How far each build got is still a per-build fact, carried by `status` in
// data/projects.ts.

export const SITE = {
  name: 'Felix Ayeni',
  role: 'AI Engineer · Full-stack Developer',
  location: 'United Kingdom',

  // The canonical address. Both this and foayenix.vercel.app serve the site;
  // this is the one printed in metadata, the sitemap and the share card.
  url: 'https://felixayeni.vercel.app',

  // How I work, before what I have made. This is the sentence the homepage
  // leads with, so it has to be true of the catalogue as a whole.
  lede: 'I build for myself first. Most of this catalogue started as a problem I had; the rest is work for clients and ventures I started.',

  // What the builds have in common. Keep it literal.
  thesis:
    'What they share is that you can check them: inspect the records, reproduce the results, and keep using most of them with the network off.',

  // The search-result and share-card sentence. One line, role first.
  description:
    'AI engineer and full-stack developer in the UK. Tools I built for myself, client work, and ventures I started, across web, iOS, Flutter and AI agents.',

  bio: [
    'I’m an AI engineer and full-stack developer in the United Kingdom. I work across web, iOS and Flutter, on agents, games and developer tooling.',
    'Most of what I build starts as a problem I have. I wanted a training log that would not nag me, a backtester for a trading bot that had gone live without one, and somewhere to keep the AI answers worth rereading. Nobody asked for those. I built them because I wanted them to exist.',
    'I also build for clients, mostly small businesses that need to run their own site without calling a developer. And I start ventures. Sanko is still going and Proper is just starting; the others have closed, and each one says so. All three kinds are in the catalogue, labelled as what they are.',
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
