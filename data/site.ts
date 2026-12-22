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
  role: 'Creative Technologist & Inventor',
  location: 'United Kingdom',

  // The canonical address. Both this and foayenix.vercel.app serve the site;
  // this is the one printed in metadata, the sitemap and the share card.
  url: 'https://felixayeni.vercel.app',

  // The search-result and share-card sentence. One line, role first.
  description:
    'Explore Felix Ayeni’s worktable, from African traditional medicine and software to new objects, botanical drinks and stories.',

  // How I work, in one line, for the place the catalogue is introduced.
  how: 'I build for myself first. The rest is work for clients, and ventures I started.',

  // What I do, before what I have made. One sentence, no adjectives.
  specialism:
    'I build inspectable AI systems, local-first applications and practical business software.',

  // The claim the rest of the site has to back up. Keep it literal.
  lede: 'I build software you can check. You can inspect the records, reproduce the results, and keep using the apps with the network off.',

  // The person, before the software. The site used to describe the builds
  // and never who made them or why. The paragraph about what the builds have
  // in common is not here: the homepage makes that argument twelve times over
  // and the profile makes it again below.
  bio: [
    'I’m Felix, a Nigerian creative technologist and inventor based in England. I make things I wish existed.',
    'My family works in herbal medicine. My own path has taken me through finance, data science and herbal medicine. All three show up here, sometimes in the same project.',
    'I build software for clients and for myself. I also sketch objects, develop ideas with my family and write. The worktable is where I keep those parts of my life within reach of each other.',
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
  return `mailto:${SITE.email}?subject=${encodeURIComponent(`Enquiry about ${buildName}`)}`
}
