import { Project } from "@/data/projects";
import { OrbitMode } from "@/components/ui/OrbitModeSwitcher";

export interface ProjectorProps {
  projects: Project[];
  orbitMode: OrbitMode;
}

export interface OrbitNodeProps {
  project: Project;
  index: number;
  total: number;
  isSelected: boolean;
  isInCenter: boolean;
  hasSelection: boolean;
  onClick: () => void;
  orbitRadius: number;
  mousePos: { x: number; y: number };
  onHover?: (isHovered: boolean) => void;
}

export interface ProjectedScreenProps {
  selectedProject: Project | null;
  isVisible: boolean;
  mousePos: { x: number; y: number };
}

export interface ProjectorBeamProps {
  isProjecting: boolean;
  accentColor: string;
  orbitCenterX: number;
}

// Animation transition to use GPU-accelerated properties
export const GPU_TRANSITION = {
  type: "spring" as const,
  stiffness: 200,
  damping: 25,
};

export const SMOOTH_TRANSITION = {
  duration: 0.5,
  ease: [0.4, 0, 0.2, 1] as const,
};

// Orbit configuration
export const ORBIT_CONFIG = {
  full: { radius: 300, nodeSize: 100, innerSize: 70 },
  featured: { radius: 340, nodeWidth: 160, nodeHeight: 70 },
  centerX: { idle: 50, projecting: 25 },
} as const;
