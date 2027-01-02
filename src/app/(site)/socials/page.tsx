import type { Metadata } from "next";
import { SiteShell } from "@/components/layout/SiteShell";
import { Ticker } from "@/components/sections/Ticker";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { Record } from "@/components/socials/Record";
import { Socials } from "@/components/socials/Socials";
import { PageHead } from "@/components/ui/PageHead";
import type { SocialYear } from "@/data/types";
import { getContent } from "@/lib/content";
import { fill } from "@/lib/format";
import { getOpenGraph, getSeo } from "@/lib/site";

const namesIn = (years: SocialYear[]) => years.flatMap((y) => y.acts.map((a) => a.name));

export async function generateMetadata(): Promise<Metadata> {
  const { fest, socials } = await getContent();
  const seo = getSeo(fest);
  const names = namesIn(socials.years);
  const title = `${fest.name} Socials · ${seo.name}`;
  const description = names.length
    ? `The ${names.length} artists and bands who have played Social Night at ${fest.name}, ${fest.collegeShort} Jalpaiguri, since ${socials.years.at(-1)?.year}, from ${names.at(-1)} to ${names[0]}.`
    : `The artists and bands who have played Social Night at ${fest.name}, ${fest.collegeShort} Jalpaiguri.`;
  return {
    title: names.length ? `Social Night artists, ${socials.years.at(-1)?.year}–${socials.years[0].year}` : "Social Night artists",
    description,
    alternates: { canonical: "/socials" },
    openGraph: {
      ...getOpenGraph(fest),
      url: "/socials",
      title,
      description,
      // setting openGraph here drops the image inherited from app/opengraph-image.tsx, so name it
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: seo.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function SocialsPage() {
  const { socials, fest } = await getContent();
  const { page, years, next } = socials;
  const names = namesIn(years);
  const [newest, oldest] = [years[0]?.year ?? fest.year, years.at(-1)?.year ?? fest.year];
  return (
    <SiteShell>
      <Breadcrumb name="Socials" path="/socials" />
      <PageHead
        {...page}
        intro={fill(page.intro, { acts: names.length, since: oldest })}
        art={<Record label={`${page.lines.join(" ")} · ${oldest === newest ? newest : `${oldest}–${newest}`}`} />}
      />
      <Ticker fest={fest} names={names} />
      <Socials years={years} next={next} festYear={fest.year} />
    </SiteShell>
  );
}
