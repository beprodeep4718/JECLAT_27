import Image from "next/image";
import { SiteLink } from "@/components/layout/SiteLink";
import { SectionHead } from "@/components/ui/SectionHead";
import type { Partner, Photo, SiteContent } from "@/data/types";
import styles from "./Rewind.module.css";

function Frame({ photo, sizes }: { photo: Photo; sizes: string }) {
  return (
    <figure className={styles.frame}>
      <Image src={photo.src} alt={photo.alt} fill sizes={sizes} />
      {photo.caption && <figcaption>{photo.caption}</figcaption>}
    </figure>
  );
}

function PartnerMark({ partner: p }: { partner: Partner }) {
  const mark = p.logo ? (
    <span className={styles.logo}>
      {/* as uploaded: the optimizer doesn't take SVG logos */}
      <Image src={p.logo} alt={p.name ?? p.tier} fill sizes="200px" unoptimized />
    </span>
  ) : (
    <b>{p.name ?? "Your logo"}</b>
  );
  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener noreferrer">
      {mark}
    </a>
  ) : (
    mark
  );
}

export function Rewind({ text, film, frames, strip, partners, pastSponsors, photoCount }: SiteContent["rewind"] & { photoCount: number }) {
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

        {partners.length > 0 && (
          <div className={styles.partners}>
            <p className="eyebrow">Partners</p>
            <ul className={styles.partnerGrid}>
              {partners.map((p, i) => (
                <li key={i}>
                  <span>{p.tier}</span>
                  <PartnerMark partner={p} />
                </li>
              ))}
            </ul>
          </div>
        )}

        {pastSponsors.length > 0 && (
          <div className={styles.past}>
            <p className="eyebrow">Sponsors from past years</p>
            <ul className={styles.pastGrid}>
              {pastSponsors.map((p) => (
                <li key={p.logo}>
                  <span>
                    <Image src={p.logo} alt={p.name} fill sizes="160px" unoptimized />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
