import type { SiteContent } from "@/data/types";
import styles from "./Visit.module.css";

type Props = SiteContent["visit"] & { address: string[]; isDemo: boolean };

export function Visit({ text, reach, faqs, note, address, isDemo }: Props) {
  return (
    <section className="band band-paper" id="visit">
      <div className={`wrap ${styles.grid}`}>
        <div>
          <p className="eyebrow">{text.eyebrow}</p>
          <h2 className={`sec-title ${styles.title}`} data-lean>
            {text.title}
          </h2>
          {text.sub && <p className="sec-sub">{text.sub}</p>}
          <address className={styles.address}>
            {address.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </address>
          <dl className={styles.reach}>
            {reach.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <div className={styles.faq}>
            {faqs.map((f, i) => (
              <details key={f.question} open={i === 0}>
                <summary>{f.question}</summary>
                <p>{f.answer}</p>
              </details>
            ))}
          </div>
          <p className={`mono ${styles.note}`}>
            {isDemo && "Demo answers. "}
            {note}
          </p>
        </div>
      </div>
    </section>
  );
}
