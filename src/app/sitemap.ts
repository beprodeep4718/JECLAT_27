import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

// Next writes image addresses into the XML as they are, and Sanity's contain "&"
const imageUrl = (src: string) => (src.startsWith("/") ? SITE_URL + src : src).replace(/&(?!amp;)/g, "&amp;");

// Add an entry here for every new route (e.g. /events/treasure-hunt).
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { gallery } = await getContent();
  // for Google Images. Only the fest photos: the committee's portraits stay out on purpose.
  const photos = gallery.years.flatMap((y) => y.groups.flatMap((g) => g.photos.map((p) => imageUrl(p.src))));
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/socials`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/gallery`, changeFrequency: "monthly", priority: 0.6, images: photos },
    { url: `${SITE_URL}/committee`, changeFrequency: "weekly", priority: 0.6 },
  ];
}
