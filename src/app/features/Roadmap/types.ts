import type { Project } from "@/data/projects";

export type Quarter = "Q1" | "Q2" | "Q3" | "Q4";

export type RoadmapView = "quarterly" | "milestones" | "features";

export interface QuarterMilestone {
  quarter: Quarter;
  targetProgress: number; // 0-100
  milestoneLabel: string; // e.g., "Beta Release"
  keyDeliverables: string[];
}

export interface ProjectRoadmap {
  projectId: string;
  quarters: QuarterMilestone[];
}

export interface RoadmapProps {
  projects: Project[];
}

export interface SwimlaneProps {
  project: Project;
  roadmap: ProjectRoadmap;
  index: number;
}

export interface MilestoneBarProps {
  milestone: QuarterMilestone;
  gradient: string;
  accentColor: string;
  index: number;
}

export interface TimelineHeaderProps {
  quarters: Quarter[];
}

// Animation constants (matching Projector theme)
export const SMOOTH_TRANSITION = {
  type: "spring" as const,
  stiffness: 300,
  damping: 30,
};

export const GPU_TRANSITION = {
  type: "tween" as const,
  ease: "easeOut" as const,
  duration: 0.3,
};
