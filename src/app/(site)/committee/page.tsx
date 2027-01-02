import type { Metadata } from "next";
import { Members } from "@/components/committee/Members";
import { Teams } from "@/components/committee/Teams";
import { SiteShell } from "@/components/layout/SiteShell";
import { Ticker } from "@/components/sections/Ticker";
import { Breadcrumb } from "@/components/seo/Breadcrumb";
import { MaskIntro } from "@/components/ui/MaskIntro";
import { PageHead } from "@/components/ui/PageHead";
import { getContent } from "@/lib/content";
import { getOpenGraph, getSeo } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { fest } = await getContent();
  const seo = getSeo(fest);
  const title = `The committee · ${seo.name}`;
  const description = `The student committee running ${seo.name} at ${fest.college}: chief coordinators, social secretaries and every team.`;
  return {
    title: `Organising committee, ${fest.collegeShort}`,
    description,
    alternates: { canonical: "/committee" },
    openGraph: {
      ...getOpenGraph(fest),
      url: "/committee",
      title,
      description,
      // setting openGraph here drops the image inherited from app/opengraph-image.tsx, so name it
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: seo.ogAlt }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CommitteePage() {
  const { committee: c, fest } = await getContent();
  return (
    <SiteShell>
      <Breadcrumb name="Committee" path="/committee" />
      <MaskIntro />
      <PageHead {...c.page} />
      <Ticker fest={fest} />
      <Members id="chiefs" tone="night" side="Side A" post={c.chiefs} first />
      <Members id="secretaries" tone="paper" side="Side B" post={c.secretaries} />
      <Teams text={c.teamsText} teams={c.teams} />
    </SiteShell>
  );
}
