"use client";

import type { RefObject } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Every [data-member] card inside `scope` wears the mask until it scrolls into view, then the
 * mask cracks and falls. A [data-cover] around the mask lifts with it. Without JS or with reduced motion the faces are simply visible.
 */
export function useMaskFall(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Not ScrollTrigger: on client-side navigation the old scroll position is still set while
        // this runs, so `once` triggers would fire (and kill themselves) before the page resets.
        const falls = new Map<Element, gsap.core.Timeline>();
        const seen = new IntersectionObserver(
          (entries) => {
            for (const e of entries) {
              if (!e.isIntersecting) continue;
              falls.get(e.target)?.play();
              seen.unobserve(e.target);
            }
          },
          { rootMargin: "0px 0px -30% 0px" },
        );
        gsap.utils.toArray<HTMLElement>("[data-member]").forEach((card) => {
          const shards = gsap.utils.toArray<HTMLElement>("[data-shard]", card);
          const cover = card.querySelector("[data-cover]");
          const fly = (name: string, by: number) => (_: number, el: HTMLElement) => parseFloat(el.style.getPropertyValue(name)) * by;
          gsap.set([card.querySelector("[data-shard-mask]"), cover].filter(Boolean), { autoAlpha: 1 });
          const fall = gsap
            .timeline({ paused: true, delay: Number(card.dataset.member) * 0.12 })
            .to(shards, { xPercent: fly("--x", 0.3), yPercent: fly("--y", 0.3), rotate: fly("--r", 0.4), duration: 0.4, ease: "back.out(3)" })
            .to(
              shards,
              {
                xPercent: fly("--x", 1.8),
                yPercent: 135,
                rotate: fly("--r", 7),
                duration: 0.95,
                ease: "power2.in",
                stagger: { each: 0.055, from: "random" },
              },
              "+=0.25",
            )
            .set(card.querySelector("[data-shard-mask]"), { autoAlpha: 0 });
          if (cover) fall.to(cover, { autoAlpha: 0, duration: 0.6, ease: "power1.in" }, "-=0.95");
          falls.set(card, fall);
          seen.observe(card);
        });
        return () => seen.disconnect();
      });
    },
    { scope },
  );
}
