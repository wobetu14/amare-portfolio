# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm install       # install dependencies
npm run dev       # start Vite dev server (http://localhost:5173) with HMR
npm run build     # production build to dist/
npm run preview   # serve the production build locally
```

There is no test runner, linter, or type-checker configured. `npm run build` is the only automated check — run it to confirm changes compile before considering work done.

## What this is

A single-page marketing/portfolio site for **Dr. Amare Tesfaw Hunegnaw, PhD**, a consultant in agriculture, nutrition, agricultural economics, climate, environment, biodiversity, and MERL. React 18 + Vite 6, plain JSX (no TypeScript), no router, no backend, no state library.

## Architecture

The whole site is one scrolling page. `src/App.jsx` renders a fixed section order inside `<main>`: Hero → About → Services → Projects → Publications → Training → Testimonials → Contact, wrapped by `Navbar`, `Footer`, and a `FloatingCTA`. Navigation is anchor-based smooth scrolling (`href="#id"` + `scroll-behavior: smooth`); each section has a matching `id` and `scroll-margin-top` to offset the sticky navbar.

Three cross-cutting pieces tie everything together — understand these before editing any section:

1. **`src/data/portfolio.js` is the single source of content.** Every section imports its data from here — there is no database or fetching. All copy, projects, publications, services, testimonials, stats, and the `contact` object live in this one file. To change site content, edit this file, not the components. `navLinks` here also drives the navbar and footer links, so section `id`s must stay in sync with it.

2. **`src/utils/links.js` builds every call-to-action.** All CTAs (call/email/WhatsApp) derive their `href` from the `contact` object via `mailHref(subject)`, `gmailHref(subject)`, `whatsappHref(text)`, and `whatsappCallHref`. Never hardcode `mailto:`/`wa.me` URLs in components — use these helpers so contact details stay centralized. The contact form in `Contact.jsx` submits to **Web3Forms** (client-side POST, no server) to email submissions to `contact.email`; the access key comes from `VITE_WEB3FORMS_ACCESS_KEY` (or a constant in the file) and it falls back to `mailto:` when unset.

3. **Scroll-reveal animation is centralized.** `src/hooks/useInView.js` (IntersectionObserver, one-shot) + the `Reveal` component (`src/components/Reveal.jsx`) wrap content to fade/slide it in on scroll. Wrap new content in `<Reveal delay={ms}>` for consistency; use the `delay` prop to stagger grids. Both respect `prefers-reduced-motion` (reveal immediately, animations disabled globally in `index.css`).

## Styling conventions

- **Design language is WhatsApp**, applied throughout: greens (`--wa-header #008069`, `--wa-green #25D366`), chat-bubble colors, and the doodle wallpaper. Keep new UI within this system.
- **Theme lives in CSS custom properties** in `src/index.css` (`:root`) — colors, radii, shadows, `--maxw`. Reuse these variables rather than introducing new literals. `index.css` also holds shared utility classes: `.container`, `.section`, `.section__head/__eyebrow/__title`, `.btn` (+ `--primary/--ghost/--outline`), `.card`, and `.reveal`.
- **Each component has a co-located CSS file** (e.g. `Hero.jsx` + `Hero.css`) imported at the top of the component. Global/shared styling goes in `index.css`; component-specific styling stays in its co-located file.
- **`public/doodle.svg`** is the WhatsApp-style chat wallpaper (drawn with agriculture motifs) referenced via `url('/doodle.svg')` in several component CSS files. `public/favicon.svg` is the site icon.

## Notes

- Contact details in the `contact` object, publication DOIs, and project stats are **placeholder mock data** — they must be replaced with real values before deployment for the CTAs to work.
