"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { SiteContent } from "@/data/types";
import { gsap, prefersReducedMotion, useGSAP } from "@/lib/gsap";
import { scramble } from "@/lib/scramble";
import { SectionHead } from "@/components/ui/SectionHead";
import { ShardMask } from "@/components/ui/ShardMask";
import styles from "./Lineup.module.css";

/**
 * Social Night while the artists are unannounced: a taped-over name that never gives itself up,
 * and one poster per act whose mask is whole, then cracked, then falling.
 * Give an act a name (in Sanity or data/lineup.ts) and its poster unmasks.
 */
export function Lineup({ text, subAnnounced, dateLabel, teases, acts }: SiteContent["socialNight"]) {
  const ref = useRef<HTMLElement>(null);
  const allMasked = acts.every((a) => !a.name);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 701px) and (prefers-reduced-motion: no-preference)", () => {
        // posters drift against each other as the band scrolls past
        gsap.utils.toArray<HTMLElement>(`.${styles.night}`).forEach((el, i) => {
          gsap.fromTo(
            el,
            { y: 20 + i * 28 },
            { y: -10 - i * 8, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
          );
        });
      });
    },
    { scope: ref },
  );

  return (
    <section className={`band band-blood ${styles.lineup}`} id="lineup" ref={ref}>
      <div className={`wrap ${styles.inner}`}>
        <SectionHead {...text} sub={allMasked ? text.sub : subAnnounced} />
        {allMasked && <SealedLineup teases={teases} />}
        <ol className={styles.nights}>
          {acts.map((a, i) => (
            <li key={a.id} className={styles.night} data-stage={i % 3}>
              <div className={styles.face}>
                {a.name ? (
                  <>
                    {a.photo && <Image className={styles.photo} src={a.photo} alt="" fill sizes="(max-width: 700px) 92vw, 31vw" />}
                    <p className={styles.act} data-over={Boolean(a.photo)}>
                      {a.name}
                    </p>
                  </>
                ) : (
                  <>
                    <span className={styles.who} aria-hidden="true">
                      ?
                    </span>
                    <ShardMask className={styles.mask} />
                    <span className={styles.tape}>Still masked</span>
                  </>
                )}
              </div>
              <div className={styles.cap}>
                <h3>{a.slot}</h3>
                <p>
                  {text.title} · {dateLabel}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Peel the tape and the name scrambles, but it only ever lands on a tease before the tape goes back up. */
function SealedLineup({ teases }: { teases: string[] }) {
  const textRef = useRef<HTMLSpanElement>(null);
  const [tries, setTries] = useState(0);
  const [open, setOpen] = useState(false);
  const reply = teases[Math.max(0, tries - 1) % teases.length];

  useEffect(() => {
    if (!open) return;
    const stop = textRef.current && !prefersReducedMotion() ? scramble(textRef.current, reply, 1100) : undefined;
    const close = setTimeout(() => setOpen(false), 2600);
    return () => {
      clearTimeout(close);
      stop?.();
    };
  }, [open, reply]);

  return (
    <>
      <button
        type="button"
        className={styles.sealed}
        data-open={open}
        aria-label="Try to unmask the lineup"
        onClick={() => {
          if (open) return;
          setTries((t) => t + 1);
          setOpen(true);
        }}
      >
        <span className={styles.secret} ref={textRef} aria-hidden="true">
          {reply}
        </span>
        <span className={styles.strip} aria-hidden="true">
          <b>Lineup under wraps</b>
          <span>Go on, try to peel it</span>
        </span>
      </button>
      <p className="sr-only" role="status">
        {open ? `${reply}. The lineup hasn't been announced.` : ""}
      </p>
    </>
  );
}
