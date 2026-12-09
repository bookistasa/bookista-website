
## Plan: Recreate bksta.lovable.app

I'll build a close recreation of the site's structure, copy, layout, and motion based on the public content fetched from the URL. Since I only have access to the rendered HTML/markdown (not the source code), this will be a faithful reconstruction — not a byte-for-byte copy of the original codebase.

### Scope

Single-page marketing site (TanStack Start, already scaffolded) with these sections:
1. **Nav** — logo + links (Work, Services, Process, Contact) + CTA
2. **Hero** — "We build creative teams that ship bold work — fast." + subcopy + two CTAs (Start a project / See the work)
3. **Client logos** — marquee/scrolling strip ("Trusted by teams at")
4. **Work / case studies** grid
5. **Services** (event media, films, podcasts, brand systems)
6. **Process** steps
7. **About / 500+ Saudi creatives** stat block
8. **Contact** form / CTA
9. **Footer**
10. Floating WhatsApp button

### Design & motion

- Same hot-pink brand background (#F5017F-ish), white/black text blocks, bold display typography.
- Fade-up + stagger reveals on scroll, marquee for logos, hover states on cards — implemented with Motion for React + Tailwind.

### Technical

- Routes: single `/` route in `src/routes/index.tsx`, replace placeholder.
- Components under `src/components/sections/` (Hero, Logos, Work, Services, Process, Contact, Footer, Nav).
- Assets: reference the original hosted image URLs (`https://bksta.lovable.app/assets/...`) directly to preserve visuals.
- Update `__root.tsx` head metadata (title "Bookista — We build creative teams", matching description/OG).
- Install `motion` for animations.

### Caveats

- Exact pixel parity isn't guaranteed since I'm reconstructing from rendered output, not source. Fonts, exact spacing, and any bespoke animations may differ slightly. If you want true parity, sharing the original project (remix) would be the reliable path.
- Hosted images from the original site will load cross-origin; if that site goes down, they'll break. I can re-host them locally on request.

Approve and I'll build it.
