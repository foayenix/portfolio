# Felix Ayeni — portfolio

A catalogue of 49 builds, which is also the CV, plus a ledger of all 74
repositories on the account. Next.js 15 (App Router) +
React 19 + TypeScript + Tailwind v4. No database, no CMS, no images: every page
renders from two data files and ships as static HTML.

The homepage leads with the role, then three flagship case studies, then the
full catalogue. Every build carries a `status`, because the site used to claim
in prose that everything was finished end to end while the catalogue itself
listed a prototype and an experiment.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 53 static routes into .next
npm start        # serve the production build
```

Deploy to Vercel by importing the repo: no environment variables, no settings
to change.

> Do not run `npm run build` while `npm run dev` is running. They share
> `.next/` and will corrupt each other; if that happens, `rm -rf .next`.

## The design

The site is set like a risograph print: one navy ink, one fluorescent pink, and
the paper showing between them. Pink is the ink an offset press cannot
simulate, so it is reserved for what the page asserts: the signature paragraph
on a build, the active filter, the entry currently being read. It is never used
as decoration or for body text.

Type is **Archivo** for display, **Newsreader** for body, and **DM Mono** on
real identifiers only (stack names, nothing else). Serif body copy is the
deliberate inversion of the usual developer-portfolio sans-and-mono.

Two details worth knowing before you edit:

- **Ink comes in two densities.** `--flo` is the bright plate, used for rules,
  marks and display type, where 3:1 contrast is enough. `--flo-deep` is the
  same ink laid heavier, and is the only one allowed under small text or as a
  fill behind text: bright pink on the stone ground is 3.45:1 and fails AA.
- **Misregistration is a pointer affordance.** The offset pink ghost on the
  index (`.reg`) only exists at `lg` and above. Without a hover state it just
  looks like a printing fault on whichever entry happens to be first.

Everything in `app/globals.css` sits inside `@layer base` or `@layer
components` on purpose. Unlayered CSS outranks all of Tailwind's layered
utilities, so a bare `*` or `.display` rule would silently beat every utility
written in a component.

## Where content lives

Edit these two files; never edit layout to change copy.

| File | What it holds |
|---|---|
| `data/projects.ts` | All 42 builds: one-liner, signature detail, stack, tags, year, `origin`, `status`, an optional `venture` state, `featured`, `flagship`, `shots`, an optional `caseStudy`, and optional `live` / `source` URLs. |
| `data/site.ts` | Name, role, canonical URL, specialism, location, bio, hiring block, email, phone, GitHub, and empty `cv` / `linkedin` slots. |
| `data/ledger.ts` | Every repository on the account, each labelled `build`, `lineage`, `imported` or `empty`. A `build` row must name a slug that exists in `data/projects.ts`, and that is asserted at build time, so an entry cannot quietly fall out of the ledger. |

### The hero is computed, not written

`data/portrait.ts` holds what the homepage says about me, and every number in
it is counted from `data/projects.ts` when the site builds. Nothing in the hero
is typed in, because a figure above the catalogue that disagrees with the
catalogue is the exact failure this site exists to avoid.

`DECISIONS` is the argument: twelve builds with nothing else in common, each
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

The job title is still on the page, as a label above the headline. It is how
somebody searches, and it is a poor opening sentence.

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

### Origin is how the catalogue is sorted

Every build has one of three: `own` (I had the problem), `client` (someone
else's business asked for it) or `venture` (built to become a business). The
homepage list, the first filter row on `/work` and the "Three ways I work"
section on the profile all derive from it. A build tagged `Client` is `client`;
which builds are ventures is mine to say and is not inferred.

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
what — a blocked pilot, a private repository, a site only the owner runs.

### `withheld` is the field that costs something

Six finished builds carry `withheld` instead of a link: five invitations and a
five-day itinerary. Each page is built around a real person's name, and one of
them records where somebody is staying and when. They are in the catalogue
because they were built. They have **no `live` and no `source`**, and that is
enforced rather than remembered — `data/projects.ts` throws at module load if a
withheld build carries either, so the build fails instead of quietly publishing
a guest list.

The `source` links were there until October 2026 and have been removed. Those
repositories are public, so linking one handed a reader the same HTML the
deployment would have: withholding the deployment while linking the file is a
gesture, not a decision. The ledger names the repositories and does not link
them, for the same reason.

This is a separate axis from `status`, deliberately. Status is how far a build
got, and these got all the way; `withheld` is why you still cannot open one.
`WithheldTag` renders beside the status tag wherever a build is named, the
reason stands on the build's own page where its link would have been, and
`WITHHELD` is defined in full on the profile page beside the status labels.

**This only holds while those repositories are private.** The rule is about not
handing somebody else's evening to a stranger, and a public repository does
that whatever this site links.

### Case studies

`caseStudy` answers the questions a reviewer would otherwise have to ask: who
needed it, what I built, what was hard, what the architecture cost, how to
check the claims, and what is missing. Three builds carry one and the homepage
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
with no `live` renders no live button, and the homepage counts both as it
builds. A build with neither a live link nor public source renders an "Ask for
a walkthrough" button, so every page ends in something a reader can do.

**Check a source link without being signed in.** A private repository returns
200 to its owner and 404 to everyone else. `ybs` and `CrMn` were both linked
as public source while private, and both links are gone;
`git ls-remote <url>` from a machine with no credentials is the test.

`shots` are real captures of the running build, kept in `public/work/<slug>/`
and shown at the top of the build's page. Every claim in the catalogue comes from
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

Adding a build is one object in `data/projects.ts`; the index, the filters,
the tag counts, the related-builds section, the static routes and the footer
count all derive from it.

## Structure

```
app/
  page.tsx            the index: role, three flagships, then every build
  work/page.tsx       the same catalogue, filterable by kind
  work/[slug]/        one page per build (generateStaticParams)
  ledger/page.tsx     every repository on the account, labelled
  profile/page.tsx    bio, the hiring route, the three ways I work, the stack
                      counted from the builds, and the status key
  opengraph-image.tsx the share card; icon.svg, robots.ts and sitemap.ts
                      sit beside it
  globals.css         tokens, both presses, and the component layer
components/
  Catalogue.tsx       the index list and its inking panel
  StatusTag.tsx       the status label, inked only for `live`
  WorkGrid.tsx        the filterable grid
  Nav / Footer / Mark / ThemeToggle
```
