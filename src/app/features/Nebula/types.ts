import { Project } from "@/data/projects";
import { OrbitMode } from "@/components/ui/OrbitModeSwitcher";

export interface NebulaProps {
    projects: Project[];
    orbitMode: OrbitMode;
}
