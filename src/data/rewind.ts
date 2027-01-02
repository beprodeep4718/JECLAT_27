import { partners, pastSponsors } from "./info";
import type { SiteContent } from "./types";

/** The look back at last year on the home page. The full set is in gallery.ts. */
export const rewind: SiteContent["rewind"] = {
  text: {
    eyebrow: "Rewind",
    title: "JECLAT ’26",
    sub: "Photos from last year, from the lamp lighting on day one to the confetti on the last night.",
  },
  // just a photo; add `href` (a YouTube link) and it becomes the aftermovie, with a play button and the caption
  film: { caption: "Aftermovie", poster: "/photos/2026/stage.jpg" },
  frames: [
    { src: "/photos/2026/crowd.jpg", caption: "Day 7 · The last night", alt: "A performer on the ramp, seen from behind, facing a packed crowd at night" },
    { src: "/photos/2026/confetti.jpg", caption: "Day 7 · Confetti", alt: "Gold confetti bursting over a guitarist and the front rows" },
  ],
  strip: [
    { src: "/photos/2026/dance.jpg", caption: "Day 1 · On stage", alt: "Dancers in yellow and blue costumes in front of a painted backdrop" },
    { src: "/photos/2026/ground.jpg", caption: "Day 4 · On the ground", alt: "Students mid-game on the campus ground" },
    { src: "/photos/2026/duet.jpg", caption: "Day 6 · On the mic", alt: "Two singers silhouetted against orange stage lights" },
    { src: "/photos/2026/cast.jpg", caption: "Day 1 · The cast", alt: "The full cast of the day one show posing together in costume" },
  ],
  invite: {
    text: {
      eyebrow: "Partners",
      title: "Sponsor JECLAT ’27",
      sub: "The fest runs 12–18 April. Pick a spot below and email us. Category partners, like food, travel or gaming, start at ₹10,000.",
      note: "20K+\u00a0people · 20+\u00a0events · 150K+\u00a0Instagram\u00a0reach",
    },
    contact: "contact@jeclat.in",
    brochure: "/jeclat-2027-sponsorship-brochure.pdf",
    // the levels and the figures above are from the committee's 2027 sponsorship brochure
    spots: ["Title sponsor", "Co-title sponsor", "Associate sponsor", "T-shirt sponsor", "Gate sponsor", "Stage partner", "Sound partner", "Event sponsor"],
  },
  partners,
  pastSponsors,
};
