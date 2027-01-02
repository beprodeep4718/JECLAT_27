import Image from "next/image";
import mask from "@/assets/jeclat-mask.webp";
import styles from "./MaskIntro.module.css";

/**
 * Plays once as a page opens: the mask fills the screen, cracks, and swings apart like two doors with the page
 * behind it. CSS only, so it starts with the first paint and always ends, script or not. It never catches clicks,
 * and with reduced motion it isn't shown at all.
 */
export function MaskIntro() {
  const face = <Image src={mask} alt="" sizes="(orientation: landscape) 80vh, 80vw" preload />;
  return (
    <div className={styles.intro} aria-hidden="true">
      <div className={styles.dark} />
      <div className={styles.light} />
      <div className={`${styles.door} ${styles.left}`}>{face}</div>
      <div className={`${styles.door} ${styles.right}`}>{face}</div>
    </div>
  );
}
