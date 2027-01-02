import { getContent } from "@/lib/content";
import { getSeo, SITE_URL } from "@/lib/site";
import { LdScript } from "./LdScript";

/** The calendar day in India. Dates only, because the fest has no confirmed hours to give Google yet. */
const day = (iso: string) => new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });

/**
 * schema.org data so Google can show JECLAT as an event (date, venue, organiser)
 * in search results. Performers are left out while isDemo is on, so placeholder
 * names never reach search results. Ticket offers come back with the passes section.
 * Check it with https://search.google.com/test/rich-results after deploying.
 */
export async function JsonLd() {
  const { fest, isDemo, socialNight } = await getContent();
  const seo = getSeo(fest);
  const collegeId = `${SITE_URL}/#college`;
  const festId = `${SITE_URL}/#jeclat`;
  const address = {
    "@type": "PostalAddress",
    addressLocality: fest.postal.locality,
    addressRegion: fest.postal.region,
    postalCode: fest.postal.postalCode,
    addressCountry: fest.postal.country,
  };
  const email = fest.contacts.find((c) => c.includes("@"));
  const sameAs = fest.socials.flatMap((s) => (s.href ? [s.href] : []));

  const event: Record<string, unknown> = {
    "@type": "Festival",
    "@id": `${SITE_URL}/#event`,
    name: seo.name,
    alternateName: [seo.shortName, `${seo.name}: ${fest.theme.title}, ${fest.theme.subtitle}`],
    description: seo.description,
    url: `${SITE_URL}/`,
    image: [`${SITE_URL}/opengraph-image`],
    startDate: day(fest.startsAt),
    endDate: day(fest.endsAt),
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    inLanguage: ["en", "bn", "hi"],
    location: { "@type": "Place", name: fest.college, address },
    organizer: { "@type": "Organization", "@id": festId, name: fest.name, url: `${SITE_URL}/` },
  };

  if (!isDemo) {
    const acts = socialNight.acts.flatMap((a) => a.name ?? []);
    if (acts.length) event.performer = acts.map((name) => ({ "@type": "PerformingGroup", name }));
  }

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollegeOrUniversity",
        "@id": collegeId,
        name: fest.college,
        alternateName: fest.collegeShort,
        address,
      },
      {
        // the social accounts are the fest's, not the college's
        "@type": "Organization",
        "@id": festId,
        name: fest.name,
        alternateName: `${fest.name} ${fest.collegeShort}`,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/icon-512.png`,
        parentOrganization: { "@id": collegeId },
        ...(email ? { email } : {}),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        // the name Google shows above the result
        name: fest.name,
        alternateName: [seo.name, seo.shortName, `${fest.name} ${fest.collegeShort}`],
        inLanguage: "en-IN",
        publisher: { "@id": festId },
      },
      event,
    ],
  };

  return <LdScript data={graph} />;
}
