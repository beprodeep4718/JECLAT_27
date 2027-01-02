import type { Faq, Partner, PastSponsor, ReachItem, SectionText } from "./types";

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

/** Sponsor spots, open until they get a `name` or `logo` (a path in /public). */
export const partners: Partner[] = [
  { tier: "Title sponsor" },
  { tier: "Powered by" },
  { tier: "Associate" },
  { tier: "Media partner" },
  { tier: "Food partner" },
  { tier: "Merch partner" },
];

/**
 * Everyone listed as a sponsor on the earlier fest sites (fest.pastSites). None of them is a 2027 sponsor
 * unless they're in `partners` too. The 2026 site never named its own.
 */
export const pastSponsors: PastSponsor[] = [
  // 2024: Pepsi was the associate sponsor, the others brand sponsors
  { name: "Pepsi", logo: "/sponsors/pepsi.png" },
  { name: "Chaat Puchka", logo: "/sponsors/chaat-puchka.png" },
  { name: "Globsyn", logo: "/sponsors/globsyn.png" },
  { name: "SBI", logo: "/sponsors/sbi.png" },
  // 2023: Coca-Cola was the title sponsor
  { name: "Coca-Cola", logo: "/sponsors/cocacola.png" },
  { name: "Hero", logo: "/sponsors/hero.png" },
  { name: "LIC", logo: "/sponsors/lic.png" },
  { name: "Domino's Pizza", logo: "/sponsors/dominos.png" },
  // listed as "previous sponsors" with no year
  { name: "Dainik Jagran", logo: "/sponsors/jagran.png" },
  { name: "Wai Wai", logo: "/sponsors/waiwai.png" },
  { name: "Zebronics", logo: "/sponsors/zebronics.png" },
  { name: "The Statesman", logo: "/sponsors/the-statesman.png" },
  { name: "Asian Paints", logo: "/sponsors/asian-paints.png" },
  { name: "Bajaj", logo: "/sponsors/bajaj.png" },
  { name: "Big Bazaar", logo: "/sponsors/big-bazaar.png" },
  { name: "DTDC", logo: "/sponsors/dtdc.png" },
  { name: "Hyundai", logo: "/sponsors/hyundai.png" },
  { name: "Indian Oil", logo: "/sponsors/indian-oil.png" },
  { name: "Internshala", logo: "/sponsors/internshala.png" },
  { name: "Kotak Mahindra Bank", logo: "/sponsors/kotak.png" },
  { name: "KTM", logo: "/sponsors/ktm.png" },
  { name: "Monster Energy", logo: "/sponsors/monster.png" },
  { name: "Pran", logo: "/sponsors/pran.png" },
  { name: "Radio Misti 94.3 FM", logo: "/sponsors/radio-misti.png" },
  { name: "Red Bull", logo: "/sponsors/red-bull.png" },
  { name: "Vi", logo: "/sponsors/vi.png" },
  { name: "SVF", logo: "/sponsors/svf.png" },
  { name: "City Life", logo: "/sponsors/city-life.png" },
  { name: "Uttarbanga Sambad", logo: "/sponsors/uttarbanga-sambad.png" },
  { name: "Volvo", logo: "/sponsors/volvo.png" },
  { name: "Galaxy Music Group", logo: "/sponsors/galaxy-music.png" },
];
