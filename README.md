# Jainkarn Pitakkaittikool — Portfolio

A dark-first, responsive software engineer portfolio built with Next.js App Router, TypeScript, Tailwind CSS, `next-themes`, and Lucide icons.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Content configuration

- Edit identity and links in `data/profile.ts`.
- Add projects in `data/projects.ts`.
- Add employment history in `data/experience.ts`.
- Edit skill groups in `data/skills.ts`.
- Replace `public/images/projects/mytasker-placeholder.svg` with a real project screenshot and update its image path.
- The supplied resume is available at `public/resume.pdf`; replace it in place when updating the document.
- Set `NEXT_PUBLIC_SITE_URL` in Vercel (or `siteUrl` in `data/profile.ts`) to the production origin so canonical metadata and the sitemap are emitted.

Unavailable profile links are intentionally hidden.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
npx playwright install chromium
npm run test:e2e
```

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Keep the detected Next.js defaults and deploy.
4. Add `NEXT_PUBLIC_SITE_URL` with the production origin and redeploy.

No environment variables or backend services are required for the MVP.
