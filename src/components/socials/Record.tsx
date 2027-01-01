import Image from "next/image";
import logo from "@/assets/jeclat-mask.webp";
import styles from "./Record.module.css";

/** The spinning record in the page head. `label` is printed twice around the mask. */
export function Record({ label }: { label: string }) {
  return (
    <div className={styles.record} aria-hidden="true">
      <div className={styles.disc}>
        <svg viewBox="0 0 400 400">
          <defs>
            <path id="record-ring" d="M200 200m-97 0a97 97 0 1 1 194 0a97 97 0 1 1 -194 0" />
          </defs>
          <circle cx="200" cy="200" r="90" />
          {/* textLength closes the ring whatever the label says; the circle is 609 round */}
          <text>
            <textPath href="#record-ring" textLength="596">
              {`${label} · ${label} · `}
            </textPath>
          </text>
        </svg>
        <Image src={logo} alt="" sizes="190px" loading="eager" className={styles.mask} />
        <span className={styles.spindle} />
      </div>
      <div className={styles.sheen} />
    </div>
  );
}
