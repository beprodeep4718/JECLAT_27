import type { Pass } from "./types";

/** Demo passes, styled as record pressings. Prices are placeholders, in rupees. */
export const passes: Pass[] = [
  {
    id: "single",
    format: "7″ Single",
    inches: 7,
    rpm: "45",
    title: "Day Pass",
    price: 299,
    per: "/ day",
    perks: ["Any one day you pick", "Every event and show that day", "Standing zone if you pick Social Night"],
    cta: "Get the Single",
  },
  {
    id: "ep",
    format: "10″ EP",
    inches: 10,
    rpm: "33⅓",
    title: "Fest Pass",
    price: 699,
    per: "/ 7 days",
    perks: ["All seven days", "Social Night included", "Fast-lane entry at the gate"],
    cta: "Get the EP",
  },
  {
    id: "lp",
    format: "12″ LP · Deluxe",
    inches: 12,
    rpm: "33⅓",
    title: "Deluxe Pass",
    price: 1499,
    per: "/ 7 days",
    perks: ["All seven days", "Fan pit on Social Night", "JECLAT tee and the mask"],
    cta: "Get the LP",
    badge: "Only 300 pressed",
  },
];

export const passesNote = "JGEC students get in free with their college ID. You'll need a Deluxe Pass for the pit on Social Night.";
