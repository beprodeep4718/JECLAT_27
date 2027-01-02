import type { CSSProperties } from "react";
import tall from "@/assets/mask-poster-tall.webp";
import wide from "@/assets/mask-poster-wide.webp";
import styles from "./MaskIntro.module.css";

/*
 * Where the poster tears, as a share of its width. `order` is who goes first: an earlier strip lies on top of its
 * neighbours, so their white torn edge stays hidden until it's gone. `dir` -1 is pulled from the bottom up.
 */
const STRIPS = [
  { from: 0, to: 0.27, order: 2, dir: 1, at: 0.82, lasts: 0.95 },
  { from: 0.27, to: 0.39, order: 4, dir: 1, at: 1.28, lasts: 0.85 },
  { from: 0.39, to: 0.62, order: 1, dir: 1, at: 0.45, lasts: 1.1 },
  { from: 0.62, to: 0.71, order: 5, dir: 1, at: 1.5, lasts: 0.8 },
  { from: 0.71, to: 1, order: 3, dir: -1, at: 1.0, lasts: 0.95 },
];
/** How far each strip's box reaches past its cuts, so a ragged edge has room. In vmin, like every number below. */
const PAD = 12;
const ROWS = 46;

/** The same numbers on every render, so the page stays static. */
function random(seed: number) {
  let s = seed;
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** One tear from top to bottom: where the paper parts, then how much print and how much white is left beside it. */
function tear(seed: number) {
  const r = random(seed);
  const slant = (r() - 0.5) * 9;
  let drift = 0;
  let fibre = 0;
  return Array.from({ length: ROWS + 1 }, (_, i) => {
    drift = drift * 0.88 + (r() - 0.5) * 1.7;
    fibre = fibre * 0.78 + (r() - 0.5) * 1.1;
    const cut = slant * (i / ROWS - 0.5) + drift + (r() - 0.5) * 0.5;
    const print = 0.35 + r() * 0.35;
    return { cut, print, white: print + 0.3 + Math.abs(fibre) * 1.5 + r() * 0.35 };
  });
}
const TEARS = STRIPS.slice(1).map((_, i) => tear(41 + i * 97));

/**
 * A strip's outline. `layer` is how far it runs under a neighbour that is torn off before it. Where the strip itself
 * lies on top, the print runs a touch past the paper, or a hairline of white would show before anything tears.
 */
function outline(i: number, layer: "print" | "white") {
  const strip = STRIPS[i];
  const n = (v: number) => Number(v.toFixed(1));
  const r = random(700 + i);
  const side = (at: number, other: number) => {
    const out = other < i ? -1 : 1;
    const over = layer === "print" ? 0.8 : 0;
    return TEARS[at]?.map((t) => t.cut + out * (STRIPS[other].order < strip.order ? t[layer] : over)) ?? Array(ROWS + 1).fill(0);
  };
  const y = (row: number) => `${n((row / ROWS) * 100)}%`;
  const end = (at: string) => [20, 35, 48, 62, 80].map((x) => `${x + n(r() * 6)}% ${at === "top" ? `${n(r() * 2.6)}vmin` : `calc(100% - ${n(r() * 2.6)}vmin)`}`);
  const left = side(i - 1, i - 1).map((x, row) => `${n(PAD + x)}vmin ${y(row)}`);
  const right = side(i, i + 1).map((x, row) => `calc(100% - ${n(PAD - x)}vmin) ${y(row)}`);
  return `polygon(${[...end("top"), ...right, ...end("bottom").reverse(), ...left.reverse()].join(",")})`;
}

const PARTS = STRIPS.map(({ from, to, order, dir, at, lasts }, i) => ({
  up: dir < 0,
  style: {
    "--from": from,
    "--to": to,
    "--dir": dir,
    "--at": `${at}s`,
    "--lasts": `${lasts}s`,
    "--print": outline(i, "print"),
    "--white": outline(i, "white"),
    zIndex: STRIPS.length - order,
  } as CSSProperties,
}));

/**
 * Plays as a page opens: a street poster of the mask covers the screen and gets torn off in strips, each one
 * folding over to show its white back. CSS only, so it starts with the first paint and always ends, script or
 * not. It never catches clicks, and with reduced motion it isn't shown at all.
 */
export function MaskIntro() {
  return (
    <div className={styles.intro} style={{ "--wide": `url(${wide.src})`, "--tall": `url(${tall.src})` } as CSSProperties} aria-hidden="true">
      {/* the same split as the media query in the stylesheet, so only one of the two is fetched */}
      <link rel="preload" as="image" href={wide.src} media="(min-aspect-ratio: 4/5)" fetchPriority="high" />
      <link rel="preload" as="image" href={tall.src} media="not all and (min-aspect-ratio: 4/5)" fetchPriority="high" />
      <div className={styles.sheet}>
        {PARTS.map((p, i) => (
          <div key={i} className={`${styles.strip} ${p.up ? styles.up : ""}`} style={p.style}>
            <div className={styles.front}>
              <div className={styles.print} />
              <div className={styles.shadow} />
            </div>
            <div className={styles.back}>
              <div className={styles.fold} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
