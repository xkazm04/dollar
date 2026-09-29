// The programme: the shared project data, indexed the way the cinema needs it.
import {
  categoryInfo,
  featuredProjects,
  getRelatedProjects,
  projects,
  techStackInfo,
  type Project,
  type TechStack,
} from "@/data/projects";
import { pad2 } from "../lib/math";

export type ReelMode = "all" | "feat";

export const REELS: readonly Project[] = projects;
export const REEL_COUNT = projects.length;

const indexById = new Map(projects.map((p, k) => [p.id, k] as const));

export const FEATURED: ReadonlySet<number> = new Set(
  featuredProjects.map((p) => indexById.get(p.id)).filter((k): k is number => k !== undefined),
);

/** Reels each project names as related (outgoing links). */
export const DIRECT: readonly (readonly number[])[] = projects.map((p, k) =>
  getRelatedProjects(p.id)
    .map((q) => indexById.get(q.id))
    .filter((m): m is number => m !== undefined && m !== k),
);

/** Related in either direction, used for splice lines and highlighting. */
export const RELATED: readonly (readonly number[])[] = projects.map((_, k) => {
  const set = new Set<number>(DIRECT[k]);
  DIRECT.forEach((out, m) => {
    if (m !== k && out.includes(k)) set.add(m);
  });
  return [...set];
});

/** How many apps use each technology ("×10" on the credits chips). */
export const TECH_COUNT: Partial<Record<TechStack, number>> = projects.reduce<Partial<Record<TechStack, number>>>(
  (acc, p) => {
    p.techStack.forEach((t) => {
      acc[t] = (acc[t] ?? 0) + 1;
    });
    return acc;
  },
  {},
);

export const LIVE_INDEX = projects.findIndex((p) => p.status === "live");
export const IN_PRODUCTION = projects.filter((p) => p.status !== "live").length;

export const isLive = (p: Project) => p.status === "live";
export const progressOf = (p: Project) => (isLive(p) ? 100 : (p.progress ?? 0));
export const statusText = (p: Project) => (isLive(p) ? "Live" : `${progressOf(p)}% shot`);
export const reelNo = (k: number) => pad2(k + 1);

export const isVisible = (k: number, mode: ReelMode) => mode === "all" || FEATURED.has(k);
export const visibleReels = (mode: ReelMode) => REELS.map((_, k) => k).filter((k) => isVisible(k, mode));

export function techInfo(key: TechStack) {
  return techStackInfo[key] ?? { label: key, color: "#888888" };
}

export function categoryOf(p: Project) {
  return categoryInfo[p.category] ?? { label: p.category, color: p.accentColor, icon: "" };
}

/** Hyper's real assets; the other apps get stylised key art until they premiere. */
export const HYPER_LOGO = "/logos/hyper.svg";
export const HYPER_SCREENSHOT = "/grimoire.png";
export const logoFor = (p: Project) => (p.id === "hyper" ? HYPER_LOGO : null);
