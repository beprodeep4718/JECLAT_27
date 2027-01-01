import type { ReactNode } from "react";
import type { PageText } from "@/data/types";
import styles from "./PageHead.module.css";

/** Big opening band for the inner pages (/committee, /gallery, /socials): two stacked lines, haldi then paper. `art` sits behind them. Follow it with the Ticker. */
export function PageHead({ eyebrow, lines, tag, intro, art }: Omit<PageText, "intro"> & { intro?: string; art?: ReactNode }) {
  return (
    <section className={`band band-night ${styles.head}`}>
      <div className={`wrap ${styles.inner}`}>
        {art}
        <p className="eyebrow">{eyebrow}</p>
        <h1 className={styles.title} data-lean>
          <span>{lines[0]}</span> <span>{lines[1]}</span>
          {tag && (
            <span className={styles.tag} aria-hidden="true">
              {tag}
            </span>
          )}
        </h1>
        {intro && <p className="sec-sub">{intro}</p>}
      </div>
    </section>
  );
}
