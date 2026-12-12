/**
 * The site's pages, in HUD order. The shell shows every page in the HUD switcher and the
 * chapters sheet, so adding a route here is what makes it reachable from everywhere.
 */
export type SitePage = {
  href: "/" | "/optimism";
  /** File name without `.md`; must match the page's `DaybreakShell` `file` prop. */
  file: string;
  /** What the page is, for the chapters sheet. */
  blurb: string;
};

export const sitePages: readonly SitePage[] = [
  { href: "/", file: "dinesh", blurb: "portfolio: work, path, and how I build" },
  { href: "/optimism", file: "optimist", blurb: "field guide: building like tomorrow is worth it" },
];
