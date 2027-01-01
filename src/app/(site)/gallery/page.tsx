import type { Metadata } from "next";
import { Gallery } from "@/components/gallery/Gallery";
import { SiteShell } from "@/components/layout/SiteShell";
import { Ticker } from "@/components/sections/Ticker";
import { PageHead } from "@/components/ui/PageHead";
import { getContent } from "@/lib/content";
import { countPhotos, fill } from "@/lib/format";
import { getOpenGraph, getSeo } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { fest, gallery } = await getContent();
  const seo = getSeo(fest);
  const title = `${fest.name} in photos · ${seo.name}`;
  const description = `${countPhotos(...gallery.years)} photos from past editions of ${fest.name} at ${fest.college}: ${gallery.years.map((y) => y.year).join(", ")}.`;
  return {
    title: "Gallery",
    description,
    alternates: { canonical: "/gallery" },
    openGraph: {
      ...getOpenGraph(fest),
      url: "/gallery",
      title,
      description,
      // setting openGraph here drops the image inherited from app/opengraph-image.tsx, so name it
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: seo.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function GalleryPage() {
  const { gallery, fest } = await getContent();
  return (
    <SiteShell>
      <PageHead {...gallery.page} intro={fill(gallery.page.intro, { photos: countPhotos(...gallery.years) })} />
      <Ticker fest={fest} />
      <Gallery festName={fest.name} gallery={gallery.years} />
    </SiteShell>
  );
}
