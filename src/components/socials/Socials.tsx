"use client";

import Image from "next/image";
import { useRef, type CSSProperties } from "react";
import logo from "@/assets/jeclat-mask.webp";
import type { SiteContent } from "@/data/types";
import { SiteLink } from "@/components/layout/SiteLink";
import { useMaskFall } from "@/components/ui/useMaskFall";
import { bandOf, layoutYears } from "./layout";
import { Poster } from "./Poster";
import styles from "./Socials.module.css";

type Props = Pick<SiteContent["socials"], "years" | "next"> & { festYear: number };

/** Everyone who has played Social Night, newest year first, then this year behind the mask. */
export function Socials({ years, next, festYear }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  useMaskFall(ref);
  const layouts = layoutYears(years);
  const bands = years.map((_, i) => bandOf(i, years.length, Boolean(next.title)));

  return (
    <div ref={ref}>
      <nav className={styles.jump} aria-label="Jump to a year">
        <ul className="wrap" style={{ "--n": Math.min(years.length, 10) } as CSSProperties}>
          {years.map(({ year }) => (
            <li key={year}>
              <a href={`#social-${year}`}>{year}</a>
            </li>
          ))}
        </ul>
      </nav>

      {years.map(({ year, acts }, i) => {
        const { cols, height, slots, right } = layouts[i];
        return (
          <section
            key={year}
            id={`social-${year}`}
            aria-labelledby={`social-${year}-title`}
            className={`band band-${bands[i]} ${styles.year} ${bands[i] === bands[i - 1] ? styles.joined : ""}`}
          >
            <div className="wrap">
              <div className={`${styles.top} ${right ? styles.right : ""}`}>
                <h2 id={`social-${year}-title`}>{year}</h2>
                {year === festYear - 1 && <p>Last year</p>}
              </div>
              <ul className={styles.row} style={{ "--cols": cols, "--h": `min(${height.toFixed(1)}vw, ${Math.round(height * 14.4)}px)` } as CSSProperties}>
                {acts.map((act, j) => (
                  <Poster key={`${j}-${act.name}`} act={act} index={j} slot={slots[j]} />
                ))}
              </ul>
            </div>
          </section>
        );
      })}

      {next.title && (
        <section className={`band band-night ${styles.next}`}>
          <div className="wrap">
            <Image src={logo} alt="The JECLAT mask, whole" sizes="340px" />
            <div>
              <h2>
                <span>{festYear}</span> <span>{next.title}</span>
              </h2>
              {next.text && <p className="sec-sub">{next.text}</p>}
              <SiteLink className="btn btn-ghost" href="/gallery">
                Photos from past fests
              </SiteLink>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
