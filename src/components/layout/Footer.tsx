import Image from "next/image";
import logo from "@/assets/jeclat-mask.webp";
import type { Fest } from "@/data/types";
import { NAV_LINKS } from "./nav-links";
import { SiteLink } from "./SiteLink";
import styles from "./Footer.module.css";

export function Footer({ fest, isDemo }: { fest: Fest; isDemo: boolean }) {
  return (
    <footer className={`band band-blood ${styles.footer}`}>
      <div className="wrap">
        <p className={styles.line}>
          See you at <em>{fest.theme.subtitle}.</em>
        </p>
        <div className={styles.cols}>
          <div>
            <h4>Fest</h4>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <SiteLink href={l.href}>{l.label}</SiteLink>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Follow</h4>
            <ul>
              {fest.socials.map((s) => (
                <li key={s.label}>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label} · {s.handle}
                    </a>
                  ) : (
                    `${s.label} · ${s.handle}`
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Past fests</h4>
            <ul>
              {fest.pastSites.map((s) => (
                <li key={s.year}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    {fest.name} {s.year} <span aria-hidden="true">↗</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4>Fest desk</h4>
            <ul>
              {fest.contacts.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>
        <p className={styles.word} aria-hidden="true">
          {fest.name}
          <Image src={logo} alt="" sizes="20vw" />
        </p>
        <div className={`mono ${styles.fine}`}>
          <span>
            © {fest.year} {fest.name} · {fest.college}
          </span>
          {isDemo && <span>Demo content</span>}
        </div>
      </div>
    </footer>
  );
}
