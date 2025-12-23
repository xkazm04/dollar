"use client";

import { useState, useEffect, useRef, useCallback } from "react";

interface UseLazyLoadOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
}

export function useLazyLoad<T extends HTMLElement = HTMLDivElement>(
  options: UseLazyLoadOptions = {}
) {
  const { threshold = 0.1, rootMargin = "100px", triggerOnce = true } = options;
  const [isVisible, setIsVisible] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || (triggerOnce && hasLoaded)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setHasLoaded(true);
          if (triggerOnce) {
            observer.unobserve(element);
          }
        } else if (!triggerOnce) {
          setIsVisible(false);
        }
      },
      { threshold, rootMargin }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold, rootMargin, triggerOnce, hasLoaded]);

  return { ref, isVisible, hasLoaded };
}

// Hook for staggered batch loading
export function useProgressiveLoad(totalItems: number, batchSize: number = 3, delayMs: number = 50) {
  const [loadedCount, setLoadedCount] = useState(batchSize);

  useEffect(() => {
    if (loadedCount >= totalItems) return;

    const timer = setTimeout(() => {
      setLoadedCount((prev) => Math.min(prev + batchSize, totalItems));
    }, delayMs);

    return () => clearTimeout(timer);
  }, [loadedCount, totalItems, batchSize, delayMs]);

  return loadedCount;
}

// Hook for deferred rendering (waits for idle time)
export function useDeferredRender(delay: number = 100) {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(() => setShouldRender(true), { timeout: delay });
      return () => cancelIdleCallback(id);
    } else {
      const timer = setTimeout(() => setShouldRender(true), delay);
      return () => clearTimeout(timer);
    }
  }, [delay]);

  return shouldRender;
}
