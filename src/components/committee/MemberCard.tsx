import Image from "next/image";
import type { Person } from "@/data/types";
import { SiteIcon } from "@/components/ui/SiteIcon";
import { PROFILE_SITES, PROFILES, profileUrl } from "@/lib/profiles";
import styles from "./MemberCard.module.css";

type Props = {
  person: Person;
  sizes: string;
  /** The post, when no heading above the card already says it */
  role?: string;
};

/** One committee member: photo (or initial until there is one), their profiles in its corner, then the name. */
export function MemberCard({ person, sizes, role }: Props) {
  const Name = role ? "h3" : "h4";
  const links = PROFILE_SITES.flatMap((site) => {
    const href = profileUrl(site, person[site]);
    return href ? [{ site, href }] : [];
  });
  return (
    <li className={styles.card}>
      <div className={styles.face}>
        {person.photo ? (
          <Image src={person.photo} alt={person.name} fill sizes={sizes} className={styles.photo} />
        ) : (
          <span className={styles.glyph} aria-hidden="true">
            {person.name[0]}
          </span>
        )}
        {links.length > 0 && (
          <ul className={styles.links}>
            {links.map(({ site, href }) => (
              <li key={site}>
                <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on ${PROFILES[site].name} (opens in a new tab)`}>
                  <SiteIcon site={site} />
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className={styles.cap}>
        {role && <p className={styles.role}>{role}</p>}
        <Name className={styles.name}>{person.name}</Name>
      </div>
    </li>
  );
}
