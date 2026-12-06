# Kapil Kumar — Developer Portfolio

A production-oriented, multi-page personal portfolio for **Kapil Kumar**, Software Engineer (React.js). Built with **React 18, TypeScript, Vite, Tailwind CSS, Framer Motion and React Router**.

The site is content-first: verified experience, client work and personal projects are documented separately, and no metrics, links or responsibilities are invented.

---

## Stack

| Layer | Technology |
| --- | --- |
| Framework | React 18 + TypeScript |
| Build | Vite 6 |
| Routing | React Router DOM 6 |
| Styling | Tailwind CSS 3 + CSS custom properties |
| Motion | Framer Motion 11 |
| Icons | Lucide React + React Icons |
| Deployment | Vercel-ready static build |

---

## Run locally

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

```bash
npm run build      # type-check + production build
npm run preview    # preview the production build
npm run typecheck  # type-check only
```

---

## Routes

| Route | Purpose |
| --- | --- |
| `/` | Hero, about teaser, featured project, experience snapshot, toolkit and contact CTA |
| `/about` | Full profile, grouped skills, education and working style |
| `/experience` | Professional timeline, Total School Management (TSM) enterprise work and the role behind the interface |
| `/projects` | Personal project case study, kept separate from enterprise work |
| `/contact` | Contact details and accessible message form |
| `*` | Designed 404 page |

Page transitions are managed with React Router and Framer Motion. Direct URL requests are supported by the Vite preview server and by the SPA rewrite in `vercel.json`.

---

## Project structure

```text
src/
  animations/     Shared motion variants
  components/
    layout/       Navbar, Footer, Background, Loader, cursor, palette
    sections/     Page-specific sections grouped by route
    ui/           Container, Section, Button, Tag, Reveal, headers
  config/         Verified content and site configuration
  constants/      App constants and z-index tokens
  context/        Theme provider
  hooks/          Document metadata, focus trap, scroll lock, media query
  layouts/        Root layout with navigation, transitions and intro
  lib/            Shared utilities
  pages/          Route-level lazy-loaded pages
  routes/         Central router configuration
  styles/         Tokens, themes and global styles
```

All personal content lives in `src/config/`. Components do not hard-code contact details, dates, companies or project facts.

---

## Design system

- Warm off-white / near-black neutral palette with one ember accent.
- Light and dark themes driven by `data-theme` on `<html>`.
- Theme preference persists in `localStorage` under `kk-portfolio-theme`.
- An inline script in `index.html` applies the stored theme before paint to avoid a flash.
- Space Grotesk for display, Inter for body copy, JetBrains Mono for metadata.
- Hairline borders, indexed mono labels and restrained motion instead of gradient glass.

---

## Accessibility and motion

- Skip-to-content link, semantic landmarks and visible focus styles.
- Route changes are announced through a polite live region.
- The mobile menu and command palette trap focus, close on Escape and restore focus.
- Form fields have labels, inline errors and `aria-describedby` wiring.
- Social and external links include accessible names.
- `prefers-reduced-motion` disables smooth scrolling, marquees and entrance motion.
- The custom cursor is only enabled for fine pointers and is disabled for reduced motion.

---

## SEO

- Per-route title, description, canonical, Open Graph and Twitter metadata via `useDocumentMeta`.
- 404 pages are marked `noindex`.
- `Person` structured data, `robots.txt` and a five-route `sitemap.xml`.
- Static fallback metadata is present in `index.html` for initial crawls.

---

## Contact form

The form validates locally. Without an endpoint it opens the visitor's email app with a pre-filled message. To POST to a form backend instead, create a `.env` file:

```bash
VITE_CONTACT_FORM_ENDPOINT=https://your-form-endpoint.example
```

No form data is stored by this site.

---

## Deployment

The build output is a static site in `dist/`. For Vercel, `vercel.json` rewrites unknown paths to `index.html` so client-side routes work on refresh and direct links.
