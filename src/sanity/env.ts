/** Empty until a Sanity project is connected; the site then shows the content in src/data. */
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
export const apiVersion = "2026-12-01";

/** One document each, with a fixed id equal to its type. Listed in the order the admin shows them. */
export const SINGLETONS = [
  { type: "fest", title: "Fest details & theme" },
  { type: "schedule", title: "Schedule" },
  { type: "socials", title: "Socials page (past artists)" },
  { type: "socialNight", title: "Social Night 2027 (hidden for now)" },
  { type: "events", title: "Events" },
  { type: "beatPad", title: "Beat pad text" },
  { type: "rewind", title: "Last year & partners" },
  { type: "visit", title: "Visit & FAQ" },
  { type: "committee", title: "Committee" },
  { type: "galleryPage", title: "Gallery page text" },
] as const;

export type SingletonType = (typeof SINGLETONS)[number]["type"];
