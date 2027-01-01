import { chiefs, committeePage, secretaries, teams, teamsText } from "./committee";
import { eventsText, onDateEvents, preEvents } from "./events";
import { fest, IS_DEMO } from "./fest";
import { gallery, galleryPage } from "./gallery";
import { faqNote, faqs, reach, visitText } from "./info";
import { socialNight } from "./lineup";
import { padsText } from "./pads";
import { rewind } from "./rewind";
import { scheduleText, verses } from "./schedule";
import { socials } from "./socials";
import type { SiteContent } from "./types";

/**
 * The content that ships with the code. It's what the site shows until Sanity is connected, what
 * `npm run cms:import` uploads, and the fallback for any section Sanity doesn't have yet.
 * Components never import it: they get their part of getContent() as props.
 */
export const defaultContent: SiteContent = {
  isDemo: IS_DEMO,
  fest,
  schedule: { text: scheduleText, verses },
  socialNight,
  socials,
  events: { text: eventsText, pre: preEvents, onDate: onDateEvents },
  beatPad: { text: padsText },
  rewind,
  visit: { text: visitText, reach, faqs, note: faqNote },
  committee: { page: committeePage, chiefs, secretaries, teamsText, teams },
  gallery: { page: galleryPage, years: gallery },
};
