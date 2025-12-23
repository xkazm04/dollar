"use client";

import { memo, ReactNode } from "react";
import { motion } from "framer-motion";
import { useLazyLoad } from "../hooks/useLazyLoad";

interface LazyRowProps {
  children: ReactNode;
  height?: number;
  index: number;
  className?: string;
}

// Skeleton placeholder while loading
const RowSkeleton = memo(function RowSkeleton({ height }: { height: number }) {
  return (
    <div
      className="flex items-center gap-4 px-5 py-4 border-b border-white/5"
      style={{ height, background: "rgba(255,255,255,0.01)" }}
    >
      {/* Icon skeleton */}
      <div className="w-9 h-9 rounded-lg bg-white/5 animate-pulse" />
      {/* Text skeleton */}
      <div className="flex-1">
        <div className="h-3 w-24 bg-white/5 rounded animate-pulse mb-2" />
        <div className="h-2 w-16 bg-white/5 rounded animate-pulse" />
      </div>
      {/* Bar skeletons */}
      <div className="flex-1 flex gap-2">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="flex-1 h-3 bg-white/5 rounded animate-pulse" />
        ))}
      </div>
    </div>
  );
});

export const LazyRow = memo(function LazyRow({
  children,
  height = 80,
  index,
  className = "",
}: LazyRowProps) {
  const { ref, isVisible, hasLoaded } = useLazyLoad<HTMLDivElement>({
    rootMargin: "200px",
    triggerOnce: true,
  });

  return (
    <div ref={ref} className={className} style={{ minHeight: height }}>
      {hasLoaded ? (
        <motion.div
          initial={{ opacity: 0, x: -40, filter: "blur(8px)" }}
          animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          {children}
        </motion.div>
      ) : (
        <RowSkeleton height={height} />
      )}
    </div>
  );
});

export default LazyRow;
