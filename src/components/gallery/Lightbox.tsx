"use client";

import Image from "next/image";
import { useEffect, useRef, type KeyboardEvent, type TouchEvent } from "react";
import type { GalleryPhoto } from "@/data/types";
import { useSmoothScroll } from "@/components/providers/SmoothScroll";
import styles from "./Lightbox.module.css";

type Props = {
  photos: (GalleryPhoto & { from: string; credit?: string })[];
  /** null while closed */
  index: number | null;
  onIndex: (index: number | null) => void;
};

/** Full-size photo in a native modal dialog: arrow keys or a swipe move on, Esc or a click outside closes. */
export function Lightbox({ photos, index, onIndex }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const startX = useRef(0);
  const { lock } = useSmoothScroll();
  const isOpen = index !== null;
  const photo = isOpen ? photos[index] : undefined;

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !isOpen) return;
    dialog.showModal();
    lock(true);
    return () => {
      dialog.close();
      lock(false);
    };
  }, [isOpen, lock]);

  const move = (by: number) => isOpen && onIndex((index + by + photos.length) % photos.length);

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };
  const onTouchEnd = (e: TouchEvent) => {
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 50) move(dx < 0 ? 1 : -1);
  };

  return (
    <dialog
      ref={ref}
      className={styles.box}
      aria-label="Photo"
      data-lenis-prevent
      onClose={() => onIndex(null)}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => (startX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
    >
      {photo && (
        <>
          <div className={styles.stage} onClick={(e) => e.target === e.currentTarget && onIndex(null)}>
            <Image key={photo.src} src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} sizes="100vw" loading="eager" />
          </div>
          <div className={styles.bar}>
            <p aria-live="polite">
              <b>{photo.caption}</b>
              <span>
                {photo.from} · {index! + 1} of {photos.length}
                {photo.credit && ` · ${photo.credit}`}
              </span>
            </p>
            <div className={styles.controls}>
              <button type="button" onClick={() => move(-1)} aria-label="Previous photo">
                ←
              </button>
              <button type="button" onClick={() => move(1)} aria-label="Next photo">
                →
              </button>
              <button type="button" onClick={() => onIndex(null)}>
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </dialog>
  );
}
