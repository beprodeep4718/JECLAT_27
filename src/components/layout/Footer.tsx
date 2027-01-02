import Image from "next/image";
import logo from "@/assets/jeclat-mask.webp";
import type { Fest } from "@/data/types";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { contactLink } from "@/lib/contact";
import { NAV_LINKS } from "./nav-links";
import { SiteLink } from "./SiteLink";
import styles from "./Footer.module.css";

export function Footer({ fest }: { fest: Fest }) {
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
            <ul className={styles.follow}>
              {fest.socials.map((s) => (
                <li key={`${s.label}-${s.handle}`}>
                  <span className={styles.icon}>
                    <SiteIcon site={s.label} />
                  </span>
                  {s.href ? (
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label} · {s.handle}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <span>
                      {s.label} · {s.handle}
                    </span>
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
              {fest.contacts.map((c) => {
                const link = contactLink(c);
                return <li key={c}>{link ? <a href={link.href}>{c}</a> : c}</li>;
              })}
            </ul>
          </div>
        </div>
        <p className={styles.word} aria-hidden="true">
          {fest.name}
          <Image src={logo} alt="" sizes="20vw" />
        </p>
        <div className={`mono ${styles.fine}`}>
          <span>
            © {fest.name} {fest.year} (2K{String(fest.year).slice(-2)}) · {fest.college}
          </span>
        </div>
      </div>
    </footer>
  );
}
