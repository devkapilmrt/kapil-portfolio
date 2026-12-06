# Kapil Singh — Developer Portfolio

A premium, heavily animated personal portfolio built with **React 18, TypeScript, Vite, Tailwind CSS and Framer Motion**.

The site is a complete, production-oriented single-page application — not a static mockup. It includes an interactive hero composition, filterable projects, an expandable experience timeline, a learning roadmap, a command palette, a custom cursor, a contact form and a full design system.

---

## Stack

| Layer | Technology |
| --- | --- |
| Framework | React 18 + TypeScript |
| Build | Vite 6 |
| Styling | Tailwind CSS 3 |
| Motion | Framer Motion |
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
```

---

## Project structure

```text
src/
  animations/     Shared motion variants and easing
  components/
    layout/       Navbar, footer, background, cursor, loader, command palette
    sections/     Hero, About, Skills, Experience, Projects, Beyond, Learning, Contact
    ui/           Buttons, tilt cards, reveals, counters, project visuals, modal
  data/           All editable content
  hooks/          Scroll spy and media query hooks
  lib/            Small utilities
  App.tsx
  main.tsx
  index.css
public/
  images/         Portrait and real project screenshots
  resume/         Resume PDF
  favicon.svg
  og.png
  apple-touch-icon.png
  robots.txt
  sitemap.xml
```

---

## Editing content

All content is separated from UI components.

| File | What it controls |
| --- | --- |
| `src/data/personalInfo.ts` | Name, roles, email, location, resume, socials, summary, highlights, stats, nav |
| `src/data/skills.ts` | Skill categories, skill list, marquee items |
| `src/data/experience.ts` | Jobs, responsibilities, modules, stack, education |
| `src/data/projects.ts` | Projects, filters, links, screenshots, case-study content |
| `src/data/strengths.ts` | “Beyond Writing Code” cards |
| `src/data/learning.ts` | Learning roadmap and statuses |

### Resume

The current file at `public/resume/kapil-singh-resume.pdf` is the existing public resume. Replace it with a newer PDF and update `personalInfo.resumeUrl` if the filename changes.

### Profile and project images

Real assets are used from Kapil's existing public portfolio:

- `public/images/profile.jpg`
- `public/images/projects/*.jpg`

Replace them with updated photos/screenshots at any time. Keep the same filenames, or update the paths in `personalInfo.ts` / `projects.ts`.

---

## Contact form

By default the form validates the fields and opens the visitor's email client with a pre-filled message (`mailto:`). No data is stored.

To send submissions through a form backend (Formspree, Getform, Basin, etc.), create a `.env` file:

```bash
VITE_CONTACT_FORM_ENDPOINT=https://formspree.io/f/your-id
```

Then rebuild/restart the dev server. The same validation, loading, success and error states will be used with a `POST` request to that endpoint.

> The email shown on the site (`personalInfo.email`) comes from the public resume. Change it in `personalInfo.ts` if needed.

---

## SEO checklist before deploy

The metadata in `index.html` currently targets the existing portfolio domain:

- `https://dev-kapil-portfolio.vercel.app/`

If you deploy somewhere else, update:

1. `<link rel="canonical">`
2. `og:url`, `og:image` and `twitter:image`
3. `public/robots.txt`
4. `public/sitemap.xml`
5. The JSON-LD `url` in `index.html`

The OG image is `public/og.png` (1200 × 630).

---

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

No environment variables are required unless you enable a form endpoint.

---

## Accessibility & performance notes

- Respects `prefers-reduced-motion` in CSS and in the main animation components.
- Custom cursor and heavy parallax are pointer-fine only.
- Particle canvas is capped and pauses when the tab is hidden.
- Images are local, lazily loaded and explicitly sized.
- Semantic landmarks, skip link, visible focus styles, labelled form fields and `aria-live` status messages.
- Command palette: `Ctrl/⌘ + K`. Press `Esc` to close.

---

## Credits

Design and frontend implementation built for Kapil Singh. Content, resume, portrait and project screenshots belong to Kapil Singh.
