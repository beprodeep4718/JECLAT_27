"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useBeat } from "@/components/providers/BeatProvider";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import type { PastSponsor } from "@/data/types";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import styles from "./Legacy.module.css";

/** px per second when nobody is scrolling */
const SPEED = 46;
/** One copy of a row has to be wider than the screen, or the loop shows a gap. */
const MIN_TILES = 15;

/**
 * Past sponsors in two rows that slide past each other. Each logo turns as if it sat on a drum, facing you as it
 * crosses the middle. The rows spin up when they come into view, follow the scroll like the ticker, push on the
 * beat, and hold still under a pointer. With reduced motion they are a plain wall of logos (see the CSS).
 */
export function Legacy({ sponsors }: { sponsors: PastSponsor[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const held = useRef(false);
  const [near, setNear] = useState(false);
  const { velocity } = useSmoothScroll();
  const { level } = useBeat();

  const half = Math.ceil(sponsors.length / 2);
  const rows = sponsors.length > 7 ? [sponsors.slice(0, half), sponsors.slice(half)] : [sponsors];

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const io = new IntersectionObserver(([e]) => setNear(e.isIntersecting), { rootMargin: "500px 0px" });
    io.observe(stage);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!near || !stage || prefersReducedMotion()) return;

    const tracks = [...stage.querySelectorAll("ul")].map((el, i) => ({ el, tiles: [...el.children] as HTMLElement[], dir: i % 2 ? 1 : -1, x: 0 }));
    let middle = 0;
    let width = 0;
    let pitch = 0;
    const measure = () => {
      const [a, b] = tracks[0].tiles;
      middle = stage.clientWidth / 2;
      width = a.offsetWidth;
      pitch = b.offsetLeft - a.offsetLeft;
    };
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    measure();

    let spin = 0;
    const entry = new IntersectionObserver(([e]) => e.isIntersecting && (spin = 1), { threshold: 0.3 });
    entry.observe(stage);

    let vel = 0;
    let go = 1;
    const tick = (_t: number, deltaMs: number) => {
      const dt = Math.min(0.05, deltaMs / 1000);
      const beat = level.current;
      vel += (velocity() - vel) * 0.2;
      go += ((held.current ? 0 : 1) - go) * Math.min(1, dt * 7);
      spin *= Math.exp(-dt * 2.2);
      const step = (SPEED * (1 + beat) + Math.abs(vel) * 36 + spin * 1500) * go * dt * (vel < -0.5 ? -1 : 1);

      for (const t of tracks) {
        const loop = (pitch * t.tiles.length) / 2;
        if (!loop) continue;
        t.x = (((t.x + step * t.dir) % loop) - loop) % loop;
        t.el.style.transform = `translate3d(${t.x.toFixed(2)}px,0,0)`;
        t.tiles.forEach((tile, i) => {
          const off = (t.x + i * pitch + width / 2 - middle) / middle; // -1 left edge, 0 middle, 1 right edge
          if (Math.abs(off) > 1.6) return;
          const turn = Math.max(-1, Math.min(1, off));
          const face = Math.cos((turn * Math.PI) / 2);
          tile.style.transform = `perspective(700px) rotateY(${(turn * 52).toFixed(2)}deg) scale(${(0.8 + face * (0.2 + beat * 0.05)).toFixed(3)})`;
          tile.style.opacity = (0.3 + face * 0.7).toFixed(3);
        });
      }
    };
    gsap.ticker.add(tick);
    return () => {
      gsap.ticker.remove(tick);
      ro.disconnect();
      entry.disconnect();
    };
  }, [near, velocity, level]);

  return (
    <div className={styles.legacy}>
      <div className="wrap">
        <p className="eyebrow">Past sponsors</p>
        <h3 className={styles.title}>Legacy</h3>
      </div>
      <div className={styles.stage} ref={stageRef} onPointerEnter={() => (held.current = true)} onPointerLeave={() => (held.current = false)}>
        {rows.map((row, r) => {
          const copies = Math.ceil(MIN_TILES / row.length);
          return (
            <ul className={styles.track} key={r}>
              {Array.from({ length: copies * 2 }, (_, c) =>
                row.map((p) => (
                  <li key={`${c}${p.logo}`} aria-hidden={c > 0 || undefined}>
                    <span>
                      {/* lazy loading alone would fetch each logo only as it slides in */}
                      <Image src={p.logo} alt={c ? "" : p.name} fill sizes="220px" loading={near ? "eager" : "lazy"} unoptimized />
                    </span>
                  </li>
                )),
              )}
            </ul>
          );
        })}
      </div>
    </div>
  );
}
