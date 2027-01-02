"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import type { SiteContent } from "@/data/types";
import { useBeat } from "@/components/providers/BeatProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import { SectionHead } from "@/components/ui/SectionHead";
import { ShardMask } from "@/components/ui/ShardMask";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { scramble } from "@/lib/scramble";
import styles from "./Pressing.module.css";

/** A clock nobody has set yet */
const UNSET = "--:--";

/* The record is drawn on a 1000 x 1000 board with its centre at 500, 500 */
const OUTER = 476;
const LABEL = 176;
/** The tonearm hangs from a pivot straight above the centre */
const PIVOT = 530;
const ARM = 470;
const PARKED = 66;

/** Degrees the arm swings out from straight down to put the needle on radius r */
const swing = (r: number) => Number(((Math.acos((PIVOT ** 2 + ARM ** 2 - r ** 2) / (2 * PIVOT * ARM)) * 180) / Math.PI).toFixed(2));

/** "13–17 Apr" → 13, 14, 15, 16, 17 with "Apr". Anything it can't read stays one ring. */
function daysOf(dateLabel: string) {
  const [, from, to, month] = dateLabel.match(/(\d{1,2})(?:\s*[-–]\s*(\d{1,2}))?\s*([A-Za-z]*)/) ?? [];
  const first = Number(from);
  const last = Number(to ?? from);
  if (!first || last < first) return [{ day: "?", label: dateLabel }];
  return Array.from({ length: last - first + 1 }, (_, i) => ({ day: String(first + i), label: `${first + i} ${month}`.trim() }));
}

/**
 * The schedule before there are any times: a record with one ring per day. What's printed in the
 * grooves goes round and round instead of settling, and the needle drops on the verse you pick.
 * Verses.tsx swaps this for the timetable once a row has a real time.
 */
export function Pressing({ text, verses }: SiteContent["schedule"]) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const deckRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const clockRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { level } = useBeat();
  const { velocity } = useSmoothScroll();

  const days = verses.flatMap((v, verse) => daysOf(v.dateLabel).map((d) => ({ ...d, verse, chapter: v.chapter })));
  const band = (OUTER - LABEL) / days.length;
  const radius = (i: number) => Number((OUTER - band * (i + 0.5)).toFixed(2));
  const size = Math.min(29, band * 0.66);

  const mine = days.flatMap((d, i) => (d.verse === active ? [i] : []));
  const needle = radius((mine[0] + mine[mine.length - 1]) / 2);
  // whole on the first verse, cracked in between, burst open on the last
  const progress = verses.length > 1 ? active / (verses.length - 1) : 0;

  // The needle drops, and the record turns, only while it's on screen. Scrolling drags it along
  // (backwards too) and the beat pushes it.
  useEffect(() => {
    const deck = deckRef.current;
    const disc = discRef.current;
    if (!deck || !disc) return;
    const still = prefersReducedMotion();
    let angle = 0;
    const turn = (_: number, deltaMs: number) => {
      const dt = Math.min(0.05, deltaMs / 1000);
      angle = (angle + dt * (11 + level.current * 46) + velocity() * 0.07) % 360;
      disc.style.transform = `rotate(${angle.toFixed(3)}deg)`;
    };
    const seen = new IntersectionObserver(
      ([e]) => {
        gsap.ticker.remove(turn);
        if (!e.isIntersecting) return;
        if (!still) gsap.ticker.add(turn);
        setPlaying(true);
      },
      { threshold: 0.2 },
    );
    seen.observe(deck);
    return () => {
      seen.disconnect();
      gsap.ticker.remove(turn);
    };
  }, [level, velocity]);

  // Every time the needle moves, the clock looks for a time and doesn't find one
  useEffect(() => {
    if (!playing || !clockRef.current || prefersReducedMotion()) return;
    return scramble(clockRef.current, UNSET, 1100);
  }, [active, playing]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const n = (i + step + verses.length) % verses.length;
    setActive(n);
    tabRefs.current[n]?.focus();
  };

  return (
    <section className={`band band-paper ${styles.pressing}`} id="verses">
      <div className={`wrap ${styles.layout}`}>
        <div className={styles.head}>
          <SectionHead eyebrow={text.eyebrow} title={text.title} sub={text.sub} />
        </div>

        <div className={styles.deck} ref={deckRef}>
          <div className={styles.platter} aria-hidden="true">
            <div className={styles.disc} ref={discRef}>
              <svg viewBox="0 0 1000 1000">
                <circle className={styles.edge} cx="500" cy="500" r="496" />
                {days.map((d, i) => {
                  const r = radius(i);
                  const base = Number((r - size * 0.36).toFixed(2)); // the capitals stand on this circle, which centres them in the ring
                  const line = [d.label, d.chapter, "Timings coming soon"].filter(Boolean).join(" / ");
                  const round = 2 * Math.PI * r;
                  const times = Math.max(1, Math.floor(round / (line.length * size * 0.47 + size * 1.6)));
                  return (
                    <g key={`${d.label}-${i}`} className={styles.ring} data-on={d.verse === active} onClick={() => setActive(d.verse)}>
                      <circle cx="500" cy="500" r={r} strokeWidth={band - 5} />
                      <path id={`verse-ring-${i}`} d={`M${500 - base} 500a${base} ${base} 0 1 1 ${2 * base} 0a${base} ${base} 0 1 1 ${-2 * base} 0`} />
                      {Array.from({ length: times }, (_, n) => (
                        <text key={n} fontSize={size}>
                          <textPath href={`#verse-ring-${i}`} startOffset={`${((n / times) * 100).toFixed(2)}%`}>
                            {line}
                          </textPath>
                        </text>
                      ))}
                    </g>
                  );
                })}
                <circle className={styles.label} cx="500" cy="500" r={LABEL - 12} />
              </svg>
              <span className={styles.numeral}>{verses[active].numeral}</span>
              <div className={styles.mask} style={{ "--crack": 2.1 * progress ** 3 } as CSSProperties}>
                <ShardMask />
              </div>
            </div>
            <div className={styles.sheen} />

            <svg className={styles.fixed} viewBox="0 0 1000 1000">
              {/* a strip of cue tape across the grooves says which ring is which day */}
              <g className={styles.tape}>
                <path d={`M-14 480l8 7-8 7 8 7-8 7 8 7-8 7H${500 - LABEL + 4}V480z`} />
                {days.map((d, i) => (
                  <g key={`${d.label}-${i}`} data-on={d.verse === active}>
                    <rect x={500 - radius(i) - band / 2 + 2} y="480" width={band - 4} height="42" />
                    <text x={500 - radius(i)} y="501" fontSize={Math.min(22, band * 0.52)}>
                      {d.day}
                    </text>
                  </g>
                ))}
              </g>
              <g transform={`translate(500 ${500 - PIVOT})`}>
                <circle className={styles.base} r="52" />
                <g className={styles.arm} style={{ "--swing": `${playing ? swing(needle) : PARKED}deg` } as CSSProperties}>
                  <path className={styles.weight} d="M-25-118h50v56h-50z" />
                  <path className={styles.tubeEdge} d={`M0-66V${ARM - 84}`} />
                  <path className={styles.tube} d={`M0-66V${ARM - 84}`} />
                  <path className={styles.shell} d={`M-15 ${ARM - 96}h30l7 74-22 14-22-14z`} />
                  <path className={styles.lift} d={`M20 ${ARM - 50}l26 12`} />
                  <circle className={styles.tip} cy={ARM} r="7" />
                </g>
                <circle className={styles.cap} r="20" />
              </g>
            </svg>
          </div>

          <p className={styles.sticker}>
            <span className={styles.clock} ref={clockRef} aria-hidden="true">
              {UNSET}
            </span>
            {text.note && <b>{text.note}</b>}
          </p>
        </div>

        <div className={styles.sides}>
          <div className={styles.tabs} role="tablist" aria-label="Festival days" style={{ "--n": verses.length } as CSSProperties}>
            {verses.map((v, i) => (
              <button
                key={v.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`tab-${v.id}`}
                aria-selected={i === active}
                aria-controls={`side-${v.id}`}
                tabIndex={i === active ? 0 : -1}
                className={styles.tab}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onKey(e, i)}
              >
                <span className={styles.tabNumeral} aria-hidden="true">
                  {v.numeral}
                </span>
                <span className={styles.tabName}>{v.name}</span>
                <span className={styles.tabSub}>{[v.dateLabel, v.chapter].filter(Boolean).join(" · ")}</span>
              </button>
            ))}
          </div>

          {/* stacked in one cell, so switching never changes the page height under the pinned Events section */}
          <div className={styles.panels}>
            {verses.map((v, i) => (
              <div key={v.id} className={styles.panel} id={`side-${v.id}`} role="tabpanel" aria-labelledby={`tab-${v.id}`} data-on={i === active}>
                <p>{v.blurb}</p>
                <ol>
                  {v.tracks.map((t, n) => (
                    <li key={n}>
                      <span className={styles.pos}>
                        {v.side}
                        {n + 1}
                      </span>
                      <span className={styles.name}>{t.title}</span>
                      <span className={styles.unset}>
                        <span aria-hidden="true">{UNSET}</span>
                        <span className="sr-only">Time to be announced</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
