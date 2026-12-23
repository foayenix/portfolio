import { arrow, edgeLabel, elbow, node, page, zone } from './_kit.mjs'

const svg = [
  zone({ x: 40, y: 64, w: 400, h: 416, label: 'One browser · one device · no account' }),
  zone({ x: 600, y: 64, w: 320, h: 204, label: 'Out' }),

  arrow('M244,156 V200'),
  arrow('M244,278 V322', { accent: true }),
  arrow(elbow(424, 236, 600, 112, 520)),
  arrow(elbow(424, 368, 600, 206, 508)),
  // Written and switched off, so it is drawn dashed.
  arrow(elbow(416, 404, 600, 360, 520), { dashed: true }),

  edgeLabel(260, 186, 'highlight a passage'),
  edgeLabel(260, 308, 'draw a thread, or type @'),

  node({
    x: 64, y: 96, w: 360,
    title: 'Canvas · React Flow',
    lines: ['sources, highlights and the draft on one surface'],
  }),
  node({
    x: 64, y: 200, w: 360,
    title: 'PDF reader and highlight layer',
    lines: ['a highlight is a stable reference into the source,', 'and survives the source being moved or re-laid out'],
  }),
  node({
    x: 64, y: 322, w: 360,
    title: 'The thread is the citation',
    lines: [
      'it ties your sentence to that passage, and comes',
      'out in the citation style you picked',
    ],
    focal: true,
  }),
  node({
    x: 64, y: 428, w: 170,
    title: 'IndexedDB',
    lines: ['the whole library'],
  }),
  node({
    x: 254, y: 428, w: 170,
    title: 'Ollama · local',
    lines: ['optional, local'],
    dashed: true,
  }),
  node({
    x: 632, y: 84, w: 256,
    title: 'Exports and backups',
    lines: ['Word · LaTeX · print', 'and a backup file, checked', 'and restored as a copy'],
  }),
  node({
    x: 632, y: 328, w: 256,
    title: 'Accounts and cloud backup',
    lines: ['written, and switched off.', 'Writing together: not built'],
    dashed: true,
    tone: 'muted',
  }),
].join('\n')

export default page({
  title: 'Tokasi · architecture',
  eyebrow: 'Tokasi',
  heading: 'Everything stays in one browser, and every citation is a thread back to its source.',
  width: 960,
  height: 548,
  svg,
  label:
    'Sources, highlights and the draft sit on one canvas. A PDF reader produces highlights that are stable references into a source. A thread from a highlight to a sentence becomes a citation, and comes out as a Chicago note, APA or MLA. The library is held in IndexedDB in the browser, with an optional local Ollama model beside it. Work leaves as Word, LaTeX, print or a backup file. Accounts and cloud backup are written and switched off, and writing together is not built.',
  caption:
    'The outlined box is the whole design: the thread <b>is</b> the citation, so the link between a claim and its source is made once and kept. It has to survive the source being moved across the canvas and still come out right in formats that each handle a citation differently. Everything else follows from keeping the library in the browser. It opens with no login and works with the network off, and it means a cleared browser is a lost thesis, which is why the backup file is drawn here as part of the product.',
})
