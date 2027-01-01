import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";
import { getSeo } from "@/lib/site";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const { fest } = await getContent();
  const seo = getSeo(fest);
  return {
    name: seo.socialTitle,
    short_name: fest.name,
    description: seo.description,
    start_url: "/",
    display: "standalone",
    background_color: "#13070b",
    theme_color: "#13070b",
    lang: "en-IN",
    categories: ["events", "entertainment", "education"],
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
