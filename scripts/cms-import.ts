/**
 * Copies the content and photos in src/data into Sanity: npm run cms:import
 * Pages that already exist there are left alone, so running it again never undoes an edit.
 * To overwrite them with what's in the code: npm run cms:import -- --replace
 */
import { createReadStream } from "node:fs";
import { basename, join } from "node:path";
import { getCliClient } from "sanity/cli";
import { defaultContent } from "../src/data";
import { fromContent } from "../src/sanity/from-content";
import { apiVersion } from "../src/sanity/env";

const replace = process.argv.includes("--replace");
const client = getCliClient({ apiVersion, useCdn: false });

const uploads = new Map<string, Promise<string>>();
let running = 0;
const waiting: (() => void)[] = [];

/** Each file goes up once, four at a time */
function upload(path: string) {
  const known = uploads.get(path);
  if (known) return known;
  const job = (async () => {
    if (running >= 4) await new Promise<void>((go) => waiting.push(go));
    running++;
    try {
      const asset = await client.assets.upload("image", createReadStream(join(process.cwd(), "public", path)), { filename: basename(path) });
      process.stdout.write(".");
      return asset._id;
    } finally {
      running--;
      waiting.shift()?.();
    }
  })();
  uploads.set(path, job);
  return job;
}

async function main() {
  const builds = fromContent(defaultContent, upload);
  const existing = new Set(await client.fetch<string[]>("*[_id in $ids]._id", { ids: builds.map((b) => b.id) }));
  for (const { id, build } of builds) {
    if (existing.has(id) && !replace) {
      console.log(`skipped  ${id} (already in Sanity)`);
      continue;
    }
    const doc = await build();
    await (replace ? client.createOrReplace(doc) : client.createIfNotExists(doc));
    console.log(`${existing.has(id) ? "replaced" : "added   "} ${id}`);
  }
  console.log(`Done. ${uploads.size} photos uploaded.`);
}

main().catch((error) => {
  console.error("\nImport stopped:", error.message, error.cause?.message ?? "");
  console.error("Nothing is lost: fix it and run the same command again. Not signed in? Run: npx sanity login");
  process.exit(1);
});
