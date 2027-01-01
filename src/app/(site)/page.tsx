import { Hero } from "@/components/hero/Hero";
import { SiteShell } from "@/components/layout/SiteShell";
import { BeatPad } from "@/components/sections/BeatPad";
import { Events } from "@/components/sections/Events";
import { Lineup } from "@/components/sections/Lineup";
import { Rewind } from "@/components/sections/Rewind";
import { Theme } from "@/components/sections/Theme";
import { Ticker } from "@/components/sections/Ticker";
import { Verses } from "@/components/sections/Verses";
import { Visit } from "@/components/sections/Visit";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContent } from "@/lib/content";
import { countPhotos } from "@/lib/format";

export default async function Home() {
  const c = await getContent();
  return (
    <SiteShell>
      <JsonLd />
      <Hero fest={c.fest} />
      <Ticker fest={c.fest} />
      <Theme fest={c.fest} />
      <Verses {...c.schedule} />
      <Lineup {...c.socialNight} />
      <Events {...c.events} dateRange={c.fest.dateRange} />
      <BeatPad {...c.beatPad} quote={c.fest.theme.quote} />
      <Rewind {...c.rewind} photoCount={countPhotos(...c.gallery.years)} />
      <Visit {...c.visit} address={c.fest.address} isDemo={c.isDemo} />
    </SiteShell>
  );
}
