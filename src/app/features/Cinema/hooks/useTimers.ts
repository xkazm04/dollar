import { useCallback, useEffect, useRef } from "react";

/**
 * Choreography timeouts that are all cleared on unmount. With reduced motion every beat is
 * compressed to a few frames, so state still advances but nothing lingers.
 */
export function useTimers(reduced: boolean) {
  const ids = useRef(new Set<ReturnType<typeof setTimeout>>());
  const reducedRef = useRef(reduced);

  useEffect(() => {
    reducedRef.current = reduced;
  }, [reduced]);

  useEffect(() => {
    const pending = ids.current;
    return () => {
      pending.forEach(clearTimeout);
      pending.clear();
    };
  }, []);

  const later = useCallback((ms: number, fn: () => void) => {
    const id = setTimeout(
      () => {
        ids.current.delete(id);
        fn();
      },
      reducedRef.current ? Math.min(ms, 30) : ms,
    );
    ids.current.add(id);
  }, []);

  return later;
}
