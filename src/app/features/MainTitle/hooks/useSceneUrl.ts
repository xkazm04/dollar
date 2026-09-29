"use client";

import { useEffect, useRef } from "react";
import { BRAND, TITLE_COPY } from "../data/copy";
import type { SceneModel } from "../types";

function setHash(id: string | null) {
  const { pathname, search } = window.location;
  window.history.replaceState(window.history.state, "", id ? `${pathname}${search}#${id}` : `${pathname}${search}`);
}

/** The app id in the URL hash, if any (a shared deep link to a scene). */
export function readSceneHash(): string | null {
  const id = window.location.hash.slice(1);
  return id ? decodeURIComponent(id) : null;
}

/**
 * Mirrors the current scene into the document title and the URL hash (#hyper), so a scene can
 * be shared. Both are restored when the view unmounts. Nothing is written while `enabled` is false
 * (during the intro), so a deep link survives until it has been honoured.
 */
export function useSceneUrl(scene: SceneModel, enabled: boolean): void {
  const originalTitle = useRef<string | null>(null);

  useEffect(() => {
    originalTitle.current = document.title;
    return () => {
      if (originalTitle.current !== null) document.title = originalTitle.current;
      if (window.location.hash) setHash(null);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    document.title = scene.kind === "title" ? `${BRAND.name} — ${TITLE_COPY.sceneName}` : `${scene.name} — ${BRAND.name}`;
    setHash(scene.kind === "app" ? scene.project.id : null);
  }, [scene, enabled]);
}
