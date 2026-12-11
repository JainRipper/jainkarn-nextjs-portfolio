<div align="center">

# Jainkarn Pitakkaittikool — Software Engineer Portfolio

A modern, responsive portfolio presenting professional experience, technical
skills, education, and software projects.

[**View Live Demo**](https://jainkarn.vercel.app/) ·
[LinkedIn](https://www.linkedin.com/in/jainkarn-pitakkaittikool-a002a1116/) ·
[GitHub](https://github.com/JainRipper/)

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?logo=typescript&logoColor=white)
![Playwright](https://img.shields.io/badge/Tested_with-Playwright-2EAD33?logo=playwright&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)

</div>

## Overview

This repository contains the personal portfolio of **Jainkarn Pitakkaittikool**,
a Melbourne-based Software Engineer specialising in frontend development,
React, TypeScript, and modern web engineering.

The website is designed for recruiters, hiring managers, and engineering teams.
Content is separated from presentation through typed data files, making projects,
experience, skills, education, and profile information straightforward to maintain.

## Highlights

- Responsive single-page layout for mobile, tablet, and desktop
- Dark theme by default with a persistent light/dark theme preference
- Data-driven professional experience, project, education, and skills sections
- Featured project presentation and expandable archive of earlier projects
- Live demos for original personal projects preserved from their source code
- Sticky navigation, smooth anchor scrolling, and subtle pointer interactions
- Keyboard navigation, skip link, visible focus states, and reduced-motion support
- SEO metadata, Open Graph image, sitemap, robots configuration, and favicon
- End-to-end coverage for desktop and mobile using Playwright
- Production deployment through Vercel

## Technology Stack

| Area      | Technologies                           |
| --------- | -------------------------------------- |
| Framework | Next.js 16 App Router, React 19        |
| Language  | TypeScript with strict mode            |
| Styling   | Tailwind CSS 4, semantic CSS variables |
| Themes    | `next-themes`                          |
| Icons     | Lucide React                           |
| Testing   | Playwright                             |
| Quality   | ESLint, Prettier, TypeScript compiler  |
| Hosting   | Vercel                                 |

## Architecture

- **Server Components by default** — content sections render without unnecessary
  client-side JavaScript.
- **Focused Client Components** — browser JavaScript is limited to theme switching,
  mobile navigation, project pagination, and pointer interactions.
- **Typed content layer** — personal and professional content is maintained under
  `data/` and validated through shared TypeScript types.
- **Reusable presentation components** — project cards, experience entries, skill
  tags, and section headings share consistent behaviour and styling.
- **Semantic design tokens** — light and dark palettes are managed through CSS
  custom properties in `app/globals.css`.

## Project Structure

```text
app/                    Next.js routes, metadata, and global styles
components/
  layout/               Navigation and footer
  sections/             Page sections and interactive project archive
  ui/                   Reusable UI components
data/                   Typed portfolio content
public/
  images/               Project imagery
  legacy-projects/      Preserved live demos of earlier projects
  logos/                Company and university logos
tests/                  Playwright end-to-end tests
types/                  Shared TypeScript types
```

## Getting Started

### Prerequisites

- Node.js 20.9 or newer
- npm

### Installation

```bash
git clone https://github.com/JainRipper/jainkarn-nextjs-portfolio.git
cd jainkarn-nextjs-portfolio
npm install
```

### Local Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a local production build:

```bash
npm run build
npm start
```

## Content Configuration

Portfolio content can be updated without changing component layouts:

| Content                                    | File                 |
| ------------------------------------------ | -------------------- |
| Profile, contact details, and social links | `data/profile.ts`    |
| Personal projects and live demos           | `data/projects.ts`   |
| Employment history                         | `data/experience.ts` |
| Technical skills                           | `data/skills.ts`     |
| Academic background                        | `data/education.ts`  |
| Resume                                     | `public/resume.pdf`  |

Unavailable links are intentionally omitted from the rendered interface rather
than displayed as broken placeholders.

## Environment Configuration

Set the public production origin so canonical URLs and generated metadata use the
deployed domain:

```dotenv
NEXT_PUBLIC_SITE_URL=https://jainkarn.vercel.app
```

Add this value to `.env.local` for local metadata testing and to the Vercel project
environment variables for production deployments.

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
npx playwright install chromium
npm run test:e2e
```

Available scripts:

| Command                | Purpose                                             |
| ---------------------- | --------------------------------------------------- |
| `npm run dev`          | Start the development server                        |
| `npm run build`        | Create an optimised production build                |
| `npm start`            | Run the production server                           |
| `npm run lint`         | Run ESLint                                          |
| `npm run typecheck`    | Run TypeScript without emitting files               |
| `npm run format`       | Format the repository with Prettier                 |
| `npm run format:check` | Verify formatting without changing files            |
| `npm run test:e2e`     | Run Playwright tests on desktop and mobile profiles |
| `npm run test:e2e:ui`  | Open Playwright's interactive test runner           |

## Deploying to Vercel

1. Import this repository in [Vercel](https://vercel.com/new).
2. Keep the detected Next.js build settings.
3. Add `NEXT_PUBLIC_SITE_URL` with the production origin.
4. Deploy the project.

Vercel automatically provisions HTTPS and creates a deployment for every pushed
branch. The production portfolio is available at
[jainkarn.vercel.app](https://jainkarn.vercel.app/).

---

Built and maintained by
[Jainkarn Pitakkaittikool](https://www.linkedin.com/in/jainkarn-pitakkaittikool-a002a1116/).
