import { defineArrayMember, defineField, defineType, type StringRule } from "sanity";
import { PROFILE_SITES, PROFILES, profileUrl } from "../../lib/profiles";

/** A photo whose crop and focus point are set in the admin */
export const photo = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: "image", options: { hotspot: true } });

export const stringList = (name: string, title: string, description?: string) =>
  defineField({ name, title, description, type: "array", of: [defineArrayMember({ type: "string" })] });

const required = { validation: (rule: StringRule) => rule.required() };

const caption = defineField({ name: "caption", title: "Caption", type: "string" });
const alt = defineField({
  name: "alt",
  title: "What's in the photo",
  description: "One plain sentence. Screen readers and Google use it.",
  type: "string",
  validation: (rule) => rule.required().warning("Worth adding: people who can't see the photo rely on this."),
});

export const sectionText = defineType({
  name: "sectionText",
  title: "Heading",
  type: "object",
  options: { collapsible: true },
  fields: [
    defineField({ name: "eyebrow", title: "Small label above", type: "string", ...required }),
    defineField({ name: "title", title: "Heading", type: "string", ...required }),
    defineField({ name: "sub", title: "Intro", type: "text", rows: 3 }),
    defineField({ name: "note", title: "Badge beside the heading", description: "e.g. Timings to be announced. Leave empty to hide it.", type: "string" }),
  ],
});

export const pageText = defineType({
  name: "pageText",
  title: "Page heading",
  type: "object",
  options: { collapsible: true },
  fields: [
    defineField({ name: "eyebrow", title: "Small label above", type: "string", ...required }),
    defineField({ name: "line1", title: "Heading, first line", type: "string", ...required }),
    defineField({ name: "line2", title: "Heading, second line", type: "string", ...required }),
    // the Socials page has a record in that spot
    defineField({ name: "tag", title: "Bangla scrawl", type: "string", hidden: ({ document }) => document?._type === "socials" }),
    defineField({ name: "intro", title: "Intro", type: "text", rows: 3 }),
  ],
});

export const captionedPhoto = defineType({
  name: "captionedPhoto",
  title: "Photo",
  type: "image",
  options: { hotspot: true },
  fields: [caption, alt],
});

export const galleryPhoto = defineType({
  name: "galleryPhoto",
  title: "Photo",
  type: "image",
  options: { hotspot: true },
  fields: [
    caption,
    alt,
    defineField({
      name: "cover",
      title: "Use as the year's big opening photo",
      description: "Tick this on one landscape photo per year, or none.",
      type: "boolean",
    }),
  ],
});

export const person = defineType({
  name: "person",
  title: "Person",
  type: "object",
  fieldsets: [{ name: "profiles", title: "Social profiles", description: "All optional. Only the ones you fill in show on the card. Type the handle or paste the link." }],
  fields: [
    defineField({ name: "name", title: "Name", type: "string", ...required }),
    // not shown any more; kept so people imported with one don't get an "unknown field" warning
    defineField({ name: "dept", title: "Department", type: "string", hidden: true }),
    photo("photo", "Photo", "Portrait works best. Until there is one, the card shows the first letter of the name."),
    ...PROFILE_SITES.map((site) =>
      defineField({
        name: site,
        title: PROFILES[site].name,
        type: "string",
        fieldset: "profiles",
        validation: (rule) => rule.custom((typed) => !typed?.trim() || Boolean(profileUrl(site, typed)) || `Type only the handle, or paste the full ${PROFILES[site].name} link.`),
      }),
    ),
  ],
  preview: { select: { title: "name", media: "photo" } },
});

export const post = defineType({
  name: "post",
  title: "Team",
  type: "object",
  fields: [
    defineField({ name: "title", title: "Team name", type: "string", ...required }),
    defineField({ name: "role", title: "One person's title", description: "Only for the two top posts, e.g. Chief Coordinator.", type: "string" }),
    defineField({ name: "people", title: "People", description: "Drag to reorder.", type: "array", of: [defineArrayMember({ type: "person" })] }),
  ],
  preview: {
    select: { title: "title", people: "people" },
    prepare: ({ title, people }) => ({ title, subtitle: `${Object.keys(people ?? {}).length} people` }),
  },
});

export const pastAct = defineType({
  name: "pastAct",
  title: "Artist or band",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", ...required }),
    defineField({ name: "genre", title: "Label on the tape", description: "e.g. Singer, Bangla rock, EDM", type: "string" }),
    defineField({ name: "full", title: "Small line under the name", description: "Optional, e.g. The Radical Array Project", type: "string" }),
    defineField({
      name: "photo",
      title: "Photo",
      description: "Landscape works best. Without one, the name gets a yellow poster with the mask on a record.",
      type: "image",
      options: { hotspot: true },
      fields: [alt],
    }),
  ],
  preview: { select: { title: "name", subtitle: "genre", media: "photo" } },
});

export const socialYear = defineType({
  name: "socialYear",
  title: "Year",
  type: "object",
  fields: [
    defineField({ name: "year", title: "Year", type: "number", validation: (rule) => rule.required().integer().min(2000) }),
    defineField({ name: "acts", title: "Artists", description: "Drag to reorder.", type: "array", of: [defineArrayMember({ type: "pastAct" })], validation: (rule) => rule.required().min(1) }),
  ],
  preview: {
    select: { year: "year", a: "acts.0.name", b: "acts.1.name", c: "acts.2.name", media: "acts.0.photo" },
    prepare: ({ year, a, b, c, media }) => ({ title: String(year ?? "New year"), subtitle: [a, b, c].filter(Boolean).join(", "), media }),
  },
});

export const festEvent = defineType({
  name: "festEvent",
  title: "Event",
  type: "object",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", ...required }),
    defineField({ name: "when", title: "Day and time", description: "e.g. Tue 13 Apr · 14:00. Leave empty until it's fixed.", type: "string" }),
    defineField({ name: "registerUrl", title: "Registration link", description: "The Register button shows once this is filled in.", type: "url" }),
    defineField({ name: "night", title: "Evening show", description: "Gives it the crimson card.", type: "boolean" }),
    photo("photo", "Photo", "Shown behind the name. Optional."),
  ],
  preview: { select: { title: "name", subtitle: "when", media: "photo" } },
});
