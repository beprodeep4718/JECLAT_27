export type Stat = {
  value: number;
  label: string;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** Keeps `value` in step with the event list */
  countFrom?: "events" | "preEvents";
};

export type Track = {
  time: string; // 24h, IST, or "TBA"
  title: string;
  venue: string;
  category: string;
  /** Night rows get the crimson treatment */
  highlight?: boolean;
};

export type Verse = {
  id: string;
  /** Bengali numeral shown on the tab */
  numeral: string;
  name: string;
  dateLabel: string;
  chapter: string;
  /** Vinyl side letter used for track positions (A1, A2, ...) */
  side: "A" | "B" | "C" | "D";
  blurb: string;
  tracks: Track[];
};

export type Act = {
  id: string;
  /** Shown until the act is announced */
  slot: string;
  name?: string;
  /** Poster picture, only used once there's a name. Portrait, 4:5. */
  photo?: string;
};

/** The heading block every section opens with */
export type SectionText = {
  eyebrow: string;
  title: string;
  /** May hold {tokens}, see `fill` in lib/format.ts */
  sub?: string;
  /** Dashed badge beside the title */
  note?: string;
};

/** The opening of an inner page (see PageHead) */
export type PageText = {
  eyebrow: string;
  lines: [string, string];
  /** Bangla scrawl beside the title; empty leaves it out */
  tag: string;
  /** May hold {tokens} */
  intro: string;
};

/** Someone who played Social Night in an earlier year */
export type PastAct = {
  name: string;
  /** Small line under the name, e.g. what it stands for */
  full?: string;
  /** On the strip of tape, e.g. "Bangla rock" */
  genre?: string;
  /** `w` and `h` are the file's own pixels: a year's posters are laid out from them. `focus` is the point to keep in view, 0 to 1. */
  photo?: { src: string; alt: string; w: number; h: number; focus?: [number, number] };
};

export type SocialYear = { year: number; acts: PastAct[] };

export type FestEvent = {
  slug: string;
  name: string;
  /** Evening shows get the crimson card */
  night?: boolean;
  /** e.g. "Tue 13 Apr · 14:00". Leave out until it's fixed. */
  when?: string;
  registerUrl?: string;
  /** Path in /public. Shown behind the name, tinted until hover. */
  photo?: string;
};

export type Photo = { src: string; alt: string; caption: string };

export type Pass = {
  id: "single" | "ep" | "lp";
  format: string;
  inches: 7 | 10 | 12;
  rpm: "45" | "33⅓";
  title: string;
  /** In rupees */
  price: number;
  per: string;
  perks: string[];
  cta: string;
  badge?: string;
  buyUrl?: string;
};

export type Faq = { question: string; answer: string };

/** `tier` is a level, gate or category from the sponsor flyer, e.g. "Title sponsor" */
export type Partner = { tier: string; name?: string; logo?: string; href?: string };

/** One thing a sponsor can take. `price` is in rupees; without one it says "Ask us" */
export type SponsorSpot = { title: string; price?: number };

export type SponsorInvite = {
  /** `note` sits under the perks everyone gets */
  text: SectionText;
  /** An email, phone number or link; without one the flyer uses the fest's Instagram */
  contact?: string;
  figures: { value: string; label: string }[];
  /** Perks that come with every level and category, so `perks` only lists what's on top */
  everyone: string[];
  /** Biggest first. With `options` (the gates), those carry the prices */
  levels: (SponsorSpot & { perks: string[]; options?: SponsorSpot[] })[];
  categories: { title: string; sub?: string; items: SponsorSpot[] };
};

export type PastSponsor = { name: string; logo: string };

export type ReachItem = { label: string; value: string };

export type Social = { label: string; handle: string; href?: string };

export type Person = {
  name: string;
  /** Path in /public, e.g. "/committee/name.jpg". Portrait crops (4:5) fit best. */
  photo?: string;
  /** Handles or full links, see lib/profiles.ts. Only the ones that are set show on the card. */
  instagram?: string;
  linkedin?: string;
  facebook?: string;
};

export type Post = {
  /** Section or row heading */
  title: string;
  /** One person's label, where it differs from the heading */
  role?: string;
  people: Person[];
};

/** `w` and `h` are the file's own pixels; the gallery lays rows out from them. */
export type GalleryPhoto = Photo & { w: number; h: number };

export type GalleryYear = {
  year: number;
  label: string;
  /** Wide opening photo; must be one of this year's photos */
  feature?: string;
  /** Who took them, when the photos need a credit */
  credit?: string;
  groups: {
    day?: number;
    label?: string;
    photos: GalleryPhoto[];
  }[];
};

export type Fest = {
  name: string;
  year: number;
  /** ’27 */
  shortYear: string;
  tagline: string;
  college: string;
  collegeShort: string;
  siteUrl: string;
  startsAt: string;
  endsAt: string;
  dateLabel: string;
  dateRange: string;
  venue: string;
  address: string[];
  postal: { locality: string; region: string; postalCode: string; country: string };
  heroLede: string;
  /** What Google shows under the link; built from the other fields when empty */
  seoDescription?: string;
  theme: {
    title: string;
    subtitle: string;
    inspirationBn: string;
    inspirationEn: string;
    inspirationNote: string;
    paragraphs: string[];
    quote: string;
  };
  stats: Stat[];
  statsNote?: string;
  socials: Social[];
  pastSites: { year: number; href: string }[];
  contacts: string[];
};

/** Everything the site shows. Defaults live in data/, Sanity replaces them section by section (see lib/content.ts). */
export type SiteContent = {
  isDemo: boolean;
  fest: Fest;
  schedule: { text: SectionText; verses: Verse[] };
  socialNight: {
    text: SectionText;
    dateLabel: string;
    /** Replaces text.sub once the first name is up */
    subAnnounced: string;
    /** What the taped-over name says when someone tries to peel it */
    teases: string[];
    acts: Act[];
  };
  socials: {
    page: PageText;
    years: SocialYear[];
    /** Closes the page with this year's fest. No title, no block. */
    next: { title?: string; text?: string };
  };
  events: { text: SectionText; pre: FestEvent[]; onDate: FestEvent[] };
  beatPad: { text: SectionText };
  rewind: {
    text: SectionText;
    film: { caption: string; href?: string; poster: string };
    /** Two beside the film, then the strip below it */
    frames: Photo[];
    strip: Photo[];
    /** The flyer asking for sponsors */
    invite: SponsorInvite;
    /** This year's sponsors. One without a name or logo isn't shown */
    partners: Partner[];
    pastSponsors: PastSponsor[];
  };
  visit: { text: SectionText; reach: ReachItem[]; faqs: Faq[]; note?: string };
  committee: { page: PageText; chiefs: Post; secretaries: Post; teamsText: SectionText; teams: Post[] };
  gallery: { page: PageText; years: GalleryYear[] };
};
