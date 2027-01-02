import type { CSSProperties } from "react";
import type { Post, SectionText } from "@/data/types";
import { fill } from "@/lib/format";
import { SectionHead } from "@/components/ui/SectionHead";
import { MemberCard } from "./MemberCard";
import styles from "./Teams.module.css";

/** Cards across on a wide screen */
const COLS = 6;

/** Fills rows of COLS cards without changing the official order, so small teams share a row. */
const inRows = (teams: Post[]) =>
  teams.reduce<Post[][]>((all, team) => {
    const row = all.at(-1);
    const used = row?.reduce((n, t) => n + t.people.length, 0) ?? COLS;
    if (row && used + team.people.length <= COLS) row.push(team);
    else all.push([team]);
    return all;
  }, []);

/** A team with a row to itself has its title beside the cards, unless it's so small or so big that it reads better above them. */
const isSolo = (row: Post[]) => row.length === 1 && row[0].people.length > 2 && row[0].people.length < COLS - 1;

/** The rest of the committee, one group of cards per post. */
export function Teams({ text, teams }: { text: SectionText; teams: Post[] }) {
  return (
    <section className="band band-night" id="teams">
      <div className="wrap">
        <SectionHead {...text} sub={fill(text.sub, { posts: teams.length })} />
        <div className={styles.rows}>
          {inRows(teams).map((row) => (
            <div key={row[0].title} className={styles.row} data-solo={isSolo(row)}>
              {row.map((t) => (
                <section key={t.title} className={styles.team} style={{ "--n": Math.min(COLS, t.people.length) } as CSSProperties}>
                  <h3>{t.title}</h3>
                  <ul className={styles.cards}>
                    {t.people.map((p, i) => (
                      <MemberCard key={`${i}-${p.name}`} person={p} sizes="(max-width: 900px) 46vw, 16vw" />
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
