import type { ReactNode } from "react";
import { getContent } from "@/lib/content";
import { ScrollEffects } from "@/components/ScrollEffects";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

/** Nav, page, footer. ScrollEffects stays last: it refreshes ScrollTrigger once every section exists. */
export async function SiteShell({ children }: { children: ReactNode }) {
  const { fest, isDemo } = await getContent();
  return (
    <>
      <Nav fest={{ name: fest.name, year: fest.year, shortYear: fest.shortYear }} />
      <main>{children}</main>
      <Footer fest={fest} isDemo={isDemo} />
      <ScrollEffects />
    </>
  );
}
