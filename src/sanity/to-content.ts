import { defaultContent as d } from "@/data";
import type { Fest, FestEvent, GalleryYear, PageText, PastAct, Photo, Post, SectionText, SiteContent, Stat, Verse } from "@/data/types";
import type { SingletonType } from "./env";
import { croppedImage, focusPoint, plainImage, wholeImage, type SanityImage } from "./image";

/*
  Turns Sanity documents into the SiteContent the components use. Editors can leave any field empty,
  and the API sends null for some of those, so everything here is optional. A missing document falls
  back to the content in src/data. Inside a document only the must-have text falls back: an emptied
  list stays empty, so deleting every FAQ doesn't bring the old ones back.
*/
type Maybe<T> = { [K in keyof T]?: T[K] | null };
type Keyed<T> = Maybe<T> & { _key: string };
type RawPhoto = SanityImage & { _key: string; caption?: string | null; alt?: string | null; cover?: boolean | null };
type RawPage = Maybe<{ eyebrow: string; line1: string; line2: string; tag: string; intro: string }>;
type RawPost = Maybe<{ title: string; role: string; people: Keyed<{ name: string; photo: SanityImage; instagram: string; linkedin: string; facebook: string }>[] }>;
type RawEvent = Keyed<{ name: string; when: string; registerUrl: string; night: boolean; photo: SanityImage }>;
type RawPastAct = Keyed<{ name: string; full: string; genre: string; photo: SanityImage & { alt?: string | null } }>;
type RawStat = Keyed<Stat & { countFrom: "events" | "preEvents" }>;

type RawDocs = {
  fest: Maybe<Omit<Fest, "theme" | "stats"> & { isDemo: boolean; theme: Maybe<Fest["theme"]>; stats: RawStat[] }>;
  schedule: Maybe<{ text: Maybe<SectionText>; verses: Keyed<Omit<Verse, "id" | "tracks"> & { tracks: Keyed<Verse["tracks"][number]>[] }>[] }>;
  socialNight: Maybe<{
    text: Maybe<SectionText>;
    subAnnounced: string;
    dateLabel: string;
    teases: string[];
    acts: Keyed<{ slot: string; name: string; photo: SanityImage }>[];
  }>;
  socials: Maybe<{ page: RawPage; years: Keyed<{ year: number; acts: RawPastAct[] }>[]; next: Maybe<{ title: string; text: string }> }>;
  events: Maybe<{ text: Maybe<SectionText>; pre: RawEvent[]; onDate: RawEvent[] }>;
  beatPad: Maybe<{ text: Maybe<SectionText> }>;
  rewind: Maybe<{
    text: Maybe<SectionText>;
    film: Maybe<{ href: string; caption: string; poster: SanityImage }>;
    frames: RawPhoto[];
    strip: RawPhoto[];
    invite: Maybe<{
      text: Maybe<SectionText>;
      contact: string;
      figures: Keyed<{ value: string; label: string }>[];
      everyone: string[];
      levels: Keyed<{ title: string; price: number; perks: string[]; options: RawSpot[] }>[];
      categories: Maybe<{ title: string; sub: string; items: RawSpot[] }>;
    }>;
    partners: Keyed<{ tier: string; name: string; logo: SanityImage; href: string }>[];
    pastSponsors: Keyed<{ name: string; logo: SanityImage }>[];
  }>;
  visit: Maybe<{ text: Maybe<SectionText>; reach: Keyed<{ label: string; value: string }>[]; faqs: Keyed<{ question: string; answer: string }>[]; note: string }>;
  committee: Maybe<{ page: RawPage; chiefs: RawPost; secretaries: RawPost; teamsText: Maybe<SectionText>; teams: RawPost[] }>;
  galleryPage: Maybe<{ page: RawPage }>;
};
type RawSpot = Keyed<{ title: string; price: number }>;
type RawYear = Maybe<{ year: number; label: string; credit: string; groups: Maybe<{ day: number; label: string; photos: RawPhoto[] }>[] }>;

/** What the query in lib/content.ts returns */
export type RawContent = { docs: { _type: SingletonType }[]; years: RawYear[] };

const text = (raw: Maybe<SectionText> | null | undefined, fallback: SectionText): SectionText =>
  raw
    ? { eyebrow: raw.eyebrow || fallback.eyebrow, title: raw.title || fallback.title, sub: raw.sub || undefined, note: raw.note || undefined }
    : fallback;

const spot = (s: RawSpot) => ({ title: s.title ?? "", price: s.price ?? undefined });

const page = (raw: RawPage | null | undefined, fallback: PageText): PageText =>
  raw
    ? {
        eyebrow: raw.eyebrow || fallback.eyebrow,
        lines: [raw.line1 || fallback.lines[0], raw.line2 || fallback.lines[1]],
        tag: raw.tag ?? "",
        intro: raw.intro ?? "",
      }
    : fallback;

const post = (raw: RawPost): Post => ({
  title: raw.title ?? "",
  role: raw.role || undefined,
  people: (raw.people ?? []).map((p) => ({
    name: p.name ?? "",
    photo: croppedImage(p.photo ?? undefined, 800, 1000),
    instagram: p.instagram || undefined,
    linkedin: p.linkedin || undefined,
    facebook: p.facebook || undefined,
  })),
});

const event = (raw: RawEvent): FestEvent => ({
  slug: raw._key,
  name: raw.name ?? "",
  when: raw.when || undefined,
  registerUrl: raw.registerUrl || undefined,
  night: raw.night || undefined,
  photo: wholeImage(raw.photo ?? undefined)?.src,
});

const pastAct = (raw: RawPastAct): PastAct => {
  const image = wholeImage(raw.photo ?? undefined);
  const name = raw.name ?? "";
  return {
    name,
    full: raw.full || undefined,
    genre: raw.genre || undefined,
    photo: image && { ...image, alt: raw.photo?.alt || name, focus: focusPoint(raw.photo ?? undefined) },
  };
};

/** Skips photos whose upload never finished */
const photos = (raw: RawPhoto[] | null | undefined): Photo[] =>
  (raw ?? []).flatMap((p) => {
    const src = croppedImage(p, 1200, 800);
    return src ? [{ src, caption: p.caption ?? "", alt: p.alt || p.caption || "" }] : [];
  });

function galleryYear(raw: RawYear): GalleryYear {
  const year = raw.year ?? 0;
  let feature: string | undefined;
  const groups = (raw.groups ?? []).map((g) => ({
    day: g.day ?? undefined,
    label: g.label || undefined,
    photos: (g.photos ?? []).flatMap((p) => {
      const image = wholeImage(p);
      if (!image) return [];
      if (p.cover) feature ??= image.src;
      return [{ ...image, caption: p.caption ?? "", alt: p.alt || p.caption || `${d.fest.name} ${year}` }];
    }),
  }));
  return { year, label: raw.label ?? "", credit: raw.credit || undefined, feature, groups: groups.filter((g) => g.photos.length) };
}

export function toContent({ docs, years }: RawContent): SiteContent {
  const raw = Object.fromEntries(docs.map((doc) => [doc._type, doc])) as Partial<RawDocs>;
  const { fest: f, schedule, socialNight, socials, events: e, rewind, visit, committee } = raw;

  const events = e ? { text: text(e.text, d.events.text), pre: (e.pre ?? []).map(event), onDate: (e.onDate ?? []).map(event) } : d.events;
  const counts = { events: events.onDate.length, preEvents: events.pre.length };

  const year = f?.year ?? d.fest.year;
  const fest: Fest = f
    ? {
        ...d.fest, // the college's name and address for search engines stay in the code
        year,
        shortYear: `’${String(year).slice(-2)}`,
        tagline: f.tagline || d.fest.tagline,
        startsAt: f.startsAt || d.fest.startsAt,
        endsAt: f.endsAt || d.fest.endsAt,
        dateLabel: f.dateLabel || d.fest.dateLabel,
        dateRange: f.dateRange || d.fest.dateRange,
        venue: f.venue || d.fest.venue,
        address: f.address ?? [],
        heroLede: f.heroLede || d.fest.heroLede,
        seoDescription: f.seoDescription || undefined,
        theme: {
          title: f.theme?.title || d.fest.theme.title,
          subtitle: f.theme?.subtitle || d.fest.theme.subtitle,
          inspirationBn: f.theme?.inspirationBn || d.fest.theme.inspirationBn,
          inspirationEn: f.theme?.inspirationEn || d.fest.theme.inspirationEn,
          inspirationNote: f.theme?.inspirationNote || d.fest.theme.inspirationNote,
          paragraphs: f.theme?.paragraphs ?? [],
          quote: f.theme?.quote || d.fest.theme.quote,
        },
        stats: (f.stats ?? []).map((s) => ({
          value: s.countFrom ? counts[s.countFrom] : (s.value ?? 0),
          countFrom: s.countFrom ?? undefined,
          prefix: s.prefix || undefined,
          suffix: s.suffix || undefined,
          label: s.label ?? "",
        })),
        statsNote: f.statsNote || undefined,
        socials: (f.socials ?? []).map((s) => ({ label: s.label, handle: s.handle, href: s.href || undefined })),
        pastSites: (f.pastSites ?? []).map((s) => ({ year: s.year, href: s.href })),
        contacts: f.contacts ?? [],
      }
    : d.fest;

  return {
    isDemo: f ? Boolean(f.isDemo) : d.isDemo,
    fest,
    schedule: schedule?.verses?.length
      ? {
          text: text(schedule.text, d.schedule.text),
          verses: schedule.verses.map((v) => ({
            id: v._key,
            numeral: v.numeral ?? "",
            name: v.name ?? "",
            dateLabel: v.dateLabel ?? "",
            chapter: v.chapter ?? "",
            side: v.side ?? "A",
            blurb: v.blurb ?? "",
            tracks: (v.tracks ?? []).map((t) => ({
              time: t.time || "TBA",
              title: t.title ?? "",
              venue: t.venue ?? "",
              category: t.category ?? "",
              highlight: t.highlight || undefined,
            })),
          })),
        }
      : d.schedule,
    socialNight: socialNight
      ? {
          text: text(socialNight.text, d.socialNight.text),
          subAnnounced: socialNight.subAnnounced || d.socialNight.subAnnounced,
          dateLabel: socialNight.dateLabel || d.socialNight.dateLabel,
          teases: socialNight.teases?.length ? socialNight.teases : d.socialNight.teases,
          acts: (socialNight.acts ?? []).map((a) => ({
            id: a._key,
            slot: a.slot ?? "",
            name: a.name || undefined,
            // the page source is public, so a photo only goes out together with the name
            photo: a.name ? croppedImage(a.photo ?? undefined, 960, 1200) : undefined,
          })),
        }
      : d.socialNight,
    socials: socials
      ? {
          page: page(socials.page, d.socials.page),
          years: (socials.years ?? [])
            .map((y) => ({ year: y.year ?? 0, acts: (y.acts ?? []).map(pastAct).filter((a) => a.name) }))
            .filter((y) => y.year && y.acts.length)
            .sort((a, b) => b.year - a.year),
          next: { title: socials.next?.title || undefined, text: socials.next?.text || undefined },
        }
      : d.socials,
    events,
    beatPad: { text: text(raw.beatPad?.text, d.beatPad.text) },
    rewind: rewind
      ? {
          text: text(rewind.text, d.rewind.text),
          film: {
            href: rewind.film?.href || undefined,
            caption: rewind.film?.caption ?? "",
            poster: wholeImage(rewind.film?.poster ?? undefined)?.src ?? d.rewind.film.poster,
          },
          frames: photos(rewind.frames),
          strip: photos(rewind.strip),
          // the levels came after the first import, so whatever the document doesn't have yet comes from the defaults
          invite: {
            text: text(rewind.invite?.text, d.rewind.invite.text),
            contact: rewind.invite?.contact || undefined,
            figures: rewind.invite?.figures?.map((f) => ({ value: f.value ?? "", label: f.label ?? "" })) ?? d.rewind.invite.figures,
            everyone: rewind.invite?.everyone ?? d.rewind.invite.everyone,
            levels:
              rewind.invite?.levels?.map((l) => ({ ...spot(l), perks: l.perks ?? [], options: l.options?.length ? l.options.map(spot) : undefined })) ?? d.rewind.invite.levels,
            categories: rewind.invite?.categories?.items
              ? {
                  title: rewind.invite.categories.title || d.rewind.invite.categories.title,
                  sub: rewind.invite.categories.sub || undefined,
                  items: rewind.invite.categories.items.map(spot),
                }
              : d.rewind.invite.categories,
          },
          partners: (rewind.partners ?? []).map((p) => ({
            tier: p.tier ?? "",
            name: p.name || undefined,
            logo: plainImage(p.logo ?? undefined),
            href: p.href || undefined,
          })),
          // added after the first import, so the document may not have the list yet
          pastSponsors: rewind.pastSponsors
            ? rewind.pastSponsors.flatMap((p) => {
                const logo = plainImage(p.logo ?? undefined);
                return logo ? [{ name: p.name ?? "", logo }] : [];
              })
            : d.rewind.pastSponsors,
        }
      : d.rewind,
    visit: visit
      ? {
          text: text(visit.text, d.visit.text),
          reach: (visit.reach ?? []).map((r) => ({ label: r.label ?? "", value: r.value ?? "" })),
          faqs: (visit.faqs ?? []).map((q) => ({ question: q.question ?? "", answer: q.answer ?? "" })),
          note: visit.note || undefined,
        }
      : d.visit,
    committee: committee
      ? {
          page: page(committee.page, d.committee.page),
          chiefs: post(committee.chiefs ?? {}),
          secretaries: post(committee.secretaries ?? {}),
          teamsText: text(committee.teamsText, d.committee.teamsText),
          teams: (committee.teams ?? []).map(post).filter((t) => t.people.length),
        }
      : d.committee,
    gallery: {
      page: page(raw.galleryPage?.page, d.gallery.page),
      years: years.length ? years.map(galleryYear).filter((y) => y.groups.length) : d.gallery.years,
    },
  };
}
