import { defineArrayMember, defineField, defineType, type StringRule } from "sanity";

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
    defineField({ name: "tag", title: "Bangla scrawl", type: "string" }),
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
  fields: [
    defineField({ name: "name", title: "Name", type: "string", ...required }),
    // not shown any more; kept so people imported with one don't get an "unknown field" warning
    defineField({ name: "dept", title: "Department", type: "string", hidden: true }),
    photo("photo", "Photo", "Portrait works best. Until there is one, the card shows the first letter of the name."),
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
