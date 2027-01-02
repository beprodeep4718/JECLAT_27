import Image from "next/image";
import { SiteLink } from "@/components/layout/SiteLink";
import { SectionHead } from "@/components/ui/SectionHead";
import type { Photo, SiteContent } from "@/data/types";
import { Legacy } from "./Legacy";
import { Sponsors } from "./Sponsors";
import styles from "./Rewind.module.css";

function Frame({ photo, sizes }: { photo: Photo; sizes: string }) {
  return (
    <figure className={styles.frame}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} />
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  );
}

export function Rewind({ text, film, frames, strip, invite, partners, pastSponsors, photoCount, instagram }: SiteContent["rewind"] & { photoCount: number; instagram?: string }) {
  const sizes = "(max-width: 860px) 100vw, 66vw";
  const word = (
    <span className={styles.filmWord} aria-hidden="true">
      Rewind
    </span>
  );

  return (
    <section className="band band-night" id="rewind">
      <div className="wrap">
        <SectionHead {...text} />
        <div className={styles.grid}>
          {film.href ? (
            <a className={styles.film} href={film.href} target="_blank" rel="noopener noreferrer">
              <Image className={styles.poster} src={film.poster} alt="" fill sizes={sizes} />
              {word}
              {film.caption && <span className={styles.filmCap}>{film.caption}</span>}
              <span className={styles.play} aria-hidden="true" />
              <span className="sr-only">Play the {text.title} aftermovie</span>
            </a>
          ) : (
            <figure className={`${styles.frame} ${styles.still}`}>
              <Image src={film.poster} alt={`Photo from ${text.title}`} fill sizes={sizes} />
              {word}
            </figure>
          )}
          <div className={styles.frames}>
            {frames.map((p) => (
              <Frame key={p.src} photo={p} sizes="(max-width: 860px) 50vw, 33vw" />
            ))}
          </div>
        </div>
        <div className={styles.strip}>
          {strip.map((p) => (
            <Frame key={p.src} photo={p} sizes="(max-width: 860px) 50vw, 25vw" />
          ))}
        </div>

        <p className={styles.more}>
          <SiteLink className="btn btn-haldi" href="/gallery">
            See all {photoCount} photos <span className="arr">→</span>
          </SiteLink>
        </p>

        <Sponsors invite={invite} partners={partners} instagram={instagram} />
      </div>
      {pastSponsors.length > 0 && <Legacy sponsors={pastSponsors} />}
    </section>
  );
}
