import Image from "next/image";
import type { CSSProperties } from "react";
import type { PastAct } from "@/data/types";
import { ShardMask } from "@/components/ui/ShardMask";
import type { Slot } from "./layout";
import styles from "./Poster.module.css";

/** Name size in % of the poster's width: big for short names, but the longest word always fits. */
const nameSize = (name: string, [short, mid, long]: [number, number, number], fit: number) => {
  const longest = Math.max(...name.split(/\s+/).map((w) => w.length));
  return Math.min(name.length <= 8 ? short : name.length <= 14 ? mid : long, fit / longest);
};

/** One act. With a photo: a poster behind the mask. Without: a printed bill, the mask broken open on a record. */
export function Poster({ act, index, slot }: { act: PastAct; index: number; slot: Slot }) {
  const { name, full, genre, photo } = act;
  const tape = genre && <span className={`${styles.tape} ${index % 2 ? styles.tilt : ""}`}>{genre}</span>;
  const place = { "--col": slot.col, "--row": slot.row } as CSSProperties;

  if (!photo) {
    const oneWord = !/\s/.test(name.trim());
    return (
      <li className={`${styles.poster} ${styles.bill}`} style={{ ...place, "--ar": 4 / 3, "--fs": `${nameSize(name, [26, 23, 18], 200)}cqi` } as CSSProperties}>
        <div className={`${styles.disc} ${oneWord ? styles.middle : ""}`} aria-hidden="true">
          <ShardMask className={styles.broken} />
        </div>
        {tape}
        <div className={styles.print}>
          <h3 className={styles.name}>{name}</h3>
          {full && <p className={styles.full}>{full}</p>}
        </div>
      </li>
    );
  }

  const [x, y] = photo.focus ?? [0.5, 0.5];
  // on phones the poster takes the photo's shape, a little taller when the name needs two lines
  const shape = Math.min(name.length > 16 ? 4 / 3 : 1.78, Math.max(1.25, photo.w / photo.h));
  return (
    <li
      className={styles.poster}
      data-member={index}
      style={{ ...place, "--ar": shape, "--fs": `${nameSize(name, [18, 14, 11.5], 170)}cqi` } as CSSProperties}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={`(max-width: 700px) 94vw, ${Math.round(slot.width)}vw`}
        className={styles.photo}
        style={{ objectPosition: `${x * 100}% ${y * 100}%` }}
      />
      <div className={styles.cap}>
        {tape}
        <h3 className={styles.name}>{name}</h3>
        {full && <p className={styles.full}>{full}</p>}
      </div>
      <div className={styles.cover} data-cover aria-hidden="true">
        <ShardMask className={styles.mask} />
      </div>
    </li>
  );
}
