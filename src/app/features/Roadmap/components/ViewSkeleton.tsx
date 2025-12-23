"use client";

import { memo } from "react";

const SkeletonRow = memo(function SkeletonRow({ index }: { index: number }) {
  return (
    <div
      className="flex items-stretch border-b border-white/5 animate-pulse"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="w-56 flex-shrink-0 flex items-center gap-3 px-5 py-4 border-r border-white/10">
        <div className="w-9 h-9 rounded-lg bg-white/5" />
        <div className="flex-1">
          <div className="h-4 w-20 bg-white/5 rounded mb-2" />
          <div className="h-2 w-12 bg-white/5 rounded" />
        </div>
      </div>
      <div className="flex-1 grid grid-cols-4 gap-4 p-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="h-12 bg-white/5 rounded-lg" />
        ))}
      </div>
    </div>
  );
});

const SkeletonHeader = memo(function SkeletonHeader() {
  return (
    <div
      className="flex items-stretch border-b border-white/10"
      style={{ background: "rgba(8,8,8,0.95)" }}
    >
      <div className="w-56 flex-shrink-0 flex items-center px-5 py-3 border-r border-white/10">
        <div className="h-3 w-16 bg-white/10 rounded" />
      </div>
      <div className="flex-1 grid grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center justify-center py-3 border-r border-white/5 last:border-r-0">
            <div className="h-4 w-8 bg-white/10 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
});

export const ViewSkeleton = memo(function ViewSkeleton() {
  return (
    <div className="relative">
      <SkeletonHeader />
      <div className="max-h-[calc(100vh-260px)] overflow-hidden">
        {[0, 1, 2, 3, 4].map((index) => (
          <SkeletonRow key={index} index={index} />
        ))}
      </div>
    </div>
  );
});

export default ViewSkeleton;
