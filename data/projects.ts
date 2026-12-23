import type { IconName } from '@/components/Icon'

// Single source of truth for the catalogue.
//
// Every claim here comes from foayenix/cv-site (the twenty oldest entries) or
// from the repository itself (every later one), read on whichever branch
// carries the newest work, which for several builds is not the default branch.
// The one exception is `nazarites`, which has no repository and was written
// from its deployed pages; its stackNote says so.
// The wording has been edited since; the facts have not. `live` and `source`
// are only set where the URL was checked and returned 200, last on 23 December
// 2026, the day every page was read again against the newest branch of its
// repository; a missing link means no link is rendered. A build whose code is private gets no `source`, and
// never a link to a nearby public repository standing in for it.

/**
 * How far a build actually got. This is the one field that must never flatter.
 *
 * `live`       Deployed and open to anyone. The URL is on the page.
 * `client`     Built for a client rather than for release here.
 * `built`      Finished and runs, on a machine or a device. It has not been
 *              released: no public deployment and nothing on an App Store, and
 *              there is no claim that anyone else is using it.
 * `prototype`  Screens and flows are built. It is not a product.
 * `experiment` Built to answer a question, not to ship.
 *
 * No build has usage figures that can be shown, so no entry claims usage,
 * revenue or measured outcomes, the live and client builds included. Where a build is waiting on something
 * outside the code, `statusNote` says what.
 */
export type Status = 'live' | 'client' | 'built' | 'prototype' | 'experiment'

export const STATUS: Record<Status, { label: string; blurb: string }> = {
  live: {
    label: 'Live',
    blurb: 'Deployed and open to anyone. The link is on this page.',
  },
  client: {
    label: 'Client work',
    blurb: 'Built for a client rather than for release here.',
  },
  built: {
    label: 'Built, not released',
    blurb:
      'Finished and running, on a machine or a device. Not publicly released: where there is an address to open, it leads to a sign-in.',
  },
  prototype: {
    label: 'Prototype',
    blurb: 'The screens and the flows are built. It is not a product.',
  },
  experiment: {
    label: 'Experiment',
    blurb: 'Built to answer a question rather than to ship.',
  },
}

/**
 * Why a build exists. This is how the catalogue is sorted, because it is the
 * first thing a reader wants to know and the thing a status cannot say.
 *
 * `own`      I had the problem. Nobody asked for it.
 * `client`   Someone else's business asked for it.
 * `venture`  Built to become a business. `venture.state` says where it stands.
 */
export type Origin = 'own' | 'client' | 'venture'

export const ORIGIN: Record<Origin, { label: string; short: string; blurb: string }> = {
  own: {
    label: 'Built for myself',
    short: 'For myself',
    blurb: 'I had the problem first. Nobody asked for these; I wanted them to exist.',
  },
  client: {
    label: 'Client work',
    short: 'For clients',
    blurb: 'Built to someone else’s brief, to be handed over and run without me.',
  },
  venture: {
    label: 'Ventures',
    short: 'Ventures',
    blurb: 'Built to become a business. Each one says whether it is still going, just starting or closed.',
  },
}

export const ORIGIN_ORDER: Origin[] = ['own', 'client', 'venture']

/** Where a venture stands today. Mine to say, so it is never inferred from a repository. */
export type VentureState = 'running' | 'starting' | 'closed'

export const VENTURE_STATE: Record<VentureState, string> = {
  running: 'Still going',
  starting: 'Just starting',
  closed: 'Closed',
}

/**
 * The evidence a reader needs to judge a build in a few minutes, rather than
 * take the signature paragraph on trust.
 *
 * Every field restates something the build itself establishes. `usage` is
 * deliberately absent everywhere: no build has usage figures to show, and
 * an invented outcome would cost more than an empty section.
 */
export type CaseStudy = {
  /** The problem, and who has it. */
  problem: string
  /** What I built, and its boundary. */
  role: string
  /** One substantial technical difficulty, and how it was resolved. */
  hard: string
  /** A decision, the alternative, and what the decision costs. */
  decision: string
  /** Concrete steps a reader can take to check the claims. */
  verify: string[]
  /** What is not there. Written before anyone has to ask. */
  limits: string
}

/**
 * The same build told as a picture, for a reader who will never open the
 * source. Plain words only: no stack names, no acronyms, nothing a
 * non-developer would have to look up. Every line restates something the
 * rest of the entry already establishes; none of it is new claim.
 */
export type Story = {
  /** Who it is for, in two to five words. */
  forWho: string
  /** Life before this build, in one short sentence. */
  before?: string
  /** Life with it, in one short sentence. */
  after?: string
  /** How it works, three or four steps, in the order a user meets them. */
  steps: { icon: IconName; title: string; text: string }[]
  /** What it promises, each a few words. */
  promises?: { icon: IconName; text: string }[]
}

/**
 * An architecture diagram in public/diagrams/, generated by diagrams/<name>.mjs.
 *
 * It answers the question a reader has for a build they cannot open: what is
 * this made of, and where are its boundaries. That is a different question
 * from the one the case study answers, and it is the one that is quickest to
 * answer with a picture.
 */
export type Diagram = {
  /** The basename in public/diagrams. */
  name: string
  /** What the diagram shows, for anyone who cannot see it. */
  alt: string
}

/**
 * A picture in public/work/<slug>/ or public/worlds/. Alt text says what it
 * shows. `w` and `h` are the file's own pixels, so the page holds its place
 * while the picture loads.
 */
export type Shot = { src: string; alt: string; caption?: string; w?: number; h?: number }

/**
 * A public page about a build that is not the build itself: a product site, or
 * a sample to click through. It is kept apart from `live`, which promises that
 * the thing at the link is the real one.
 */
export type Site = { url: string; label: string; note: string }

export type Project = {
  slug: string
  name: string
  year: number
  status: Status
  origin: Origin
  /** Ventures only: where it stands, and one line on what came of it. Unset until I have said. */
  venture?: { state: VentureState; note?: string }
  /** Why this build is not further along than its status says. */
  statusNote?: string
  /** Plain-language summary. One sentence, no selling. */
  oneLiner: string
  /** The thing that makes this build worth reading about. */
  signature: string
  stack: string[]
  tags: string[]
  /** Pulled to the top of the index. */
  featured?: boolean
  /** 1, 2, 3: the three builds the About page leads with, in order. */
  flagship?: number
  caseStudy?: CaseStudy
  story?: Story
  diagram?: Diagram
  shots?: Shot[]
  stackNote?: string
  site?: Site
  live?: string
  /** The name the live link still goes by, while an earlier version is the one that is up. */
  liveAs?: string
  /**
   * For a live build that refuses to run inside another page: what to say above
   * a link that opens it in its own tab. Check with
   * `curl -I <live>` for X-Frame-Options or frame-ancestors.
   */
  ownTab?: string
  source?: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'proper',
    name: 'Proper',
    year: 2026,
    status: 'live',
    origin: 'venture',
    venture: { state: 'starting' },
    flagship: 2,
    statusNote:
      'A beta is open and linked below. It runs on sample projects and needs no sign-in. Most of this page describes the local version. The source for both is private, so the determinism still has to be taken on a walkthrough.',
    featured: true,
    oneLiner:
      'A reader for software built with AI: point it at a repository and it returns project intelligence you can inspect, from a health score down to the individual checks behind it, the findings and their evidence, and a map of how the files connect.',
    signature:
      'The scanner is deterministic and offline. It makes no network call and never writes to the repository it reads. Imports are read with TypeScript’s own parser rather than guessed at. The optional local explanation layer sits on top of those facts and cannot change a finding or a score. On the project map a solid line was read from the import graph and a dashed one is only the scanner’s own grouping of file paths, so a line never looks more certain than the evidence behind it. Comprehension is left unscored: each area reads “No evidence yet” until you answer for it.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Node', 'Ollama'],
    tags: ['Web', 'Tool', 'AI', 'Local-first'],
    live: 'https://proper-nu.vercel.app',
    ownTab: 'The real Proper, running live.',
    story: {
      forWho: 'anyone taking over someone else’s code',
      before: 'Code arrives faster than anyone can read it, and the quick answers come from an AI you cannot check.',
      after: 'A report built from evidence. Every finding points to the exact line that caused it.',
      steps: [
        { icon: 'folder', title: 'Point it at a project', text: 'Choose a folder of code on your own machine.' },
        { icon: 'search', title: 'It reads every file', text: 'Offline, and without changing anything.' },
        { icon: 'map', title: 'See the whole picture', text: 'A health score and a map of how the files connect.' },
        { icon: 'target', title: 'Follow the evidence', text: 'Open any finding and land on the line behind it.' },
      ],
      promises: [
        { icon: 'offline', text: 'The local version never goes online' },
        { icon: 'lock', text: 'A scan never changes your code' },
        { icon: 'repeat', text: 'Same result every time' },
      ],
    },
    caseStudy: {
      problem:
        'Code now arrives faster than anyone can read it. Someone taking on an unfamiliar repository wants to know what it does, where the risk sits, and what the evidence is for each. The tools that answer quickly answer by asking a model, which is the one kind of answer you cannot check.',
      role:
        'Solo build: the deterministic scanner and its checks, the health score and the per-check breakdown underneath it, the import-graph extraction and the project map, and the boundary the optional local explanation layer sits behind.',
      hard:
        'Keeping the explanation layer out of the findings. A model that can see a finding will restate it as a new one, so the scan runs to completion first and its output is the only thing the explanation layer is ever given. It can describe a finding. It cannot create one, remove one, or move a score.',
      decision:
        'The scanner leans on almost nothing: the Node standard library, and TypeScript’s own parser to read imports. It makes no network call and never writes to the repository it reads. The alternative was a separate analyser for every language, which would read more languages and read them more precisely. The constraint buys a scan that can be run on a private repository without asking anyone’s permission and that returns the same result every time. It costs depth: files are parsed without checking types across them, and Python imports are only matched to paths, which is why a line read from imports is drawn solid and a line that is merely the scanner’s own grouping of file paths is drawn dashed.',
      verify: [
        'Point it at a repository you choose and watch the scan run with the network off.',
        'Open a finding and follow it down to the file and line it came from, and to the check that produced it.',
        'Turn the explanation layer off and re-run: the findings and the score are the same.',
        'Read the project map and check a solid line against an import that actually exists in the code.',
      ],
      limits:
        'Comprehension is deliberately unscored: each area reads “No evidence yet” until you answer for it. What is missing is the source. It is not public, so the determinism has to be taken on a walkthrough rather than read.',
    },
    diagram: {
      name: 'proper',
      alt: 'A local command-line scan reads a project offline and writes proper.json for the local app. The optional hosted half signs in through a read-only GitHub App; the web application queues a scan at a pinned commit and never runs the scanner itself. A separate worker, holding its own database role, publishes into PostgreSQL, where a private report is gated by an owner predicate and by row-level security.',
    },
  },
  {
    slug: 'pact',
    name: 'Pact',
    year: 2026,
    status: 'prototype',
    origin: 'venture',
    venture: { state: 'closed' },
    statusNote:
      'Nothing is deployed. The newest version has a real backend for signing in, sharing and signing, beside the click-through screens.',
    oneLiner:
      'A responsive prototype for turning the agreements people make in conversation into structured, living records: plain language through negotiation and signature to obligations, amendments and evidence.',
    signature:
      'The Agreement Spine runs through every screen, from Draft to Review, Signed, Active and Complete, so the state of an agreement is legible without reading a document. A counterparty change arrives as an explicit, attributable diff. An amendment is added while the signed version stays as it was. Agreement Check raises completeness and clarity warnings, and stops short of implying legal validity. A counterparty reviews, negotiates and signs from a private link with nothing installed. In the newest version a signature is tied to a fingerprint of the exact terms, so if they changed while someone was reading, it asks them to read again.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'PostgreSQL'],
    tags: ['Web'],
    shots: [
      {
        src: '/work/pact/screen.webp',
        w: 1600,
        h: 1000,
        alt: 'Pact’s home page: three things that need attention, £8,200 due in, £3,400 owed, and a list of agreements.',
        caption: 'The prototype, with made-up people and sums.',
      },
    ],
    diagram: {
      name: 'pact',
      alt: 'An author writes an agreement in plain words and a counterparty reviews, negotiates and signs it from a private link with nothing installed. The agreement moves through draft, review, signed, active and complete, and every change in review arrives as a diff with a name on it. Agreement Check flags what is missing without claiming validity, and an amendment is a new version alongside the signed one rather than an edit of it.',
    },
    story: {
      forWho: 'people who agree things in conversation',
      steps: [
        { icon: 'pen', title: 'Write it plainly', text: 'Start the agreement in ordinary words.' },
        { icon: 'chat', title: 'Negotiate', text: 'The other side reviews it from a private link, nothing to install. Every change shows who made it.' },
        { icon: 'check', title: 'Sign', text: 'Both sides sign, from the same link.' },
        { icon: 'history', title: 'Keep it alive', text: 'Track what each side owes. Amendments are added; the signed version never changes.' },
      ],
      promises: [
        { icon: 'map', text: 'Its stage at a glance: draft, review, signed, active, complete' },
        { icon: 'shield', text: 'Flags gaps, without pretending to be legal advice' },
      ],
    },
  },
  {
    slug: 'tokasi',
    name: 'Tokasi',
    year: 2026,
    status: 'live',
    origin: 'own',
    flagship: 1,
    featured: true,
    statusNote:
      'Tokasi used to be called Quire, and the public link still opens that earlier version. The new one runs, with its source on GitHub, and has not been moved to the public address yet.',
    oneLiner:
      'A writing workspace for research, where every claim keeps its source. Papers sit beside your draft, and a thread ties the sentence you wrote to the passage it came from.',
    signature:
      'Draw a thread from a passage to a sentence and that is the citation. You can also type @ to cite, or start from the passage and write the claim under it. Citations come out as Chicago notes, APA or MLA, in Word, LaTeX or print. References come in from Zotero. A review step looks for claims with nothing behind them and sections that lean on one voice, and a set of rehearsal questions helps you get ready to defend the work. It needs no account, and your library stays in your browser. A backup is one file you download, with a fingerprint of everything in it, and it opens as a separate copy so it can’t overwrite what you have.',
    stack: ['React 19', 'TypeScript', 'Vite', 'React Flow', 'pdf.js', 'IndexedDB', 'PWA', 'Ollama'],
    stackNote:
      'The newest work is on the codex/tokasi-beta branch. The local model is optional and off until you turn it on. Accounts, payment and cloud backup are written and switched off, and the prices on its front page are a proposal.',
    tags: ['Web', 'Local-first', 'Research', 'AI'],
    story: {
      forWho: 'anyone writing a thesis or a paper',
      before: 'Papers open in one window, the draft in another, and the link between them kept in your head until it gets lost.',
      after: 'Papers and writing side by side. Draw a line from a passage to a sentence and the citation is done.',
      steps: [
        { icon: 'paper', title: 'Bring your papers', text: 'Drop in PDFs, or import your references from Zotero.' },
        { icon: 'highlight', title: 'Highlight what matters', text: 'Mark the passage you want to use.' },
        { icon: 'thread', title: 'Draw a thread', text: 'From the passage to your sentence, or type @. The citation appears.' },
        { icon: 'download', title: 'Export', text: 'Out to Word, LaTeX or print with the citations in place.' },
      ],
      promises: [
        { icon: 'lock', text: 'No sign-up' },
        { icon: 'offline', text: 'Works with the internet off' },
        { icon: 'shield', text: 'Your thesis stays on your device' },
      ],
    },
    caseStudy: {
      problem:
        'A researcher writes with the sources open in one window and the draft in another. The link between a highlighted passage and the sentence it supports lives in the writer’s head until it is typed out as a citation, which is the point at which it gets lost or gets wrong.',
      role:
        'Solo build, end to end: the canvas and its threads, the PDF reader and its highlight layer, the citation data model, the manuscript view for a phone, local storage and backups, and the exporters.',
      hard:
        'Making the gesture the citation. Dragging a thread from a highlight inside a source onto a sentence has to resolve to a stable reference to that passage, survive the source being moved on the canvas, and still come out correct in formats that each handle a citation differently: a footnote in Word, a footnote in LaTeX, a bracket in APA.',
      decision:
        'Everything is kept in the browser, rather than on a server with accounts and sync. That is what lets it open with no login and keep working offline, and it keeps an unfinished thesis off someone else’s disk. It costs safety as well as sync: clear the browser’s data and the library goes with it. So backups became part of the app, as one file you can check, keep anywhere and open on another computer.',
      verify: [
        'Open the public link, which is still the version called Quire, and drop in a PDF. Nothing asks you to sign in.',
        'Highlight a passage, drag a thread from it onto a sentence, and read the citation it produces.',
        'Export to Word and see whether the footnote survives the trip.',
        'Reload with the network off: the canvas, the sources and the highlights come back.',
        'For Tokasi itself, read the codex/tokasi-beta branch on GitHub, or run it with npm ci and npm run dev.',
      ],
      limits:
        'No sync and no writing together. The new version is not at a public address yet. A thread shows where a claim came from and cannot tell you the claim is right. No thesis has been taken through it end to end, and nobody other than me has written in it.',
    },
    diagram: {
      name: 'tokasi',
      alt: 'Sources, highlights and the draft on one canvas. A PDF reader produces highlights that are stable references into a source; a thread from one onto a sentence becomes a citation. The library is held in the browser, with an optional local model beside it, and leaves as Word, LaTeX, print or a backup file. Accounts and cloud backup are written and switched off. Writing together is not built.',
    },
    shots: [
      {
        src: '/worlds/tokasi-wide.webp',
        w: 2200,
        h: 1004,
        alt: 'The Tokasi canvas: source papers joined by curved red threads to the paragraphs that cite them.',
        caption: 'The sample thesis that ships with it. Each thread is a citation.',
      },
    ],
    live: 'https://myquire.vercel.app',
    liveAs: 'Quire',
    source: 'https://github.com/foayenix/Quire',
  },
  {
    slug: 'sanko',
    name: 'Sanko',
    year: 2026,
    status: 'built',
    origin: 'venture',
    venture: { state: 'running' },
    flagship: 3,
    statusNote:
      'In private testing, and people can apply to join. The proposed pilot, twenty-five practitioners in Lagos and Ogun, is still looking for a partner. Patient records are built and switched off.',
    featured: true,
    oneLiner:
      'A WhatsApp agent that lets African traditional-medicine practitioners document their herbal formulations by text, voice note or photograph, in English, Yorùbá, Igbo, Hausa or Pidgin.',
    signature:
      'There are no keywords and no fixed conversation steps. An inbound message becomes content blocks and enters a tool-calling loop with twenty-two tools. The seven that handle patients stay off unless someone turns them on deliberately. Every executor resolves records by short code scoped to the calling practitioner, so a hallucinated FM-00042 comes back as “not found” and never as another practitioner’s record. Conversation memory is replayed for 24 hours, so the agent picks up mid-thought across restarts and redeploys, and rapid-fire messages are debounced into a single turn. Local plant names map to botanical Latin through published surveys: 1,042 names and 447 accepted species from ten sources. Where two surveys give one name to different plants, which happens to 45 of them, Sanko shows both and picks neither. The evaluation set makes no model call until at least a hundred cases carry a practitioner’s approval, and an admin review, a correction row or a synthetic paraphrase does not count. A simulator serves the same agent loop in a browser, every tool call and its result shown beside the reply, so you can see that a formulation reached the vault.',
    stack: ['Node.js 20', 'Express 5', 'WhatsApp Cloud API', 'Supabase', 'PostgreSQL', 'Ollama', 'Whisper', 'Claude'],
    stackNote:
      'The agent replaced this build’s own six keyword-driven flows; before those, an MVP on Python, Flask, Twilio and Airtable. The model layer takes either backend: a local Ollama server running qwen2.5:32b is the default, and Anthropic is the alternative, so where a practitioner’s message goes is a configuration fact and not a claim this page can make for you. Three earlier repositories survive as lineage rather than as the build: foayenix/sanko (the Flask MVP), foayenix/sanko-mvpp (the Node keyword bot) and foayenix/sanko-web (the first public page). The project’s own page is at sanko.africa. It explains the agent and is not the agent, so it has an entry of its own here, and so does the public plant index.',
    tags: ['WhatsApp', 'AI', 'Health', 'Social impact'],
    story: {
      forWho: 'African traditional-medicine practitioners',
      before: 'Remedies kept on paper, in a language no form accepts, and lost when the paper is.',
      after: 'Kept safe by sending a WhatsApp message, in the practitioner’s own language.',
      steps: [
        { icon: 'chat', title: 'Send a message', text: 'Text, a voice note or a photo, on WhatsApp. No new app to learn.' },
        { icon: 'spark', title: 'The assistant understands', text: 'It reads the message and asks what it still needs.' },
        { icon: 'archive', title: 'It files the record', text: 'The remedy goes into the practitioner’s own records.' },
        { icon: 'shield', title: 'Only theirs', text: 'Each practitioner can only ever reach their own records.' },
      ],
      promises: [
        { icon: 'language', text: 'English, Yorùbá, Igbo, Hausa, Pidgin' },
        { icon: 'mic', text: 'Voice notes understood' },
        { icon: 'globe', text: '1,042 plant names, traced to published surveys' },
      ],
    },
    caseStudy: {
      problem:
        'A practitioner keeps formulations and patient histories on paper, in a language and a plant vocabulary a structured form will not accept. The record is the practice, and it is the part that does not survive.',
      role:
        'Solo build: the agent loop and its twenty-two tools, the executors and their scoping rules, the voice and image intake, the Nigerian plant-name lookup, the evaluation harness and its approval gate, and the browser simulator that runs the same loop without WhatsApp.',
      hard:
        'The invented identifier. There are no fixed steps, so the agent can produce a plausible record code like FM-00042 and ask for it. Every executor resolves records by short code scoped to the calling practitioner, so an invented code comes back as “not found” rather than as another practitioner’s record. That scoping is a query predicate in the executor and not a line in the prompt, because a prompt is a request and a predicate is not.',
      decision:
        'No keywords and no fixed conversation steps: an inbound message becomes content blocks and enters a tool-calling loop. The alternative is the six keyword-driven flows this build replaced, which were predictable and could be tested exhaustively. The loop copes with a practitioner who says three things at once in two languages. What it costs is that the set of possible conversations is no longer enumerable, which is why an evaluation set exists at all and why it is gated behind practitioner approval.',
      verify: [
        'Run the browser simulator: every tool call and its result is shown beside the reply, so you can watch a formulation reach the vault.',
        'Send a made-up record code and check that it comes back as not found.',
        'Send a voice note in Yorùbá and read the transcription, the formulation extracted from it, and the botanical name it mapped to.',
        'Restart the service mid-conversation and carry on: memory is replayed for 24 hours.',
        'On a walkthrough, read src/agent/tools.js for all twenty-two tools, and the executors beside it for the scoping predicate that makes an invented code fail.',
      ],
      limits:
        'It is in private testing and the wider pilot has not started. The evaluation set has not reached the hundred practitioner-approved cases it needs before it makes a single model call. The plant index holds what ten surveys wrote down and no more, so a name missing from it has not been read yet. It is uneven too: 428 names are Yorùbá, 209 are Hausa and 84 are Igbo. The names were checked against a taxonomy database by machine, and no botanist has reviewed them. The simulator is password-protected, because it writes to the live database and spends credits, and the source is private, so an outside reader has to see both on a walkthrough.',
    },
    diagram: {
      name: 'sanko',
      alt: 'A message arrives from the WhatsApp Cloud API or from a browser simulator running the same agent loop. Intake turns text, a voice note or a photograph into the same content blocks. A tool-calling loop with twenty-two tools runs over them, and every executor resolves records by short code scoped to the calling practitioner, so an invented code returns not found.',
    },
    site: {
      url: 'https://sanko.africa',
      label: 'Visit sanko.africa',
      note: 'Sanko’s own site, with a demo of the record it keeps.',
    },
  },
  {
    slug: 'pank',
    name: 'Pank',
    year: 2026,
    status: 'built',
    origin: 'own',
    statusNote:
      'A single-owner application with no sign-up page and no public deployment, so there is nothing here to open. The source is private.',
    oneLiner:
      'A private money plan: income, payslips, bills, credit cards and debts turned into a dated forecast of what you can put towards a large purchase, when you could afford it, and how much you can pay yourself each week.',
    signature:
      'Every amount is computed in integer pence on Europe/London calendar dates, and there is no AI anywhere in it. An uploaded payslip PDF is read by plain rules, and what they find is shown beside the original for you to confirm before it counts. A photo or a scan is typed in by hand. The app records what you do and never moves money: nothing on screen implies it can, so the Activity page is a checklist of payments to make yourself and a place to record that you made them. There is no bank connection and no sign-up; a single allowlisted owner is checked on every request against a scrypt hash, and document links are signed and expire in five minutes. Payoff estimates are labelled as estimates, and a stale balance is shown as stale rather than quietly used.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'SQLite', 'pdf.js', 'Zod', 'Vitest', 'Playwright'],
    stackNote:
      'better-sqlite3 and the upload worker live in one process, so it is deliberately a single-instance application rather than something that scales horizontally.',
    diagram: {
      name: 'pank',
      alt: 'A single allowlisted owner signs in against a scrypt hash checked on every request. One Next.js instance holds SQLite and the upload worker in the same process. An uploaded payslip PDF is read by plain rules and shown beside the original for confirmation before any value counts. The forecast engine computes in integer pence on Europe/London dates. There is no AI in any of it.',
    },
    tags: ['Web', 'Local-first', 'Finance', 'Productivity'],
    shots: [
      {
        src: '/work/pank/screen.webp',
        w: 1600,
        h: 1000,
        alt: 'Pank’s Today page: £35 available to spend, where the cash is, the next payments and a laptop fund.',
        caption: 'The sample data that ships with it. None of it is mine.',
      },
    ],
    story: {
      forWho: 'one person planning their own money',
      before: 'A large purchase you cannot date, and a weekly allowance you are guessing at.',
      after: 'A dated plan: what you can set aside, the earliest you could buy, and what you can pay yourself this week.',
      steps: [
        { icon: 'pen', title: 'Enter what is true', text: 'Accounts, income, bills and debts. Balances are typed in, not pulled from a bank.' },
        { icon: 'paper', title: 'Add a payslip', text: 'Upload it and check what was read off it against the original before it counts.' },
        { icon: 'calendar', title: 'See the dated plan', text: 'A forecast by date, with the earliest you could afford the thing you are saving for.' },
        { icon: 'check', title: 'Record what you did', text: 'A checklist of payments to make yourself, and a place to tick them off.' },
      ],
      promises: [
        { icon: 'lock', text: 'No bank connection' },
        { icon: 'blank', text: 'No AI in it' },
        { icon: 'shield', text: 'It never moves money' },
      ],
    },
    caseStudy: {
      problem:
        'Budgeting tools answer what you spent. The question that decides a large purchase is a different one: given the pay dates, the bills, the statement minimums and the promotional APR windows actually in front of you, what is the earliest date this is affordable, and what can you pay yourself in the meantime without breaking it.',
      role:
        'Solo build: the deterministic forecast engine, the pay-cycle allocation and weekly allowance, the debt model with its APR segments and promotions, the payslip upload and review flow, the single-owner session layer, and the export, restore and delete paths.',
      hard:
        'Money arithmetic that cannot drift. Every amount is an integer number of pence and every date is resolved on the Europe/London calendar, so a forecast does not slide by a day across a clock change or lose a penny to a rounded division. The payslip reader is the one component that is allowed to be wrong, which is why its output is never used until it has been confirmed against the original beside it.',
      decision:
        'No bank connection. The alternative is open banking, which would remove the typing and keep balances fresh. It was rejected because this is a single-owner app holding payslips, and a bank credential is a far larger thing to protect than a typed number. The cost is real: balances go stale, and the app has to show that staleness on the Today page rather than pretend the figure is current.',
      verify: [
        'Turn on the fictional sample data from Settings and upload fixtures/sample-payslip.pdf: the review screen shows every extracted value beside the original.',
        'Read the forecast code and check that amounts are integer pence throughout.',
        'Export to JSON and CSV, delete everything, and restore it.',
        'Look for a sign-up page: there is none. The owner is a single allowlisted address checked on every request.',
      ],
      limits:
        'One owner, one instance, no sync and no second user. Balances are manual, so they are only as fresh as the last time they were typed. Payoff figures are estimates and are labelled as such. The source is private, so none of the above can be read from outside.',
    },
  },
  {
    slug: 'jibewa',
    name: 'JÍBẸ́WÀ',
    year: 2026,
    status: 'built',
    origin: 'own',
    statusNote:
      'The software runs, in a browser and on a Raspberry Pi 5. The first prototype, ready-made parts in a 3D-printed case, is being built. There is no finished clock to hold yet. The repository is private.',
    oneLiner:
      'The software for a bedside clock with a long bar display and one physical dial, where every theme is a generative world and the dial pushes, swirls and bends it rather than just scrolling a menu.',
    signature:
      'Themes draw on the 2D canvas, and where WebGL2 exists the frame is finished on the GPU: particles accumulate additively in floating point so a dense cluster becomes a real light source instead of clipping to white, then a threshold, a thirteen-tap downsample chain and a tent-filter upsample put a scattering bloom over it. That is the bloom chain modern games use, running on a Pi. Nothing about that is load-bearing for the clock: ?gl=0 forces the 2D renderer and the clock still tells the time. A developer panel runs the night at sixty or six hundred times speed, so wind-down, sleep, sunrise, alarm, snooze and dismiss can be watched in about a minute instead of overnight, and the Demo plays the same night with captions and puts the clock, alarm and settings back exactly as they were. Twelve worlds come with the clock, and twenty more are finished and held for later. On the first start the dial turns the sun through eight languages; on the Pi a boot splash carries its first point of light from power-on, so the device never shows a console.',
    stack: ['JavaScript', 'WebGL2', 'Canvas 2D', 'Raspberry Pi 5', 'CAD'],
    stackNote:
      'No build step and no framework: the software opens from software/index.html in a browser. The repository also carries the CAD drafts, hardware notes and a dated project archive that keeps superseded versions with their status and assumptions written down.',
    tags: ['Consumer', 'Design', 'Local-first'],
    diagram: {
      name: 'jibewa',
      alt: 'One dial, turned, pressed and held, bends a generative world rather than scrolling a menu. Every theme draws on the 2D canvas first, and where WebGL2 exists it finishes the frame. The night runs as a state machine through evening, sleep, sunrise, alarm and dismiss, driven at one, sixty or six hundred times speed so a whole night can be watched in about a minute. Adding gl=0 forces the 2D renderer and the clock still works.',
    },
    story: {
      forWho: 'waking up without a phone',
      before: 'A phone on the nightstand, which is the problem rather than the clock.',
      after: 'A clock whose face is alive, turned by one dial, with nothing to scroll.',
      steps: [
        { icon: 'clock', title: 'It shows the time', text: 'On a long bar display, in a world that moves.' },
        { icon: 'nudge', title: 'Turn the dial', text: 'One dial. It pushes, swirls and bends what is on screen.' },
        { icon: 'spark', title: 'Wake to a sunrise', text: 'The screen works through wind-down, sleep and sunrise before the alarm.' },
        { icon: 'bolt', title: 'Watch a whole night in a minute', text: 'Fast-forward the night to check it, instead of waiting for it.' },
      ],
      promises: [
        { icon: 'offline', text: 'No account, no cloud, no phone' },
        { icon: 'shield', text: 'Falls back to a plain renderer and still tells the time' },
      ],
    },
    caseStudy: {
      problem:
        'A bedside clock has to be beautiful enough to replace the phone it is there to displace, and it has one dial and no keyboard. Both halves are hard: the display has to carry real visual weight on a Raspberry Pi, and the entire interface has to be reachable by turning, pressing and holding one control.',
      role:
        'Solo build: the renderers and the GPU path, the themes, the dial interaction model, the night cycle, the welcome and boot splash, and the archive that records what was superseded and why.',
      hard:
        'Making a night testable. A clock’s behaviour happens over eight hours, which is not a thing anyone can iterate against. The developer panel drives the same clock at sixty and six hundred times speed and can jump to thirty minutes before the alarm, and the Demo replays the sequence with captions and then restores the previous clock, alarm and settings exactly, so a one-minute run is a real test of the night rather than a video of one.',
      decision:
        'The GPU path is an enhancement and never a requirement. Every theme draws correctly on the 2D canvas first, and WebGL2 only finishes the frame. The alternative was to build for the GPU and treat 2D as the broken case, which would have bought a better-looking floor. It was rejected because a bedside clock that fails to show the time when a driver is missing is not a clock. ?gl=0 makes the fallback a thing you can look at rather than a claim.',
      verify: [
        'Open software/index.html in a browser: no install and no build step, and the page is a mock-up of the device you can turn and press.',
        'Press D, then fast-forward at 600 times speed and watch a whole night in about a minute.',
        'Add ?gl=0 and confirm the clock still works without the GPU path.',
        'Run ?demo=loop and check the clock, alarm and settings are exactly as they were afterwards.',
      ],
      limits:
        'There is no finished device. The first prototype is still being built, the CAD is draft, and everything visual has been judged on a desktop browser and a Pi 5 rather than on the real bar display. The repository is private, so the code cannot be read from outside. jibewa.com runs part of the real software in the page.',
    },
    shots: [
      {
        src: '/worlds/clock.webp',
        w: 1920,
        h: 1080,
        alt: 'A bedside clock with a sand-coloured body, a moonlit sea on its screen and one brushed metal dial on the right.',
        caption: 'A render of the concept design. The screen is the working software; the body has not been made.',
      },
    ],
    site: {
      url: 'https://jibewa.com',
      label: 'Visit jibewa.com',
      note: 'The clock’s own site. Its software runs in the page.',
    },
  },
  {
    slug: 'uspass',
    name: 'Uspass',
    year: 2026,
    status: 'prototype',
    origin: 'own',
    statusNote:
      'The web version is open to anyone. A native iPhone app is built too, with Home Screen and Lock Screen widgets. It is not on TestFlight or the App Store, and voice notes are still only in the web version.',
    oneLiner:
      'A compass for two people. It says how far away your person is and draws a line that points at them.',
    signature:
      'Your exact position never leaves your phone. The phone snaps it to the middle of a square about 250 metres across, encrypts that, and sends it; the other phone works out the distance and the direction for itself. One person shares an invite link, and the secret that pairs the two phones sits in the part of the link a browser never sends to a server. The page in the middle only ever passes on encrypted text.',
    stack: ['HTML', 'JavaScript', 'PWA', 'Web Crypto', 'Web Push', 'SwiftUI', 'WidgetKit'],
    stackNote: 'One HTML file holds the whole web version: screens, styles and logic. The iPhone app is separate, and the two can pair with each other.',
    tags: ['Mobile', 'PWA', 'Consumer'],
    story: {
      forWho: 'two people who are often apart',
      before: 'A dot on a map that tells the other person exactly where you are standing.',
      after: 'A line, a direction and a distance. Close enough to feel, too coarse to follow.',
      steps: [
        { icon: 'users', title: 'Send one link', text: 'It pairs the two phones. There is no account to make.' },
        { icon: 'target', title: 'Follow the line', text: 'It points at your person and says how far. Turn around and it follows.' },
        { icon: 'nudge', title: 'Poke them', text: 'Or send a short message.' },
        { icon: 'mic', title: 'Hold to talk', text: 'Leave up to ten seconds of your voice.' },
      ],
      promises: [
        { icon: 'lock', text: 'Your exact position stays on your phone' },
        { icon: 'person', text: 'No sign-up' },
        { icon: 'shield', text: 'The web version only shares while it’s open' },
      ],
    },
    shots: [
      {
        src: '/worlds/uspass.webp',
        w: 780,
        h: 1618,
        alt: 'Uspass on a phone: a compass ring with a dotted line pointing to Sam, 2.0 miles away, north-east.',
        caption: 'The built-in demo. Sam is pretend.',
      },
    ],
    live: 'https://uspass.vercel.app',
  },
  {
    slug: 'left-running',
    name: 'Left Running',
    year: 2026,
    status: 'built',
    origin: 'own',
    statusNote:
      'It is built and signed for my own Mac, not notarised by Apple, so there is no download yet. The page to try is a sample scan, not the app.',
    oneLiner:
      'A Mac app that finds the servers, containers and local AI models still running after you stop working, and shows what stopping each one would do.',
    signature:
      'It never says a thing is safe to stop. It shows the evidence instead: what the process looks like, which project it belongs to, how long it has been up, and what else is connected to it. Age is a reason to look and never proof that something is unused. Anything marked Essential cannot be stopped, even after you confirm, and every other stop still asks first. One window covers this Mac, Docker and services on a Linux machine over SSH, using the sign-ins already on the computer.',
    stack: ['SwiftUI on macOS', 'Docker', 'systemd over SSH'],
    tags: ['Tool', 'Local-first'],
    story: {
      forWho: 'anyone who builds on a Mac',
      before: 'The fan is on, the memory is full, and nothing on the screen says why.',
      after: 'A list of what is still awake, whose it is, and what happens if you stop it.',
      steps: [
        { icon: 'search', title: 'Scan the Mac', text: 'It finds servers, containers, simulators and local models.' },
        { icon: 'folder', title: 'See whose it is', text: 'Each one is matched to a project where the evidence allows.' },
        { icon: 'shield', title: 'Protect what matters', text: 'Mark a service Essential and it cannot be stopped by accident.' },
        { icon: 'check', title: 'Stop the rest', text: 'Read what each stop would do, then confirm it.' },
      ],
      promises: [
        { icon: 'offline', text: 'The analysis stays on the Mac' },
        { icon: 'lock', text: 'Never stops anything without asking' },
      ],
    },
    shots: [
      {
        src: '/worlds/left-running.webp',
        w: 1576,
        h: 1055,
        alt: 'A Left Running window listing the apps, local models and servers using memory on a Mac.',
        caption: 'The sample scan on the app’s own page. The figures are made up.',
      },
    ],
    site: {
      url: 'https://left-running.vercel.app',
      label: 'Try the sample scan',
      note: 'A sample Mac you can click through. It is not reading yours.',
    },
  },
  {
    slug: 'meanwhile',
    name: 'Meanwhile',
    year: 2026,
    status: 'prototype',
    origin: 'own',
    statusNote:
      'Reading and publishing both work, behind my own sign-in. Nobody else has been let in yet, and the publications in it are examples.',
    oneLiner:
      'Companies publish their own magazines. Readers follow the ones they like and keep the issues on a shelf.',
    signature:
      'I wanted to follow a company the way I follow a magazine. A publisher keeps private notes, drafts the stories, designs the cover and previews the issue, and nothing goes out until a person approves that release. A reader finds publications, saves an issue, listens to a story, and picks up the same page on another device.',
    stack: ['TypeScript', 'React', 'Cloudflare Workers', 'D1', 'R2', 'Drizzle'],
    tags: ['Web', 'Design', 'Consumer'],
    story: {
      forWho: 'companies with news, and people who like them',
      before: 'A company’s work arrives as posts that are gone by the afternoon.',
      after: 'An issue with a cover, stories worth finishing, and a place on your shelf.',
      steps: [
        { icon: 'pen', title: 'Collect the week', text: 'The company keeps private notes as the work happens.' },
        { icon: 'book', title: 'Make an issue', text: 'Draft the stories, design the cover, preview it.' },
        { icon: 'check', title: 'Approve it', text: 'Nothing is published until a person says so.' },
        { icon: 'archive', title: 'Keep it', text: 'Readers follow, save, listen, and carry on where they stopped.' },
      ],
    },
    shots: [
      {
        src: '/worlds/meanwhile.webp',
        w: 1086,
        h: 1448,
        alt: 'Magazine cover art: yellow steps climbing through a red arch to a blue sky.',
        caption: 'Cover art from an example issue. The picture is AI-generated and shows nowhere real.',
      },
    ],
  },
  {
    slug: 'tesi',
    name: 'Tesi',
    year: 2026,
    status: 'prototype',
    origin: 'own',
    statusNote: 'It is a working prototype that I run for one person, me. The public page has a sample project to try.',
    oneLiner:
      'New chat, same project. Save where you stopped in one AI assistant and pick it up in another.',
    signature:
      'A saved note can never change the plan. An assistant can record progress and it can suggest a change, but only a person can approve one, on the web page, and only while the version the suggestion was written against is still the current one. Each project reads as four plain files: the plan, where we stopped, the ideas and the history.',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL', 'MCP'],
    tags: ['Web', 'AI', 'Tool', 'Productivity'],
    story: {
      forWho: 'anyone who works with more than one AI',
      before: 'Every new chat starts with explaining the same project again.',
      after: 'The next chat already knows the plan and where you stopped.',
      steps: [
        { icon: 'archive', title: 'Save where you stopped', text: 'At the end of a chat, the assistant writes it down.' },
        { icon: 'chat', title: 'Open another assistant', text: 'It reads the plan and the last stopping point.' },
        { icon: 'pen', title: 'Get a suggestion', text: 'An assistant can propose a change to the plan.' },
        { icon: 'check', title: 'Approve it yourself', text: 'The plan changes only when you say so.' },
      ],
    },
    shots: [
      {
        src: '/worlds/tesi-wide.webp',
        w: 1662,
        h: 792,
        alt: 'A sample project in Tesi: the approved plan for a weekend food market, beside the next step and an idea that isn’t in the plan yet.',
        caption: 'The sample project. An idea stays in pencil until you approve it.',
      },
    ],
    site: {
      url: 'https://tesi-drab.vercel.app',
      label: 'Try the sample project',
      note: 'It runs in the browser and stores nothing.',
    },
  },
  {
    slug: 'tower',
    name: 'Ayeni Tower',
    year: 2026,
    status: 'prototype',
    origin: 'own',
    statusNote: 'A pilot of the Mac app runs. The nine floors in it are illustrative.',
    oneLiner:
      'A workspace for someone running several ventures at once, where each venture is a floor of a building.',
    signature:
      'It has three rooms for the same work. Nightfall shows the whole tower: dates, priorities and what is waiting for a decision. Daylight holds one task and a timer. Briefing is where a finding gets written up. You can put a stray thought down without leaving the task, and every session ends by writing the next step, so tomorrow starts from there instead of from memory.',
    stack: ['JavaScript', 'Node', 'HTML', 'CSS', 'Swift shell for macOS'],
    stackNote: 'There is no framework and no build step in the interface. The Mac app wraps the same pages.',
    tags: ['Tool', 'Productivity', 'Local-first'],
    shots: [
      {
        src: '/work/tower/screen.webp',
        w: 780,
        h: 952,
        alt: 'A pixel-art tower at night, with a lit office on every floor.',
        caption: 'The top floor is my desk. Each one below it is for a venture.',
      },
    ],
    story: {
      forWho: 'a founder with too many good ideas',
      before: 'Ideas scattered across a dozen conversations, and no clear place to start.',
      after: 'One building. Pick a floor, pick a task, and leave a note for tomorrow.',
      steps: [
        { icon: 'house', title: 'See the whole tower', text: 'Every venture has a floor, with its dates and priorities.' },
        { icon: 'target', title: 'Take one task down', text: 'A quiet screen with a timer and nothing else.' },
        { icon: 'report', title: 'Write up what you found', text: 'Decisions keep their evidence beside them.' },
        { icon: 'pen', title: 'Leave the next step', text: 'So the next session can start straight away.' },
      ],
    },
  },
  {
    slug: 'dansville-accessories',
    name: 'Dansville Accessories',
    year: 2026,
    status: 'client',
    origin: 'client',
    statusNote:
      'The shop is up on its own domain and linked below, with Stripe’s live key in place. Whether orders are coming in is the owner’s to say.',
    oneLiner:
      'A bracelet shop and the owner’s admin dashboard, built so the shop is run from a phone with no developer and no redeploy.',
    signature:
      'The admin installs to the owner’s home screen as a phone app, and signs in with an eight-digit code from an email rather than a link, because on an iPhone an emailed link opens in Safari, which keeps its own session, and the home-screen app would still be signed out. A product is added by taking a photograph on the phone. Price, stock, collections, discount codes, delivery options, the free-delivery threshold and the announcement bar are all data, so a change reaches the live shop in about thirty seconds with nothing rebuilt and nobody deployed. Refunds and disputes are deliberately not in the dashboard: they stay in Stripe, where the audit trail and the liability already live.',
    stack: ['TypeScript', 'React 19', 'Drizzle', 'Neon', 'Stripe', 'Resend', 'Vercel'],
    tags: ['Web', 'Commerce', 'Client', 'PWA'],
    live: 'https://dansville.co.uk',
    ownTab: 'This is the real shop, so treat any order there as real.',
    diagram: {
      name: 'dansville',
      alt: 'The shop prices a bag through a serverless checkout route and hands off to Stripe Checkout, which holds the card details. A paid session becomes an order in the Stripe webhook, once, however many times it is delivered. The owner installs the admin to a phone home screen and signs in with an eight-digit emailed code, because a link would open in Safari and leave the installed app signed out.',
    },
    story: {
      forWho: 'a bracelet shop and its owner',
      before: 'Changing a price or adding a product means asking a developer.',
      after: 'The owner runs the whole shop from an app on their phone.',
      steps: [
        { icon: 'camera', title: 'Photograph a bracelet', text: 'Add a product from the phone, with the photo taken on it.' },
        { icon: 'coin', title: 'Set price and stock', text: 'Plus collections, discount codes and delivery prices.' },
        { icon: 'bell', title: 'Orders arrive', text: 'An email for every order, with the address and items to copy.' },
        { icon: 'check', title: 'Mark it dispatched', text: 'With a tracking number, from the same phone.' },
      ],
      promises: [
        { icon: 'phone', text: 'Installs to the home screen, no App Store' },
        { icon: 'bolt', text: 'Changes reach the shop in about 30 seconds' },
        { icon: 'shield', text: 'Refunds stay in Stripe, on purpose' },
      ],
    },
    caseStudy: {
      problem:
        'A small shop owner cannot have a developer between them and their own prices. Every ordinary act of running a shop, from adding a bracelet to switching a discount code off, has to be something they do themselves, on the phone they already have, without anything being rebuilt.',
      role:
        'Solo build: the shop, the bag and the Stripe checkout, the webhook that turns a paid session into an order, the admin dashboard and its sign-in, the image pipeline, the discount engine, the audit log, and the go-live runbook.',
      hard:
        'Signing in on an iPhone. The obvious design emails a magic link, but a link opens in Safari and a home-screen app is a separate browsing context, so the owner taps the link, Safari signs in, and the app they installed is still logged out. The fix is to email an eight-digit code instead: the owner reads it from Safari or Mail and types it into whichever surface they are standing in. Sessions last thirty days so this is rare.',
      decision:
        'Refunds and disputes are not in the dashboard. Building them would have been straightforward. They were left out because Stripe already holds the money, the evidence and the chargeback deadlines, and a second place to issue a refund is a second place for the record to be wrong. The cost is that the owner uses two apps, and the ADMIN guide says so plainly rather than hiding it.',
      verify: [
        'Read api/stripe-webhook.ts and follow a paid checkout session through to an order row.',
        'Read ADMIN.md: it is written for the owner, not for a developer, down to the Add to Home Screen steps per phone.',
        'Read the discount engine and check that a usage limit and a last day are both enforced server-side.',
        'Read GO-LIVE.md for the steps that needed the owner’s own logins, and why.',
      ],
      limits:
        'There are no order figures here, because they are the owner’s. The repository is private, so none of this is readable from outside, and the README in it is still the starter template’s rather than this build’s. There is one administrator role, and refunds are out of scope by design.',
    },
  },
  {
    slug: 'tbot',
    name: 'tbot',
    year: 2026,
    status: 'built',
    origin: 'own',
    featured: true,
    oneLiner:
      'A way to test a currency-trading idea against past prices before any money goes near it. It replaces a public example bot that trades straight away, with nothing tested first.',
    signature:
      'An explicit lookahead guard means a decision taken on bar t applies only to the t+1 return. Around it sit a chronological train/test split, walk-forward validation that reports a distribution of out-of-sample results instead of one headline number, and a spread-plus-slippage cost model. Reports are self-contained HTML with inline SVG charts: no charting library, safe to commit, opens offline.',
    stack: ['Python', 'requests', 'vectorised backtester'],
    tags: ['Tool', 'Finance'],
    shots: [
      {
        src: '/work/tbot/screen.webp',
        w: 1600,
        h: 1362,
        alt: 'A report comparing two trading strategies on ten measures. Both lose money after costs.',
        caption: 'Run on random prices, where neither strategy should win. Neither did.',
      },
    ],
    story: {
      forWho: 'testing a currency-trading strategy',
      before: 'The example bot it started from trades with no testing behind it.',
      after: 'Every strategy is tested on past prices first, under rules that stop it cheating.',
      steps: [
        { icon: 'history', title: 'Replay the past', text: 'Run the strategy over historical prices.' },
        { icon: 'shield', title: 'No peeking ahead', text: 'A decision made today is only scored against tomorrow’s price.' },
        { icon: 'coin', title: 'Pay real costs', text: 'Every trade pays the spread and slippage it would pay for real.' },
        { icon: 'report', title: 'Read the report', text: 'A range of results on unseen data, not one flattering number.' },
      ],
      promises: [
        { icon: 'offline', text: 'Reports open offline' },
      ],
    },
    source: 'https://github.com/foayenix/tbot',
  },
  {
    slug: 'football-frenzy',
    name: 'Football Frenzy',
    year: 2026,
    status: 'live',
    origin: 'venture',
    statusNote:
      'The first version is open and linked below. A new one, with live matches, draft duels and a cast of its own, is in private beta and needs a pass. The source is private, so the re-simulation claim below is still a walkthrough rather than something you can read.',
    featured: true,
    oneLiner:
      'A fast five-a-side football sim with leagues, cups, momentum cards, training, a transfer market, seasons, wages and aging.',
    signature:
      'A deterministic, replayable match engine: every match is a snapshot pair, a seed and a decision log, and it re-simulates server-side from an identical prefix, so the server decides whether a mid-match card play was legal. Anonymous cookie-keyed worlds with recovery codes, friends’ leagues and cups via share codes, and a full economy with wages, aging and retirement.',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind', 'PostgreSQL', 'HTML Canvas'],
    stackNote:
      'A 2025 build of the same idea took a different shape, a fantasy draft game on Express, Socket.IO and React. It is a separate codebase, and not an earlier commit of this one. The new version is on Next.js 16, and keeps this one inside it as Original Career.',
    tags: ['Web', 'Game'],
    live: 'https://ff-101.vercel.app',
    site: {
      url: 'https://football-frenzy-matchday.vercel.app',
      label: 'See the new version',
      note: 'It is a private beta, so you need a pass to play.',
    },
    shots: [
      {
        src: '/worlds/pitch-wide.webp',
        w: 1536,
        h: 1024,
        alt: 'Two blocky footballers chasing a ball under floodlights, one in lime green and one in purple.',
        caption: 'Two of the cast from the new version.',
      },
    ],
    diagram: {
      name: 'football-frenzy',
      alt: 'A world is kept by a cookie and a recovery code rather than an account. Matches run on canvas in the browser and produce a snapshot pair, a seed and a decision log. The server replays the match from an identical prefix, so a mid-match card play counts only if the replay produces it. Worlds, squads, fixtures and the economy live in PostgreSQL, and friends join leagues by share code.',
    },
    story: {
      forWho: 'football management fans',
      steps: [
        { icon: 'ball', title: 'Play a match', text: 'Fast five-a-side games.' },
        { icon: 'bolt', title: 'Play a card', text: 'Momentum cards mid-match. The server checks every play was fair.' },
        { icon: 'trophy', title: 'Win leagues and cups', text: 'Including against friends, joined with a share code.' },
        { icon: 'users', title: 'Run the club', text: 'Training, transfers and wages, while players age and retire.' },
      ],
      promises: [
        { icon: 'lock', text: 'No sign-up: a recovery code keeps your world' },
        { icon: 'repeat', text: 'Every match can be replayed exactly' },
      ],
    },
  },
  {
    slug: 'shelf',
    name: 'Shelf',
    year: 2026,
    status: 'built',
    origin: 'own',
    oneLiner:
      'A personal reading library for saved Claude responses: keep what is worth keeping and read it later like a book, entirely offline.',
    signature:
      'Notes are plain Markdown files plus a single index.json, readable by any tool, with no database anywhere in the design, so the library outlives the app that made it. The Markdown is the source of truth and the index is not: an index that cannot be read is set aside under a timestamped name and rebuilt from the files, so nothing is overwritten on the way to recovery. Storage and capture live in a Swift package with a platform-independent test suite, and the Xcode project is generated from project.yml, because a committed .pbxproj is not reviewable. CI checks the App Store requirements on every build: the icon, both privacy manifests, and versions the app and its extension cannot disagree on. The optional iCloud mirror is file-based, newest file wins, with no CloudKit schema to outlive.',
    stack: ['Swift', 'SwiftUI', 'iOS 17+', 'XcodeGen', 'Share Extension'],
    tags: ['Mobile', 'Local-first', 'AI'],
    story: {
      forWho: 'people who save AI answers worth keeping',
      steps: [
        { icon: 'download', title: 'Save an answer', text: 'Keep a Claude response worth keeping.' },
        { icon: 'book', title: 'Read it later', text: 'Like a book, entirely offline.' },
        { icon: 'paper', title: 'Ordinary files', text: 'Every note is a plain text file that any app can open.' },
      ],
      promises: [
        { icon: 'offline', text: 'Works with the internet off' },
        { icon: 'archive', text: 'Your library outlives the app' },
      ],
    },
    source: 'https://github.com/foayenix/shelf',
  },
  {
    slug: 'bob',
    name: 'Bob',
    year: 2026,
    status: 'experiment',
    origin: 'client',
    statusNote:
      'Every phase is built, and every regulation value and measurement convention is still blank pending verification. Nothing here has been signed off by an architect, a structural engineer or a building-control officer.',
    oneLiner:
      'An experiment asking whether software can produce residential construction output an architect, structural engineer or building-control officer would sign off on.',
    signature:
      'All seven phases are built: compliance checker, building model, quantity takeoff, cost estimate, layout generation, drawing output and the combined report. Every regulation value and measurement convention is left blank pending verification, so no unverified number ever reaches the output. Scope is fixed and stated: England only, two-storey detached masonry, cavity wall, concrete strip foundation.',
    stack: ['Python', 'CLI-first', 'read-only web surface'],
    tags: ['Tool', 'AI', 'Client'],
    story: {
      forWho: 'house-building in England (an experiment)',
      steps: [
        { icon: 'house', title: 'Describe the house', text: 'Two-storey, detached, brick and block, in England.' },
        { icon: 'shield', title: 'Check the rules', text: 'The design goes through the building-regulation checks. Each rule value stays blank until it is verified.' },
        { icon: 'coin', title: 'Count and cost it', text: 'Materials measured, then priced.' },
        { icon: 'ruler', title: 'Draw and report', text: 'Layouts, drawings and one combined report.' },
      ],
      promises: [
        { icon: 'blank', text: 'Leaves a number blank rather than guess it' },
      ],
    },
    shots: [
      {
        src: '/work/bob/plans.jpg',
        alt: 'Bob’s floor-plan page: a red banner saying the deployment is a demonstration only, above a generated ground-floor drawing of the worked example.',
        caption: 'A generated ground-floor plan of the worked example, under the banner that says nothing in it has been verified.',
      },
    ],
    live: 'https://bob-mu-livid.vercel.app',
    source: 'https://github.com/foayenix/Bob',
  },
  {
    slug: 'the-deposit-ledger',
    name: 'The Deposit Ledger',
    year: 2026,
    status: 'built',
    origin: 'own',
    oneLiner:
      'An offline-first desktop application for logging daily research work and building a medicinal-plant materia medica corpus, in one SQLite file on one Mac.',
    signature:
      'Records form a single graph: a daily entry points at the monograph written that day, which carries sourced claims citing references, which feed the outputs published. Because they connect, one query answers which plants you have written about that have no human-trial evidence and that you have never published on. The migrations belong to the Python side and the Rust core never runs one. The frontend is vanilla DOM and hand-written CSS, held to a set of artboards that settle any disagreement between the build contract and the design. No server, no account, no sync, no second user.',
    stack: ['Tauri 2', 'Rust', 'rusqlite', 'TypeScript', 'Python 3.12', 'SQLite'],
    tags: ['Tool', 'Local-first', 'Research'],
    shots: [
      {
        src: '/work/the-deposit-ledger/screen.webp',
        w: 1600,
        h: 800,
        alt: 'Nine plants in a table, each with its family, the part used, its status and its level of evidence.',
        caption: 'A demo ledger of nine plants.',
      },
    ],
    story: {
      forWho: 'a researcher writing about medicinal plants',
      steps: [
        { icon: 'pen', title: 'Log the day', text: 'A daily entry of the research done.' },
        { icon: 'leaf', title: 'Write up a plant', text: 'A write-up for each plant, every claim with its source.' },
        { icon: 'thread', title: 'Everything connects', text: 'Days, plants, sources and published work link together.' },
        { icon: 'search', title: 'Ask across it all', text: 'Which plants have I covered with no human trials, and never published on?' },
      ],
      promises: [
        { icon: 'offline', text: 'No internet, no account' },
        { icon: 'lock', text: 'One file, on one Mac' },
      ],
    },
    source: 'https://github.com/foayenix/tdl',
  },
  {
    slug: 'fathom',
    name: 'Fathom',
    year: 2026,
    status: 'live',
    origin: 'own',
    statusNote:
      'The hosted instance is open and linked below. It runs against Supabase and the Messages API with my own keys, so a reading you take from it is spending mine.',
    oneLiner:
      'A depth gauge for research comprehension: drop in a concept you do not fully grasp and it reads how deep you already are, sizes a session to close the gap, then tutors you through it.',
    signature:
      'The reading lands on a vertical gauge: Surface, Working, Deep, Fluent. The prompts are instructed to judge honestly and never to flatter, and each reading opens into a resumable Socratic session. Per-user row-level security, and a research map plotting every concept you have sounded. It is built to read as a scholarly instrument.',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'Supabase', 'Anthropic Messages API'],
    tags: ['Web', 'AI', 'Research'],
    live: 'https://ifathom.vercel.app',
    story: {
      forWho: 'researchers facing a hard concept',
      steps: [
        { icon: 'search', title: 'Drop in a concept', text: 'One you do not fully grasp yet.' },
        { icon: 'chart', title: 'See how deep you are', text: 'Surface, Working, Deep or Fluent. It judges honestly and never flatters.' },
        { icon: 'chat', title: 'Close the gap', text: 'A tutoring session sized to the gap, run by questions. Pick it up later.' },
        { icon: 'map', title: 'Map what you know', text: 'Every concept you have explored, on one map.' },
      ],
      promises: [
        { icon: 'lock', text: 'Your work is visible only to you' },
      ],
    },
    source: 'https://github.com/foayenix/fathom',
  },
  {
    slug: 'crescent-moon',
    name: 'Crescent Moon',
    year: 2026,
    status: 'client',
    origin: 'client',
    statusNote:
      'The site is open at the link below, on my address rather than the bar’s own. The repository is private, so the owner and staff side is shown on a walkthrough.',
    oneLiner:
      'A wine bar’s website, its owner’s admin and a phone app for its staff, in one application. It replaced an old static site.',
    signature:
      'What’s On and the poster wall are read from the database, so the owner’s edits appear without a redeploy and without a developer. Guests ask for a table on the site and the bar calls to confirm. Staff open their rota with a private link and a PIN.',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Prisma', 'PostgreSQL', 'Web Push'],
    tags: ['Web', 'Client', 'PWA'],
    live: 'https://crescentmoonbar.vercel.app',
    ownTab: 'This is the bar’s real site. Look around, but only ask for a table if you want one.',
    shots: [
      {
        src: '/worlds/moon-wall.webp',
        alt: 'Three posters side by side: guided wine tasting, live music and themed nights, and slow dating socials.',
        caption: 'Three prints from the poster wall.',
        w: 1600,
        h: 860,
      },
    ],
    story: {
      forWho: 'a wine bar, its owner and its staff',
      before: 'Every change to What’s On needed a developer and a redeploy.',
      after: 'The owner changes it from a phone, and the website updates straight away.',
      steps: [
        { icon: 'pen', title: 'Put up a poster', text: 'The owner adds an event or a poster and it is on the site.' },
        { icon: 'calendar', title: 'Take a table', text: 'A guest asks for a time. The bar holds the space and calls to confirm.' },
        { icon: 'users', title: 'Swap a shift', text: 'Two people agree it, then the owner approves it.' },
        { icon: 'check', title: 'Close the bar', text: 'Staff tick off the closing list and flag what is running low.' },
      ],
      promises: [
        { icon: 'shield', text: 'Guest details stay off the lock screen' },
        { icon: 'offline', text: 'Visits are counted without cookies' },
      ],
    },
    caseStudy: {
      problem:
        'A wine bar had a static site, so every change to What’s On needed a developer and a redeploy. And a static site can do nothing about tables, the rota or what is running low.',
      role:
        'Solo build: the public site and its poster wall, table requests, the owner’s admin, the staff app, the schema, the sign-in and the phone alerts.',
      hard:
        'Swapping a shift. Both people stay on their own shifts until the owner approves, and the checks for clashes, times and days off run again inside the transaction that moves them. If either shift changed in the meantime, the swap has to be agreed afresh.',
      decision:
        'The site, the admin and the staff app are one application reading one database. Bookings began in a separate scheduling tool and moved in later, because a table that lives in someone else’s system cannot be shown to staff or counted against the room. It means the rules that stop the bar being overbooked are now mine to get right.',
      verify: [
        'Open the live site and read What’s On and the poster wall. Both come from the database.',
        'Ask for a walkthrough of the admin, the staff app and the schema.',
        'In it, change a What’s On entry and reload the homepage. No redeploy is involved.',
      ],
      limits:
        'The repository is private, so the owner and staff side is checked on a call and not from a link. A guest sees a confirmation on screen but is not sent an email. The menu and its prices still live in the code, so changing a price still needs me.',
    },
  },
  {
    slug: 'study-local',
    name: 'study.local',
    year: 2026,
    status: 'built',
    origin: 'own',
    oneLiner:
      'A local-first learning app: paste text, a PDF or a video link and a local model turns it into a structured study plan.',
    signature:
      'It generates modules and lessons, then auto-links concepts across every plan you own by embedding similarity: cosine at or above 0.85 merges, 0.70 to 0.85 relates. The result is a concept graph with XP, levels and streaks on top. It runs on your own machine, with no accounts and no telemetry. Using Claude instead of the local model is a switch you have to turn on. It ships a deterministic offline mock provider so the tests never call a model.',
    stack: ['Express', 'better-sqlite3', 'React', 'Vite', 'Ollama', 'Whisper'],
    tags: ['Web', 'Local-first', 'AI'],
    shots: [
      {
        src: '/work/study-local/screen.webp',
        w: 1600,
        h: 676,
        alt: 'study.local’s capture page: a short passage pasted in, and a button to make a study plan from it.',
        caption: 'Paste something in and it becomes a study plan. This passage is a sample.',
      },
    ],
    story: {
      forWho: 'people teaching themselves',
      steps: [
        { icon: 'paper', title: 'Paste anything', text: 'Text, a PDF or a video link.' },
        { icon: 'spark', title: 'Get a study plan', text: 'Modules and lessons, made by an AI running on your own computer.' },
        { icon: 'map', title: 'Ideas connect', text: 'Related ideas across all your plans are linked for you.' },
        { icon: 'trophy', title: 'Level up', text: 'Points, levels and streaks as you go.' },
      ],
      promises: [
        { icon: 'offline', text: 'No accounts, no tracking, and no cloud unless you switch it on' },
      ],
    },
    source: 'https://github.com/foayenix/node',
  },
  {
    slug: 'xbm',
    name: 'XBM',
    year: 2026,
    status: 'built',
    origin: 'own',
    oneLiner:
      'A local, single-user tool that pulls your X bookmarks, enriches them, auto-tags them, and gives you a searchable web interface with a watch-later queue.',
    signature:
      'Each bookmark is enriched with thread text, article summaries and YouTube transcripts, auto-tagged by Claude or by a model on your own machine, and indexed in full-text search. The sync resumes after a crash or a rate limit, and can run unattended on a schedule. Runs on your own machine with your own keys; there is no hosting, no account and no multi-user auth.',
    stack: ['Python', 'FastAPI', 'SQLite FTS5', 'Claude', 'OAuth 2.0 PKCE'],
    stackNote:
      'Tagging with a local model, through Ollama or LM Studio, is on the newest branch and has not been merged yet.',
    tags: ['Tool', 'Local-first', 'AI'],
    shots: [
      {
        src: '/work/xbm/screen.webp',
        w: 1600,
        h: 1105,
        alt: 'A list of saved posts with their tags, a search box above and all the tags down the side.',
        caption: 'Sample bookmarks. The accounts are made up.',
      },
    ],
    story: {
      forWho: 'people with too many X bookmarks',
      steps: [
        { icon: 'download', title: 'Pull your bookmarks', text: 'From X, picking up where it left off if interrupted.' },
        { icon: 'spark', title: 'Fill in the gaps', text: 'Adds the full thread, article summaries and video transcripts.' },
        { icon: 'tag', title: 'Tag them', text: 'Each bookmark is tagged for you by AI.' },
        { icon: 'search', title: 'Find and watch later', text: 'Search everything, with a watch-later queue.' },
      ],
      promises: [
        { icon: 'lock', text: 'Runs on your own computer' },
      ],
    },
    source: 'https://github.com/foayenix/XBM',
  },
  {
    slug: 'trueday',
    name: 'TrueDay',
    year: 2026,
    status: 'prototype',
    statusNote: 'Adding tasks and reshuffling the day works. The reminders and the lock-screen widget are written but not switched on.',
    origin: 'own',
    oneLiner:
      'A time-tracking app you fill in by hand, to keep you to your plan: what you are on now, and what is next.',
    signature:
      'Smart reflow with anchor blocks: fixed commitments stay put while flexible ones flow around them. An impromptu-task parser reads “Meeting 10:00 30m” as written. Clean architecture with functional Either error handling and 35 unit tests across the parser, schedule and summary logic.',
    stack: ['Flutter', 'Riverpod', 'go_router', 'Drift'],
    tags: ['Mobile', 'Health', 'Productivity'],
    shots: [
      {
        src: '/work/trueday/screen.webp',
        w: 780,
        h: 1688,
        alt: 'TrueDay on a phone: reading now, on track, with the time gone so far and the planned end.',
        caption: 'Typed in as one line: “Read 20:00 90m”.',
      },
    ],
    story: {
      forWho: 'people who want to keep to their plan',
      steps: [
        { icon: 'calendar', title: 'Plan the day', text: 'Fixed commitments stay put; flexible tasks flow around them.' },
        { icon: 'pen', title: 'Add things as they come', text: 'Type “Meeting 10:00 30m” and it understands.' },
        { icon: 'phone', title: 'See now and next', text: 'What you are on, how long it has taken, and what follows.' },
        { icon: 'nudge', title: 'Reminders and a widget', text: 'Written, but not switched on yet.' },
      ],
    },
    source: 'https://github.com/foayenix/trueday',
  },
  {
    slug: 'iris',
    name: 'Iris',
    year: 2025,
    status: 'prototype',
    statusNote: 'The guided camera and the screens are built. Finding the iris and making the art are stand-ins for now.',
    origin: 'venture',
    venture: { state: 'closed' },
    oneLiner:
      'A guided camera for your iris, built to turn the photo into AI art and to show what traditional iridology says about it.',
    signature:
      'Guided capture runs real-time image-quality analysis: sharpness by Laplacian variance, plus glare and blur detection. The zones of traditional iridology are mapped in polar coordinates. It says it is not a medical device before you can start, and makes no health claim. The app has a place for an image model to make the art; today it hands your own photo back.',
    stack: ['Flutter', 'Riverpod', 'Hive', 'Stability AI'],
    tags: ['Mobile', 'AI', 'Health'],
    shots: [
      {
        src: '/work/iris/screen.webp',
        w: 780,
        h: 1688,
        alt: 'The first screen of Iris: an eye symbol above the words Welcome to Iris.',
        caption: 'The first screen. Three screens on, it says plainly that it is not a medical device.',
      },
    ],
    story: {
      forWho: 'the curious (wellness, not medicine)',
      steps: [
        { icon: 'camera', title: 'Photograph your eye', text: 'The app guides you, and checks the photo is sharp, without glare or blur.' },
        { icon: 'map', title: 'Map the zones', text: 'The iris is mapped to the zones of traditional iridology.' },
        { icon: 'spark', title: 'Make it art', text: 'Choose a style. The model that draws it is not connected yet.' },
      ],
      promises: [
        { icon: 'shield', text: 'Not a medical device, and says so' },
        { icon: 'lock', text: 'Kept on your device' },
      ],
    },
    source: 'https://github.com/foayenix/tbx-iris',
  },
  {
    slug: 'i-am',
    name: 'I AM',
    year: 2025,
    status: 'prototype',
    statusNote: 'One sample riddle plays against the clock. The rest of the game is written, but the screens are not connected to it yet.',
    origin: 'venture',
    venture: { state: 'closed' },
    oneLiner:
      'A timed “I am…” riddle game, designed around leaderboards, riddles from players and ads you choose to watch.',
    signature:
      'The answer matcher is written to allow typos and British or American spelling, so a right answer is not marked wrong on a technicality. Riddles from players are meant to pass SHA-256 and SimHash duplicate checks before a moderator sees them, and the timer, caps and coin values can be tuned from Remote Config. These parts are built and wait to be joined to the screens.',
    stack: ['Flutter', 'Firebase', 'Remote Config', 'AdMob'],
    tags: ['Mobile', 'Game'],
    shots: [
      {
        src: '/work/i-am/screen.webp',
        w: 780,
        h: 1688,
        alt: 'I AM on a phone: a large Play button above a leaderboard, a daily challenge and a place to submit riddles.',
        caption: 'The home screen.',
      },
    ],
    story: {
      forWho: 'riddle lovers',
      steps: [
        { icon: 'clock', title: 'Beat the clock', text: 'Solve the “I am…” riddle before time runs out.' },
        { icon: 'check', title: 'Fair answers', text: 'A matcher that allows typos and British or American spelling. Not connected yet.' },
        { icon: 'trophy', title: 'Climb the leaderboard', text: 'The screen is there, with sample scores for now.' },
        { icon: 'pen', title: 'Write your own', text: 'The form is there. It does not send yet.' },
      ],
    },
    source: 'https://github.com/foayenix/tbx-iam',
  },
  {
    slug: 'bishop',
    name: 'Bishop',
    year: 2025,
    status: 'built',
    origin: 'own',
    oneLiner:
      'An inbox manager that connects to Gmail, cleans and sorts mail, and shows where your inbox goes.',
    signature:
      'Syncs the last 90 days over Gmail OAuth, sorts it into Finance, Promo, Social, Important and Personal by rules, with a place kept for a model, flags the mail that needs a reply, and drives a dashboard of volume, categories and top senders with bulk actions. After the first sync it only fetches what is new, whenever a scheduler calls it.',
    stack: ['Next.js 14', 'TypeScript', 'PostgreSQL', 'Prisma', 'NextAuth v5', 'Gmail API', 'Recharts'],
    tags: ['Web', 'AI', 'Tool'],
    shots: [
      {
        src: '/work/bishop/screen.webp',
        w: 1600,
        h: 1000,
        alt: 'Bishop’s email list, each message labelled Important, Personal, Finance or Promo.',
        caption: 'A made-up inbox. The labels here were filled in by hand.',
      },
    ],
    story: {
      forWho: 'people drowning in email',
      steps: [
        { icon: 'mail', title: 'Connect Gmail', text: 'It reads your last 90 days of mail.' },
        { icon: 'tag', title: 'Sort it', text: 'Finance, Promo, Social, Important and Personal.' },
        { icon: 'nudge', title: 'Flag what needs a reply', text: 'The mail waiting on you, picked out.' },
        { icon: 'chart', title: 'See where it goes', text: 'Volume, categories and top senders, with bulk clean-up.' },
      ],
    },
    source: 'https://github.com/foayenix/bishop-abc1',
  },
  {
    slug: 'ai-engineering-commons',
    name: 'AI Engineering Commons',
    year: 2025,
    status: 'built',
    origin: 'own',
    oneLiner: 'A community knowledge hub for AI and ML engineering with reputation-based governance.',
    signature:
      'Five-tier weighted voting with role weights from 1 to 16, automatic promotion at reputation thresholds, and an approval gate that needs both a weighted score and reviewer sign-off before an article publishes. Articles are MDX with full version history.',
    stack: ['Next.js', 'TypeScript', 'Tailwind', 'shadcn/ui', 'NextAuth', 'PostgreSQL', 'Prisma', 'MDX'],
    tags: ['Web', 'Community'],
    shots: [
      {
        src: '/work/ai-engineering-commons/screen.webp',
        w: 1600,
        h: 1000,
        alt: 'A page of article cards on fine-tuning, prompt injection and deployment, with categories down the side.',
        caption: 'The sample articles it ships with.',
      },
    ],
    story: {
      forWho: 'AI and machine-learning engineers',
      steps: [
        { icon: 'pen', title: 'Write an article', text: 'Share what you know.' },
        { icon: 'users', title: 'Peers vote', text: 'Votes count for more as a member’s reputation grows.' },
        { icon: 'check', title: 'Approved to publish', text: 'It needs enough votes and a reviewer’s sign-off.' },
        { icon: 'history', title: 'Every version kept', text: 'Each change to an article is saved as its own version.' },
      ],
    },
    source: 'https://github.com/foayenix/blog-aieng',
  },
  {
    slug: 'fast-journal',
    name: '30-Day Fast Journal',
    year: 2026,
    status: 'built',
    origin: 'own',
    oneLiner: 'A minimal, offline-first daily check-in app for a 30-day fasting challenge.',
    signature:
      'A weighted momentum score across water, workout, study and reading, and a smart-prompt priority chain that changes the journal question depending on how the day went. Entirely local: no backend, no auth, no network call anywhere.',
    stack: ['React Native', 'Expo', 'TypeScript', 'SQLite'],
    tags: ['Mobile', 'Local-first', 'Health'],
    shots: [
      {
        src: '/work/fast-journal/screen.webp',
        w: 780,
        h: 1688,
        alt: 'Day one of the fast: a score of 0 out of 100, when the fast began, and the day’s four goals.',
        caption: 'Day one, before anything is done.',
      },
    ],
    story: {
      forWho: 'people doing a 30-day fast',
      steps: [
        { icon: 'check', title: 'Check in daily', text: 'Water, workout, study and reading.' },
        { icon: 'chart', title: 'Watch your momentum', text: 'One score for how the days are going.' },
        { icon: 'pen', title: 'Answer one question', text: 'The journal question changes with how the day went.' },
      ],
      promises: [
        { icon: 'offline', text: 'No account, no internet needed' },
      ],
    },
    source: 'https://github.com/foayenix/journal-ramadan',
  },
  {
    slug: 'dansville-catering',
    name: 'Dansville Group',
    year: 2026,
    status: 'client',
    origin: 'client',
    statusNote:
      'Deployed and open at the link below.',
    oneLiner:
      'The site for a family-run group of five businesses in Colchester: catering, events, shawarma, a mobile bar and handmade beads.',
    signature:
      'Static HTML with no framework and no build server: open index.html and it works. A small build script makes every photograph in the sizes each screen needs, and the design system is kept as tokens so the page layer never hard-codes a value.',
    stack: ['HTML', 'CSS', 'design tokens', 'Python build script'],
    tags: ['Web', 'Client'],
    story: {
      forWho: 'a family-run group of businesses in Colchester',
      steps: [
        { icon: 'globe', title: 'Five businesses, one site', text: 'Catering, events, shawarma, a mobile bar and handmade beads.' },
        { icon: 'bolt', title: 'Loads fast', text: 'Plain pages, and photos sized for every screen.' },
        { icon: 'shield', title: 'Nothing to go stale', text: 'Plain web pages: no framework or server to keep updated.' },
      ],
    },
    shots: [
      {
        src: '/work/dansville-catering/home.jpg',
        alt: 'The Dansville Group homepage: the headline “Five businesses, one family table” beside the group’s gold crest.',
      },
      {
        src: '/work/dansville-catering/businesses.jpg',
        alt: 'Five cards, one for each Dansville business, each with its own logo, strapline and a link to enquire.',
      },
    ],
    live: 'https://dv-1.vercel.app',
    source: 'https://github.com/foayenix/dv-1',
  },
  {
    slug: 'arena-lounge',
    name: 'Arena Lounge',
    year: 2026,
    status: 'client',
    origin: 'client',
    statusNote:
      'Built to be handed over and edited without a developer. My own copy is linked below. I can’t say from here whether the restaurant is using it.',
    oneLiner: 'A restaurant site for Arena Lounge, built to be handed over and edited without a developer.',
    signature:
      'The entire menu lives in one data file and the contact details sit at the top of one page component, so the owner edits content in two known places. No environment variables and no database; it deploys as-is.',
    stack: ['Next.js', 'TypeScript', 'Vercel'],
    tags: ['Web', 'Client'],
    story: {
      forWho: 'a restaurant and its owner',
      steps: [
        { icon: 'paper', title: 'Menu in one file', text: 'The whole menu lives in one place.' },
        { icon: 'phone', title: 'Contacts in one place', text: 'The contact details sit together, at the top of one page.' },
        { icon: 'globe', title: 'Goes live as it is', text: 'No database and no settings to configure.' },
      ],
    },
    live: 'https://arenalounge1.vercel.app',
    source: 'https://github.com/foayenix/arena-opai',
  },
  {
    slug: 'plave',
    name: 'Plave',
    year: 2025,
    status: 'live',
    origin: 'own',
    statusNote:
      'Open and linked below. Accounts, sync and gift reservations are built and not switched on there, so for now a list stays on the device it was made on. A newer version, with a shopping fund and an iPhone app, is built and not released. The source is private.',
    oneLiner:
      'A wishlist planner that turns saved links into a plan: log savings, watch a progress ring fill, and get a forecast of the month each goal lands at your pace.',
    signature:
      'It is built so friends can reserve gifts and the list owner never learns which. A row-level security policy in the database is what keeps it that way, so the interface has nothing to leak. A Save to Plave bookmarklet scrapes name, image and price off any shop page. Installable, offline, and registered as an Android share target.',
    stack: ['React 18', 'Vite', 'React Router', 'Supabase', 'PWA'],
    tags: ['Web', 'Consumer', 'PWA'],
    live: 'https://plave-nu.vercel.app',
    diagram: {
      name: 'plave',
      alt: 'A bookmarklet reads the name, image and price off any shop page into a wishlist, where savings are logged against a target. Friends reserve gifts without an account. A row-level security policy means the owner’s own query cannot return a reservation row, so the interface is never sent one and has nothing to leak.',
    },
    story: {
      forWho: 'people saving up for things they want',
      steps: [
        { icon: 'download', title: 'Save a link', text: 'One button grabs the name, picture and price from any shop.' },
        { icon: 'coin', title: 'Log your savings', text: 'A ring fills as you go.' },
        { icon: 'calendar', title: 'See when', text: 'A forecast of the month you get there, at your pace.' },
        { icon: 'gift', title: 'Share with friends', text: 'Friends reserve gifts, and you never find out which. Built, and not switched on yet.' },
      ],
      promises: [
        { icon: 'offline', text: 'Installs like an app, works offline' },
        { icon: 'lock', text: 'Surprises protected by the database itself' },
      ],
    },
  },
  {
    slug: 'housemate',
    name: 'HouseMate',
    year: 2025,
    status: 'prototype',
    statusNote: 'The bin rota is built. House chat and repairs are screens that say “coming soon”, and visitors is not started.',
    origin: 'venture',
    venture: { state: 'closed' },
    oneLiner: 'A household app for shared houses, meant to replace WhatsApp chaos. It starts with the bins.',
    signature:
      'A bin rota that takes turns by itself and plans twelve weeks ahead. Marking your turn as done needs a photo of the bins outside, so nobody has to ask. A landlord sets up the property, and tenants join it with an invite code.',
    stack: ['Flutter', 'Riverpod', 'Firebase', 'Hive', 'go_router'],
    tags: ['Mobile', 'Consumer'],
    shots: [
      {
        src: '/work/housemate/screen.webp',
        w: 780,
        h: 1688,
        alt: 'HouseMate’s bin rota: your turn is tomorrow, then two other tenants, then you again.',
        caption: 'The rota, with three sample tenants.',
      },
    ],
    story: {
      forWho: 'shared houses, tenants and landlords',
      before: 'House admin lost in a WhatsApp group.',
      after: 'Everyone can see whose turn it is, and that it was done.',
      steps: [
        { icon: 'repeat', title: 'Bin rota', text: 'Takes turns every week, planned twelve weeks ahead.' },
        { icon: 'camera', title: 'Show it is done', text: 'Add a photo of the bins outside.' },
        { icon: 'users', title: 'Join the house', text: 'A landlord adds the property. Tenants join with a code.' },
        { icon: 'chat', title: 'Repairs and chat', text: 'Planned, not built yet.' },
      ],
      promises: [
        { icon: 'users', text: 'Separate sign-up for landlords and tenants' },
      ],
    },
    source: 'https://github.com/foayenix/tbx-binap',
  },
  {
    slug: 'pal',
    name: 'PAL',
    year: 2025,
    status: 'prototype',
    statusNote: 'The equipment guide works. In the newest version Claude recognises the machine from a photo. That version is not merged yet, and nothing has been released.',
    origin: 'own',
    oneLiner: 'A gym companion: find the machine in front of you and learn how to use it.',
    signature:
      'Fifteen types of equipment, each with step-by-step form, target muscles, safety notes and the mistakes people commonly make. In the newest version, Claude recognises the machine from a photo. If it is one of the fifteen you get the guide that is built in. For anything else it writes one, and labels it as written by AI. When it isn’t sure, it asks for a clearer photo.',
    stack: ['Flutter', 'Riverpod', 'go_router', 'Claude'],
    tags: ['Mobile', 'AI'],
    shots: [
      {
        src: '/work/pal/screen.webp',
        w: 780,
        h: 1688,
        alt: 'PAL’s page for the leg press: the muscles it works, then numbered steps.',
        caption: 'One of the fifteen machines.',
      },
    ],
    story: {
      forWho: 'gym-goers unsure of a machine',
      steps: [
        { icon: 'search', title: 'Find the machine', text: 'Browse or search 15 types of equipment.' },
        { icon: 'camera', title: 'Or photograph it', text: 'Claude works out which machine it is. If it isn’t sure, it asks for a clearer photo.' },
        { icon: 'weight', title: 'Learn to use it', text: 'Step-by-step form, the muscles it works, safety notes and common mistakes.' },
      ],
    },
    source: 'https://github.com/foayenix/pal-t1',
  },
  {
    slug: 'edo',
    name: 'EDO',
    year: 2025,
    status: 'prototype',
    statusNote:
      'The screens run. Every result in them is a placeholder: it does not visit a real site yet.',
    origin: 'own',
    oneLiner:
      'The screens for an agent that tests a website like a real user before launch, then gets it ready for AI search.',
    signature:
      'One report covers broken journeys, speed, accessibility and search basics. A second scores how ready each page is to be quoted in an AI answer, and turns the gaps into a plan. I built every screen first, to find out whether the report was worth reading. The part that visits a site and measures it is not written yet.',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind', 'Zustand', 'Zod'],
    tags: ['Web', 'AI', 'Tool'],
    shots: [
      {
        src: '/work/edo/screen.webp',
        w: 1600,
        h: 815,
        alt: 'EDO’s first page: a box for a website address, and the six checks it lists.',
        caption: 'The start of a test. The results that follow are placeholders for now.',
      },
    ],
    story: {
      forWho: 'website owners before launch',
      steps: [
        { icon: 'search', title: 'Give it an address', text: 'The plan is that it clicks every page, form and button.' },
        { icon: 'shield', title: 'See what is broken', text: 'Journeys, speed, accessibility and search basics, in one report.' },
        { icon: 'chart', title: 'See the AI search score', text: 'How ready each page is to be quoted in an AI answer.' },
        { icon: 'report', title: 'Work through a plan', text: 'Step by step, what to fix.' },
      ],
    },
    source: 'https://github.com/foayenix/s',
  },
  {
    slug: 'uspace',
    name: 'USPACE',
    year: 2025,
    status: 'built',
    origin: 'own',
    oneLiner:
      'A WhatsApp tool that rewrites the heated message you are about to send into calmer alternatives. It is a writing tool, not therapy.',
    signature:
      'You send the message you were thinking of sending, choose Pause, Explain, Apologise or Boundary, and get three calmer options. It never messages the other person; you stay in control of sending. A keyword safety classifier routes self-harm, threat and abuse language to helplines, phone numbers are SHA-256 hashed, and /delete wipes everything.',
    stack: ['Node.js', 'TypeScript', 'Express', 'WhatsApp Cloud API', 'Prisma', 'Zod'],
    tags: ['WhatsApp', 'AI', 'Health'],
    shots: [
      {
        src: '/work/uspace/screen.webp',
        w: 1600,
        h: 1486,
        alt: 'A conversation set out as text. Someone sends an angry message. USPACE asks what they want, then offers a gentle, a direct and a short version.',
        caption: 'There is no app to photograph, because it lives in WhatsApp. These are the code’s own replies in its offline test mode.',
      },
    ],
    story: {
      forWho: 'anyone about to send a message they may regret',
      steps: [
        { icon: 'chat', title: 'Send it here first', text: 'The message you were about to send, on WhatsApp.' },
        { icon: 'tag', title: 'Pick a goal', text: 'Pause, Explain, Apologise or Boundary.' },
        { icon: 'spark', title: 'Get three calmer versions', text: 'You choose which, if any, to send.' },
        { icon: 'check', title: 'You stay in control', text: 'It never messages the other person.' },
      ],
      promises: [
        { icon: 'heart', text: 'Points to helplines when someone is at risk' },
        { icon: 'bin', text: 'One command deletes everything' },
      ],
    },
    source: 'https://github.com/foayenix/ema_c',
  },
  {
    slug: 'sana',
    name: 'SANA',
    year: 2025,
    status: 'prototype',
    statusNote: 'The scoring models, accounts and app screens run. The planner and the admin side are unfinished.',
    origin: 'venture',
    venture: { state: 'closed' },
    oneLiner:
      'A dual-sided wellness platform to connect people with credible complementary-medicine practitioners, and to measure whether the treatment worked.',
    signature:
      'Ten named models carry the product, where one recommendation endpoint would have done: credential vetting that checks a practitioner’s qualification against a list of known institutions, a wellness score across five areas of life, and an outcome-uplift model using Thompson sampling to learn which interventions help. Outcomes are recorded on instruments a clinician already recognises: WHO-5, DASS-21 and VAS. Around that sit practice management and scheduling, marketplace discovery, Stripe payments and payouts, wearable integrations, an embeddable booking widget, and an enterprise tier with FHIR and multi-tenancy.',
    stack: ['FastAPI', 'SQLAlchemy', 'PostgreSQL', 'pgvector', 'Flutter', 'Stripe'],
    stackNote: 'An earlier MVP of the same platform was built on NestJS, Prisma and Flutter.',
    tags: ['Web', 'Mobile', 'AI', 'Health'],
    shots: [
      {
        src: '/work/sana/screen.webp',
        w: 780,
        h: 856,
        alt: 'SANA’s intake score: 63.6 overall, then a bar each for physical, emotional, social, cognitive and spiritual.',
        caption: 'The scoring model, run on a made-up person.',
      },
    ],
    story: {
      forWho: 'people seeking complementary therapy, and practitioners',
      steps: [
        { icon: 'shield', title: 'Vetted practitioners', text: 'Qualifications checked against a list of known institutions.' },
        { icon: 'heart', title: 'One wellness score', text: 'Physical, emotional, social, cognitive and spiritual, from a short intake.' },
        { icon: 'calendar', title: 'Find, book and pay', text: 'In one place, for both sides.' },
        { icon: 'chart', title: 'Did it help?', text: 'Progress measured on questionnaires clinicians already use, and it learns what works.' },
      ],
      promises: [
        { icon: 'users', text: 'Built for clients and practitioners alike' },
      ],
    },
    source: 'https://github.com/foayenix/sana-abc3',
  },
  {
    slug: 'cork-podcast-studio',
    name: 'Cork Podcast Studio',
    year: 2026,
    status: 'prototype',
    origin: 'client',
    statusNote:
      'Open to try as a practice version, with made-up bookings. Staff sign in with their own codes, as a manager, a creative lead or crew. The studio’s real calendar, payments and email are not connected, and its photos are AI-made stand-ins.',
    oneLiner:
      'A studio’s whole working day in one workspace: availability and booking at the front, and a project moving through preparation, recording, editing, review and delivery behind it.',
    signature:
      'Booking a slot is atomic and idempotent, so a double tap or a retried request reserves once rather than twice, and two people racing for the last slot of the day get one booking and one refusal. A project update uses optimistic concurrency, so saving over a colleague’s newer edit is refused instead of silently winning. A stage will not advance until its preparation and its owner are in place, and delivery will not complete without an HTTPS link. The assistant only gives answers the studio has approved. Claude can be switched on to match a question to one of them, and it can’t write a booking or make up a price. Anything else becomes an enquiry for a person, who replies in the original channel.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Drizzle', 'PostgreSQL', 'SQLite'],
    stackNote:
      'The hosted version runs on PostgreSQL, and the demo you run on your own computer uses SQLite. An older Cloudflare build is kept for reference only.',
    tags: ['Web', 'Client', 'Tool'],
    live: 'https://ccppss.vercel.app',
    diagram: {
      name: 'cork',
      alt: 'A session is booked through an atomic, idempotent reservation, so a double tap reserves once and two people racing for the last slot get one booking and one refusal. Booking creates a project with a checklist, an owner and an activity entry, which staff move through preparation, recording, editing, review, approval and delivery. Saving over a colleague’s newer edit is refused, and the assistant only gives answers the studio has approved.',
    },
    story: {
      forWho: 'a podcast studio and its staff',
      steps: [
        { icon: 'calendar', title: 'Book a session', text: 'In the practice version a manager books it. Booking twice by accident still books once.' },
        { icon: 'folder', title: 'A project appears', text: 'With a preparation checklist, an owner and a history, created for you.' },
        { icon: 'check', title: 'Move it through the stages', text: 'Preparation, recording, editing, review, approval, delivery. It will not skip a step that is not ready.' },
        { icon: 'chat', title: 'Questions it cannot answer', text: 'Go to a person as an enquiry, instead of being guessed at.' },
      ],
      promises: [
        { icon: 'shield', text: 'Will not overwrite a colleague’s newer edit' },
        { icon: 'blank', text: 'The assistant only gives answers the studio approved' },
      ],
    },
  },
  {
    slug: 'sanko-funding-radar',
    name: 'Sanko Funding Radar',
    year: 2026,
    status: 'built',
    origin: 'venture',
    venture: { state: 'running' },
    statusNote:
      'Password-protected, and deliberately so: it is one person’s funding pipeline. The sign-in page is linked below, and that is as far as the link goes.',
    oneLiner:
      'A funding pipeline for Sanko: a source-checked register of grant opportunities with deadlines, eligibility, fit assessments, private notes and application stages, refreshed by a daily research watch.',
    signature:
      'A front end on one host reading a database and a scheduled research watch that stay on another, which is the unusual part: it is a deliberate bridge rather than a migration, so the daily 08:00 research run and the authoritative records were never copied or duplicated. The backend credential is used server-side only and never reaches the browser, requests are restricted to six known endpoints at one fixed origin, redirects are refused and cross-origin writes rejected. Every page sits behind a signed, HttpOnly session cookie and every API route re-validates it independently, so a route is not protected merely because the page in front of it was. Weak or missing configuration blocks access and explains itself, rather than failing open. Sanko Daily, a private daily paper, now sits beside the register, with an archive, encrypted copies for reading offline, and alerts only if they are asked for.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Zod', 'Vercel'],
    tags: ['Web', 'Tool', 'Research'],
    live: 'https://sanko-funding-radar.vercel.app',
    diagram: {
      name: 'funding-radar',
      alt: 'One person signs in with a password and no username. Every API route re-checks the signed session for itself rather than trusting the page in front of it. A server-side bridge holds the backend credential, which never reaches the browser, and speaks only to six known endpoints at one fixed origin with redirects refused. The register and the daily 08:00 research watch stay on the original deployment.',
    },
    story: {
      forWho: 'one founder chasing grant funding',
      before: 'Opportunities, deadlines and half-written applications spread across tabs and notes.',
      after: 'One register with every deadline, what you are eligible for, and where each application stands.',
      steps: [
        { icon: 'search', title: 'Opportunities arrive', text: 'A daily research run adds them, with their sources checked.' },
        { icon: 'calendar', title: 'See the deadlines', text: 'As a calendar, or as an agenda on a phone.' },
        { icon: 'pen', title: 'Add notes and next actions', text: 'Private to you.' },
        { icon: 'chart', title: 'Track the applications', text: 'Through the whole pipeline.' },
      ],
      promises: [
        { icon: 'lock', text: 'Password-protected on every page and every route' },
      ],
    },
  },
  {
    slug: 'sanko-africa',
    name: 'sanko.africa',
    year: 2026,
    status: 'live',
    origin: 'venture',
    venture: { state: 'running' },
    oneLiner:
      'Sanko’s own site: what it is for, how a voice note becomes a record, and how to ask to test it.',
    signature:
      'The demo teaches one thing, which is to check. A practitioner’s voice note says dried leaves, the draft says fresh, and you have to correct it before it will save. The record is fictional and the page says so beside it. The next section makes the same point with plants: two Nigerian surveys give the name Efirin to two different species, so the page prints both and says the name alone can’t identify the plant in your hand. What is being tested, what is only proposed and what is still a preview are labelled as three different things.',
    stack: ['HTML', 'CSS', 'JavaScript', 'schema.org'],
    stackNote:
      'No framework. The page and its demo work from plain HTML, CSS and a script, and the text of the demo is still there with scripts off.',
    tags: ['Web', 'Health', 'Social impact', 'Design'],
    live: 'https://sanko.africa',
    story: {
      forWho: 'practitioners, partners and researchers',
      before: 'Generations of practice held in memory and in handwritten books, and lost when their keeper is.',
      after: 'One place that explains how to write it down, and who keeps control of it.',
      steps: [
        { icon: 'mic', title: 'It starts with a voice note', text: 'Or a message, or a photo of a notebook page, on WhatsApp.' },
        { icon: 'pen', title: 'Check the draft', text: 'The demo has a mistake in it. You correct it before it saves.' },
        { icon: 'search', title: 'Look a plant up', text: 'The Atlas follows a local name back to the survey it came from.' },
        { icon: 'users', title: 'Ask to join', text: 'Practitioners can apply to test it, and partners can back the pilot.' },
      ],
      promises: [
        { icon: 'blank', text: 'The demo record is fictional, and labelled' },
        { icon: 'shield', text: 'Writing a remedy down is not a claim that it works' },
      ],
    },
  },  {
    slug: 'sanko-atlas',
    name: 'Sanko Atlas',
    year: 2026,
    status: 'live',
    origin: 'venture',
    venture: { state: 'running' },
    oneLiner:
      'A public index of African plant names, with Nigeria the deepest. Look up what a plant is called locally, and follow the name back to the paper that recorded it.',
    signature:
      'It would rather show a disagreement than hide one. Of the 1,042 local names in its Nigerian catalogue, 45 were given to different plants by different surveys, and those entries keep every reading with its place and its paper. Each name points to the table and the row it was read from. A name that is not there has not been ruled out. The page says it has not been read yet. Beside that sits a wider collection: 1,302 botanical names out of 30 papers from 11 countries. It is kept apart, because most of it still needs checking. The 3,686 plant photos each carry their source and licence.',
    stack: ['HTML', 'CSS', 'JavaScript', 'GBIF taxonomy'],
    stackNote:
      'The pages are built from the same plant data the Sanko agent reads. Names were matched to accepted species by machine, against the GBIF backbone. No botanist or language reviewer has checked them yet.',
    tags: ['Web', 'Research', 'Health', 'Data'],
    live: 'https://www.sanko.africa/atlas/',
    story: {
      forWho: 'anyone who knows a plant by its local name',
      before: 'The same leaf has a different name in every language, and one name can mean two plants.',
      after: 'Type the name you know and see which plant each survey meant.',
      steps: [
        { icon: 'search', title: 'Type a name', text: 'In Yorùbá, Hausa, Igbo or eight more languages. Accents are optional.' },
        { icon: 'book', title: 'See the paper', text: 'Every name leads back to the survey, the table and the row.' },
        { icon: 'chat', title: 'See the arguments', text: 'Where surveys disagree, you get both answers.' },
        { icon: 'archive', title: 'Take the data', text: 'Research rows can be exported as a spreadsheet file.' },
      ],
      promises: [
        { icon: 'globe', text: '447 Nigerian species from 10 published surveys' },
        { icon: 'shield', text: 'A name in here is not medical advice' },
      ],
    },
  },
  {
    slug: 'fieldwork',
    name: 'Fieldwork',
    year: 2026,
    status: 'built',
    origin: 'own',
    statusNote: 'I built it to study with, and it is set up for one person, me. Anyone can read the code and run their own copy.',
    oneLiner:
      'My own study portal for applied AI and robotics: a path to follow, projects to build, and a place to write down what I actually learned.',
    signature:
      'Finishing a lesson isn’t the point of it. The projects I wrote for it only count as ready once there is something to show and a note on whether it was any use. The study tutor asks you to guess what an example will do before you run it, then to explain the result from memory.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Cloudflare D1'],
    stackNote:
      'The searchable library of 542 lessons is not mine. It is AI Engineering from Scratch by Rohit Ghumare and contributors, used under its MIT licence. The path, the project briefs, the security track and the tutor are mine.',
    tags: ['Web', 'Education', 'AI', 'Productivity'],
    shots: [
      {
        src: '/work/fieldwork/screen.webp',
        w: 1600,
        h: 1227,
        alt: 'Fieldwork’s overview: the next thing to learn, this week’s hours and progress so far.',
        caption: 'A fresh copy, before the first lesson.',
      },
    ],
    source: 'https://github.com/foayenix/PLS',
    story: {
      forWho: 'me, and anyone teaching themselves to build',
      steps: [
        { icon: 'map', title: 'Follow a path', text: 'Seven checkpoints, from the basics to a working AI project.' },
        { icon: 'search', title: 'Guess first', text: 'Say what the code will do, then run it and find out.' },
        { icon: 'pen', title: 'Build something', text: 'Twenty-three project briefs, three of them robots.' },
        { icon: 'archive', title: 'Keep the proof', text: 'Notes, results and a case study you can export.' },
      ],
      promises: [
        { icon: 'offline', text: 'Practice questions work offline' },
      ],
    },
  },
  {
    slug: 'investment-os',
    name: 'Investment OS',
    year: 2026,
    status: 'built',
    origin: 'own',
    statusNote: 'It is private and has one user, me. All the money in it is pretend, and it can’t place a real trade.',
    oneLiner:
      'A private research desk for Bitcoin, where an idea has to beat simply buying a little every week before I take it seriously.',
    signature:
      'Every strategy gets the same pretend money on the same days, and pays the same fees and the same bad prices as the plain weekly buyer it has to beat. Each test keeps an exact copy of the prices and settings it used, so a result can’t quietly change later. Paper trades need a written, approved reason before they can buy. Two newer experiments run on £10 of pretend money each. One asks whether machine learning beats a plain trend rule once costs are paid. The other follows a public trader’s calls and scores what copying them would have made after fees.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Cloudflare D1', 'Swift'],
    tags: ['Web', 'Finance', 'Research', 'AI'],
    shots: [
      {
        src: '/work/investment-os/screen.webp',
        w: 1600,
        h: 1000,
        alt: 'A finished replay: the strategy made £24.54, which is £52.03 less than buying every week.',
        caption: 'A replay on made-up prices. The strategy made money and still lost to buying a little every week.',
      },
    ],
    story: {
      forWho: 'me, before I trust a clever idea with money',
      before: 'A chart that went up looks like proof.',
      after: 'The idea is tested fairly, with the costs in, against doing something simple.',
      steps: [
        { icon: 'chart', title: 'Load the prices', text: 'Real daily Bitcoin prices, with the unfinished day left out.' },
        { icon: 'repeat', title: 'Run the race', text: 'Each strategy against a plain weekly buy, with costs included.' },
        { icon: 'paper', title: 'Write the reason', text: 'No paper trade can buy without an approved note.' },
        { icon: 'archive', title: 'Keep the record', text: 'Every decision goes in a journal that is only added to.' },
      ],
      promises: [
        { icon: 'coin', text: 'Pretend money only' },
        { icon: 'lock', text: 'No exchange account is connected' },
      ],
    },
  },

  {
    slug: 'artisan',
    name: 'Artisan',
    year: 2026,
    status: 'prototype',
    origin: 'own',
    oneLiner:
      'A clickable mobile prototype for a local trades marketplace, built as screens you can tap through rather than a description of them.',
    signature:
      'It ships as a single standalone HTML file alongside the screen sources, so the prototype can be sent to someone and opened with nothing installed and no build step, which is the only property that matters for a prototype whose job is to be looked at. The screens are drawn inside an iOS frame so the thing being judged is the app and not the browser around it.',
    stack: ['React', 'standalone HTML'],
    tags: ['Web', 'Design'],
    shots: [
      {
        src: '/work/artisan/screen.webp',
        w: 780,
        h: 1458,
        alt: 'Artisan’s first screen on a phone. It says: Fix anything in your home, in 24 hours.',
        caption: 'The first of nineteen screens.',
      },
    ],
    story: {
      forWho: 'finding a local tradesperson',
      steps: [
        { icon: 'search', title: 'Describe the job', text: 'What needs doing.' },
        { icon: 'users', title: 'See who can do it', text: 'Local tradespeople for that job.' },
        { icon: 'calendar', title: 'Book them', text: 'Through the flow, end to end.' },
      ],
      promises: [
        { icon: 'offline', text: 'One file: opens with nothing installed' },
      ],
    },
    source: 'https://github.com/foayenix/fixaroo',
  },
  {
    slug: 'nazarites',
    name: 'The Nazarites',
    year: 2026,
    status: 'live',
    origin: 'client',
    statusNote:
      'Open, and marked as a preview. The sign-up form sends nothing, says so, and asks people to email instead. The events it lists are from autumn 2026.',
    oneLiner:
      'The public site for a student-led Christian community in the UK that runs gospel nights and gives a fixed share of what they make to charitable causes in Nigeria.',
    signature:
      'Three homepage directions were built first, as one review page: tabs across the top, each direction live inside a frame that is a size container rather than an iframe, with a desktop and phone toggle that resizes the frame and lets each homepage respond to it. A client could compare three real homepages at two widths without opening three tabs or trusting a screenshot. The one that was chosen is the site, and it is plain HTML with one stylesheet and one script, no framework and no build step. The giving promise is written as a number with its arithmetic beside it, so a reader can check it rather than take it: at least 25% of net profit, worked through on an example.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    stackNote:
      'No repository: this is the one entry on the site written from the deployed pages rather than from source, because there is nothing on GitHub to read. The review document is a second deployment, at nazarites-directions.vercel.app.',
    tags: ['Web', 'Client', 'Events', 'Community'],
    live: 'https://nazarites-site.vercel.app',
    story: {
      forWho: 'a student Christian community and its guests',
      before: 'An event lives in a group chat, and anyone outside it has no way in.',
      after: 'One page with the nights, the running order of each one, and four ways to take part.',
      steps: [
        { icon: 'calendar', title: 'See what is on', text: 'Each night with its date, who it is for, and what to wear.' },
        { icon: 'clock', title: 'Read the whole evening', text: 'The running order hour by hour, from arrival to the closing set.' },
        { icon: 'users', title: 'Find a way in', text: 'Volunteer, perform, partner or sponsor. Each one is its own route.' },
        { icon: 'heart', title: 'See where the money goes', text: 'At least a quarter of net profit, with the sum worked through.' },
      ],
      promises: [
        { icon: 'coin', text: 'The giving share is a number, not a sentiment' },
      ],
    },
  },
  {
    slug: 'desi-tailors',
    name: 'Desi Tailors',
    year: 2026,
    status: 'live',
    origin: 'client',
    statusNote:
      'A single page for a Barking tailor, deployed and linked below. It is my deployment rather than the shop’s own domain.',
    oneLiner:
      'A one-page site for a bespoke South Asian tailoring shop in Barking.',
    signature:
      'One HTML file and nothing else: no framework, no build, no dependency that can age out from under a small shop. A business of this size should not inherit a toolchain it cannot maintain, and the entire site is a file anyone can open and edit.',
    stack: ['HTML', 'CSS'],
    tags: ['Web', 'Client'],
    live: 'https://desi-tailors.vercel.app',
    story: {
      forWho: 'a bespoke tailoring shop',
      steps: [
        { icon: 'globe', title: 'One page', text: 'What the shop does, and how to reach it.' },
        { icon: 'archive', title: 'One file', text: 'Nothing to rebuild, nothing to keep updated.' },
      ],
    },
    source: 'https://github.com/foayenix/desi-tailors',
  },
  {
    slug: 'portfolio',
    name: 'This site',
    year: 2026,
    status: 'live',
    origin: 'own',
    oneLiner:
      'The catalogue you are reading, and the ledger behind it: the repositories on the account, labelled for what each one is.',
    signature:
      'Every claim on this site is traceable to a repository or to the previous portfolio, and the one field that is never allowed to flatter is status: live, client work, built but unreleased, prototype and experiment are separate things, and no entry claims usage, revenue or a measured outcome, because none can be shown. A link is only rendered where the URL was checked. The ledger page lists the repositories behind it, including eight that are empty and two that hold other people’s code or a generator’s output. It says how many I have left off.',
    stack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind v4'],
    tags: ['Web', 'Design'],
    live: 'https://foayenix.vercel.app',
    story: {
      forWho: 'anyone deciding whether to work with me',
      steps: [
        { icon: 'archive', title: 'Read the catalogue', text: 'Every build, with what stage it actually reached.' },
        { icon: 'target', title: 'Check a claim', text: 'Each entry says how to verify it, and what is missing.' },
        { icon: 'ruler', title: 'Read the ledger', text: 'The repositories, including the empty ones.' },
      ],
      promises: [
        { icon: 'blank', text: 'No usage or revenue figures, because there are none to show' },
        { icon: 'offline', text: 'No link unless the URL was checked' },
      ],
    },
    source: 'https://github.com/foayenix/portfolio',
  },
]

/**
 * The three builds the About page leads with, in the order it shows them.
 * Reordering the lead is a one-line change: move the `flagship` numbers.
 */
export const FLAGSHIPS = PROJECTS.filter((p) => p.flagship).sort(
  (a, b) => a.flagship! - b.flagship!,
)

/** What a visitor can open or read without asking me for anything. */
export const COUNTS = {
  builds: PROJECTS.length,
  source: PROJECTS.filter((p) => p.source).length,
  live: PROJECTS.filter((p) => p.live).length,
}

/**
 * The catalogue split by why each build exists. Within a group: the case
 * studies first, then the picks, then the rest in the order written above.
 */
export const BY_ORIGIN: Record<Origin, Project[]> = (() => {
  const rank = (p: Project) => (p.flagship ? 0 : p.caseStudy ? 1 : p.featured ? 2 : 3)
  const of = (o: Origin) =>
    PROJECTS.filter((p) => p.origin === o)
      .map((p, i) => ({ p, i }))
      .sort((a, b) => rank(a.p) - rank(b.p) || a.i - b.i)
      .map((x) => x.p)
  return { own: of('own'), client: of('client'), venture: of('venture') }
})()

/**
 * Stack names with the version numbers taken off, counted across builds, so
 * the profile can say what I work in without a hand-kept skills list.
 */
export const STACK_COUNTS: { name: string; n: number }[] = (() => {
  const counts = new Map<string, number>()
  for (const p of PROJECTS) {
    const seen = new Set(p.stack.map((s) => s.replace(/\s+v?\d+(\.\d+)*\+?$/, '').trim()))
    for (const s of seen) counts.set(s, (counts.get(s) ?? 0) + 1)
  }
  return [...counts.entries()]
    .map(([name, n]) => ({ name, n }))
    .sort((a, b) => b.n - a.n || a.name.localeCompare(b.name))
})()

export function getProject(slug: string) {
  return PROJECTS.find((p) => p.slug === slug)
}
