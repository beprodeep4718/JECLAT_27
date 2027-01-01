"use client";

import { useRef } from "react";
import type { Post } from "@/data/types";
import { MemberCard } from "./MemberCard";
import { useMaskFall } from "@/components/ui/useMaskFall";
import styles from "./Members.module.css";

type Props = {
  id: string;
  tone: "night" | "paper";
  side: string;
  post: Post;
  /** Sits right under the ticker, so it needs extra room on top */
  first?: boolean;
};

/** A top post with a band of its own: heading on one side, big portrait cards on the other. */
export function Members({ id, tone, side, post, first }: Props) {
  const ref = useRef<HTMLElement>(null);
  useMaskFall(ref);

  return (
    <section className={`band band-${tone} ${first ? styles.first : ""}`} id={id} ref={ref}>
      <div className={`wrap ${styles.split}`}>
        <div className="sec-head">
          <p className="eyebrow">{side}</p>
          <h2 className="sec-title" data-lean>
            {post.title}
          </h2>
        </div>
        <ul className={styles.grid}>
          {post.people.map((p, i) => (
            <MemberCard key={`${i}-${p.name}`} person={p} index={i} role={post.role ?? post.title} sizes="(max-width: 900px) 46vw, 30vw" />
          ))}
        </ul>
      </div>
    </section>
  );
}
