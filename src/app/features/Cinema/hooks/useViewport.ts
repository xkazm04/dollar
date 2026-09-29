import { useSyncExternalStore } from "react";

export interface Viewport {
  w: number;
  h: number;
}

let cached: Viewport | null = null;

function subscribe(onChange: () => void) {
  window.addEventListener("resize", onChange);
  return () => window.removeEventListener("resize", onChange);
}

function getSnapshot(): Viewport {
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (!cached || cached.w !== w || cached.h !== h) cached = { w, h };
  return cached;
}

const getServerSnapshot = () => null;

/** Window size, or null during SSR and hydration (the stage is laid out from it on the client only). */
export function useViewport(): Viewport | null {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
