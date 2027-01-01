import type { CSSProperties } from "react";
import logo from "@/assets/jeclat-mask.webp";
import styles from "./ShardMask.module.css";

/**
 * The mask cut into eight shards that meet at the closed eye, the same place the hero
 * mask starts to crack. x / y / r say which way each shard flies (% of the mask, degrees)
 * and g how far it sinks.
 */
const SHARDS = [
  { clip: "62% 56%, 50% 30%, 30% 0, 78% 0, 66% 28%", x: -3, y: -16, r: -5, g: 4 },
  { clip: "62% 56%, 66% 28%, 78% 0, 100% 0, 100% 30%, 84% 46%", x: 12, y: -13, r: 9, g: 10 },
  { clip: "62% 56%, 84% 46%, 100% 30%, 100% 78%, 80% 70%", x: 17, y: 2, r: 7, g: 22 },
  { clip: "62% 56%, 80% 70%, 100% 78%, 100% 100%, 64% 100%, 58% 78%", x: 10, y: 15, r: 12, g: 26 },
  { clip: "62% 56%, 58% 78%, 64% 100%, 22% 100%, 40% 74%", x: -3, y: 17, r: -8, g: 30 },
  { clip: "62% 56%, 40% 74%, 22% 100%, 0 100%, 0 62%, 30% 54%", x: -14, y: 12, r: -12, g: 20 },
  { clip: "62% 56%, 30% 54%, 0 62%, 0 18%, 28% 34%", x: -17, y: -1, r: -6, g: 9 },
  { clip: "62% 56%, 28% 34%, 0 18%, 0 0, 30% 0, 50% 30%", x: -12, y: -13, r: -9, g: 3 },
];

/** Style it from outside with --crack (0 whole, 1 burst open) and --fall (0..1). Shards carry data-shard for GSAP. */
export function ShardMask({ className = "" }: { className?: string }) {
  return (
    <span className={`${styles.mask} ${className}`} aria-hidden="true" data-shard-mask>
      {SHARDS.map((s) => (
        <span
          key={s.clip}
          data-shard
          style={
            {
              backgroundImage: `url(${logo.src})`,
              clipPath: `polygon(${s.clip})`,
              "--x": `${s.x}%`,
              "--y": `${s.y}%`,
              "--r": `${s.r}deg`,
              "--g": `${s.g}%`,
            } as CSSProperties
          }
        />
      ))}
    </span>
  );
}
