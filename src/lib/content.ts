import { createClient } from "@sanity/client";
import { cacheLife, cacheTag } from "next/cache";
import { defaultContent } from "@/data";
import type { SiteContent } from "@/data/types";
import { apiVersion, dataset, projectId, SINGLETONS } from "@/sanity/env";
import { toContent, type RawContent } from "@/sanity/to-content";

const QUERY = `{
  "docs": *[_id in $ids],
  "years": *[_type == "galleryYear" && defined(year)] | order(year desc)
}`;

/**
 * Everything the site shows: from Sanity once a project is connected, from src/data until then.
 * Pages stay static and refresh in the background, so a published edit is live in a minute or two.
 * If Sanity can't be reached this throws on purpose: Next keeps serving the last good page, and a
 * build stops instead of going out with old content.
 */
export async function getContent(): Promise<SiteContent> {
  "use cache";
  cacheTag("content");
  if (!projectId) {
    cacheLife("max");
    return defaultContent;
  }
  // a stale time under 5 minutes would leave the content out of prefetches, and page changes would wait for it
  cacheLife({ stale: 300, revalidate: 60, expire: 60 * 60 * 24 * 30 });
  const client = createClient({ projectId, dataset, apiVersion, useCdn: true, perspective: "published" });
  return toContent(await client.fetch<RawContent>(QUERY, { ids: SINGLETONS.map((s) => s.type) }));
}
