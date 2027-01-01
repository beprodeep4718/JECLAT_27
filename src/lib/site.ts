import type { Metadata } from "next";
import { fest as defaults } from "@/data/fest";
import type { Fest } from "@/data/types";

/** Canonical origin, no trailing slash. NEXT_PUBLIC_SITE_URL (set in Vercel) wins over the value in fest.ts. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || defaults.siteUrl).replace(/\/+$/, "");

/** Titles and descriptions for search results and link previews */
export function getSeo(fest: Fest) {
  const festName = `${fest.name} ${fest.year}`;
  const themeName = `${fest.theme.title}: ${fest.theme.subtitle}`;

  return {
    name: festName,
    /** <title>: ~55 characters so Google doesn't cut it */
    title: `${festName} – ${themeName} | ${fest.collegeShort} Jalpaiguri`,
    /** Shorter title for WhatsApp / Instagram / X cards */
    socialTitle: `${festName} · ${themeName}`,
    /** ~155 characters */
    description:
      fest.seoDescription ??
      `${fest.tagline} at ${fest.college}. Band Blast, a fashion show, a treasure hunt and Social Night, ${fest.dateRange}.`,
    keywords: [
      fest.name,
      festName,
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
    siteName: seo.name,
    title: seo.socialTitle,
    description: seo.description,
    locale: "en_IN",
  } satisfies Metadata["openGraph"];
}
