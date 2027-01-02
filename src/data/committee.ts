import type { PageText, Post, SectionText } from "./types";

export const committeePage: PageText = {
  eyebrow: "The committee",
  lines: ["Behind", "the mask"],
  tag: "",
  intro: "These are the people putting JECLAT 2027 together.",
};

/** {posts} turns into the number of teams */
export const teamsText: SectionText = { eyebrow: "Side C", title: "The teams", sub: "The other {posts} posts, in committee order." };

/**
 * The JECLAT 2027 committee, in the official order: keep that order when editing.
 * Roll numbers are left out on purpose, since this page is public.
 * To add a photo, put it in public/committee/ and point to it: { name, photo: "/committee/name.jpg" }.
 * Until then the card shows an initial. Debraj Das holds two posts, so add that photo in both.
 */
export const chiefs: Post = {
  title: "Chief coordinators",
  role: "Chief Coordinator",
  people: [
    { name: "Anikeat Som" },
    { name: "Ritam Khanra" },
  ],
};

export const secretaries: Post = {
  title: "Social secretaries",
  role: "Social Secretary",
  people: [
    { name: "Prajwal Lakra" },
    { name: "Niloy Mondal" },
  ],
};

export const teams: Post[] = [
  {
    title: "Finance Heads",
    people: [
      { name: "Sourav Mandal" },
      { name: "Faizan Khan" },
    ],
  },
  {
    title: "Cashiers",
    people: [
      { name: "Subham Raul" },
      { name: "Guru Prasad Ray" },
      { name: "Ramij Ali" },
      { name: "Sumit Prasad Gupta" },
    ],
  },
  {
    title: "Collection Heads",
    people: [
      { name: "Md. Moudud Khan" },
      { name: "Priyangshu Kesh" },
      { name: "Bipad Taran Mahara" },
      { name: "Projesh Nath" },
      { name: "Rupam Sharma" },
      { name: "Bhaskar Das" },
    ],
  },
  {
    title: "Cultural Heads",
    people: [
      { name: "Rupkatha Nag" },
      { name: "Suvayu Nandy" },
      { name: "Prerana Roy Bakshi" },
      { name: "Bishal Roy" },
    ],
  },
  {
    title: "Sponsor Heads",
    people: [
      { name: "Arya Banerjee" },
      { name: "Pratik Mondal" },
      { name: "Sudarshana Bhattacharyya" },
      { name: "Ankit Saha" },
    ],
  },
  {
    title: "Web Leads",
    people: [
      { name: "Bitan Das" },
      { name: "Anish Dey" },
      { name: "Beprodeep Das" },
      { name: "Subhas Mondal" },
    ],
  },
  {
    title: "Event Management",
    people: [
      { name: "Anshuman Maji" },
      { name: "Wriddhi Hazra" },
      { name: "Sandravas Bhowmik" },
    ],
  },
  {
    title: "Decoration Heads",
    people: [
      { name: "Hasan Raja Sk" },
      { name: "Subhajit Badhuk" },
    ],
  },
  {
    title: "Production Heads",
    people: [
      { name: "Shirshak Pal" },
      { name: "Debraj Das" },
      { name: "Soham Sarkar" },
    ],
  },
  {
    title: "Logistics Heads",
    people: [
      { name: "Souvanik Bera" },
      { name: "Sushil Singh" },
      { name: "Buddhadev Pandit" },
    ],
  },
  { title: "Planning and Design Head", people: [{ name: "Debasis Mazumder" }] },
  { title: "Auditorium Head", people: [{ name: "Shubhajit Kundu" }] },
  {
    title: "Public Relations",
    people: [
      { name: "Sayam Majumdar" },
      { name: "Amrik Hore" },
    ],
  },
  {
    title: "Social Media Heads",
    people: [
      { name: "Sampriti Ghoshal" },
      { name: "Debraj Das" },
    ],
  },
  {
    title: "Elementary",
    people: [
      { name: "Khandakar Parvez Ahamed" },
      { name: "Adrija Roy" },
    ],
  },
];
