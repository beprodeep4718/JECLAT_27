import type { PastAct, SocialYear } from "@/data/types";

/*
  Works out the page from whatever years and acts are in the content, so a new year needs no
  design work. Sizes are in vw of a 1440px page: 92 inside the gutters, 2.4 between posters.
*/
const INNER = 92;
const GAP = 2.4;

export type Band = "blood" | "night" | "paper";
export type Slot = { col?: string; row?: string; width: number };
export type YearLayout = { cols: string; height: number; slots: Slot[]; right: boolean };

/** Blood opens and closes the page; in between the bands change every two years. */
export const bandOf = (i: number, total: number, closing: boolean): Band =>
  i === 0 || (closing && i > 1 && i === total - 1) ? "blood" : (i - 1) % 4 < 2 ? "night" : "paper";

const ratio = ({ photo }: PastAct) => (photo ? photo.w / photo.h : 1);

/** Tall enough for the photos without cropping much, but never taller than a screen. */
const rowHeight = (acts: PastAct[], slots: Slot[], max = 37) =>
  Math.min(max, Math.max(24, ...acts.map((a, i) => (a.photo ? slots[i].width / ratio(a) : slots[i].width > 40 ? 31 : 24))));

function yearLayout(acts: PastAct[], stacked: boolean): YearLayout {
  const n = acts.length;
  if (n === 1) return { cols: "1fr", height: rowHeight(acts, [{ width: INNER }], 46), slots: [{ width: INNER }], right: false };

  if (n === 3 && stacked) {
    // one big poster, two smaller ones on top of each other beside it
    const wide = ((INNER - GAP) * 8) / 13;
    const narrow = INNER - GAP - wide;
    return { cols: "8fr 5fr", height: 18.5, slots: [{ row: "span 2", width: wide }, { width: narrow }, { width: narrow }], right: true };
  }

  if (n === 2) {
    // the wider photo gets the wider poster
    const lean = ratio(acts[0]) / ratio(acts[1]);
    const [a, b] = lean > 1.2 ? [8, 5] : lean < 1 / 1.2 ? [5, 8] : [1, 1];
    const slots = [a, b].map((part) => ({ width: ((INNER - GAP) * part) / (a + b) }));
    return { cols: `${a}fr ${b}fr`, height: rowHeight(acts, slots), slots, right: a > b };
  }

  // rows of three, with rows of two first when it doesn't divide
  const halves = [0, 4, 2][n % 3];
  const slots = acts.map((_, i) => (i < halves ? { col: "span 3", width: (INNER - GAP) / 2 } : { col: "span 2", width: (INNER - 2 * GAP) / 3 }));
  return { cols: "repeat(6, minmax(0, 1fr))", height: rowHeight(acts, slots), slots, right: false };
}

/** Years with three acts take turns between the stacked layout and three in a row. */
export function layoutYears(years: SocialYear[]): YearLayout[] {
  let threes = 0;
  return years.map(({ acts }) => yearLayout(acts, acts.length === 3 && threes++ % 2 === 0));
}
