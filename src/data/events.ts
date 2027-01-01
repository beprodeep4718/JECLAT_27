import type { FestEvent, SectionText } from "./types";

/** {pre} and {events} turn into the counts */
export const eventsText: SectionText = {
  eyebrow: "Events",
  title: "The Setlist",
  note: "Timings to be announced",
  sub: "There are {pre} pre events, then {events} more between 12 and 18 April. We'll add days, times and registration links as we fix them.",
};

/**
 * The official event list, in the committee's order and spelling.
 * Days, times and registration aren't fixed yet: add `when` and `registerUrl` as they are.
 * Photos are from JECLAT 2026.
 */
export const preEvents: FestEvent[] = [
  { slug: "flash-mob", name: "Flash Mob" },
  { slug: "selfie-contest", name: "Selfie Contest" },
  { slug: "memesis", name: "Memesis" },
];

export const onDateEvents: FestEvent[] = [
  { slug: "inauguration", name: "Inauguration", when: "Mon 12 Apr", photo: "/photos/2026/inauguration.jpg" },
  { slug: "rang-utshab", name: "Rang Utshab" },
  { slug: "roadies", name: "Roadies", photo: "/photos/2026/roadies.jpg" },
  { slug: "tshirt-painting", name: "Tshirt Painting", photo: "/photos/2026/tshirt-painting.jpg" },
  { slug: "mock-auction", name: "Mock Auction" },
  { slug: "malle", name: "Malle" },
  { slug: "treasure-hunt", name: "Treasure Hunt" },
  { slug: "made-for-each-other", name: "Made for Each Other" },
  { slug: "cs-go", name: "CS GO" },
  { slug: "wall-painting", name: "Wall Painting" },
  { slug: "aantakshari", name: "Aantakshari" },
  { slug: "pen-your-love", name: "Pen Your Love" },
  { slug: "precognition", name: "Precognition" },
  { slug: "fashion-show", name: "Fashion Show", photo: "/photos/2026/fashion-show.jpg" },
  { slug: "band-blast", name: "Band Blast", photo: "/photos/2026/band-blast.jpg" },
  { slug: "j-factor", name: "J Factor" },
  { slug: "prom-night", name: "Prom Night", night: true, photo: "/photos/2026/prom-night.jpg" },
  { slug: "ajantrik-night", name: "Ajantrik Night", night: true },
  { slug: "wavezz-night", name: "Wavezz Night", night: true },
  { slug: "reunion", name: "Reunion", photo: "/photos/2026/reunion.jpg" },
  { slug: "calliphony-night", name: "Calliphony Night", night: true },
  { slug: "social-night", name: "Social Night", night: true, when: "Sun 18 Apr" },
];
