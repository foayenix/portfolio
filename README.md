# Felix Ayeni, instrument maker

A brass dial with worlds behind it, a list of 45 builds, and a ledger of the
repositories they came from. Next.js 15 (App Router) + React 19 + TypeScript +
Tailwind v4. No database and no CMS: every page renders from the files in
`data/` and ships as static HTML.

The homepage is one dial. Turning it opens twelve worlds: an opening, ten builds
each in its own colours, and everything else by name. The rest of the site is
quieter on purpose, and every build carries a `status`, so nothing on the dial
can look more finished than it is.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static pages into .next
npm start        # serve the production build
```

Deploy to Vercel by importing the repo: no environment variables, no settings
to change.

> Do not run `npm run build` while `npm run dev` is running. They share
> `.next/` and will corrupt each other; if that happens, `rm -rf .next`.

## The design

**The dial.** `components/Dial.tsx` is a scroll container with a sticky stage in
it. Scroll position is the only state: turning, pressing, swiping, the wheel and
the arrow keys all move the scroll, and everything on screen is painted from it.
Each world opens as a circle from the dial's centre. That gives real browser
scrolling for nothing, and a page that still works when a script is slow. With
scripts off, the worlds stack as an ordinary page. With reduced motion on, they
swap instead of growing.

- **Any world can be linked to**: `/#quire`, `/#sanko`. The address follows the
  dial, so Back returns a visitor to the world they left from.
- **The clock's dial is the page's dial.** On JÍBẸ́WÀ the picture is placed so
  its dial sits exactly under the page's own, which then fades out. That is what
  `--d`, `--dx` and `--dy` in `Dial.module.css` are for: change the dial's size
  or place there and the picture follows.
- **Four layouts**, all in `app/worlds.module.css`: wide, upright (phones, and
  tablets held up), phones on their side, and nearly square, with small changes
  for a very small phone and a small squarish window. They are container
  queries. The one in `UPRIGHT` in `app/page.tsx` picks the upright pictures and
  has to say the same thing as the upright layout.

**Everything else** is mist blue, dark ink and brass, or the dark version of the
same. Brass comes in two weights: `--brass` for lines and shapes, where 3:1 is
enough, and `--brass-deep` under text and behind it. A build's own page takes
the colours of its world at the top, if it has one.

Type is **Ojuju** for everything, and **DM Mono** on real identifiers only (stack names, repositories, years).

Everything in `app/globals.css` sits inside `@layer base` or `@layer
components` on purpose. Unlayered CSS outranks all of Tailwind's layered
utilities, so a bare `*` or `.display` rule would silently beat every utility
written in a component. The dial and its worlds are CSS modules, which are
unlayered, so no element there carries a Tailwind class.

## Where content lives

Edit these files; never edit layout to change copy. The one exception is the six
worlds on the dial, whose words are part of their drawing and live in
`app/page.tsx`.

| File | What it holds |
|---|---|
| `data/projects.ts` | All 45 builds: one-liner, signature detail, stack, tags, year, `origin`, `status`, an optional `venture` state, `featured`, `flagship`, `shots`, an optional `caseStudy`, and optional `live` / `site` / `source` URLs. `live` is the build itself, running. `site` is a public page about it, for a build a visitor cannot open. |
| `data/shelves.ts` | The groups on `/work`, and one plain line for each build. A build missing from it, or on two shelves, fails the build. |
| `data/worlds.ts` | Which builds have a world on the dial, and its two colours. |
| `data/site.ts` | Name, title, role, the opening line, canonical URL, location, bio, hiring block, email, phone, GitHub, and empty `cv` / `linkedin` slots. |
| `data/ledger.ts` | The repositories behind the builds, each labelled `build`, `lineage`, `imported` or `empty`. A `build` row must name a slug that exists in `data/projects.ts`, and that is asserted at build time, so an entry cannot quietly fall out of the ledger. `LEFT_OFF` is how many were taken off with their builds, and the page prints it. |

### The argument is computed, not written

`data/portrait.ts` holds what the About page says the builds have in common, and
every number in it is counted from `data/projects.ts` when the site builds.
Nothing there is typed in, because a figure that disagrees with the catalogue is
the exact failure this site exists to avoid.

`DECISIONS` is the argument: twelve builds with little else in common, each
one named with the decision it takes, each linking to the entry that backs it.
They are mechanisms the entries' own `signature` fields already describe — a
lookahead guard, a blank left blank, a fence, a predicate — not themes read
into the work afterwards. A slug that does not exist throws at module load.

`BUILT_WITH` matches **whole stack entries, never substrings**. The first
version matched substrings and reported two hardware builds, because one
invitation is served by Caddy and "Caddy" contains "CAD"; it also counted a
curriculum as graphics work, because "design canvas" contains "Canvas". Every
marker is now checked at module load against the stack vocabulary the
catalogue actually uses, so a typo fails the build instead of inventing a
platform. The counts are floors: a build is counted only where it named the
thing itself.

`SITE.title` is "instrument maker" and leads the site: the old trade that made
clocks, compasses and dials. On its own it can be heard as guitars, so the line
under it always says "out of software". `SITE.role` is the job title, in
the words a recruiter searches for, and is on the About page, in the page's
description and in the structured data.

### The copy rules

Two, both checkable.

**No em dashes anywhere a reader can see.** There were fifty across the data
files, the pages and the diagrams, and it is the most recognisable tell that a
machine drafted something. `grep -ro '\u2014' out --include=*.html | wc -l`
has to come back 0 after a build.

**A human subject doing something.** The hero said "the same decision keeps
getting taken", which is a decision that takes itself. It says "I take the same
decision" now. The same rule retired "The real gap is the source" and a handful
of adverbs doing no work.

Both come from [stop-slop](https://github.com/hardikpandya/stop-slop) by way of
[boraoztunc/skills](https://github.com/boraoztunc/skills). Its other rules were
read and not all applied: "you beats people" and "two items beat three" fight a
catalogue that describes builds in the third person and often has three true
things to say.

### Diagrams

Six builds carry an architecture diagram, generated by `diagrams/build.mjs`
into `public/diagrams/` and framed by `components/Diagram.tsx`. They are for
the builds a reader cannot open: the question then is what the thing is made
of and where its boundaries are, which is quicker to answer with a picture
than with the case study underneath it. `diagrams/README.md` has the
conventions and the two faults the build now refuses to ship.

### Origin is who a build was for

Every build has one of three: `own` (I had the problem), `client` (someone
else's business asked for it) or `venture` (built to become a business). The
label on a build's page and the "Three ways I work" section on the About page
both derive from it. `/work` is sorted by what a build is for instead. A build
tagged `Client` is `client`; which builds are ventures is mine to say and is not inferred.

A venture may carry `venture.state`: `running`, `starting` or `closed`. It is
set by hand and never read off a repository, so a venture I have not ruled on
shows no state at all. `venture.note` is an optional line on what came of it,
shown on the build's page.

### Status is the field that must not flatter

Every build has one of five: `live`, `client`, `built`, `prototype`,
`experiment`. The labels and their definitions live in `STATUS` in
`data/projects.ts` and are printed in full on the profile page, so a label on a
card always resolves to a definition a reader can find.

`built` is the honest majority: finished, running, never released. The way to
move a build out of it is to deploy it, not to reword it. Where a build is held up by something outside the code, `statusNote` says
what: a pilot that has not started, a private repository, a site only the owner runs.

### Case studies

`caseStudy` answers the questions a reviewer would otherwise have to ask: who
needed it, what I built, what was hard, what the architecture cost, how to
check the claims, and what is missing. Three builds carry one and the About page
leads with them, ranked by `flagship`.

There is deliberately no field for outcomes or usage. No build has usage
figures that can be shown, so an outcomes section would either be empty on every page
or be invented. Every sentence in a case study restates something the build
already establishes elsewhere in its own entry.

### CV and LinkedIn

`SITE.cv` and `SITE.linkedin` are empty strings. Fill either one and its button
appears on the profile page and in the footer; leave it empty and nothing
renders. No placeholder URL goes in these, for the same reason no build gets a
`source` pointing at a nearby repository: a dead link costs more than a missing
one.

**Links are only present where the URL was checked and returned 200.** A build
with no `live` renders no live button. A build with none of `live`,
`site` or public `source` renders an "Ask for a walkthrough" button, so every page ends in something a reader can do.

**Check a source link without being signed in.** A private repository returns
200 to its owner and 404 to everyone else. `CrMn` was once linked
as public source while private, and the link is gone;
`git ls-remote <url>` from a machine with no credentials is the test.

`shots` are real captures of the running build, kept in `public/work/<slug>/`
and shown at the top of the build's page. A caption says so when the people,
sums or messages in one are samples. USPACE has no screen of its own, so its
picture is the code's own replies set out as text. Every claim in the catalogue comes from
`foayenix/cv-site` (the twenty oldest entries) or from the repository itself
(every later one).

Two rules that are easy to break by accident:

- **Read the branch the work is on, not the default branch.** Several builds
  keep their newest state on a `claude/*` branch that was never merged. This
  repository was one of them in November 2026: the deployed site was thirteen
  commits ahead of `main`, and a review started from `main` re-found problems
  that had already been fixed. Compare the deployed pages with the checkout
  before changing either. Shelf's
  App Store and index-recovery work is one of them, so a README on `main` can
  be months behind the code.
- **A private build gets no `source`, and never a link to a nearby public
  repository standing in for it.** Sanko's public repo holds the first Flask
  MVP and not the agent the entry describes, so that entry links nothing and
  says why in its `stackNote`. Football Frenzy's near-namesake public repo is a
  different game.

Adding a build is one object in `data/projects.ts` and one line in
`data/shelves.ts`. The list, the tag counts, the related builds, the static
routes, the last world on the dial and every count on the site derive from them.

Giving a build a world is a row in `data/worlds.ts`, a `<World>` in
`app/page.tsx` and its styles in `app/worlds.module.css`. The dial counts the
worlds and turns one mark for each. Twelve is the limit, like the hours on a
clock: a new one should replace one, and the one it replaces is still in the list.

The share card, `app/opengraph-image.jpg`, is a picture of the opening at
1200 × 630. Take it again if the opening changes.

## Structure

```
app/
  page.tsx            the dial and its twelve worlds
  worlds.module.css   how each world is drawn, in four layouts
  (site)/             every other page, inside the nav and footer
    work/page.tsx     all the builds, by what they are for
    work/[slug]/      one page per build (generateStaticParams)
    ledger/page.tsx   the repositories behind the builds, labelled
    profile/page.tsx  About: bio, the hiring route, the three to read first,
                      the stack counted from the builds, the status key
  globals.css         tokens, both themes, and the component layer
  icon.svg, opengraph-image.jpg, robots.ts, sitemap.ts, not-found.tsx
components/
  Dial.tsx            the dial, and the worlds opening behind it
  SiteFrame.tsx       nav and footer round an ordinary page
  StatusTag.tsx       the status label, filled only for `live`
  StoryVisual / LivePreview / Diagram / Icon
  Nav / Footer / Mark / ThemeToggle
public/worlds/        the pictures on the dial
```
