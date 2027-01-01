# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm install
npm run dev        # http://localhost:3000 (also "jeclat-dev" in .claude/launch.json)
npm run build      # production build; also the type check
npm run lint       # ESLint; one file: npx eslint src/path/to/file.tsx
npx tsc --noEmit   # types only (run dev or build once first so Next's generated types exist)
```

There is no test suite.

## What this is

A single-page marketing site for JECLAT 2027, the JGEC (Jalpaiguri) college fest, themed "Mosphit: The Final Verse". Next.js 16 App Router with Cache Components, React 19, GSAP + ScrollTrigger, Lenis, Three.js and Motion. `src/app/page.tsx` composes every section in order. There is no backend.

## Architecture

### Content lives in `src/data/`

Components read content from `src/data/*.ts` (types in `types.ts`); change copy, dates, prices and links there, not in JSX. `fest.ts` also feeds the SEO metadata (`src/lib/site.ts`), JSON-LD and the share image.

- `IS_DEMO` in `fest.ts` controls the "Demo" badges and also keeps placeholder ticket prices and performers out of the JSON-LD. Keep new placeholder content behind it.
- Some figures are written by hand and must be kept in sync: the prize pool and "eight competitions" in `fest.stats`, and "Eight competitions" in `Events.tsx`, versus `events.ts`.
- Optional URLs switch placeholders to real links, e.g. `registerUrl` on a competition. Without one, the button carries `data-toast="..."`, which `ToastProvider` handles through a document-level click listener, so server components can use it too.

### One animation clock

Everything per-frame runs on `gsap.ticker`: Lenis (`autoRaf: false`), the beat level, the ticker marquee and the WebGL mask. Add new per-frame work there instead of a separate `requestAnimationFrame` loop.

- Import `gsap`, `ScrollTrigger` and `useGSAP` from `@/lib/gsap`, which registers the plugins.
- `useSmoothScroll()` provides `velocity`, `scrollTo` and `lock`. Use it rather than `window.scrollTo`, and for scroll locking, since Lenis owns scrolling.
- `useBeat().level` is a ref (0..1) updated every frame. Read it inside a tick; it does not trigger renders. `BeatEngine` synthesises all audio with Web Audio, so there are no sound files.
- `ScrollEffects` must stay last in `page.tsx`: it sorts and refreshes ScrollTrigger after the pinned Events section exists. It also animates any element with `data-lean`.

### Hero mask

`Hero` paints a static `<Image>` first. `MaskCanvas` (client-only dynamic import, keeping Three.js in its own chunk) then draws over it on a full-viewport canvas portalled to `<body>`, tracking the hero's slot element; scroll position drives the shatter from 0 to 1. The shader and geometry are in `src/lib/mask-scene.ts`. The static image remains the fallback when WebGL is unavailable or reduced motion is on.

### Reduced motion

Every animation needs a reduced-motion path: `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`, or `prefersReducedMotion()` for ticker code. Motion is covered by `MotionConfig`, and CSS animations by `globals.css`. Lenis is off in this mode.

### Prerendering

The page is meant to prerender fully static. Keep time-dependent values out of server render (`Countdown` renders `--` until mounted), and put file reads behind `"use cache"` as `opengraph-image.tsx` does.

### Styling

Plain CSS: tokens and shared classes (`.wrap`, `.band-*`, `.btn-*`, `.eyebrow`, `.sec-*`) in `globals.css`, plus a CSS Module per component. The site is deliberately dark-only. Palette hex values are duplicated in `opengraph-image.tsx`, `manifest.ts` and the `layout.tsx` viewport, so update those when changing tokens. The share image also needs the static TTFs in `src/assets/fonts/`, because its renderer can't read variable fonts or WOFF2.

## Environment variables

- `NEXT_PUBLIC_SITE_URL`: overrides `fest.siteUrl` as the canonical origin.
- `GOOGLE_SITE_VERIFICATION`: Search Console token.
