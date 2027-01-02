import type { SectionText, Verse } from "./types";

export const scheduleText: SectionText = {
  eyebrow: "Schedule",
  title: "The Verses",
  note: "Timings to be announced",
  sub: "The mask goes on, it cracks, and on the last night it falls. We're still working out which event lands on which day.",
};

/**
 * The week in three "verses": the mask goes on, cracks, falls.
 * Only three things are fixed: the fest opens on 12 April, it runs to the 18th, and Social Night
 * is on the 18th. Times, venues and the order of everything else aren't, so replace the "TBA" rows
 * with real slots (see events.ts for the full list) and don't guess them. Until one row has a real
 * time the site shows a spinning record instead of the timetable, with a ring for each day in `dateLabel`.
 */
export const verses: Verse[] = [
  {
    id: "verse-1",
    numeral: "১",
    name: "Verse I",
    dateLabel: "Mon 12 Apr",
    chapter: "The Mask",
    side: "A",
    blurb: "The fest opens on Monday with the inauguration. Everyone's mask is still on.",
    tracks: [
      { time: "TBA", title: "Inauguration", venue: "Venue to be announced", category: "Ceremony" },
      { time: "TBA", title: "First events", venue: "Slots to be announced", category: "Events" },
    ],
  },
  {
    id: "verse-2",
    numeral: "২",
    name: "Verse II",
    dateLabel: "13–17 Apr",
    chapter: "The Crack",
    side: "B",
    blurb: "Five days of events, and this is where the masks start to crack. We'll post the running order once it's settled.",
    tracks: [
      { time: "TBA", title: "Day events", venue: "Slots to be announced", category: "Events" },
      { time: "TBA", title: "Night shows", venue: "Slots to be announced", category: "Night", highlight: true },
    ],
  },
  {
    id: "verse-3",
    numeral: "৩",
    name: "Final Verse",
    dateLabel: "Sun 18 Apr",
    chapter: "The Fall",
    side: "C",
    blurb: "Social Night. Two artists and a DJ play, and the masks come off.",
    tracks: [
      { time: "TBA", title: "Artist one", venue: "Name still masked", category: "Social Night", highlight: true },
      { time: "TBA", title: "Artist two", venue: "Name still masked", category: "Social Night", highlight: true },
      { time: "TBA", title: "The DJ", venue: "Name still masked", category: "Social Night", highlight: true },
    ],
  },
];
