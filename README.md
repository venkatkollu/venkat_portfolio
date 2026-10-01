# Venkat Kollu — Portfolio

A Vercel-ready Next.js portfolio with a lightweight Three.js visual layer. Personal content lives in `content/profile.ts`.

## How to Run Locally
```bash
npm install
npm run dev
npm run build && npm start
```

## How to Deploy
Import this repository into Vercel. The default build command is `npm run build`; no environment variables are required.

## How to update your content
Edit `content/profile.ts`, then commit and redeploy. The page uses `revalidate = 60` for generated output, but bundled TypeScript content changes still require a new build/deployment—ISR cannot read changed source files without rebuilding.

## Screenshots
Replace `public/screenshots/placeholder-project.png` with real screenshots, or add project-specific files and update the `screenshot` path in `content/profile.ts`.
