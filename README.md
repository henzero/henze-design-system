# HENZE — Design System

The design system for the HENZE portfolio: tokens, brand assets and components, with a live reference page. The full site (Home, Work, Case studies, About, Contact) is not built yet; this repo is the foundation for it.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000/system (the root redirects there).

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4. No animation library; motion is CSS.

## Where things are

| Path | What |
|---|---|
| `DESIGN.md` | The design system spec: colour, type, spacing, components, do's and don'ts. Read this first. |
| `PRODUCT.md` | Brand and product context, open decisions |
| `app/globals.css` | All tokens (Tailwind v4 `@theme`) and utilities |
| `app/layout.tsx` | Fonts: Neue Regrade (local variable font), Geist Mono |
| `app/system/page.tsx` | Live reference page for every token and component |
| `components/brand/` | Spade, wordmark, lockup |
| `components/ui/` | ActionKey / buttons, text links, icons |
| `components/layout/` | Navigation, Footer, Section |
| `components/media/` | Image frame and placeholders |
| `components/work/` | Project card |
| `lib/projects.ts` | Project data model (placeholder content) |
| `public/brand/` | Logo SVGs |
| `.impeccable/design.json` | Machine-readable version of DESIGN.md |

## Rules that matter most

- Square corners, 1px rules, no shadows, no colour gradients.
- Palette: Snowflake #F2F0F0, Coco's Black #1A1A1A, HENZE Blue #1440D5, White. Roughly 70/20/10.
- Spacing only from the scale: 15 / 22 / 33 / 66 / 96.
- Never redraw, stretch or recolour the logo outside the supplied variants.

## Open items

- **HENZE Blue is provisional.** #1440D5 was sampled from the brand board; confirm the official value.
- **Liebling** (secondary typeface) files not supplied yet. The `--font-display` slot is wired and falls back to Neue Regrade; see the comment in `app/layout.tsx`.
- Contact email, disciplines list and social links are not set (`CONTACT_EMAIL` in `components/layout/Footer.tsx`).
- All project content and imagery is placeholder.
- Check the traced spade and outlined wordmark against the master logo files.
- Confirm the Neue Regrade licence covers web use before going live.
