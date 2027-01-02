import { getContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site";
import { LdScript } from "./LdScript";

/** Lets Google show "JECLAT › Gallery" above an inner page's result. Nothing is drawn on the page. */
export async function Breadcrumb({ name, path }: { name: string; path: `/${string}` }) {
  const { fest } = await getContent();
  const items = [
    { name: fest.name, item: `${SITE_URL}/` },
    { name, item: `${SITE_URL}${path}` },
  ];
  return (
    <LdScript
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, ...i })),
      }}
    />
  );
}
