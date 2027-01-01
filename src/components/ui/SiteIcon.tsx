import type { ReactNode } from "react";

const ICONS: Record<string, ReactNode> = {
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2.2">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.4" />
      <circle cx="17.4" cy="6.6" r="1.3" fill="currentColor" stroke="none" />
    </g>
  ),
  linkedin: <path d="M2.4 8.8h4.2V22H2.4zM4.5 2.2a2.4 2.4 0 1 1 0 4.8 2.4 2.4 0 0 1 0-4.8zM9.3 8.8h4v1.8c.7-1.2 2.1-2.1 4-2.1 3.6 0 5 2.2 5 5.8V22h-4.2v-7c0-1.8-.6-2.9-2.1-2.9-1.6 0-2.5 1.1-2.5 2.9v7H9.3z" />,
  facebook: <path d="M14 22v-8.6h3l.6-3.7H14V7.4c0-1.1.5-1.9 2-1.9h1.8V2.2C17.3 2.1 16.300 2 15.200 2 12 2 10 3.900 10 7.100v2.600H6.700v3.700H10V22z" />,
  youtube: (
    <path
      fillRule="evenodd"
      d="M3.900 5C6 4.400 9 4.300 12 4.300s6 .1 8.100.7c1 .3 1.700 1 2 2 .4 1.500.6 3.200.6 5s-.2 3.500-.6 5c-.3 1-1 1.700-2 2-2.100.6-5.100.7-8.100.7s-6-.1-8.100-.7c-1-.3-1.700-1-2-2-.4-1.500-.6-3.200-.6-5s.2-3.500.6-5c.3-1 1-1.700 2-2zM9.700 8.400v7.200L16 12z"
    />
  ),
};
/** For accounts on any other site */
const LINK = (
  <g fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M10 14a4.500 4.500 0 0 0 6.400 0l3.300-3.300a4.500 4.500 0 0 0-6.400-6.400L12 5.600" />
    <path d="M14 10a4.500 4.500 0 0 0-6.400 0l-3.300 3.300a4.500 4.500 0 0 0 6.400 6.400l1.300-1.300" />
  </g>
);

/** A site's logo in the text colour. Decorative: put the site's name beside it or on the link. */
export function SiteIcon({ site }: { site: string }) {
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true" focusable="false">
      {ICONS[site.trim().toLowerCase()] ?? LINK}
    </svg>
  );
}
