"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HITS_TO_BREAK, pads, type Pad } from "@/data/pads";
import type { SectionText } from "@/data/types";
import { fill } from "@/lib/format";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useBeat } from "@/components/providers/BeatProvider";
import { SectionHead } from "@/components/ui/SectionHead";
import { ShardMask } from "@/components/ui/ShardMask";
import styles from "./BeatPad.module.css";

/** Seconds of silence before the mask starts closing up, and how many hits it heals per second */
const PATIENCE = 1.6;
const HEAL = 3;

/**
 * A playable drum machine. Each hit cracks the mask a little more, silence heals it,
 * and HITS_TO_BREAK hits bring it down. Pads answer to touch, mouse and the keyboard.
 */
export function BeatPad({ text, quote }: { text: SectionText; quote: string }) {
  // what's behind the mask: the last sentence of the theme
  const reveal = quote.trim().split(". ").at(-1)!;
  const ref = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const force = useRef({ hits: 0, last: 0, broken: false });
  const [count, setCount] = useState(0);
  const [broken, setBroken] = useState(false);
  const { isOn, toggle, strike, wake } = useBeat();

  const show = useCallback(() => {
    const { hits } = force.current;
    stageRef.current?.style.setProperty("--hit", (hits / HITS_TO_BREAK).toFixed(3));
    setCount(Math.floor(hits + 0.001));
  }, []);

  const play = useCallback(
    (pad: Pad) => {
      strike(pad.id);
      const el = ref.current?.querySelector(`[data-pad="${pad.id}"]`);
      if (el) gsap.fromTo(el, { "--lit": 1 }, { "--lit": 0, duration: 0.45, ease: "power2.out", overwrite: true });

      const f = force.current;
      if (f.broken) return;
      f.hits = Math.min(HITS_TO_BREAK, f.hits + 1);
      f.last = gsap.ticker.time;
      show();
      if (f.hits === HITS_TO_BREAK) {
        f.broken = true;
        setBroken(true);
      } else if (!prefersReducedMotion() && stageRef.current) {
        const mask = stageRef.current.querySelector("[data-shard-mask]");
        gsap.fromTo(mask, { rotate: gsap.utils.random(-4, 4), scale: 1.05 }, { rotate: 0, scale: 1, duration: 0.5, ease: "elastic.out(1, 0.4)", overwrite: true });
      }
    },
    [show, strike],
  );

  const reset = () => {
    force.current = { hits: 0, last: 0, broken: false };
    setBroken(false);
    show();
  };

  // stop playing and the mask closes back up
  useEffect(() => {
    const tick = (time: number, deltaMs: number) => {
      const f = force.current;
      if (f.broken || !f.hits || time - f.last < PATIENCE) return;
      f.hits = Math.max(0, f.hits - (Math.min(50, deltaMs) / 1000) * HEAL);
      show();
    };
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [show]);

  // the keyboard only plays while the machine is on screen
  useEffect(() => {
    let onScreen = false;
    const seen = new IntersectionObserver(([e]) => (onScreen = e.isIntersecting), { threshold: 0.5 });
    if (stageRef.current) seen.observe(stageRef.current);
    const onKey = (e: KeyboardEvent) => {
      if (!onScreen || e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement | null)?.closest?.("input, textarea, select, [contenteditable]")) return;
      const pad = pads.find((p) => p.key === e.key.toLowerCase());
      if (pad) play(pad);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      seen.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [play]);

  return (
    <section className="band band-paper" id="pads" ref={ref}>
      <div className="wrap">
        <SectionHead {...text} sub={fill(text.sub, { hits: HITS_TO_BREAK })} />
        <div className={styles.machine}>
          <div className={styles.stage} ref={stageRef} data-broken={broken}>
            <p className={styles.reveal} aria-hidden="true">
              {reveal}
            </p>
            <ShardMask className={styles.mask} />
          </div>

          <div className={styles.deck}>
            <div className={styles.meter} aria-hidden="true">
              <span className={styles.leds}>
                {Array.from({ length: HITS_TO_BREAK }, (_, i) => (
                  <i key={i} data-on={i < count} />
                ))}
              </span>
              <span className={styles.count}>{broken ? "Mask off" : `${String(count).padStart(2, "0")} / ${HITS_TO_BREAK}`}</span>
            </div>
            <div className={styles.pads} role="group" aria-label="Drum pads">
              {pads.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={styles.pad}
                  data-pad={p.id}
                  aria-keyshortcuts={p.key}
                  onPointerDown={(e) => e.button === 0 && play(p)}
                  // detail is 0 when Enter or Space pressed it; a touch only unlocks sound once the finger lifts
                  onClick={(e) => (e.detail === 0 ? play(p) : wake())}
                >
                  <kbd aria-hidden="true">{p.key}</kbd>
                  <span>{p.label}</span>
                </button>
              ))}
            </div>
            <div className={styles.controls}>
              <button type="button" className="btn btn-haldi" onClick={toggle}>
                {isOn ? "Stop the beat" : "Add the fest beat"}
              </button>
              <button type="button" className="btn btn-ghost" onClick={reset}>
                Put the mask back
              </button>
            </div>
          </div>
        </div>
        <p className="sr-only" role="status">
          {broken ? `The mask is off. ${reveal}` : ""}
        </p>
      </div>
    </section>
  );
}
