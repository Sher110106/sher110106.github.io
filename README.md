# sher110106.github.io

Personal website of Sher Partap Singh: a one-page homepage and a few research notes. Next.js static export, no client-side code of its own.

## Edit

- `src/data/site.json`: every sentence on the homepage and in the four research notes.
- `src/data/links.ts`: paper titles, authors, links and which figure goes with which entry.
- `src/components/Figure.tsx`: the small figures, drawn from published numbers. `src/data/alpha.json` comes from the public
  [sac-alpha-success-signal](https://github.com/Sher110106/sac-alpha-success-signal) logs.
- `src/data/essays.ts` and `src/data/writeups.ts`: the older build notes.
- `public/resume.pdf`: the CV.

## Run and publish

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint && npx tsc --noEmit
npm run deploy     # builds, then replaces the published files in the repository root
```

GitHub Pages serves the root of `main`, so commit and push after `npm run deploy`. Fonts are Source Serif 4 and Source Sans 3 (SIL Open Font License).
