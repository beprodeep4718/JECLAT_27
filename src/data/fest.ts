import { onDateEvents, preEvents } from "./events";
import type { Fest } from "./types";

/**
 * While true, the site says "Demo" in the FAQ and the footer, and announced artists stay out of the
 * search-engine data. Flip to false once the official data is in.
 */
export const IS_DEMO = true;

export const fest: Fest = {
  name: "JECLAT",
  year: 2027,
  shortYear: "’27",
  tagline: "North Bengal's biggest socio-cultural fest",
  college: "Jalpaiguri Government Engineering College",
  collegeShort: "JGEC",
  /**
   * Canonical address of the site (the domain that does NOT redirect).
   * Vercel's NEXT_PUBLIC_SITE_URL env var overrides it.
   */
  siteUrl: "https://www.jeclat.in",
  /** Countdown target (IST) */
  startsAt: "2027-04-12T10:00:00+05:30",
  /** Used for search-engine event data */
  endsAt: "2027-04-18T23:00:00+05:30",
  dateLabel: "12 – 18 Apr 2027",
  dateRange: "12–18 Apr 2027",
  venue: "JGEC campus, Jalpaiguri",
  address: ["Jalpaiguri Government Engineering College", "Jalpaiguri, West Bengal 735102"],
  postal: { locality: "Jalpaiguri", region: "West Bengal", postalCode: "735102", country: "IN" },
  heroLede:
    "North Bengal's biggest socio-cultural fest. Seven days of live bands, CS GO, wall painting and a treasure hunt, then two artists and a DJ on Social Night.",

  theme: {
    title: "Moshpit",
    subtitle: "The Final Verse",
    inspirationBn: "মুখোশ",
    inspirationEn: "Mukhosh",
    inspirationNote: "the mask we show the world",
    paragraphs: [
      "Inspired by Mukosh, a journey — it’s a lyrical war between the identity we show the world and the truth we bury within. Fueled by the raw energy of Desi hip-hop, hard-hitting bass, street-inspired flows, and poetry that cuts deep, every beat speaks of rebellion.",
      "As the bass drops, the streets echo, we dive into a world of inner conflicts and broken identities. Through unfiltered lyrics, explosive rhythms the masks begin to crack, the silence turns into beat.",
    ],
    quote: "This isn't just hip-hop. This is the sound of the masks falling.",
  },

  stats: [
    { value: 7, label: "Days, from the inauguration to Social Night" },
    { value: onDateEvents.length, countFrom: "events", label: "Events during the week" },
    { value: preEvents.length, countFrom: "preEvents", label: "Pre events in the run-up" },
    { value: 20, suffix: "K+", label: "Visitors expected over the week" },
  ],
  statsNote: "The visitor number is a placeholder until we have the official one.",

  socials: [
    { label: "Instagram", handle: "@jeclat.jgec", href: "https://www.instagram.com/jeclat.jgec/" },
    { label: "YouTube", handle: "JECLAT Official" },
    { label: "Facebook", handle: "JECLAT JGEC", href: "https://www.facebook.com/ItIsOnn/" },
  ],

  /** Earlier fests, linked from the footer */
  pastSites: [
    { year: 2026, href: "https://www.jeclat2k26.in/" },
    { year: 2025, href: "https://www.jeclat2k25.in/" },
    { year: 2024, href: "https://jeclat2k24.vercel.app/" },
    { year: 2023, href: "https://jeclat2k23.vercel.app/" },
  ],

  contacts: ["Contacts to be added", "Sponsorship enquiries to be added"],
};
