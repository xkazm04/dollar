// The landing page's switchable views. Each view owns its whole screen, including its header;
// the page shell only mounts one at a time and hands it the <ViewTabs> to place in that header.

export const LANDING_VIEWS = [
  { id: "cinema", label: "Cinema" },
  { id: "title", label: "Main Title" },
  { id: "cut", label: "The Cut" },
] as const;

export type LandingViewId = (typeof LANDING_VIEWS)[number]["id"];

export const DEFAULT_VIEW: LandingViewId = "cinema";

export function parseView(value: string | string[] | undefined): LandingViewId {
  const v = Array.isArray(value) ? value[0] : value;
  return LANDING_VIEWS.some((view) => view.id === v) ? (v as LandingViewId) : DEFAULT_VIEW;
}

/** Props every landing view receives from the shell. */
export interface LandingViewProps {
  /** The view switcher; the view renders it inside its own header, styled via the CSS variables in ViewTabs. */
  tabs: React.ReactNode;
}

export const SOCIAL_LINKS = [
  { id: "linkedin", label: "LinkedIn", url: "https://linkedin.com/in/yourprofile" },
  { id: "x", label: "X", url: "https://x.com/yourprofile" },
] as const;
