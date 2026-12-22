# Felix Ayeni’s worktable

Next.js 15 App Router, React 19, TypeScript and Tailwind. Run `npm ci`, then
`npm run dev`. Stop the development server before `npm run build`. Use
`npm start` for production, or `STATIC_EXPORT=1 npm run build` for a static
host. All pages are generated at build time.

## Editing the site

- The five desk links and the current selection live in `app/page.tsx`.
  The responsive print uses CSS sprite coordinates in `app/desk.css`.
  A separate clock reads the visitor’s local time.
- `data/projects.ts` merges the original index with `data/recent.ts`.
  Add a unique slug and accurate status. Keep source and hosted URLs off private projects.
  Keep /work/quire for existing Tokasi links.
- `data/exhibits.ts` controls gallery order and labels. Set the image treatment
  in `app/exhibitions.css`. The images in public/studio are concept art,
  including the imagined book. Never replace it with private manuscript pages.
- The first journal essay is at `app/notes/page.tsx`. The ledger is a dated
  October 2026 snapshot, separate from the current project index.
- `data/site.ts` controls profile text, contact details and metadata.

## Checks

Run `npx tsc --noEmit` and the production build. Check the five desk targets
by keyboard, next/previous exhibit wrapping, search with and without diacritics,
combined filters, reset and the story link. Check narrow phones and tablets
as well as desktop. The historical case studies retain their diagram files
in public/diagrams. See diagrams/README.md for regeneration instructions.
