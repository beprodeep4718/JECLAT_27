import type { Faq, Partner, ReachItem, SectionText } from "./types";

export const visitText: SectionText = { eyebrow: "Plan your visit", title: "Getting here" };

export const reach: ReachItem[] = [
  { label: "New Jalpaiguri (NJP) railway station", value: "~40 km" },
  { label: "Bagdogra Airport (IXB)", value: "~50 km" },
  { label: "Fest shuttle", value: "Town station ↔ JGEC" },
  { label: "Gates open", value: "09:30 daily" },
];

export const faqNote = "The organising committee has the final say on rules.";

/** Demo answers. */
export const faqs: Faq[] = [
  { question: "Who can come?", answer: "Students from any college with a valid ID. If you're at JGEC, your college ID gets you in. Pass details aren't out yet." },
  { question: "How do I take part in an event?", answer: "You register for events separately from fest entry. Once you've registered, you get a participant band for the days you take part." },
  { question: "Is there somewhere to stay?", answer: "Outstation teams can ask for hostel accommodation when they register. Space is limited, and requests close on 1 April." },
];

/** Sponsor slots. Add `name` and `logo` (a path in /public) as deals close. */
export const partners: Partner[] = [
  { tier: "Title sponsor" },
  { tier: "Powered by" },
  { tier: "Associate" },
  { tier: "Media partner" },
  { tier: "Food partner" },
  { tier: "Merch partner" },
];
