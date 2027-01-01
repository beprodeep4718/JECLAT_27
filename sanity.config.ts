"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { dataset, projectId, SINGLETONS } from "./src/sanity/env";
import { schemaTypes } from "./src/sanity/schema";

const singletons = new Set<string>(SINGLETONS.map((s) => s.type));
/** What you can do with a page that must exist exactly once: no delete, no duplicate, no unpublish */
const SAFE_ACTIONS = new Set(["publish", "discardChanges", "restore"]);

/** The admin at /studio. `npx sanity` commands read this file too. */
export default defineConfig({
  title: "JECLAT admin",
  // the setup page shows instead of the admin while this is unset (see app/studio)
  projectId: projectId || "not-connected",
  dataset,
  basePath: "/studio",
  plugins: [
    structureTool({
      title: "Content",
      structure: (S) =>
        S.list()
          .title("Website")
          .items([
            ...SINGLETONS.map(({ type, title }) =>
              S.listItem().id(type).title(title).child(S.document().schemaType(type).documentId(type).title(title)),
            ),
            S.divider(),
            S.documentTypeListItem("galleryYear").title("Gallery photos by year"),
          ]),
    }),
  ],
  schema: { types: schemaTypes, templates: (all) => all.filter((t) => !singletons.has(t.schemaType)) },
  document: {
    actions: (all, { schemaType }) => (singletons.has(schemaType) ? all.filter(({ action }) => action && SAFE_ACTIONS.has(action)) : all),
  },
});
