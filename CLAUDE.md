# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — dev server on http://localhost:3000
- `npm run build` / `npm run start` — production build / serve
- `npm run lint` — `next lint` (ESLint 8, `next/core-web-vitals` + `next/typescript`; `no-explicit-any`, `no-unused-vars` are turned off)

There is no test suite. `next.config.mjs` sets `typescript.ignoreBuildErrors: true`, so `next build` will **not** catch type errors — run `npx tsc --noEmit` to check types.

## Architecture

Single-page personal portfolio: Next.js 14 (App Router), React 18, Tailwind CSS 3, Framer Motion, Three.js (`@react-three/fiber`, `three-globe`). Path alias `@/*` maps to the repo root.

- [app/page.tsx](app/page.tsx) composes the page from top to bottom: `FloatingNav` → `Hero` → `Grid` (bento "about") → `RecentProjects` → `Stack` → `Experince` (sic, filename is misspelled) → `Approach` → `Footer`. Section anchors (`#about`, `#projects`, `#experience`, `#contact`) are wired to `navItems`.
- [app/layout.tsx](app/layout.tsx) sets the dark-by-default `next-themes` provider and injects Google Analytics.
- **All page content lives in [data/index.ts](data/index.ts)** (`navItems`, `gridItems`, `projects`, `companies` = tech stack, `workExperience`, `socialMedia`). Components in `components/` only render these arrays, so copy/content changes almost always happen there, not in JSX. `Stack.tsx` renders `companies`; `RecentProjects.tsx` renders `projects` in array order (first = most prominent).
- [components/ui/](components/ui/) holds the Aceternity-style visual primitives (Spotlight, BentoGrid, Pin, MovingBorder, Globe, CanvasRevealEffect, …); feature components in `components/` compose them.
- `lib/utils.ts` exports the `cn` (clsx + tailwind-merge) helper.

## Assets

Everything referenced from `data/index.ts` is a file in `public/` addressed by absolute path (e.g. `/postgresql.svg`). Tech-stack icons are plain SVGs; they are rendered via `<img>`, so SVGs must use hard-coded colors (`currentColor` will render black). Project card images are screenshots (`/prostore.svg`, `/devstash.png`, …) shown on top of `/bg.png`.

## Deployment

Hosted on Vercel (`https://github.com/Technohunter96/portfolio`).

## Project health check

`node scripts/check-projects.mjs` checks every showcased project (HTTP status, expected content, API data, images) and exits 1 on any failure. [.github/workflows/project-health.yml](.github/workflows/project-health.yml) runs it daily and on demand; a failed run makes GitHub email the owner. When adding a project to `data/index.ts`, add its checks to the `projects` array in the script too. Render free instances need up to ~1 minute to wake, hence the long timeouts.

## CI and dependency updates

[.github/workflows/ci.yml](.github/workflows/ci.yml) runs type check, lint and build on every push and pull request. `next-env.d.ts` is gitignored, so the workflow generates it before `tsc`; a clean clone is the only reliable way to reproduce CI locally. [.github/dependabot.yml](.github/dependabot.yml) opens one grouped pull request per week for compatible (minor/patch) npm and GitHub Actions updates; major versions are skipped on purpose. The same CI + Dependabot setup exists in the other showcased repositories.

## Live project status

Every project card shows a status pill (green / amber / red). [app/api/status/route.ts](app/api/status/route.ts) checks each project's site (`url`) and the latest CI run of its repository (GitHub's Actions badge for `link` + `branch`), and the CDN caches the answer for 10 minutes; `RecentProjects.tsx` fetches it once. A new project in `data/index.ts` needs `url`, `link` (repository URL) and `branch` (its default branch) for the pill to work.

## Working on this repository

`main` is protected: changes go through a pull request, the `check` job of CI must be green, and merges are squash only. Dependabot updates for minor/patch versions merge themselves once CI is green; major versions are never merged automatically ([.github/workflows/dependabot-auto-merge.yml](.github/workflows/dependabot-auto-merge.yml)).
