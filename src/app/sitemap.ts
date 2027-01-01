import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Add an entry here for every new route (e.g. /events/treasure-hunt).
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/socials`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/gallery`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/committee`, changeFrequency: "weekly", priority: 0.6 },
  ];
}
