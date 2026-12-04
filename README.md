# Tirth Patel — Portfolio

A reactive, responsive portfolio migrated from the original HTML/CSS/JavaScript demo to Next.js App Router, TypeScript, Tailwind CSS v4 and Framer Motion. The original dark palette, lime highlights, orbit motif and three project illustrations are retained. The illustrations are concept visuals, not application screenshots.

## Run locally

Node.js 20.9+ is required.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

```bash
npm run typecheck
npm run build
npm start
```

## Structure

- `app/` — metadata, route and global styles
- `components/portfolio.tsx` — motion, navigation, project cards and contact UI
- `components/project-art.tsx` — original CSS project illustrations
- `lib/projects.ts` — editable project data and contact links

Motion respects the user's reduced-motion preference. Email opens Gmail Compose and visitors can copy the address. The project details expand on demand.

## Deployment

Import the repository on Vercel and select the Next.js framework preset. No environment variables, database or server credentials are needed. Original static files remain in Git history.

Design direction: original demo plus editorial typography, controlled reveal sequences, subtle parallax and micro-interactions inspired by the [Awwwards portfolio gallery](https://www.awwwards.com/websites/portfolio/).
