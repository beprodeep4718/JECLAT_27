"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { SiteContent } from "@/data/types";
import { fill, pad2 } from "@/lib/format";
import { gsap, useGSAP } from "@/lib/gsap";
import { SectionHead } from "@/components/ui/SectionHead";
import styles from "./Events.module.css";

type Props = SiteContent["events"] & { dateRange: string };

/** Event rail, two rows deep: pinned + scrubbed sideways on wide screens, a swipe carousel on phones. */
export function Events({ text, pre, onDate, dateRange }: Props) {
  const groups = [
    { title: "Pre events", note: "Before the fest opens", events: pre },
    { title: "On date", note: dateRange, events: onDate },
  ].filter((g) => g.events.length);
  const total = pre.length + onDate.length;

  const ref = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(1);

  const progress = (p: number) => {
    if (barRef.current) barRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
    setCurrent(Math.min(total, Math.floor(p * (total - 1) + 1.0001)));
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const rail = railRef.current!;
        const dist = () => Math.max(0, rail.scrollWidth - document.documentElement.clientWidth);
        gsap.to(rail, {
          x: () => -dist(),
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top top",
            end: () => `+=${dist()}`,
            pin: pinRef.current,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => progress(self.progress),
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section className={`band band-night ${styles.events}`} id="events" ref={ref}>
      <div className={styles.pin} ref={pinRef}>
        <div className="wrap">
          <SectionHead
            {...text}
            sub={fill(text.sub, { pre: pre.length, events: onDate.length })}
          />
        </div>

        <div
          className={styles.railWrap}
          onScroll={(e) => {
            const el = e.currentTarget;
            const w = el.scrollWidth - el.clientWidth;
            if (w > 0) progress(el.scrollLeft / w);
          }}
        >
          <div className={styles.rail} ref={railRef}>
            {groups.map((g) => (
              <div key={g.title} className={styles.group}>
                <div className={styles.tile}>
                  <span className={styles.count} aria-hidden="true">
                    {g.events.length}
                  </span>
                  <h3>{g.title}</h3>
                  <p>{g.note}</p>
                </div>
                <ol className={styles.list}>
                  {g.events.map((e, i) => (
                    <li key={e.slug} className={`${styles.card} ${e.night ? styles.night : ""} ${e.photo ? styles.hasPhoto : ""}`} data-glyph={e.name[0]}>
                      {e.photo && <Image className={styles.photo} src={e.photo} alt="" fill sizes="(max-width: 899px) 230px, 260px" />}
                      <span className={styles.num} aria-hidden="true">
                        {pad2(i + 1)}
                      </span>
                      <h4>{e.name}</h4>
                      {e.when && <p>{e.when}</p>}
                      {e.registerUrl && (
                        <a href={e.registerUrl} aria-label={`Register for ${e.name}`}>
                          Register <span className="arr">→</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap">
          <div className={styles.progress} aria-hidden="true">
            <span ref={barRef} />
          </div>
          <div className={styles.hint}>
            <span className="mono">Keep scrolling</span>
            <span className="mono">
              {pad2(current)} / {pad2(total)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
