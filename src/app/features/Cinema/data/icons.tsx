import { createElement } from "react";
import { AudioLines, type LucideIcon, type LucideProps } from "lucide-react";
import type { Project } from "@/data/projects";

// The shared data still gives Aidio Gen (a music app) its legacy shield; the cinema draws a waveform.
const ICON_OVERRIDES: Readonly<Record<string, LucideIcon>> = {
  sentinel: AudioLines,
};

export function reelIcon(p: Project): LucideIcon {
  return ICON_OVERRIDES[p.id] ?? p.icon;
}

/** The app's mark, as drawn on reel hubs, badges and chips. */
export function ReelMark({ project, ...props }: { project: Project } & LucideProps) {
  return createElement(reelIcon(project), { strokeWidth: 1.6, "aria-hidden": true, ...props });
}
