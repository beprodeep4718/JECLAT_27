import { getContent } from "@/lib/content";
import { getSeo, SITE_URL } from "@/lib/site";

/**
 * schema.org data so Google can show JECLAT as an event (date, venue, organiser)
 * in search results. Performers are left out while isDemo is on, so placeholder
 * names never reach search results. Ticket offers come back with the passes section.
 * Check it with https://search.google.com/test/rich-results after deploying.
 */
export async function JsonLd() {
  const { fest, isDemo, socialNight } = await getContent();
  const seo = getSeo(fest);
  const orgId = `${SITE_URL}/#organizer`;
  const address = {
    "@type": "PostalAddress",
    addressLocality: fest.postal.locality,
    addressRegion: fest.postal.region,
    postalCode: fest.postal.postalCode,
    addressCountry: fest.postal.country,
  };
  const sameAs = fest.socials.flatMap((s) => (s.href ? [s.href] : []));

  const event: Record<string, unknown> = {
    "@type": "Festival",
    "@id": `${SITE_URL}/#event`,
    name: seo.name,
    alternateName: `${seo.name}: ${fest.theme.title}, ${fest.theme.subtitle}`,
    description: seo.description,
    url: `${SITE_URL}/`,
    image: [`${SITE_URL}/opengraph-image`],
    startDate: fest.startsAt,
    endDate: fest.endsAt,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    inLanguage: ["en", "bn", "hi"],
    location: { "@type": "Place", name: fest.college, address },
    organizer: { "@id": orgId },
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
        "@id": orgId,
        name: fest.college,
        alternateName: fest.collegeShort,
        address,
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: seo.name,
        inLanguage: "en-IN",
        publisher: { "@id": orgId },
      },
      event,
    ],
  };

  return (
    <script
      type="application/ld+json"
      // escape "<" so nothing in the data can close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
