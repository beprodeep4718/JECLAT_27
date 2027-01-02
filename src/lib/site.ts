import type { Metadata } from "next";
import { fest as defaults } from "@/data/fest";
import type { Fest } from "@/data/types";

/** Canonical origin, no trailing slash. NEXT_PUBLIC_SITE_URL (set in Vercel) wins over the value in fest.ts. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || defaults.siteUrl).replace(/\/+$/, "");

/** Titles and descriptions for search results and link previews */
export function getSeo(fest: Fest) {
  const festName = `${fest.name} ${fest.year}`;
  /** How students write it, e.g. "JECLAT 2K27" */
  const shortName = `${fest.name} 2K${String(fest.year).slice(-2)}`;
  const themeName = `${fest.theme.title}: ${fest.theme.subtitle}`;

  return {
    name: festName,
    shortName,
    /** <title>: ~55 characters so Google doesn't cut it */
    title: `${festName} – ${themeName} | ${fest.collegeShort} Jalpaiguri`,
    /** Shorter title for WhatsApp / Instagram / X cards */
    socialTitle: `${festName} · ${themeName}`,
    /** ~155 characters */
    description:
      fest.seoDescription ??
      `${festName} (${shortName}) is ${fest.tagline}, ${fest.dateRange} at ${fest.collegeShort}, Jalpaiguri. Band Blast, a treasure hunt and Social Night.`,
    keywords: [
      fest.name,
      festName,
      shortName,
      `${fest.name} ${fest.collegeShort}`,
      `${fest.collegeShort} fest`,
      fest.college,
      "JGEC Jalpaiguri",
      "North Bengal college fest",
      "socio-cultural fest West Bengal",
      "Jalpaiguri events",
      "Siliguri college fest",
      themeName,
      "Desi hip-hop fest",
    ],
    ogAlt: `${festName} – ${themeName}. ${fest.tagline}, ${fest.dateRange} at ${fest.collegeShort}, Jalpaiguri.`,
  };
}

/** Shared Open Graph fields. Next replaces the whole object per page, so pages spread this and override. */
export function getOpenGraph(fest: Fest) {
  const seo = getSeo(fest);
  return {
    type: "website",
    url: "/",
    siteName: fest.name,
    title: seo.socialTitle,
    description: seo.description,
    locale: "en_IN",
  } satisfies Metadata["openGraph"];
}
