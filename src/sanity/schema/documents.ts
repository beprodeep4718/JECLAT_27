import { defineArrayMember, defineField, defineType } from "sanity";
import { photo, stringList } from "./objects";

const sectionHeading = (description?: string) => defineField({ name: "text", title: "Heading", description, type: "sectionText" });
/** Something a sponsor can take, with its price: a gate or a partner category */
const sponsorSpots = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    description,
    type: "array",
    of: [
      defineArrayMember({
        type: "object",
        name: "sponsorSpot",
        title: "Spot",
        fields: [
          defineField({ name: "title", title: "Name", type: "string", validation: (rule) => rule.required() }),
          defineField({ name: "price", title: "Price in rupees", description: "Just the number, e.g. 25000. Leave it empty to show \"Ask us\".", type: "number", validation: (rule) => rule.positive() }),
        ],
        preview: { select: { title: "title", subtitle: "price" } },
      }),
    ],
  });
/** Singletons have no title field of their own, so the list shows this */
const named = (title: string) => ({ prepare: () => ({ title }) });

export const fest = defineType({
  name: "fest",
  title: "Fest details & theme",
  type: "document",
  groups: [
    { name: "basics", title: "Dates & place", default: true },
    { name: "theme", title: "Theme" },
    { name: "numbers", title: "Numbers" },
    { name: "links", title: "Footer & links" },
  ],
  fields: [
    defineField({ name: "year", title: "Year", type: "number", group: "basics", validation: (rule) => rule.required().integer().min(2000) }),
    defineField({ name: "startsAt", title: "Fest starts", description: "The countdown runs to this moment.", type: "datetime", group: "basics", validation: (rule) => rule.required() }),
    defineField({
      name: "endsAt",
      title: "Fest ends",
      description: "Google uses this.",
      type: "datetime",
      group: "basics",
      validation: (rule) => rule.required().min(rule.valueOfField("startsAt")),
    }),
    defineField({ name: "dateLabel", title: "Dates, as shown at the top", description: "e.g. 12 – 18 Apr 2027", type: "string", group: "basics", validation: (rule) => rule.required() }),
    defineField({ name: "dateRange", title: "Dates, short", description: "e.g. 12–18 Apr 2027. Used in the yellow strip and the share image.", type: "string", group: "basics", validation: (rule) => rule.required() }),
    defineField({ name: "venue", title: "Venue", type: "string", group: "basics", validation: (rule) => rule.required() }),
    { ...stringList("address", "Address", "One line each."), group: "basics" },
    defineField({ name: "tagline", title: "Tagline", type: "string", group: "basics", validation: (rule) => rule.required() }),
    defineField({ name: "heroLede", title: "Intro beside the mask", type: "text", rows: 4, group: "basics", validation: (rule) => rule.required() }),
    defineField({
      name: "seoDescription",
      title: "Text under the Google result",
      description: "About 150 characters. Leave empty to have it written from the details above.",
      type: "text",
      rows: 3,
      group: "basics",
      validation: (rule) => rule.max(170).warning("Google cuts this off at about 155 characters."),
    }),
    defineField({
      name: "isDemo",
      title: "Some content is still a placeholder",
      description: "While this is on, the FAQ says Demo, and artist names stay out of Google. Turn it off when everything is real.",
      type: "boolean",
      group: "basics",
    }),
    defineField({
      name: "theme",
      title: "Theme",
      type: "object",
      group: "theme",
      fields: [
        defineField({ name: "title", title: "Title", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "subtitle", title: "Second line", type: "string", validation: (rule) => rule.required() }),
        defineField({ name: "inspirationBn", title: "Inspired by (Bangla)", type: "string" }),
        defineField({ name: "inspirationEn", title: "Inspired by (English letters)", type: "string" }),
        defineField({ name: "inspirationNote", title: "What it means", type: "string" }),
        defineField({ name: "paragraphs", title: "Paragraphs", type: "array", of: [defineArrayMember({ type: "text", rows: 5 })] }),
        defineField({ name: "quote", title: "Big closing line", description: "Its last sentence is also what appears when the beat pad breaks the mask.", type: "text", rows: 3, validation: (rule) => rule.required() }),
      ],
    }),
    defineField({
      name: "stats",
      title: "Numbers under the theme",
      type: "array",
      group: "numbers",
      of: [
        defineArrayMember({
          type: "object",
          name: "stat",
          title: "Number",
          fields: [
            defineField({
              name: "countFrom",
              title: "Count it from",
              description: "Pick one to keep the number in step with the Events list.",
              type: "string",
              options: {
                list: [
                  { title: "The on-date events", value: "events" },
                  { title: "The pre events", value: "preEvents" },
                ],
              },
            }),
            defineField({ name: "value", title: "Number", type: "number", hidden: ({ parent }) => Boolean(parent?.countFrom) }),
            defineField({ name: "prefix", title: "Before it", type: "string" }),
            defineField({ name: "suffix", title: "After it", description: "e.g. K+", type: "string" }),
            defineField({ name: "label", title: "What it counts", type: "string", validation: (rule) => rule.required() }),
          ],
          preview: {
            select: { title: "label", value: "value", suffix: "suffix", countFrom: "countFrom" },
            prepare: ({ title, value, suffix, countFrom }) => ({ title, subtitle: countFrom ? "Counted from the Events list" : `${value ?? ""}${suffix ?? ""}` }),
          },
        }),
      ],
    }),
    defineField({ name: "statsNote", title: "Small print under the numbers", type: "string", group: "numbers" }),
    defineField({
      name: "socials",
      title: "Social accounts",
      type: "array",
      group: "links",
      of: [
        defineArrayMember({
          type: "object",
          name: "social",
          title: "Account",
          fields: [
            defineField({ name: "label", title: "Site", description: "e.g. Instagram. Instagram, LinkedIn, Facebook and YouTube get their own icon.", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "handle", title: "Name or handle", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "href", title: "Link", description: "The whole address. Without it the footer shows the name but nobody can click it.", type: "url" }),
          ],
          preview: { select: { title: "label", subtitle: "handle" } },
        }),
      ],
    }),
    defineField({
      name: "pastSites",
      title: "Past JECLAT websites",
      type: "array",
      group: "links",
      of: [
        defineArrayMember({
          type: "object",
          name: "pastSite",
          title: "Website",
          fields: [
            defineField({ name: "year", title: "Year", type: "number", validation: (rule) => rule.required() }),
            defineField({ name: "href", title: "Link", type: "url", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "year", subtitle: "href" } },
        }),
      ],
    }),
    { ...stringList("contacts", "Fest desk", "Phone numbers, emails or names, one line each."), group: "links" },
  ],
  preview: named("Fest details & theme"),
});

export const schedule = defineType({
  name: "schedule",
  title: "Schedule",
  type: "document",
  fields: [
    sectionHeading(),
    defineField({
      name: "verses",
      title: "Verses",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "verse",
          title: "Verse",
          fields: [
            defineField({ name: "name", title: "Name", description: "e.g. Verse I", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "dateLabel", title: "Dates", description: "e.g. Mon 12 Apr", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "chapter", title: "Chapter", description: "e.g. The Mask", type: "string" }),
            defineField({ name: "numeral", title: "Bangla numeral", description: "e.g. ১", type: "string" }),
            defineField({
              name: "side",
              title: "Record side",
              description: "Numbers the rows A1, A2 and so on.",
              type: "string",
              options: { list: ["A", "B", "C", "D"], layout: "radio", direction: "horizontal" },
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "blurb", title: "Intro", type: "text", rows: 3 }),
            defineField({
              name: "tracks",
              title: "Rows",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "track",
                  title: "Row",
                  fields: [
                    defineField({ name: "title", title: "What", type: "string", validation: (rule) => rule.required() }),
                    defineField({ name: "time", title: "Time", description: "24-hour, e.g. 18:30, or TBA. The timetable shows once any row has a time; until then it's the record.", type: "string", initialValue: "TBA" }),
                    defineField({ name: "venue", title: "Where", type: "string" }),
                    defineField({ name: "category", title: "Type", description: "e.g. Ceremony, Night", type: "string" }),
                    defineField({ name: "highlight", title: "Night show", description: "Gives the row the crimson look.", type: "boolean" }),
                  ],
                  preview: { select: { title: "title", subtitle: "time" } },
                }),
              ],
            }),
          ],
          preview: { select: { title: "name", subtitle: "dateLabel" } },
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: named("Schedule"),
});

export const socials = defineType({
  name: "socials",
  title: "Socials page (past artists)",
  type: "document",
  description: "Everyone who has played Social Night in earlier years.",
  fields: [
    defineField({
      name: "years",
      title: "Years",
      description: "The newest year always goes first on the page, whatever the order here.",
      type: "array",
      of: [defineArrayMember({ type: "socialYear" })],
      validation: (rule) =>
        rule.custom((years) => {
          const all = ((years ?? []) as { year?: number }[]).map((y) => y.year);
          return new Set(all).size === all.length || "Two entries have the same year. Put all of its artists in one.";
        }),
    }),
    defineField({ name: "page", title: "Page heading", description: "In the intro, {acts} turns into the number of artists and {since} into the first year.", type: "pageText" }),
    defineField({
      name: "next",
      title: "This year, at the end of the page",
      description: "Everything here is public, so no names before you announce them.",
      type: "object",
      options: { collapsible: true },
      fields: [
        defineField({ name: "title", title: "Heading", description: "Shows under the year. Leave it empty to hide this part.", type: "string" }),
        defineField({ name: "text", title: "Text", type: "text", rows: 3 }),
      ],
    }),
  ],
  preview: named("Socials page"),
});

export const socialNight = defineType({
  name: "socialNight",
  title: "Social Night 2027",
  type: "document",
  description: "The home page doesn't show this section for now.",
  fields: [
    defineField({
      name: "acts",
      title: "Artists",
      description: "An artist stays behind the mask until you fill in the name and publish.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "act",
          title: "Artist",
          fields: [
            defineField({ name: "slot", title: "Shown until announced", description: "e.g. Artist one, The DJ", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "name", title: "Name (this unmasks the poster)", type: "string" }),
            photo("photo", "Poster photo", "Portrait. Add it when you announce, not before: uploaded files can be found by anyone, even in a draft."),
          ],
          preview: {
            select: { slot: "slot", name: "name", media: "photo" },
            prepare: ({ slot, name, media }) => ({ title: name || slot, subtitle: name ? slot : "Still masked", media }),
          },
        }),
      ],
    }),
    sectionHeading("The intro here shows while everyone is masked."),
    defineField({ name: "subAnnounced", title: "Intro once the first name is out", type: "text", rows: 3 }),
    defineField({ name: "dateLabel", title: "Date on the posters", type: "string", validation: (rule) => rule.required() }),
    stringList("teases", "Peel-the-tape replies", "What people get when they try to peel the tape. They take turns."),
  ],
  preview: named("Social Night"),
});

const eventList = (name: string, title: string) =>
  defineField({ name, title, description: "Drag to reorder.", type: "array", of: [defineArrayMember({ type: "festEvent" })] });

export const events = defineType({
  name: "events",
  title: "Events",
  type: "document",
  fields: [eventList("pre", "Pre events"), eventList("onDate", "On-date events"), sectionHeading("In the intro, {pre} and {events} turn into the number of events.")],
  preview: named("Events"),
});

export const beatPad = defineType({
  name: "beatPad",
  title: "Beat pad text",
  type: "document",
  fields: [sectionHeading("In the intro, {hits} turns into the number of hits it takes.")],
  preview: named("Beat pad text"),
});

export const rewind = defineType({
  name: "rewind",
  title: "Last year & partners",
  type: "document",
  fields: [
    sectionHeading(),
    defineField({
      name: "film",
      title: "Big photo or aftermovie",
      type: "object",
      fields: [
        defineField({ name: "href", title: "Video link", description: "YouTube link. Leave it empty to show just the photo, with no play button.", type: "url" }),
        defineField({ name: "caption", title: "Caption", description: "Only shown with a video link.", type: "string" }),
        photo("poster", "Photo", "Landscape."),
      ],
    }),
    defineField({ name: "frames", title: "Two photos beside it", type: "array", of: [defineArrayMember({ type: "captionedPhoto" })], options: { layout: "grid" }, validation: (rule) => rule.max(2) }),
    defineField({ name: "strip", title: "Four photos below it", type: "array", of: [defineArrayMember({ type: "captionedPhoto" })], options: { layout: "grid" }, validation: (rule) => rule.max(4) }),
    defineField({
      name: "invite",
      title: "Sponsor invitation",
      description: "The yellow flyer asking for sponsors. While a list here is empty, the site shows the one from the 2027 brochure saved in its code; anything added replaces that whole list.",
      type: "object",
      fields: [
        defineField({ name: "contact", title: "Where sponsors should write", description: "An email, a phone number or a link. While it's empty, the button opens the fest's Instagram.", type: "string" }),
        sectionHeading(),
        defineField({
          name: "figures",
          title: "Reach figures",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "figure",
              title: "Figure",
              fields: [defineField({ name: "value", title: "Number", description: "e.g. 20K+", type: "string" }), defineField({ name: "label", title: "What it counts", type: "string" })],
              preview: { select: { title: "value", subtitle: "label" } },
            }),
          ],
        }),
        stringList("everyone", "What every sponsor gets"),
        defineField({
          name: "levels",
          title: "Sponsor levels",
          description: "Biggest first: the names get smaller down the list.",
          type: "array",
          of: [
            defineArrayMember({
              type: "object",
              name: "sponsorLevel",
              title: "Level",
              fields: [
                defineField({ name: "title", title: "Name", description: "e.g. Title sponsor", type: "string", validation: (rule) => rule.required() }),
                defineField({ name: "price", title: "Price in rupees", description: "Just the number, e.g. 500000. Leave it empty to show \"Ask us\".", type: "number", validation: (rule) => rule.positive() }),
                sponsorSpots("options", "Separate spots", "Only for a level sold in parts, like the gates. Their prices replace the one above."),
                stringList("perks", "What they get", "On top of what every sponsor gets."),
              ],
              preview: { select: { title: "title", subtitle: "price" } },
            }),
          ],
        }),
        defineField({
          name: "categories",
          title: "Partner categories",
          description: "The tear-off strips at the bottom of the flyer.",
          type: "object",
          fields: [defineField({ name: "title", title: "Heading", type: "string" }), defineField({ name: "sub", title: "Line beside it", type: "string" }), sponsorSpots("items", "Categories")],
        }),
      ],
    }),
    defineField({
      name: "partners",
      title: "Partners",
      description: "This year's sponsors, shown above the flyer once they have a name or logo. Use the same name as on the flyer (Title sponsor, Main gate, Food partner) and that spot leaves the flyer.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "partner",
          title: "Partner",
          fields: [
            defineField({ name: "tier", title: "Kind of partner", description: "e.g. Title sponsor. For an event, name the event: Quiz sponsor.", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "name", title: "Name", type: "string" }),
            defineField({ name: "logo", title: "Logo", description: "PNG with a see-through background, light enough for a dark page. Sanity doesn't take SVG files on this plan.", type: "image" }),
            defineField({ name: "href", title: "Website", type: "url" }),
          ],
          preview: { select: { title: "name", subtitle: "tier", media: "logo" }, prepare: ({ title, subtitle, media }) => ({ title: title || "Not shown yet: add a name or logo", subtitle, media }) },
        }),
      ],
    }),
    defineField({
      name: "pastSponsors",
      title: "Legacy (past sponsors)",
      description: "Logos of sponsors from earlier years, in the two sliding rows. While this is empty, the site shows the list saved in its code; anything added here replaces that whole list.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "pastSponsor",
          title: "Past sponsor",
          fields: [
            defineField({ name: "name", title: "Name", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "logo", title: "Logo", description: "PNG or JPG. It sits on a white tile. Sanity doesn't take SVG files on this plan.", type: "image", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "name", media: "logo" } },
        }),
      ],
    }),
  ],
  preview: named("Last year & partners"),
});

export const visit = defineType({
  name: "visit",
  title: "Visit & FAQ",
  type: "document",
  fields: [
    defineField({
      name: "faqs",
      title: "Questions",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "faq",
          title: "Question",
          fields: [
            defineField({ name: "question", title: "Question", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "answer", title: "Answer", type: "text", rows: 4, validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "question", subtitle: "answer" } },
        }),
      ],
    }),
    defineField({ name: "note", title: "Small print under the questions", type: "string" }),
    defineField({
      name: "reach",
      title: "Getting here",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "reachItem",
          title: "Row",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "value", title: "Value", type: "string", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "label", subtitle: "value" } },
        }),
      ],
    }),
    sectionHeading("The address is under Fest details."),
  ],
  preview: named("Visit & FAQ"),
});

export const committee = defineType({
  name: "committee",
  title: "Committee",
  type: "document",
  description: "Everything here is public, so leave out roll numbers and phone numbers, and only add profiles people are happy to share.",
  fields: [
    defineField({ name: "chiefs", title: "Chief coordinators", type: "post", options: { collapsible: true } }),
    defineField({ name: "secretaries", title: "Social secretaries", type: "post", options: { collapsible: true } }),
    defineField({ name: "teams", title: "Teams", description: "In the official order. Drag to reorder.", type: "array", of: [defineArrayMember({ type: "post" })] }),
    defineField({ name: "page", title: "Page heading", type: "pageText" }),
    defineField({ name: "teamsText", title: "Teams heading", description: "In the intro, {posts} turns into the number of teams.", type: "sectionText" }),
  ],
  preview: named("Committee"),
});

export const galleryPage = defineType({
  name: "galleryPage",
  title: "Gallery page text",
  type: "document",
  fields: [defineField({ name: "page", title: "Page heading", description: "In the intro, {photos} turns into the number of photos.", type: "pageText" })],
  preview: named("Gallery page text"),
});

export const galleryYear = defineType({
  name: "galleryYear",
  title: "Gallery year",
  type: "document",
  fields: [
    defineField({ name: "year", title: "Year", description: "The newest year goes first and gets the big treatment.", type: "number", validation: (rule) => rule.required().integer().min(2000) }),
    defineField({ name: "label", title: "Short line", description: "e.g. Last year, day by day", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "credit", title: "Photo credit", description: "e.g. Photos: Palash Halder Photography", type: "string" }),
    defineField({
      name: "groups",
      title: "Photos",
      description: "One group is fine. Add a group per day if you want a yellow tile for each.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "photoGroup",
          title: "Group",
          fields: [
            defineField({ name: "day", title: "Day", description: "Leave empty if the year isn't split by day.", type: "number" }),
            defineField({ name: "label", title: "Label", description: "e.g. On the ramp", type: "string" }),
            defineField({
              name: "photos",
              title: "Photos",
              description: "Drop in as many files as you like at once, then open each one to add a caption.",
              type: "array",
              of: [defineArrayMember({ type: "galleryPhoto" })],
              options: { layout: "grid" },
            }),
          ],
          preview: {
            select: { day: "day", label: "label", photos: "photos", media: "photos.0" },
            prepare: ({ day, label, photos, media }) => ({
              title: [day && `Day ${day}`, label].filter(Boolean).join(" · ") || "Photos",
              subtitle: `${Object.keys(photos ?? {}).length} photos`,
              media,
            }),
          },
        }),
      ],
    }),
  ],
  orderings: [{ title: "Newest first", name: "yearDesc", by: [{ field: "year", direction: "desc" }] }],
  preview: { select: { year: "year", subtitle: "label", media: "groups.0.photos.0" }, prepare: ({ year, subtitle, media }) => ({ title: `JECLAT ${year ?? ""}`, subtitle, media }) },
});
