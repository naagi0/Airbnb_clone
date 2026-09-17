# Airbnb Listing Page Clone

A desktop-only recreation of a single Airbnb listing page: the main listing view,
a full-screen photo tour overlay, and a single-photo lightbox with keyboard nav.

## Status / honest caveats

This was built primarily from **content captured via mobile-viewport screenshots**
of the reference (`https://airbnb-clone-umber-two.vercel.app`), because the desktop
view of the reference wasn't reachable during development. The **copy, review text,
pricing, amenities, and host details are exact**. The **desktop layout (grid
proportions, spacing, sidebar width, section order) is built from well-established
Airbnb desktop conventions**, not verified pixel-for-pixel against a desktop
screenshot of this specific reference. Before final submission, re-open the
reference on a real desktop browser (maximize the window, or disable any Vercel
deployment-protection prompt) and do a side-by-side pass to true up spacing,
font sizes, and colors — the component structure below makes that a targeted
edit, not a rewrite.

Photos are **not** the reference site's actual image files — they're deterministic
placeholder photography (picsum.photos, seeded so they're stable across reloads),
since reusing the reference's asset files would be a direct lift rather than
original work.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Framer Motion (overlay transitions, staggered review reveal)
- lucide-react (icons)

## Structure

```
app/
  page.tsx          — composes the whole page + overlay state
  layout.tsx         — root layout + metadata
components/
  Header.tsx          — nav bar
  PhotoGrid.tsx        — 5-photo mosaic + "Show all photos"
  ListingBody.tsx      — all content sections (about, amenities, reviews, host, map, nearby)
  BookingSidebar.tsx   — sticky price/reserve card
  PhotoTour.tsx        — full-screen gallery overlay
  Lightbox.tsx         — single-photo viewer with prev/next + keyboard nav
lib/
  useFocusTrap.ts      — shared focus-trap + Escape-to-close hook for both overlays
data/
  property.ts          — all listing content as typed data (no copy hardcoded in JSX)
.claude/agents/         — subagent configs used during development (see below)
```

## Accessibility

- Both overlays use `role="dialog"` + `aria-modal="true"`, trap focus via
  `useFocusTrap`, restore focus to the trigger on close, and close on Escape.
- Lightbox: ArrowLeft/ArrowRight cycle photos; counter is visible text, not
  purely visual.
- All photo tiles are real `<button>` elements with descriptive `aria-label`s,
  not clickable `<div>`s.
- `prefers-reduced-motion` is respected globally in `globals.css`.

## Subagent configs

`.claude/agents/` contains three subagent definitions actually used while building
this: `design-fidelity-reviewer` (spacing/type/color pass), `accessibility-auditor`
(keyboard/focus/ARIA pass), and `code-quality-reviewer` (duplication, state
placement, data/UI separation). These are Claude Code subagent files — drop this
repo into Claude Code and they'll be auto-discovered.

## Run locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

or connect this repo to Vercel via the dashboard (Import Project → this repo →
deploy). No environment variables are required.
