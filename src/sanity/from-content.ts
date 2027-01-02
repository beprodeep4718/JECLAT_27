import type { Fest, FestEvent, PageText, Photo, Post, SiteContent } from "../data/types";

/** Uploads a file from /public and returns its asset id */
type Upload = (path: string) => Promise<string>;
type Doc = { _id: string; _type: string; [field: string]: unknown };
/** Documents are built one at a time, so photos for pages that already exist are never uploaded */
type Build = { id: string; build: () => Promise<Doc> };

/** The reverse of to-content.ts: the content in src/data as Sanity documents. Used by scripts/cms-import.ts. */
export function fromContent(c: SiteContent, upload: Upload): Build[] {
  // list items need a key; numbering them keeps a second import identical to the first
  const list = <T,>(items: readonly T[], type: string, map: (item: T) => object | Promise<object>) =>
    Promise.all(items.map(async (item, i) => ({ _key: `${type}${i + 1}`, _type: type, ...(await map(item)) })));
  const image = async (path: string | undefined) => (path ? { _type: "image", asset: { _type: "reference", _ref: await upload(path) } } : undefined);
  const captioned = async (p: Photo) => ({ asset: (await image(p.src))!.asset, caption: p.caption, alt: p.alt });

  const heading = (t: object) => ({ _type: "sectionText", ...t });
  const page = ({ lines, ...p }: PageText) => ({ _type: "pageText", ...p, line1: lines[0], line2: lines[1] });
  const post = async ({ people, ...p }: Post) => ({
    _type: "post",
    ...p,
    people: await list(people, "person", async (x) => ({ ...x, photo: await image(x.photo) })),
  });
  const events = (all: FestEvent[]) => list(all, "festEvent", async ({ slug, photo, ...e }) => ({ ...e, _key: slug, photo: await image(photo) }));

  const fest = async (f: Fest) => ({
    isDemo: c.isDemo,
    year: f.year,
    // Sanity keeps times in UTC
    startsAt: new Date(f.startsAt).toISOString(),
    endsAt: new Date(f.endsAt).toISOString(),
    dateLabel: f.dateLabel,
    dateRange: f.dateRange,
    venue: f.venue,
    address: f.address,
    tagline: f.tagline,
    heroLede: f.heroLede,
    seoDescription: f.seoDescription,
    theme: f.theme,
    stats: await list(f.stats, "stat", ({ value, ...s }) => (s.countFrom ? s : { ...s, value })),
    statsNote: f.statsNote,
    socials: await list(f.socials, "social", (s) => s),
    pastSites: await list(f.pastSites, "pastSite", (s) => s),
    contacts: f.contacts,
  });

  const one = (type: string, fields: () => Promise<object>): Build => ({ id: type, build: async () => ({ _id: type, _type: type, ...(await fields()) }) });

  return [
    one("fest", () => fest(c.fest)),
    one("schedule", async () => ({
      text: heading(c.schedule.text),
      verses: await list(c.schedule.verses, "verse", async ({ id, tracks, ...v }) => ({ ...v, _key: id, tracks: await list(tracks, "track", (t) => t) })),
    })),
    one("socialNight", async () => ({
      ...c.socialNight,
      text: heading(c.socialNight.text),
      acts: await list(c.socialNight.acts, "act", async ({ id, photo, ...a }) => ({ ...a, _key: id, photo: await image(photo) })),
    })),
    one("socials", async () => ({
      page: page(c.socials.page),
      years: await list(c.socials.years, "socialYear", async ({ year, acts }) => ({
        _key: `y${year}`,
        year,
        acts: await list(acts, "pastAct", async ({ photo, ...a }) => ({
          ...a,
          photo: photo && {
            ...(await image(photo.src)),
            alt: photo.alt,
            hotspot: photo.focus && { _type: "sanity.imageHotspot", x: photo.focus[0], y: photo.focus[1], width: 0.4, height: 0.4 },
          },
        })),
      })),
      next: c.socials.next,
    })),
    one("events", async () => ({ text: heading(c.events.text), pre: await events(c.events.pre), onDate: await events(c.events.onDate) })),
    one("beatPad", async () => ({ text: heading(c.beatPad.text) })),
    one("rewind", async () => ({
      text: heading(c.rewind.text),
      film: { ...c.rewind.film, poster: await image(c.rewind.film.poster) },
      frames: await list(c.rewind.frames, "captionedPhoto", captioned),
      strip: await list(c.rewind.strip, "captionedPhoto", captioned),
      invite: {
        text: heading(c.rewind.invite.text),
        contact: c.rewind.invite.contact,
        figures: await list(c.rewind.invite.figures, "figure", (f) => f),
        everyone: c.rewind.invite.everyone,
        levels: await list(c.rewind.invite.levels, "sponsorLevel", async ({ options, ...l }) => ({ ...l, ...(options && { options: await list(options, "sponsorSpot", (o) => o) }) })),
        categories: { ...c.rewind.invite.categories, items: await list(c.rewind.invite.categories.items, "sponsorSpot", (s) => s) },
      },
      partners: await list(c.rewind.partners, "partner", async (p) => ({ ...p, logo: await image(p.logo) })),
      pastSponsors: await list(c.rewind.pastSponsors, "pastSponsor", async (p) => ({ ...p, logo: await image(p.logo) })),
    })),
    one("visit", async () => ({
      ...c.visit,
      text: heading(c.visit.text),
      reach: await list(c.visit.reach, "reachItem", (r) => r),
      faqs: await list(c.visit.faqs, "faq", (q) => q),
    })),
    one("committee", async () => ({
      page: page(c.committee.page),
      chiefs: await post(c.committee.chiefs),
      secretaries: await post(c.committee.secretaries),
      teamsText: heading(c.committee.teamsText),
      teams: await list(c.committee.teams, "post", post),
    })),
    one("galleryPage", async () => ({ page: page(c.gallery.page) })),
    ...c.gallery.years.map(
      (y): Build => ({
        id: `gallery-${y.year}`,
        build: async () => ({
          _id: `gallery-${y.year}`,
          _type: "galleryYear",
          year: y.year,
          label: y.label,
          credit: y.credit,
          groups: await list(y.groups, "photoGroup", async (g) => ({
            day: g.day,
            label: g.label,
            photos: await list(g.photos, "galleryPhoto", async (p) => ({ ...(await captioned(p)), cover: p.src === y.feature || undefined })),
          })),
        }),
      }),
    ),
  ];
}
