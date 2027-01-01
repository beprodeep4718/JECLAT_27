/** Where a committee member's handle leads. In the order the icons show. */
export const PROFILES = {
  instagram: { name: "Instagram", base: "https://www.instagram.com/", hosts: ["instagram.com"] },
  linkedin: { name: "LinkedIn", base: "https://www.linkedin.com/in/", hosts: ["linkedin.com", "lnkd.in"] },
  facebook: { name: "Facebook", base: "https://www.facebook.com/", hosts: ["facebook.com", "fb.com", "fb.me"] },
} as const;

export type ProfileSite = keyof typeof PROFILES;
export const PROFILE_SITES = Object.keys(PROFILES) as ProfileSite[];

/**
 * Turns whatever was typed ("@name", "name", "instagram.com/name", a shared link) into a link.
 * Undefined when it isn't a handle or belongs to another site, so a typo never becomes a dead icon.
 */
export function profileUrl(site: ProfileSite, typed: string | undefined): string | undefined {
  const text = typed?.trim();
  if (!text) return undefined;
  const { base, hosts } = PROFILES[site];
  const isLink = /^https?:\/\//i.test(text) || text.includes("/");
  if (!isLink) return /\s/.test(text) ? undefined : base + encodeURIComponent(text.replace(/^@/, ""));
  try {
    const url = new URL(text.replace(/^(https?:\/\/)?/i, "https://"));
    if (!hosts.some((h) => url.hostname === h || url.hostname.endsWith(`.${h}`)) || url.pathname === "/") return undefined;
    // what follows "?" in a shared link is tracking, except on Facebook, where it can be the profile's id
    if (site !== "facebook") url.search = "";
    return url.href;
  } catch {
    return undefined;
  }
}
