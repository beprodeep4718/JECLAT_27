import type { GalleryYear } from "@/data/types";

const inr = new Intl.NumberFormat("en-IN");

/** ₹ with Indian digit grouping: 320000 → "₹3,20,000" */
export const rupees = (n: number) => `₹${inr.format(n)}`;

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Swaps {tokens} for values: fill("{pre} pre events", { pre: 3 }) → "3 pre events". Unknown tokens stay as typed. */
export const fill = (text: string | undefined, values: Record<string, number>) => text?.replace(/\{(\w+)\}/g, (token, key: string) => String(values[key] ?? token));

/** Photos in one gallery year, or in all of them */
export const countPhotos = (...years: GalleryYear[]) => years.reduce((n, y) => n + y.groups.reduce((m, g) => m + g.photos.length, 0), 0);
