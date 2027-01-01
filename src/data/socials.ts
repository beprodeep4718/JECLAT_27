import type { SiteContent } from "./types";

/**
 * Everyone who has played Social Night, newest year first. The committee confirmed this list, so
 * don't add acts from elsewhere. An act without a `photo` gets a printed bill instead of a poster.
 * 2020 and 2021 aren't on any of the past sites.
 */
const photo = (file: string, w: number, h: number, alt: string, focus?: [number, number]) => ({ src: `/photos/socials/${file}.jpg`, w, h, alt, focus });

export const socials: SiteContent["socials"] = {
  page: {
    eyebrow: "Social Night since 2017",
    lines: ["JECLAT", "Socials"],
    tag: "",
    intro: "{acts} acts have played Social Night since {since}. They're all here, newest first.",
  },
  years: [
    { year: 2026, acts: [{ name: "Tushar Joshi", genre: "Singer" }, { name: "Mirrorz" }] },
    {
      year: 2025,
      acts: [
        { name: "Amit Mishra", genre: "Singer", photo: photo("amit-mishra", 1600, 1100, "Amit Mishra singing on stage with one arm out, in red smoke") },
        { name: "Rongtuli", genre: "Band" },
      ],
    },
    {
      year: 2024,
      acts: [
        {
          name: "TRAP",
          full: "The Radical Array Project",
          genre: "Rock and metal",
          photo: photo("trap", 1200, 1200, "TRAP's singer in an orange cap, singing into a microphone", [0.5, 0.3]),
        },
        {
          name: "The Highway Band",
          genre: "Rock and metal",
          photo: photo("the-highway-band", 1200, 1200, "The Highway Band's singer playing an acoustic guitar at the microphone", [0.5, 0.2]),
        },
      ],
    },
    {
      year: 2023,
      acts: [
        { name: "Mohammed Irfan", genre: "Singer", photo: photo("mohammed-irfan", 960, 640, "Mohammed Irfan smiling at the microphone in purple light", [0.42, 0.5]) },
        { name: "Ashes", genre: "Bangladeshi rock", photo: photo("ashes", 1130, 621, "Ashes playing on a row of wooden boats on a river") },
      ],
    },
    {
      year: 2022,
      acts: [
        {
          name: "Anupam Roy Band",
          genre: "Indie rock",
          photo: photo("anupam-roy-band", 1043, 478, "The five members of the Anupam Roy Band, arms around each other, one holding a guitar", [0.5, 0.2]),
        },
        {
          name: "Anand Bhaskar Collective",
          genre: "Rock and fusion",
          photo: photo("anand-bhaskar-collective", 960, 640, "The four members of Anand Bhaskar Collective laughing together", [0.5, 0.2]),
        },
      ],
    },
    {
      year: 2019,
      acts: [
        { name: "Fossils", genre: "Bangla rock", photo: photo("fossils", 1150, 768, "Fossils' singer on stage in red light, microphone stand raised") },
        { name: "The Local Train", genre: "Indie rock", photo: photo("the-local-train", 1228, 720, "The Local Train's four members playing on an outdoor stage at night") },
      ],
    },
    {
      year: 2018,
      acts: [
        { name: "Progressive Brothers", genre: "EDM", photo: photo("progressive-brothers", 1600, 1066, "Progressive Brothers behind the decks with the crowd behind them") },
        { name: "Akriti Kakkar", genre: "Singer", photo: photo("akriti-kakkar", 1440, 917, "Akriti Kakkar singing in yellow stage light", [0.5, 0.3]) },
        { name: "Fakira", genre: "Bengali folk-fusion", photo: photo("fakira", 1440, 917, "Fakira on a wide stage lit in purple") },
      ],
    },
    {
      year: 2017,
      acts: [
        { name: "Lost Stories", genre: "EDM", photo: photo("lost-stories", 960, 611, "Lost Stories in front of a packed crowd at night") },
        { name: "Antariksh", genre: "Hindi rock", photo: photo("antariksh", 1600, 1066, "Antariksh's guitarist on stage in blue smoke") },
        { name: "Bolepur Bluez", genre: "Folk rock", photo: photo("bolepur-bluez", 1280, 720, "Bolepur Bluez on stage in front of a purple screen") },
      ],
    },
  ],
  next: {
    title: "Still masked",
    text: "Two artists and a DJ play on Sunday 18 April. Their names go up here once they're confirmed.",
  },
};
