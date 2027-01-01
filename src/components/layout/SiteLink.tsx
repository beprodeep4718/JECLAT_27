"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/**
 * Site link that works from every page. On the home page a "/#section" link is a plain
 * anchor, so Lenis scrolls to it smoothly; anywhere else it navigates client-side,
 * which also keeps the beat playing.
 */
export function SiteLink({ href, children, ...rest }: Props) {
  const pathname = usePathname();
  if (pathname === "/" && href.startsWith("/#")) {
    return (
      <a href={href.slice(1)} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} aria-current={pathname === href ? "page" : undefined} {...rest}>
      {children}
    </Link>
  );
}
