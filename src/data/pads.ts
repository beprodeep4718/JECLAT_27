import type { PadId } from "@/lib/beat-engine";
import type { SectionText } from "./types";

/** What "Drop the beat" plays, on a loop. A file in public/, or null for the built-in boom-bap loop. */
export const SONG: string | null = "/audio/warzone.m4a";

/** How loud SONG plays (0..1). Mastered tracks are hot: turn this down until the pads are still heard over it. */
export const SONG_VOLUME = 0.34;

/** {hits} turns into HITS_TO_BREAK */
export const padsText: SectionText = {
  eyebrow: "Beat pad",
  title: "Break the mask",
  sub: "Play the pads. Every hit cracks the mask a bit more, and it takes {hits} to bring it down. Go quiet and it closes back up.",
};

export type Pad = { id: PadId; label: string; /** keyboard key, lower case */ key: string };

/** The beat pad, in reading order: drums on the top row, bass, tabla and tumbi below. */
export const pads: Pad[] = [
  { id: "kick", label: "Kick", key: "q" },
  { id: "snare", label: "Snare", key: "w" },
  { id: "hat", label: "Hat", key: "e" },
  { id: "clap", label: "Clap", key: "r" },
  { id: "bass", label: "808", key: "a" },
  { id: "dha", label: "Dha", key: "s" },
  { id: "tin", label: "Tin", key: "d" },
  { id: "tumbi", label: "Tumbi", key: "f" },
];

/** Hits it takes to bring the mask down */
export const HITS_TO_BREAK = 16;
