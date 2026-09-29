import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import type { AppArt } from "./data/sceneArt";

/** A scene's colour grade. `field` is the paper background, `ink` the type colour. */
export interface Tone {
  field: string;
  ink: string;
  /** Darker cut-paper layer (shadows, discs, decor bars). */
  deep: string;
  /** Lighter cut-paper layer (highlights). */
  hi: string;
}

export interface ProductionStage {
  /** e.g. "Principal photography". */
  name: string;
  /** Clip-sized label, e.g. "Shooting". */
  short: string;
  pct: number;
}

export interface RelatedScene {
  index: number;
  name: string;
  field: string;
}

export interface TitleSceneModel {
  kind: "title";
  index: 0;
  name: string;
  tone: Tone;
}

export interface AppSceneModel {
  kind: "app";
  index: number;
  name: string;
  tone: Tone;
  project: Project;
  art: AppArt;
  stage: ProductionStage;
  featured: boolean;
  categoryLabel: string;
  techLabels: string[];
  related: RelatedScene[];
}

export type SceneModel = TitleSceneModel | AppSceneModel;

/** Inline style that may also set CSS custom properties. */
export type CSSVars = CSSProperties & Record<`--${string}`, string | number>;

export interface GoOptions {
  /** Move focus to the new scene's heading once it is on stage (used by in-scene links). */
  focusHeading?: boolean;
}
