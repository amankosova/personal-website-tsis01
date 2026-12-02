# AGENTS.md — Repository Instructions

## Project Scope
- Personal portfolio website for an Information Systems student (3rd year, KBTU) supporting Kazakh (`kk`), Russian (`ru`), and English (`en`).
- Target deployment: InfinityFree free subdomain over HTTPS, plus GitHub repository with engineering evidence.

## Commands
- `npm install` — install dependencies.
- `npm run dev` — start local development server.
- `npm run lint` — run ESLint checks.
- `npm run build` — type-check and build production assets into `dist/`.
- `npm run preview` — preview the built site locally.

## Conventions & Boundaries
- Keep all user-facing text translated and consistent across `kk`, `ru`, and `en` in `src/content.ts` and `src/i18n.tsx`.
- Ensure UTF-8 encoding and proper `<html lang="...">` attribute updates.
- Do not add fabricated projects, achievements, fake authentication pages, or sensitive personal data (phone, address, IDs, grades).
- Keep UI in a bright, soft pastel lavender and blush pink theme and responsive from mobile to desktop.
- Do not commit `node_modules` or secrets/credentials.

## Acceptance Criteria
- All three languages (`kk`, `ru`, `en`) render cleanly without broken characters or untranslated strings.
- Navigation and language switching work across all main sections on mobile and desktop.
- LinkedIn link opens the intended profile safely (`rel="noopener noreferrer"`).
- Production build (`npm run build`) completes cleanly and deploys over HTTPS on InfinityFree.
