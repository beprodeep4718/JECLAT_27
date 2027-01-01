import type { PageText, Post, SectionText } from "./types";

export const committeePage: PageText = {
  eyebrow: "The committee",
  lines: ["Behind", "the mask"],
  tag: "মুখোশের আড়ালে",
  intro: "These are the people putting JECLAT 2027 together. Scroll down and their masks come off.",
};

/** {posts} turns into the number of teams */
export const teamsText: SectionText = { eyebrow: "Side C", title: "The teams", sub: "The other {posts} posts, in committee order." };

/**
 * The JECLAT 2027 committee, in the official order: keep that order when editing.
 * Roll numbers are left out on purpose, since this page is public.
 * To add a photo, put it in public/committee/ and point to it: { name, dept, photo: "/committee/name.jpg" }.
 * Until then the card shows an initial. Debraj Das holds two posts, so add that photo in both.
 */
export const chiefs: Post = {
  title: "Chief coordinators",
  role: "Chief Coordinator",
  people: [
    { name: "Anikeat Som", dept: "ECE" },
    { name: "Ritam Khanra", dept: "EE" },
  ],
};

export const secretaries: Post = {
  title: "Social secretaries",
  role: "Social Secretary",
  people: [
    { name: "Prajwal Lakra", dept: "CSE" },
    { name: "Niloy Mondal", dept: "CE" },
  ],
};

export const teams: Post[] = [
  {
    title: "Finance Heads",
    people: [
      { name: "Sourav Mandal", dept: "ECE" },
      { name: "Faizan Khan", dept: "ME" },
    ],
  },
  {
    title: "Cashiers",
    people: [
      { name: "Subham Raul", dept: "CSE" },
      { name: "Guru Prasad Ray", dept: "EE" },
      { name: "Ramij Ali", dept: "CE" },
      { name: "Sumit Prasad Gupta", dept: "IT" },
    ],
  },
  {
    title: "Collection Heads",
    people: [
      { name: "Md. Moudud Khan", dept: "ECE" },
      { name: "Priyangshu Kesh", dept: "CSE" },
      { name: "Bipad Taran Mahara", dept: "EE" },
      { name: "Projesh Nath", dept: "IT" },
      { name: "Rupam Sharma", dept: "ME" },
      { name: "Bhaskar Das", dept: "CE" },
    ],
  },
  {
    title: "Cultural Heads",
    people: [
      { name: "Rupkatha Nag", dept: "CE" },
      { name: "Suvayu Nandy", dept: "CSE" },
      { name: "Prerana Roy Bakshi", dept: "EE" },
      { name: "Bishal Roy", dept: "CSE" },
    ],
  },
  {
    title: "Sponsor Heads",
    people: [
      { name: "Arya Banerjee", dept: "ECE" },
      { name: "Pratik Mondal", dept: "CE" },
      { name: "Sudarshana Bhattacharyya", dept: "IT" },
      { name: "Ankit Saha", dept: "EE" },
    ],
  },
  {
    title: "Web Leads",
    people: [
      { name: "Bitan Das", dept: "CSE" },
      { name: "Anish Dey", dept: "EE" },
      { name: "Beprodeep Das", dept: "ECE" },
      { name: "Subhas Mondal", dept: "IT" },
    ],
  },
  {
    title: "Event Management",
    people: [
      { name: "Anshuman Maji", dept: "ECE" },
      { name: "Wriddhi Hazra", dept: "CSE" },
      { name: "Sandravas Bhowmik", dept: "ME" },
    ],
  },
  {
    title: "Decoration Heads",
    people: [
      { name: "Hasan Raja Sk", dept: "ME" },
      { name: "Subhajit Badhuk", dept: "ECE" },
    ],
  },
  {
    title: "Production Heads",
    people: [
      { name: "Shirshak Pal", dept: "IT" },
      { name: "Debraj Das", dept: "EE" },
      { name: "Soham Sarkar", dept: "CSE" },
    ],
  },
  {
    title: "Logistics Heads",
    people: [
      { name: "Souvanik Bera", dept: "ME" },
      { name: "Sushil Singh", dept: "ECE" },
      { name: "Buddhadev Pandit", dept: "ME" },
    ],
  },
  { title: "Planning and Design Head", people: [{ name: "Debasis Mazumder", dept: "EE" }] },
  { title: "Auditorium Head", people: [{ name: "Shubhajit Kundu", dept: "IT" }] },
  {
    title: "Public Relations",
    people: [
      { name: "Sayam Majumdar", dept: "CE" },
      { name: "Amrik Hore", dept: "ECE" },
    ],
  },
  {
    title: "Social Media Heads",
    people: [
      { name: "Sampriti Ghoshal", dept: "ECE" },
      { name: "Debraj Das", dept: "EE" },
    ],
  },
];
