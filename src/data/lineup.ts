import type { SiteContent } from "./types";

/**
 * Social Night: every artist plays on this one night. Order of play isn't fixed.
 * An act without a `name` stays behind the mask; add one, e.g. name: "Artist name", and its poster unmasks.
 */
export const socialNight: SiteContent["socialNight"] = {
  text: {
    eyebrow: "Lineup",
    title: "Social Night",
    sub: "Two artists and a DJ play on Sunday 18 April. We can't say who yet, but the names go up here once they're confirmed.",
  },
  subAnnounced: "Two artists and a DJ play on Sunday 18 April. We're adding the names here as they're confirmed.",
  dateLabel: "Sun 18 Apr",
  teases: ["Not yet", "Nice try", "Keep guessing", "Ask the mask"],
  acts: [
    { id: "artist-1", slot: "Artist one" },
    { id: "artist-2", slot: "Artist two" },
    { id: "dj", slot: "The DJ" },
  ],
};
