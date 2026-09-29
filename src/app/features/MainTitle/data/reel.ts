// The edit: scene 0 is the main title, then one scene per app in data order.

import {
  categoryInfo,
  featuredProjects,
  getRelatedProjects,
  projects,
  techStackInfo,
  type Project,
} from "@/data/projects";
import { toneFromAccent } from "../lib/color";
import { productionStage } from "../lib/format";
import type { AppSceneModel, SceneModel, TitleSceneModel } from "../types";
import { TITLE_COPY } from "./copy";
import { DEFAULT_ART, SCENE_ART, TITLE_TONE } from "./sceneArt";

/** Seconds each scene holds while the trailer plays. */
export const SCENE_DURATION = 6;

export function buildReel(list: Project[], featured: Project[]): SceneModel[] {
  const featuredIds = new Set(featured.map((p) => p.id));
  const indexById = new Map(list.map((p, i) => [p.id, i + 1]));
  const title: TitleSceneModel = { kind: "title", index: 0, name: TITLE_COPY.sceneName, tone: TITLE_TONE };

  const apps = list.map((project, i): AppSceneModel => {
    const art = SCENE_ART[project.id] ?? DEFAULT_ART;
    return {
      kind: "app",
      index: i + 1,
      name: project.name,
      tone: art.grade ?? toneFromAccent(project.accentColor),
      project,
      art,
      stage: productionStage(project),
      featured: featuredIds.has(project.id),
      categoryLabel: categoryInfo[project.category]?.label ?? project.category,
      techLabels: project.techStack.map((k) => techStackInfo[k]?.label ?? k),
      related: [],
    };
  });

  // Related links need every scene's index and field colour, so they are resolved in a second pass.
  for (const scene of apps) {
    scene.related = getRelatedProjects(scene.project.id).flatMap((rel) => {
      const index = indexById.get(rel.id);
      return index ? [{ index, name: rel.name, field: apps[index - 1].tone.field }] : [];
    });
  }

  return [title, ...apps];
}

export const REEL: readonly SceneModel[] = buildReel(projects, featuredProjects);
export const SCENE_COUNT = REEL.length;
export const REEL_DURATION = SCENE_COUNT * SCENE_DURATION;
export const APP_SCENES = REEL.filter((s): s is AppSceneModel => s.kind === "app");
