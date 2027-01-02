import Image from "next/image";
import type { CSSProperties } from "react";
import { SiteLink } from "@/components/layout/SiteLink";
import type { Partner, SiteContent } from "@/data/types";
import { contactLink, type ContactLink } from "@/lib/contact";
import styles from "./Sponsors.module.css";

function Mark({ partner: p }: { partner: Partner }) {
  const mark = p.logo ? (
    <span className={styles.logo}>
      {/* as uploaded: the optimizer doesn't take SVG logos */}
      <Image src={p.logo} alt={p.name ?? p.tier} fill sizes="200px" unoptimized />
    </span>
  ) : (
    <b>{p.name}</b>
  );
  return p.href ? (
    <a href={p.href} target="_blank" rel="noopener noreferrer">
      {mark}
    </a>
  ) : (
    mark
  );
}

/**
 * This year's sponsors, then a flyer asking for more, with a tear-off tab and price for every spot. Once a sponsor's
 * `tier` names a spot, its tab comes off, and with none left the flyer goes.
 */
export function Sponsors({ invite, partners, instagram }: { invite: SiteContent["rewind"]["invite"]; partners: Partner[]; instagram?: string }) {
  const signed = partners.filter((p) => p.name || p.logo);
  const taken = new Set(signed.map((p) => p.tier.trim().toLowerCase()));
  const open = invite.spots.filter((s) => !taken.has(s.title.trim().toLowerCase()));
  const contact: ContactLink | undefined = contactLink(invite.contact) ?? (instagram ? { href: instagram, label: "Message us on Instagram", external: true } : undefined);
  const newTab = contact?.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  const { text } = invite;

  return (
    <div className={styles.sponsors} id="sponsor">
      {signed.length > 0 && (
        <div className={styles.signed}>
          <p className="eyebrow">This year&apos;s sponsors</p>
          <ul className={styles.signedGrid}>
            {signed.map((p, i) => (
              <li key={i}>
                <span>{p.tier}</span>
                <Mark partner={p} />
              </li>
            ))}
          </ul>
        </div>
      )}

      {open.length > 0 && (
        <div className={styles.flyer}>
          <div className={styles.sheet}>
            <div>
              <p className={`eyebrow ${styles.eyebrow}`}>{text.eyebrow}</p>
              <h3 className={styles.title}>{text.title}</h3>
            </div>
            <div className={styles.pitch}>
              <p className={styles.stamp}>{signed.length ? "Spots still open" : "Every spot is open"}</p>
              {text.sub && <p className={styles.sub}>{text.sub}</p>}
              {text.note && <p className={styles.reach}>{text.note}</p>}
              <div className={styles.actions}>
                {contact && (
                  <a className="btn btn-ink" href={contact.href} {...newTab}>
                    {contact.label} <span className="arr">→</span>
                  </a>
                )}
                {invite.brochure && (
                  <a className="btn" href={invite.brochure} target="_blank" rel="noopener noreferrer">
                    View brochure
                  </a>
                )}
                <SiteLink className={invite.brochure ? styles.heads : "btn"} href="/committee">
                  Meet the sponsor heads
                </SiteLink>
              </div>
            </div>
          </div>
          <ul className={styles.tabs} style={{ "--n": open.length } as CSSProperties} aria-label="Open sponsor spots">
            {open.map((s, i) => {
              const tab = (
                <>
                  <b>{s.title}</b> <span>{s.price ?? "Ask us"}</span>
                </>
              );
              const subject = contact?.href.startsWith("mailto:") ? `?subject=${encodeURIComponent(`${text.title}: ${s.title}`)}` : "";
              return (
                <li key={i} style={{ "--i": i } as CSSProperties}>
                  {contact ? (
                    <a className={styles.tab} href={contact.href + subject} {...newTab}>
                      {tab}
                    </a>
                  ) : (
                    <div className={styles.tab}>{tab}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}
