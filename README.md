# Thrytes — website

Single-page, scroll-driven site for [Thrytes](https://github.com/Thrytes). Pitch black, pure white, Geist type.

Stack: **Astro 7** (static) · **GSAP + ScrollTrigger** · **Lenis**

## Run it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run preview  # serve the production build
```

## Where the content lives

Everything editable is in [`src/data/site.ts`](src/data/site.ts):

- `hero` — the two white lines under the logo and the “Currently building” links (FinGrow, Rust Studio)
- `about` — statement, principles, bio paragraphs, four facts
- `members` — name, handle, role, one-liner, GitHub + portfolio URLs, avatar
- `work` — project name, note, stack line, status, link
- `contact` — kicker, two-line title, reply note
- `email`, `github`, `product` — links used across the page

Member avatars are in `public/members/`. Replace them with real photos (square works best; they are cropped to 1:1 and rendered grayscale).

The logo is `public/logo.svg`, re-traced at high resolution and curve-fitted so the edges stay clean at full-bleed sizes (the clipped period is a true circle). The original PNG is kept in `brand/logo-original.png`, and the previous trace in `brand/logo-traced-v1.svg`.

On a fresh load (or new tab), the hero first plays `public/hero-intro.mp4` — the wordmark assembling from falling particles — then hands off to the SVG at the solid frame. If the video cannot autoplay or load, or motion is reduced, the SVG logo is shown directly.

## How the scroll works

- **Intro + Glitch**: each fresh load plays the short particle clip in place of the hero wordmark; once the wordmark is fully formed, copy fades in and the glitch cadence starts. The glitch fires every random 10–15s, alternating: first the logo alone tears, next the text below glitches as one unit (both tagline lines + work row), then the logo again. Each burst runs a bit slower than before (~1.2–1.3s). Skipped under reduced motion.
- **Stage** (`Stage.astro`, 300vh): the hero layer is pinned. The logo + two lines lift and fade while the about layer fades in behind them, then its lines, paragraphs and facts reveal on scrub. A hold at the end keeps the about panel readable before it unpins.
- **Work** (`Work.astro`): Rust Studio and FinGrow as oversized editorial rows; each row flips to paper on hover. Rows fade up once on scroll.
- **Members** (`Members.astro`): three equal boxes in one row — Subadeepan, Guhanavish, Harish — that reveal together on scroll. Each card flips to white on hover. The row stays three-up down to 601px wide; phones get stacked cards.
- **Marquee** (`Marquee.astro`): a hairline-bounded ticker of studio facts between Work and Contact. Paused under reduced motion.
- **Contact** (`Contact.astro`): the page flips to white paper — big title, email, links, footer, and a full-width wordmark. Per-element fade-up.
- **Details**: corner ticks (`.frame`, blended so they stay visible on black and white), thin monochrome scrollbar, and a 1px scrub-progress line at the bottom of the pinned stage.
- `prefers-reduced-motion: reduce` or no JS: intro clip skipped, no pins, no smooth scroll — everything renders in a static, linear page. Pins also switch off on viewports shorter than 561px.
- The **Scroll** cue is a plain `#about` anchor; with JS it smooth-scrolls to the reading point of the about panel.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds with Node 24 and deploys `dist/` on every push to `main`.

1. Create a repo under the org. For the root URL `https://thrytes.github.io/`, name it **`Thrytes.github.io`** (any other repo name serves from `/<repo>/` — then set `base` in `astro.config.mjs` and prefix assets, or just rename the repo).
2. Push this project to `main`.
3. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Push again (or run the workflow manually). Done.

Social preview / canonical URL point at `https://thrytes.vercel.app/` in `src/layouts/Layout.astro` and `astro.config.mjs` — update both if you add a custom domain.
