"use client";

import Image from "next/image";
import { Fragment, useState, type CSSProperties } from "react";
import type { GalleryPhoto, GalleryYear } from "@/data/types";
import { countPhotos } from "@/lib/format";
import { Lightbox } from "./Lightbox";
import styles from "./Gallery.module.css";

const ratio = (r: number) => ({ "--r": r.toFixed(3) }) as CSSProperties;
const short = (year: number) => `’${String(year).slice(-2)}`;

/**
 * Past fests, newest first. The latest year opens with a wide feature photo and a poster tile per day;
 * older years get one tile and smaller rows. Filter by year, open any photo full size.
 */
export function Gallery({ festName, gallery }: { festName: string; gallery: GalleryYear[] }) {
  const latest = gallery[0];
  const filters = [
    { year: null, label: "All", count: countPhotos(...gallery) },
    ...gallery.map((y) => ({ year: y.year, label: String(y.year), count: countPhotos(y) })),
  ];
  const [only, setOnly] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);

  const years = gallery.filter((y) => only === null || y.year === only);
  const shown = years.flatMap((y) =>
    y.groups.flatMap((g) =>
      g.photos.map((p) => ({ ...p, from: `${festName} ${y.year}${g.day ? ` · Day ${g.day}` : ""}`, credit: y.credit })),
    ),
  );
  const show = (src: string) => setOpen(shown.findIndex((s) => s.src === src));

  return (
    <section className={`band band-night ${styles.gallery}`} id="gallery">
      <div className={styles.bar}>
        <div className={`wrap ${styles.filters}`} role="group" aria-label="Show photos from">
          {filters.map((f) => (
            <button key={f.label} type="button" aria-pressed={only === f.year} onClick={() => setOnly(f.year)}>
              {f.label} <span>{f.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={`wrap ${styles.years}`}>
        {years.map((y) => (
          <div key={y.year} className={styles.year} data-latest={y === latest}>
            {y.feature && (
              <div className={styles.feature}>
                <button type="button" onClick={() => show(y.feature!)} aria-label={`Open the main ${festName} ${y.year} photo`}>
                  <Image src={y.feature} alt="" fill sizes="100vw" />
                </button>
                <h2>
                  <span>{festName}</span> {short(y.year)}
                </h2>
                <p>{y.label}</p>
              </div>
            )}
            <ul className={styles.rows}>
              {y.groups.map((g, i) => (
                <Fragment key={i}>
                  <li className={styles.tile} style={ratio(g.day ? 0.78 : 1)}>
                    {g.day ? (
                      <h3>
                        Day <b>{g.day}</b>
                      </h3>
                    ) : (
                      <h2>
                        {festName} <b>{short(y.year)}</b>
                      </h2>
                    )}
                    <p>{g.label ?? y.label}</p>
                  </li>
                  {g.photos.map((p) => (
                    <PhotoItem key={p.src} photo={p} onOpen={() => show(p.src)} />
                  ))}
                </Fragment>
              ))}
            </ul>
            {y.credit && <p className={`mono ${styles.credit}`}>{y.credit}</p>}
          </div>
        ))}
      </div>
      <Lightbox photos={shown} index={open} onIndex={setOpen} />
    </section>
  );
}

function PhotoItem({ photo, onOpen }: { photo: GalleryPhoto; onOpen: () => void }) {
  return (
    <li className={styles.photo} style={ratio(photo.w / photo.h)}>
      <button type="button" onClick={onOpen}>
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={photo.w > photo.h ? "(max-width: 700px) 92vw, 34vw" : "(max-width: 700px) 46vw, 18vw"}
        />
        {photo.caption && <span>{photo.caption}</span>}
      </button>
    </li>
  );
}
