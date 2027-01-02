import type { SectionText, Verse } from "./types";

export const scheduleText: SectionText = {
  eyebrow: "Schedule",
  title: "The Verses",
  note: "Timings to be announced",
  sub: "Seven days, from the inauguration on 12 April to Social Night on the 18th. We're still deciding which event goes on which day.",
};

/**
 * The week in three "verses": the inauguration, five days of events, and Social Night.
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
    chapter: "Inauguration",
    side: "A",
    blurb: "The fest opens on Monday with the inauguration. We'll add the time and venue once they're fixed.",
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
    blurb: "Five days of events, Tuesday to Saturday. We'll put the timings here once they're ready.",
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
    blurb: "Social Night, with two artists and a DJ. We'll announce the names later.",
    tracks: [
      { time: "TBA", title: "Artist one", venue: "Name to be announced", category: "Social Night", highlight: true },
      { time: "TBA", title: "Artist two", venue: "Name to be announced", category: "Social Night", highlight: true },
      { time: "TBA", title: "The DJ", venue: "Name to be announced", category: "Social Night", highlight: true },
    ],
  },
];
