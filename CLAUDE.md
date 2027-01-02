# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm install
npm run dev        # http://localhost:3000 (also "jeclat-dev" in .claude/launch.json)
npm run build      # production build; also the type check
npm run lint       # ESLint; one file: npx eslint src/path/to/file.tsx
npm run cms:import # copy src/data into Sanity; skips documents that exist (needs the user's `npx sanity login`)
npx sanity schemas validate   # check src/sanity/schema without signing in
npx tsc --noEmit   # types only (run dev or build once first so Next's generated types exist)
```

There is no test suite.

## What this is

A four-page marketing site for JECLAT 2027, the JGEC (Jalpaiguri) college fest, themed "Moshpit: The Final Verse". Next.js 16 App Router with Cache Components, React 19, GSAP + ScrollTrigger, Lenis, Three.js and Motion. `src/app/(site)/page.tsx` composes every home section in order; `socials/page.tsx`, `gallery/page.tsx` and `committee/page.tsx` beside it are the past Social Night artists, the photos from past fests and the committee. Pages wrap in `SiteShell`; inner ones open with `PageHead`, then `Ticker`. Content comes from Sanity, edited at `/studio`, or from `src/data/` when no project is connected.

## Architecture

### Content

`getContent()` (`src/lib/content.ts`) returns one `SiteContent` object (`src/data/types.ts`): from Sanity when `NEXT_PUBLIC_SANITY_PROJECT_ID` is set, otherwise `defaultContent` from `src/data/index.ts`. It is cached for a minute with `"use cache"`, so pages stay static. Pages call it and pass each section its part as props: **components never import content from `src/data/`** (pad sounds and passes are the exceptions). The same object feeds the SEO metadata (`getSeo` in `src/lib/site.ts`), JSON-LD, the manifest and the share image.

For search engines: every inner page sets its own `generateMetadata` and renders a `Breadcrumb`, and a new route also needs a line in `sitemap.ts`. `JsonLd` gives the fest's dates without hours, because none are confirmed. The social accounts belong to the JECLAT `Organization` there, not to the college. The sitemap lists the gallery photos for Google Images, but not the committee's portraits.

To add an editable field, change all of these together: the type in `types.ts`, the default in `src/data/`, the field in `src/sanity/schema/`, and both mappings, `to-content.ts` (reading) and `from-content.ts` (import).

- In `to-content.ts`, a missing document falls back to the defaults, and so does must-have text. An emptied list stays empty on purpose.
- Documents the site needs exactly once are listed in `SINGLETONS` (`src/sanity/env.ts`), with the id equal to the type. Gallery years are ordinary documents.
- Once Sanity is connected, editing `src/data/` no longer changes the site. Tell the user to edit in `/studio` instead.
- The dataset is public, and section props end up in the page source. Never pass on anything that is meant to be hidden, such as the photo of an act without a name.
- `globals.css` is imported in `(site)/layout.tsx`, not in the root layout, to keep it out of the admin.

- There are no 2027 sponsors yet. `Sponsors.tsx` is a flyer with a tear-off tab for every `invite.spots` entry (`rewind.ts`), without prices, as the user asked. Those and the reach line are from the committee's 2027 sponsorship brochure, so don't change them without a newer one. Keep the flyer short: the user turned down a version with every perk, category and figure. `partners` holds the sponsors who signed; one whose `tier` names a spot is listed above the flyer and that tab comes off. The button uses `invite.contact`, or the fest's Instagram while that is empty. `invite.brochure` (a PDF) adds a "View brochure" button; the import script skips it, and a file uploaded in `/studio` replaces the one in the code. The one in `public/` has six people's phone numbers in it; the user chose to publish it as is (2 Jan 2027). `next.config.ts` keeps PDFs out of search results because of that. This repository is public, so ask before committing another file with phone numbers, and keep them off the page itself.
- `pastSponsors` (`info.ts`, logos in `public/sponsors/`) is everyone the 2023 and 2024 fest sites listed as a sponsor, including their undated "previous sponsors". `Legacy.tsx` slides them past in two rows. They aren't 2027 sponsors, so keep them out of `partners`.
- `isDemo` (`IS_DEMO` in `fest.ts`) controls the "Demo" badges and also keeps placeholder performers out of the JSON-LD. Keep new placeholder content behind it.
- `events.ts` is the committee's official list, so keep its names and spelling. Event counts on the page come from it. Events have no confirmed day, time or venue yet; don't invent them. There is no prize money, so don't add prize figures.
- While no schedule row has a real time, `Verses` renders `Pressing.tsx`: a record with a ring per day, read from each verse's `dateLabel` ("13–17 Apr" is five rings). One row with digits in its time ("18:30") brings the timetable back.
- The fest runs 12–18 April 2027. All the artists (two, plus a DJ) play on Social Night, 18 April, and are unannounced: each poster stays masked until that act gets a `name`. That section (`Lineup.tsx`, `socialNight`) is off for now: to bring it back, render `<Lineup {...c.socialNight} />` in `(site)/page.tsx` after `<Verses />` and add a `/#lineup` nav link.
- `/socials` lists everyone who played Social Night in earlier years, as the committee confirmed it, so don't add acts from elsewhere. `components/socials/layout.ts` works out each year's colours and columns from its acts and photo sizes, so a new year needs no design work.
- Photos sit in `public/photos/<year>/` and are listed in `gallery.ts`, newest year first. The 2025 ones carry the photographers' marks: never crop or paint those out, and keep the `credit`. There are no 2023 photos yet.
- The passes section is off for now: `Passes.tsx` and `passes.ts` are kept but not rendered, and `BeatPad` has its place. To bring it back, render `<Passes />` in `(site)/page.tsx`, add a "Passes" nav link, the pass FAQ and the offers in `JsonLd.tsx`.
- Committee profiles (`instagram`, `linkedin`, `facebook` on a person) hold a handle or a pasted link; `lib/profiles.ts` turns either into a URL and drops anything else. The theme is spelled "Moshpit".
- Optional URLs switch placeholders to real links, e.g. `registerUrl` on an event. Without one, the button carries `data-toast="..."`, which `ToastProvider` handles through a document-level click listener, so server components can use it too.

### One animation clock

Everything per-frame runs on `gsap.ticker`: Lenis (`autoRaf: false`), the beat level, the ticker marquee and the WebGL mask. Add new per-frame work there instead of a separate `requestAnimationFrame` loop.

- Import `gsap`, `ScrollTrigger` and `useGSAP` from `@/lib/gsap`, which registers the plugins.
- `useSmoothScroll()` provides `velocity`, `scrollTo` and `lock`. Use it rather than `window.scrollTo`, and for scroll locking, since Lenis owns scrolling.
- `useBeat().level` is a ref (0..1) updated every frame. Read it inside a tick; it does not trigger renders. `BeatEngine` plays `SONG` at `SONG_VOLUME` (`src/data/pads.ts`; the file is in `public/audio/`) and reads the hits from its bass; with `SONG` set to `null`, or if the file fails, it plays a synthesised loop. The pads are always synthesised. `strike(pad)` plays one sound with or without the loop.
- `ScrollEffects` must stay last in each page: it sorts and refreshes ScrollTrigger after the pinned Events section exists. It also animates any element with `data-lean`, and re-lands on `#hash` after a page change.
- Don't use `once: true` ScrollTriggers on timelines: during client-side navigation they fire at the old scroll position, kill themselves mid-refresh and crash the page. Use an IntersectionObserver, as `useMaskFall.ts` does.
- With Cache Components, Next keeps the previous page hidden in the DOM, so ids must be unique across pages.

### Links

Use `SiteLink` with `/#section` or `/page` hrefs for anything in the nav or footer. It becomes a plain anchor on the home page (Lenis scrolls) and a client-side `Link` elsewhere.

### Hero mask

`Hero` paints a static `<Image>` first. `MaskCanvas` (client-only dynamic import, keeping Three.js in its own chunk) then draws over it on a full-viewport canvas portalled to `<body>`, tracking the hero's slot element; scroll position drives the shatter from 0 to 1. The shader and geometry are in `src/lib/mask-scene.ts`. The static image remains the fallback when WebGL is unavailable or reduced motion is on. Elsewhere, `ShardMask` is the CSS version: eight clipped pieces driven by `--crack` and `--fall`, or by GSAP through `data-shard`. `MaskIntro`, on `/committee`, is a street poster of the mask that covers the screen and is torn off in strips as the page loads; it is CSS only, so it can't leave the page covered. Its artwork (`src/assets/mask-poster-*.webp`) has "Moshpit" and "The Final Verse" printed in it.

### Reduced motion

Every animation needs a reduced-motion path: `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`, or `prefersReducedMotion()` for ticker code. Motion is covered by `MotionConfig`, and CSS animations by `globals.css`. Lenis is off in this mode.

### Prerendering

The page is meant to prerender fully static. Keep time-dependent values out of server render (`Countdown` renders `--` until mounted), and put file reads behind `"use cache"` as `opengraph-image.tsx` does.

### Styling

Plain CSS: tokens and shared classes (`.wrap`, `.band-*`, `.btn-*`, `.eyebrow`, `.sec-*`) in `globals.css`, plus a CSS Module per component. The site is deliberately dark-only. Palette hex values are duplicated in `opengraph-image.tsx`, `manifest.ts` and the `layout.tsx` viewport, so update those when changing tokens. The share image also needs the static TTFs in `src/assets/fonts/`, because its renderer can't read variable fonts or WOFF2.

## Website Copy & Tone
- Write clear, conversational UI copy—avoid SaaS hype ("elevate", "unlock", "seamless", "game-changer", "delve").
- Keep hero headlines concrete and specific rather than abstract slogans.
- Vary sentence length in body copy; use contractions naturally.
- Avoid forced 3-item feature lists and repetitive "Not just X, it's Y" framing.
- Only edit human-readable strings (headings, paragraphs, button labels, alt text). Never alter JSX/HTML structure, class names, props, variables, or URLs.

Notes: the official theme text in `fest.theme` is fixed, including "This isn't just hip-hop. This is the sound of the masks falling.", so leave it as is. The last rule is for copy edits; layout and feature work can change structure.

## Environment variables

- `NEXT_PUBLIC_SITE_URL`: overrides `fest.siteUrl` as the canonical origin.
- `GOOGLE_SITE_VERIFICATION`: Search Console token.
- `NEXT_PUBLIC_SANITY_PROJECT_ID`: connects Sanity. Without it the site uses `src/data/` and `/studio` shows setup steps.
- `NEXT_PUBLIC_SANITY_DATASET`: defaults to `production`.
