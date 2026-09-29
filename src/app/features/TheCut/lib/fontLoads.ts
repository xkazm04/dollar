/**
 * Calls `cb` whenever web fonts finish loading (text metrics change). `document.fonts.ready` alone is not
 * enough: it can resolve before a lazily-loaded face has even started loading.
 */
export function subscribeFontLoads(cb: () => void): () => void {
  const fonts = typeof document !== "undefined" ? document.fonts : undefined;
  if (!fonts) return () => {};
  let alive = true;
  const run = () => {
    if (alive) cb();
  };
  fonts.ready.then(run);
  fonts.addEventListener("loadingdone", run);
  return () => {
    alive = false;
    fonts.removeEventListener("loadingdone", run);
  };
}
