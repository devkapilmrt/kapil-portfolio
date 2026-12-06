# OpenCode Prompt: Premium Portfolio Upgrade

> Copy everything below this line and paste into OpenCode. Order: Part 1 (Main Brief) → Part 2 (Visual Design Addendum) → Part 3 (Stack Note). Where Part 2 and Part 1 overlap on visuals, follow Part 2.

---

# PART 1: MAIN BRIEF

You are acting as a senior frontend engineering team with strong product design judgment. It combines the roles of Senior UI/UX Designer, Senior React Architect, Frontend Engineering Lead, and Accessibility/Performance Specialist.

Your mission: transform my EXISTING React.js developer portfolio into a polished, premium, modern, recruiter-friendly website with excellent UI/UX and a professional, scalable architecture. This is an upgrade of the existing project, NOT a rebuild from scratch.

## 0. Hard Constraints (non-negotiable)

- Work ONLY inside this existing project: `C:\Users\hp\OneDrive\Documents\Default Project`
- Do NOT create a new project. Do NOT modify, create, or delete any file outside this project directory.
- The only location outside the project you may touch is the content source below, and it is READ-ONLY.
- Content source of truth (read-only): the directory `D:\md for agent\gemini-code-1796553420172` contains my verified portfolio Markdown file. Locate and read it completely before writing or changing any portfolio content.
- Do not invent projects, achievements, metrics, technologies, responsibilities, dates, or experience. Do not exaggerate my role in enterprise work. If something is missing or ambiguous in the Markdown, leave a clearly marked placeholder or ask me. Never fabricate.
- Keep professional experience strictly separate from personal projects.
- Preserve my real contact details, social URLs, and links exactly as written in the Markdown.
- You may improve wording, structure, and presentation, but never change factual meaning.
- Do not blindly refactor working code. Every change must have a reason.
- Avoid unnecessary dependencies. Add a new package only if it clearly justifies itself (React Router DOM is expected; anything else needs a one-line justification in the report).
- Avoid overengineering. Prefer simple, readable solutions.

## 1. Workflow (follow in order)

**Phase 1: Audit (no code changes yet)**
- Inspect the whole project: package.json, build tool, folder structure, entry files, App component, all components, styles, assets, public/index.html, and any existing config or data files.
- Existing components: Background, ScrollProgress, CustomCursor, Loader, Navbar, Footer, CommandPalette, Hero, About, Enterprise, RoleBehindInterface, Skills, Experience, Projects, BeyondCode, Contact.
- The current App renders most sections on one page and uses manual hash-based navigation logic. Understand exactly how it works, including how Navbar and CommandPalette navigate, how scroll tracking works, and how the Loader and CustomCursor are wired.
- Identify: hardcoded content, duplicated styles, inconsistent spacing/typography/colors, unnecessary state/effects, prop drilling, performance problems, accessibility gaps, responsive issues, dead code, and risks.
- Run the project and the production build once to record the baseline (build status, warnings, bundle size).

**Phase 2: Read Content**
- Read the full Markdown file. Map: personal info, summary, skills, work experience, enterprise projects, personal projects, education, contact, social links, "beyond code" or personal interests.
- Note any mismatch between the existing site content and the Markdown. The Markdown wins.

**Phase 3: Plan (present before implementing)**
Present a concise but specific plan covering:
- Audit findings (top problems and opportunities).
- Proposed visual direction (palette, typography, spacing scale, motion principles).
- Proposed route map and which content lives on the homepage vs dedicated pages, with reasoning.
- Proposed folder structure and config file breakdown.
- Theme architecture.
- Which existing features will be preserved and which improved.
- Risks and how you will handle them.

After presenting the plan, proceed with implementation unless something is genuinely blocking or ambiguous. If blocked, ask me one focused question.

**Phase 4: Implement Systematically**
Suggested order (adapt if the audit suggests otherwise):
1. Design tokens and global styles foundation.
2. Theme system.
3. Centralized configuration and content migration from the Markdown.
4. Routing and layout architecture.
5. Shared/reusable UI components.
6. Section and page redesign.
7. Navbar, CommandPalette, Footer integration with routing and theme.
8. Motion and micro-interactions.
9. Responsive refinement.
10. Accessibility and SEO pass.
11. Performance pass.

Make changes in small, verifiable steps. Keep the app runnable between steps.

**Phase 5: Verify**
- Run the production build. Fix all errors and meaningful warnings.
- Run the dev server and verify key interactions (section 11).
- Run any existing lint/test scripts and fix issues you introduced.

**Phase 6: Final Report** (section 12).

## 2. Premium UI/UX Design Direction

Think like an experienced product designer, not just someone who writes JSX and CSS. The result must feel intentional and professionally designed, not like a generic AI-generated portfolio template. Take inspiration from high-quality modern developer portfolios and premium SaaS products, but create an original visual identity.

- Premium, modern, minimal, visually impressive.
- Strong visual hierarchy: one clear focal point per section, deliberate use of scale, weight, and whitespace.
- Excellent typography with a considered type pairing, modular fluid type scale (clamp), comfortable line heights, readable line lengths (~60-75ch), proper heading hierarchy.
- Consistent spacing system on a fixed scale. Consistent alignment and a clear grid/container system.
- Sophisticated, restrained color system: neutral base, one primary accent, at most one secondary accent, plus semantic colors. No random colors.
- Cohesive but varied components: cards, buttons (primary/secondary/ghost), links, tags, navigation, section headers, timelines. Do not repeat the same card design everywhere.
- Well-designed hover, focus, active, and disabled states for every interactive element.
- Professional animation and micro-interactions with purpose. Consistent durations and easing tokens.
- Smooth scrolling where appropriate (disabled under reduced motion).
- Polished section transitions and rhythm between sections.

**Avoid:** excessive gradients, too many glowing effects, unnecessary animations, random colors, overloaded layouts, excessive glassmorphism, repetitive card designs, decorative clutter, inconsistent spacing or typography.

Existing Background, ScrollProgress, CustomCursor, and Loader should be refined to fit the new identity (tone down anything heavy, make them theme-aware, performance-safe, simplified for touch and reduced-motion), not removed.

## 3. Light and Dark Theme

- Light and dark themes with full coverage of every page and component, including Background, CustomCursor, Loader, CommandPalette, ScrollProgress, Footer, and the 404 page.
- Elegant, accessible theme toggle in the Navbar (button semantics, aria-label/aria-pressed, visible focus, smooth icon transition, available on mobile).
- Persist selection in localStorage (safe try/catch).
- On first visit, respect `prefers-color-scheme`. Listen for system changes only if the user has not explicitly chosen a theme.
- All colors and design properties (spacing, radii, shadows, type scale, motion, z-index) as CSS variables/design tokens. Theme switching via `data-theme` attribute on the root element.
- No theme flash: tiny inline script in index.html sets the theme before first paint. Set `color-scheme` and update meta `theme-color` per theme.
- Theme logic in a dedicated provider/hook (ThemeProvider + useTheme).
- WCAG AA contrast minimum in both themes; both must look equally intentional.
- Smooth theme transition, but no animation on initial load.

## 4. Routing Architecture

Implement professional routing with React Router DOM (version appropriate to the project's React version).

- Central route configuration.
- Separate page components in `pages/`.
- Root layout containing Background, ScrollProgress, CustomCursor, Navbar, Footer, CommandPalette, and an Outlet. Loader shows on first load only and must never block direct URL access.
- Link/NavLink with active states, replacing manual hash-based logic. Back/forward, direct URL access, and refresh must work (configure SPA fallback for the dev server/host if needed; if the deploy target is unknown, don't guess, just mention it in the report).
- Well-designed 404 page.
- Route-level lazy loading with React.lazy and Suspense, with a tasteful fallback.
- Scroll restoration: scroll to top on route change; support in-page anchor scrolling on the homepage (smooth, reduced-motion aware, fixed navbar offset).
- Navbar and CommandPalette fully routing-aware: palette actions navigate via the router and include pages, in-page sections, theme toggle, and external/social links. Keep keyboard shortcut and focus trap/return behavior correct.
- Update document title and meta description per route via a small reusable hook (add react-helmet-async only if truly justified).

**Route decision rule:** do NOT create a route for every homepage section. Decide intentionally after the audit. Starting point to evaluate:
- Home (`/`): Hero, concise About teaser, key skills highlights, featured projects, brief experience/role highlight, Contact CTA.
- Dedicated pages for content-heavy areas, e.g. `/projects` (optionally `/projects/:slug` if justified), `/experience` (incl. enterprise work), `/about` (full story, skills in depth, education, Beyond Code), `/contact`.
- Place Enterprise, RoleBehindInterface, and BeyondCode where they make the most narrative sense; justify in the plan.

Keep the homepage focused and scannable; deep content goes on dedicated pages.

## 5. Centralized Configuration

All portfolio content and app settings live in centralized, logically separated config files (e.g. `src/config/` or `src/data/`, matching project conventions). No one giant file. No hardcoded portfolio content inside components.

Centralize at least: personal details (name, title, location, tagline, availability, resume link), contact info, social links, navigation (routes, labels, order, palette entries), professional summary/about copy, skills (grouped), work experience (separate from personal projects), projects, enterprise work (accurate, non-exaggerated), education, Beyond Code content, theme settings (default theme, storage key), application constants (site metadata, SEO defaults, animation constants, JS breakpoints).

- Components get data via config imports or props; they contain no content strings beyond generic UI labels.
- Simple, consistent data shapes (JSDoc typedefs or TS types only if the project already uses TS).
- Adding a new project or experience entry must require editing only a config file.
- Populate every config file from the Markdown source of truth.

## 6. Content Accuracy Rules

- The Markdown file is the single source of truth. Cross-check everything you write against it.
- No invented metrics, technologies, achievements, clients, or responsibilities.
- Rewrite for clarity and professional tone, preserving meaning exactly.
- Describe enterprise work honestly within the scope of my actual role; the Markdown's wording is the ceiling for claims.
- Keep experience and personal projects clearly separated in data and UI.
- In the final report include a "content accuracy" note on anything ambiguous, missing, or deliberately not claimed.

## 7. Clean and Scalable Code Architecture

- Single Responsibility Principle, separation of concerns.
- Clean conventional folder structure (e.g. `routes/`, `layouts/`, `pages/`, `components/ui`, `components/sections`, `components/layout`, `hooks/`, `context/`, `config/`, `styles/`, `utils/`, `assets/`), adapted to what exists. No empty or speculative folders.
- Small, focused, reusable components (Button, Card, Section, SectionHeader, Tag, Container, Reveal, etc.).
- Custom hooks where they genuinely help (useTheme, useMediaQuery, useReducedMotion, useScrollSpy, useDocumentMeta, useOnClickOutside).
- Context only where it prevents real prop drilling, kept minimal and memoized.
- Consistent naming (PascalCase components, camelCase hooks/utils).
- Maintainable styling using what the project already uses, consistently.
- Avoid unnecessary useState/useEffect; derive instead of syncing state; clean up all listeners, observers, and animation frames.
- Stable keys; memoize only where justified.
- Remove dead code and unused imports/styles in files you touch.
- Brief comments only where intent is non-obvious.

## 8. Preserve Existing Features

Preserve all existing functionality, improving implementation only where necessary:
- Background effects, scroll progress, custom cursor (disable gracefully on touch/coarse pointers and reduced motion; never break the native cursor on inputs), Loader, Navbar (desktop and mobile), Footer, Command palette (open/close, filter, keyboard navigation), all portfolio sections, existing animations and interactions (refined, not deleted), existing responsive behavior.

Before changing any of these, understand why it exists. If you remove or replace a behavior, state why in the report.

## 9. Performance, Accessibility, SEO

**Performance**
- Fast initial load: route-level code splitting, lazy-load below-the-fold and heavy components, no blocking work in the Loader.
- Optimize assets: compress/resize images, modern formats where practical, width/height to prevent layout shift, `loading="lazy"` and `decoding="async"` for non-critical images, preload only critical resources.
- Fonts: limit families/weights, `font-display: swap`, self-host or preconnect.
- Animate transform/opacity only. IntersectionObserver over scroll listeners; rAF/throttle scroll and mousemove logic.
- Pause or simplify heavy background effects when the tab is hidden, on coarse-pointer/low-power devices, or under reduced motion.
- Minimize re-renders and bundle size. Report bundle size before vs after.

**Accessibility**
- Semantic landmarks (header, nav, main, section with headings, footer), single h1 per page, logical heading order.
- Skip-to-content link.
- Full keyboard access for everything, including Navbar, mobile menu, theme toggle, CommandPalette (focus trap, Escape to close, focus return).
- Visible focus-visible states in both themes. WCAG AA contrast.
- Proper aria (labels, expanded/controls, dialog roles, aria-current for active nav).
- Meaningful alt text; decorative elements aria-hidden.
- Respect `prefers-reduced-motion` everywhere.
- Touch targets at least ~44px on mobile.
- Announce route changes (focus management or title updates).

**SEO**
- Per-route titles and meta descriptions, Open Graph and Twitter tags, canonical only if a domain is known, theme-color, favicon, lang attribute, robots/sitemap if suitable. Use real values only; never invent a domain.

## 10. Responsive Design

Design and verify deliberately for: large desktop (1440px+, ultra-wide max-width containment), standard laptop (~1280-1366px), tablet (~768-1024px, portrait and landscape), mobile (~360-430px).

Do NOT just shrink the desktop layout. Provide a well-crafted mobile navigation (full-screen or sheet menu, focus management, scroll lock), reordered/stacked content where it reads better, adapted card layouts, comfortable tap targets, adjusted type scale and spacing, and touch-appropriate behavior (no hover-dependent functionality, custom cursor off, command palette reachable via a visible button). No horizontal overflow at any width. Mobile-first, token-based breakpoints, fluid sizing.

## 11. Testing and Verification Checklist

- Production build completes with no errors; fix reasonable warnings; preview the production build and confirm it loads.
- Lint/tests (if present) pass.
- Every route loads via direct URL and hard refresh; unknown URL shows 404.
- Back/forward works; scroll restoration correct.
- Navbar links, active states, mobile menu, theme toggle work (desktop and mobile).
- Theme persists after reload, respects system preference on first visit, no flash, both themes correct on every page.
- CommandPalette: open/close via shortcut and button, filter, keyboard nav, router navigation, theme toggle, focus trap and return.
- Loader shows appropriately and never breaks direct route access.
- ScrollProgress, CustomCursor, Background work and degrade gracefully.
- Reduced-motion mode minimizes animations.
- Keyboard-only walkthrough of the whole site.
- Responsive check at 360, 768, 1024, 1280, 1440+: no overflow, no broken layouts.
- Console free of errors and React warnings.
- External links use `rel="noopener noreferrer"` with `target="_blank"` and match the Markdown.
- Content cross-checked against the Markdown.

If you can run automated checks (Lighthouse, accessibility linter) without adding heavy dependencies, do so and report results; otherwise state clearly what was verified manually and what could not be verified.

## 12. Final Implementation Report

1. Summary and overall design direction.
2. Audit findings and how each was resolved.
3. Final folder structure and purpose of major directories/files.
4. Route map with reasoning.
5. Theme architecture (tokens, provider, persistence, no-flash approach).
6. Config files and what each controls (including how to add a new project/experience).
7. Components created, modified, or removed, with reasons.
8. How each preserved feature was handled.
9. Performance work and measured results (bundle size before vs after, lazy chunks).
10. Accessibility and SEO improvements.
11. Responsive strategy and what was verified per breakpoint.
12. Dependencies added or removed, with justification.
13. Test and verification results (what passed, what could not be verified and why).
14. Content accuracy notes.
15. Known limitations and recommended next steps.

Be honest: do not claim something was verified if it was not.

## Operating Principles

- Audit before acting. Plan before building. Verify before declaring done.
- Every design decision deliberate and consistent; if it doesn't serve clarity, hierarchy, or usability, leave it out.
- Prefer restraint over decoration.
- Keep the app working at every step.
- Stay strictly inside `C:\Users\hp\OneDrive\Documents\Default Project`.
- When uncertain about content, ask or use a placeholder. Never fabricate.

---

# PART 2: VISUAL DESIGN AND INTERACTION ADDENDUM

This addendum refines the UI/UX direction of Part 1. Where they overlap, follow this one. Treat it as a design brief from a senior product designer. Build an original, memorable identity, not a template look.

## A. Design Philosophy

- Theme: "quiet confidence". Lots of whitespace, sharp typography, one signature accent, motion that feels physical and purposeful.
- The site should feel like a crafted product, not a collection of sections. Every screen needs one clear focal point, and the eye should always know where to go next.
- Interactive and attractive, but restrained: delight comes from details (hover physics, cursor behavior, text reveals, transitions), not effects piled everywhere.
- Before styling, audit the current palette and fonts. Keep what is good, replace what is generic. Justify final choices in the plan.

## B. Design Tokens (CSS variables, both themes)

**Color** (starting point, refine after audit; check WCAG AA)
- Dark: bg `#0A0A0C`, surface `#111115`, surface-raised `#17171C`, border `rgba(255,255,255,0.08)`, text `#EDEDF0`, text-muted `#9A9AA5`.
- Light: bg `#FAFAF8` (warm off-white), surface `#FFFFFF`, surface-raised `#F3F3EF`, border `rgba(0,0,0,0.08)`, text `#121214`, text-muted `#5E5E68`.
- ONE signature accent used sparingly (links, active states, key CTAs, small highlights). Suggestion: warm ember/orange (~`#FF6B35` light, ~`#FF8A5B` dark) or another single confident hue. No rainbow gradients. At most one very subtle accent glow behind the hero; nothing else glowing.
- Semantic tokens: `--color-bg`, `--color-surface`, `--color-border`, `--color-text`, `--color-text-muted`, `--color-accent`, `--color-accent-contrast`, `--color-focus-ring`.

**Typography**
- Headings: a characterful grotesk (Bricolage Grotesque, Space Grotesk, or Instrument Sans). Body: Inter or Geist. Labels/meta/tags/numbers: JetBrains Mono or Geist Mono.
- Max 3 families, 3-4 weights total, `font-display: swap`.
- Fluid scale with clamp(): hero heading ~3rem to 7rem, tracking -0.03em, line-height ~1.0-1.1; section titles 2rem to 3.5rem; body 1rem-1.125rem at 1.6-1.7; mono labels 0.75-0.8125rem uppercase, +0.08em tracking.
- Body line length 60-75ch. `text-wrap: balance` for headings, `text-wrap: pretty` for paragraphs.

**Spacing, radius, shadow, motion**
- 4px base scale (4, 8, 12, 16, 24, 32, 48, 64, 96, 128). Section vertical padding: `clamp(5rem, 10vw, 9rem)`.
- Container max-width ~1200px with fluid side padding; narrower reading width (~720px) for long text.
- Radius scale: 8 / 12 / 20 / full, used consistently.
- Shadows: very soft and layered in light mode; in dark mode rely on borders and slight surface elevation.
- Motion tokens: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`, `--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1)`; durations 150ms (micro), 300ms (UI), 600-800ms (reveals/transitions).

## C. Signature Details

- Subtle film-grain/noise overlay (very low opacity, pointer-events none, theme-aware) and a faint grid or dot pattern in the hero background fading toward edges. Barely noticeable.
- Mono section labels with index numbers ("01 / About", "02 / Work") as a recurring motif.
- 1px hairline dividers and borders instead of heavy boxes.
- Text selection in accent color. Thin, theme-aware scrollbar.
- Refined custom cursor: small dot plus trailing ring that follows with lerp, scales over links/buttons, shows contextual labels over project cards ("View"), tasteful blend/accent. Fine pointers only; off for reduced motion and touch.
- Scroll progress as a slim accent line at the top.

## D. Section-by-Section Styling

**Loader:** short (under ~1.5s), elegant: name/monogram reveal with a thin progress line, then smooth curtain or fade into the hero. First visit per session only. Never block content longer than needed.

**Navbar:** floating, slightly inset bar, transparent at top, gaining a subtle light-blur surface plus hairline border after scrolling. Sliding active indicator (pill or underline) animating between links. Theme toggle with smooth sun/moon morph. Visible Command Palette trigger with shortcut hint ("Ctrl K"). Mobile: full-screen or sheet menu with staggered link reveal, large tap targets, scroll lock, focus trap.

**Hero:** the strongest moment on the site. Oversized heading with line-by-line masked text reveal. Mono eyebrow (role/location/availability with small pulsing status dot). One-sentence value statement, two CTAs (primary filled, secondary ghost) with magnetic hover (subtle follow within a small radius). Optional subtle parallax on the background layer. Small scroll hint at the bottom. No clutter, no stock illustrations.

**About:** editorial layout: large statement paragraph with key phrases highlighted (accent underline or color shift on scroll), supporting facts in a clean mono-labelled side column or small fact row (only facts from the Markdown). Optional word-by-word opacity reveal tied to scroll.

**Skills:** no generic grid of progress bars. Grouped categories with clean pill/tag rows or a refined list/matrix; tags lift slightly and highlight on hover. Optional slow marquee strip of tech names (pausable, off for reduced motion). No fake percentage bars.

**Experience and Enterprise (RoleBehindInterface):** vertical timeline whose thin line draws progressively on scroll, nodes activating in view. Each entry: role, company, dates in mono, concise bullets. Enterprise work gets a distinct but harmonious treatment (e.g. bordered feature block), with honest wording only from the Markdown.

**Projects:** 1-2 featured projects as large, immersive cards/rows (big title, tech tags, short description, clear links); remaining projects as a refined list with hover state. Hover: preview gently scales, border/accent line animates, arrow shifts diagonally, contextual cursor label appears. Tilt very subtle at most (or none). No identical card grids everywhere; vary layout between featured and list.

**BeyondCode:** more personal and relaxed: different rhythm and layout (asymmetrical blocks or compact bento tiles), lighter tone, same tokens.

**Contact:** big confident closing statement (use my own wording from the Markdown), large email link with animated underline and copy-to-clipboard micro-interaction ("Copied" with smooth swap), tidy social links. If a form exists: floating labels, clear validation states, accessible error messages. Do not add a form that has no backend.

**Footer:** minimal: compact links, copyright, back-to-top with smooth scroll, optional local time or "built with" line only if accurate.

**404 page:** designed, on-brand, large display numeral, short friendly line, clear button back home.

**CommandPalette:** centered modal, soft backdrop dim and blur, scale+fade entrance, grouped results (Pages, Sections, Actions, Links) with keyboard hints, highlighted selected row, icon per item, empty state, smooth filtering.

## E. Motion System

- Scroll reveals: fade and translate up 16-24px with ease-out, staggered 60-100ms within a group, triggered once. One reusable Reveal component/hook for consistency.
- Page transitions: short crossfade or subtle slide (200-350ms), never slowing navigation. Scroll to top after transition.
- Hover/press: buttons lift 1-2px and brighten slightly, press scales ~0.98; links get animated underlines (scaleX from left); icons nudge in the direction of their meaning.
- Animate transform and opacity only where possible. `will-change` sparingly. No layout-shifting animations.
- `prefers-reduced-motion`: disable parallax, marquee, cursor trail, text-reveal choreography, and smooth scroll; keep simple opacity fades at most.
- Pause background animations when the tab is hidden.

## F. Interaction Quality Bar

- Every clickable element has distinct, consistent hover, focus-visible, and active states in both themes.
- Focus ring: 2px accent outline with offset, never removed.
- No jank: scroll and cursor logic use rAF and passive listeners.
- Touch: replace hover-only effects with tap-friendly equivalents; no custom cursor; menus and palette reachable by visible buttons.
- Loading and empty states are designed, not left default.

## G. Responsive Styling Notes

- Mobile-first. Hero heading must stay impactful at 360px without overflow (clamp, balanced wrapping).
- Project and experience layouts change structure on mobile (stacked, larger tap areas, simplified timeline), not just scale down.
- Tablet gets its own two-column logic where it improves reading.
- Ultra-wide: contain content with max-width; background effects scale gracefully.

## H. Design Self-Review (before finishing)

Review each page in both themes at 360, 768, 1280, 1440 widths:
1. Clear focal point and hierarchy on every screen?
2. Spacing, radii, type sizes coming only from tokens?
3. Accent used sparingly and consistently?
4. Do any two sections look copy-pasted? If yes, vary them.
5. Does any effect exist without a reason? If yes, remove it.
6. Do all interactive states exist and feel responsive?
7. Does it still look good with reduced motion on?
8. Would this pass as designed by a person with taste rather than generated from a template?

Fix what fails. Mention findings in the final report, including screenshots or a written description of each page if you can capture them.

---

# PART 3: STACK NOTE

This project already uses **Tailwind CSS** and **framer-motion**. Reuse both.

**Tailwind**
- Map all design tokens (colors, fonts, radii, shadows, easing, durations) into the Tailwind config via CSS variables, so theme switching still works through the `data-theme` attribute and utilities like `bg-surface`, `text-muted`, `border-hairline` resolve to the variables.
- Use Tailwind's darkMode with the `data-theme` attribute (or class), not duplicated `dark:` styles everywhere.
- Keep custom CSS only for things Tailwind can't express cleanly (grain overlay, cursor, scrollbar, keyframes).
- Extract repeated class combos into reusable components (Button, Card, Section), not `@apply` sprawl.
- If the project is on Tailwind v4 (no config file, uses `@theme`), adapt accordingly.

**framer-motion**
- Use it for route transitions (AnimatePresence), the Navbar sliding active indicator (`layoutId`), mobile menu stagger, CommandPalette enter/exit, the hero masked text reveal, and the scroll-driven timeline line (useScroll/useTransform).
- Build one shared Reveal component with shared variants and motion tokens so all animations stay consistent.
- Respect reduced motion with `useReducedMotion` or `MotionConfig reducedMotion="user"`.
- Prefer transform and opacity only. Do not add any other animation library.

**Dependencies**
- Do not add new dependencies beyond React Router DOM (and anything you justify in the report).
- If the installed versions are older or differently named (e.g. `framer-motion` vs `motion`), keep what is installed and don't migrate unless needed.

---

**Begin with Phase 1 (Audit) now.**
