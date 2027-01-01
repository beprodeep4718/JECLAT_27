import type { PageText } from "@/data/types";
import styles from "./PageHead.module.css";

/** Big opening band for the inner pages (/committee, /gallery): two stacked lines, haldi then paper. Follow it with the Ticker. */
export function PageHead({ eyebrow, lines, tag, intro }: Omit<PageText, "intro"> & { intro?: string }) {
  return (
    <section className={`band band-night ${styles.head}`}>
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className={styles.title} data-lean>
          <span>{lines[0]}</span> <span>{lines[1]}</span>
          <span className={styles.tag} aria-hidden="true">
            {tag}
          </span>
        </h1>
        {intro && <p className="sec-sub">{intro}</p>}
      </div>
    </section>
  );
}
