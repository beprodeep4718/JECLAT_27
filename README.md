# JECLAT 2027

Website for JECLAT 2027, North Bengal's biggest socio-cultural fest at Jalpaiguri Government Engineering College.
Theme: **Moshpit: The Final Verse**.

Stack: Next.js 16 (App Router, Turbopack, Cache Components), React 19, GSAP + ScrollTrigger, Lenis, Three.js, Motion (Framer Motion), Sanity.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build (the public pages prerender fully static)
npm run cms:import # copy src/data into Sanity, see below
npm run lint
```

## Editing content

Text, events, artists, the committee and every photo can be edited at `/studio`, an admin page on the site itself (built with [Sanity](https://www.sanity.io), free plan). Press Publish and the site shows it in a minute or two, with no redeploy. Until Sanity is connected, the site shows the content in `src/data/`.

### Connect Sanity (once)

Run these in the project folder:

1. `npx sanity login` – sign in, or make a free account.
2. `npx sanity projects create "JECLAT" --dataset production --dataset-visibility public` – prints the project ID.
3. Make a file called `.env.local` with one line: `NEXT_PUBLIC_SANITY_PROJECT_ID=your-project-id`
4. `npx sanity cors add http://localhost:3000 --credentials` – lets the admin sign in from your computer.
5. `npm run cms:import` – copies the text and photos in `src/data/` into Sanity. Pages that are already there are skipped, so it never undoes an edit (`npm run cms:import -- --replace` does overwrite them).
6. Restart `npm run dev` and open http://localhost:3000/studio.

For the live site:

1. Add `NEXT_PUBLIC_SANITY_PROJECT_ID` to the Vercel environment variables and redeploy.
2. `npx sanity cors add https://www.jeclat.in --credentials` (use the real domain, exactly as it shows in the address bar).
3. Invite the others who should edit: `npx sanity manage` opens the project in your browser, then go to Members.

### Good to know

- **Published text and uploaded files are public**, even before they show on the site. Leave an artist's name and photo out of Sanity until you announce them, and keep roll numbers and phone numbers out of the committee.
- Once a page exists in Sanity, changing the same thing in `src/data/` does nothing. Edit it in `/studio`.
- Menu labels, small button labels, the beat pad's sounds and the passes section are still in the code.

### The files in `src/data/`

| File | What it holds |
| --- | --- |
| `fest.ts` | Name, dates, countdown target, venue, theme copy, stats, socials, past sites. **`IS_DEMO`** shows the "Demo" badges. |
| `schedule.ts` | The week in three verses, and what is fixed in each. "TBA" rows wait for the real slots. |
| `socials.ts` | The `/socials` page: everyone who has played Social Night, by year. An act without a `photo` gets a yellow name poster. |
| `lineup.ts` | The three Social Night acts for 2027, not shown for now. An act without a `name` stays masked. To bring the section back, render `<Lineup {...c.socialNight} />` in `src/app/(site)/page.tsx`. |
| `committee.ts` | The committee on `/committee`, in the official order. Each person can have a `photo` and `instagram`, `linkedin` and `facebook` profiles (a handle or a link); the card shows an icon for each one that is set. |
| `events.ts` | The official event list: `preEvents` and `onDateEvents`. |
| `rewind.ts` | Last year's photos on the home page. |
| `gallery.ts` | The `/gallery` page: past fests by year, with captions and alt text. |
| `info.ts` | Getting here, FAQ and partners. |
| `pads.ts` | The beat pad: sounds, labels, keys, and how many hits break the mask. Only its heading is in Sanity. **`SONG`** is what "Drop the beat" plays: a file in `public/`, or `null` for the built-in beat. |
| `passes.ts` | Pass tiers, not shown for now and not in Sanity. To bring them back, render `<Passes />` in `src/app/(site)/page.tsx` and link to `/#passes`. |

`index.ts` puts them together and `types.ts` has the types.

## Where things are

```
src/app/                 root layout (fonts, metadata), icons, OG image
src/app/(site)/          the public pages (/, /socials, /gallery, /committee) and the global styles
src/app/studio/          /studio, the admin
src/sanity/              what the admin can edit (schema/), and the mapping to and from the site's content
src/lib/content.ts       getContent(): Sanity if connected, src/data otherwise
src/components/hero/     Hero, Countdown, MaskCanvas (Three.js layer, loaded client-side only)
src/components/socials/  Socials (one band per year), Poster, Record, layout.ts (columns and colours per year)
src/components/gallery/  Gallery (year filter, rows of photos), Lightbox
src/components/sections/ Ticker, Theme, Verses, Events, BeatPad, Rewind, Visit (and Lineup and Passes, not rendered for now)
src/components/committee/ Members (the two top posts), Teams (everyone else), MemberCard
src/components/layout/   Nav (+ mobile menu, beat button), Footer
src/components/providers Lenis smooth scroll, beat engine, toasts
src/lib/                 mask-scene (shatter shader), beat-engine (Web Audio), scramble, gsap setup
src/assets/              jeclat-mask.webp (logo art with the background removed)
design/                  source logo + the original single-file mockup
```

## Notes

- **The mask**: the logo is cut into ~420 triangles in a shader. Scrolling the hero away cracks it from the closed eye outward and drops the shards. With "Drop the beat" on, crack lines flash on every kick. Reduced-motion users get the static logo.
- **Placeholder buttons**: any element with `data-toast="..."` shows a toast on click (see `ToastProvider`). Replace with links as real URLs arrive.
- **OneDrive**: this folder syncs to OneDrive, including `node_modules` and `.next`. Consider excluding them or moving the project out of OneDrive if syncing gets slow.

## SEO and link previews

- Titles, descriptions and keywords are built in `src/lib/site.ts` from the fest details; the canonical domain is `fest.siteUrl` in `src/data/fest.ts` (override with the `NEXT_PUBLIC_SITE_URL` env var).
- The share card (`src/app/opengraph-image.tsx`) is generated from the same data, so new dates or a new theme show up there too.
- `robots.txt`, `sitemap.xml` and `manifest.webmanifest` come from `src/app/robots.ts`, `sitemap.ts` and `manifest.ts`.
- Event structured data (schema.org `Festival`) is in `src/components/seo/JsonLd.tsx`. Ticket prices and performers are added only once the "placeholder" switch in Fest details (`IS_DEMO` in the code) is off.
- **Google Search Console**: add the site, choose the "HTML tag" method, put the `content` value in a Vercel env var named `GOOGLE_SITE_VERIFICATION`, redeploy, then verify and submit `/sitemap.xml`.
- **Stale WhatsApp preview**: WhatsApp caches cards per URL. Re-scrape with the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) or test with a fresh URL such as `https://www.jeclat.in/?v=2`.
