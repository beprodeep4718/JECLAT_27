import Image from "next/image";
import type { CSSProperties } from "react";
import { SiteLink } from "@/components/layout/SiteLink";
import type { Partner, SponsorInvite } from "@/data/types";
import { contactLink, type ContactLink } from "@/lib/contact";
import { rupees } from "@/lib/format";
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

const price = (amount: number | undefined) => (amount ? rupees(amount) : "Ask us");
/** "Food partner", "food" and "Food Partner " are the same spot */
const spot = (name: string) => name.toLowerCase().replace(/\b(sponsor|partner)\b/g, "").replace(/[^a-z0-9]/g, "");

/**
 * This year's sponsors, then the flyer asking for more: every level with its price and perks, and a tear-off tab per
 * partner category. Once a sponsor's `tier` names a level, gate or category, that one is taken and leaves the flyer.
 */
export function Sponsors({ invite, partners, instagram }: { invite: SponsorInvite; partners: Partner[]; instagram?: string }) {
  const { text, figures, everyone, categories } = invite;
  const signed = partners.filter((p) => p.name || p.logo);
  const taken = new Set(signed.map((p) => spot(p.tier)));
  const open = <T extends { title: string }>(items: T[]) => items.filter((item) => !taken.has(spot(item.title)));
  const levels = open(invite.levels)
    .map((l) => ({ ...l, options: l.options && open(l.options) }))
    .filter((l) => !l.options || l.options.length);
  const tabs = open(categories.items);

  const contact: ContactLink | undefined = contactLink(invite.contact) ?? (instagram ? { href: instagram, label: "Message us on Instagram", external: true } : undefined);
  const newTab = contact?.external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  /** An email about one spot starts with that spot in its subject */
  const about = (name: string) => contact && contact.href + (contact.href.startsWith("mailto:") ? `?subject=${encodeURIComponent(`${text.title}: ${name}`)}` : "");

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

      {levels.length + tabs.length > 0 && (
        <div className={styles.flyer}>
          <div className={styles.sheet}>
            <div>
              <p className={`eyebrow ${styles.eyebrow}`}>{text.eyebrow}</p>
              <h3 className={styles.title}>{text.title}</h3>
            </div>
            <div className={styles.pitch}>
              <p className={styles.stamp}>{signed.length ? "Spots still open" : "Every spot is open"}</p>
              {text.sub && <p className={styles.sub}>{text.sub}</p>}
              <div className={styles.actions}>
                {contact && (
                  <a className="btn btn-ink" href={contact.href} {...newTab}>
                    {contact.label} <span className="arr">→</span>
                  </a>
                )}
                <SiteLink className="btn" href="/committee">
                  Meet the sponsor heads
                </SiteLink>
              </div>
            </div>
          </div>

          {figures.length > 0 && (
            <dl className={styles.figures}>
              {figures.map((f) => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className={styles.card}>
            {everyone.length > 0 && (
              <div className={styles.everyone}>
                <h4>Every sponsor gets</h4>
                <ul className={styles.perks}>
                  {everyone.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
                {text.note && <p className={styles.note}>{text.note}</p>}
              </div>
            )}
            <div className={styles.levels}>
              {levels.map((l, i) => (
                <details key={l.title} open={i === 0} style={{ "--i": i } as CSSProperties}>
                  <summary>
                    <b>{l.title}</b>
                    <span>{l.options ? `${l.options.length} ${l.options.length === 1 ? "spot" : "spots"}` : price(l.price)}</span>
                  </summary>
                  <div className={styles.inside}>
                    {l.options && (
                      <dl className={styles.options}>
                        {l.options.map((o) => (
                          <div key={o.title}>
                            <dt>{o.title}</dt>
                            <dd>{price(o.price)}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                    <ul className={styles.perks}>
                      {l.perks.map((perk) => (
                        <li key={perk}>{perk}</li>
                      ))}
                    </ul>
                    {contact && (
                      <a className={styles.take} href={about(l.title)} {...newTab}>
                        Ask about this spot <span aria-hidden="true">→</span>
                      </a>
                    )}
                  </div>
                </details>
              ))}
            </div>
          </div>

          {tabs.length > 0 && (
            <>
              <div className={styles.categories}>
                <h4>{categories.title}</h4>
                {categories.sub && <p>{categories.sub}</p>}
              </div>
              <ul className={styles.tabs} style={{ "--n": tabs.length } as CSSProperties} aria-label="Open partner categories">
                {tabs.map((t, i) => {
                  const tab = (
                    <>
                      <b>{t.title}</b> <span>{price(t.price)}</span>
                    </>
                  );
                  return (
                    <li key={t.title} style={{ "--i": i } as CSSProperties}>
                      {contact ? (
                        <a className={styles.tab} href={about(`${t.title} partner`)} {...newTab}>
                          {tab}
                        </a>
                      ) : (
                        <div className={styles.tab}>{tab}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
