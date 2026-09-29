// Production-stage vocabulary used by the marquee when a reel is hovered.
import type { Project } from "@/data/projects";

export interface Stage {
  label: string;
  short: string;
}

export function stageOf(p: Project): Stage {
  if (p.status === "live") return { label: "Now showing", short: "Live" };
  const progress = p.progress ?? 0;
  if (progress >= 60) return { label: "Post-production", short: "Post" };
  if (progress >= 35) return { label: "Principal photography", short: "Shooting" };
  return { label: "Pre-production", short: "Pre-prod" };
}

export const TAGLINE = "Premium tools, accessible price";
