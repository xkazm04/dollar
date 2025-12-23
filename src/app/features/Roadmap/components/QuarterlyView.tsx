"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import type { ProjectRoadmap, Quarter } from "../types";
import { MilestoneBar } from "./MilestoneBar";
import { TodayIndicator } from "./TodayIndicator";
import { LazyRow } from "./LazyRow";
import { useProgressiveLoad, useDeferredRender } from "../hooks";

const quarterMonths: Record<Quarter, string> = {
  Q1: "Jan - Mar",
  Q2: "Apr - Jun",
  Q3: "Jul - Sep",
  Q4: "Oct - Dec",
};

interface QuarterlyViewProps {
  projects: Project[];
  getRoadmap: (id: string) => ProjectRoadmap | undefined;
}

const QuarterlyHeader = memo(function QuarterlyHeader() {
  const quarters: Quarter[] = ["Q1", "Q2", "Q3", "Q4"];

  return (
    <div
      className="sticky top-0 z-30 flex items-stretch border-b border-white/10"
      style={{ background: "rgba(8,8,8,0.95)", backdropFilter: "blur(10px)" }}
    >
      <div className="w-56 flex-shrink-0 flex items-center px-5 py-3 border-r border-white/10">
        <span className="text-xs font-medium text-white/30 uppercase tracking-wider">Projects</span>
      </div>
      <div className="flex-1 grid grid-cols-4">
        {quarters.map((quarter, index) => (
          <div
            key={quarter}
            className="flex flex-col items-center justify-center py-3 border-r border-white/5 last:border-r-0"
          >
            <span className="text-base font-bold text-white" style={{ textShadow: "0 0 20px rgba(255,200,100,0.3)" }}>
              {quarter}
            </span>
            <span className="text-[9px] text-white/40 uppercase tracking-wider mt-0.5">
              {quarterMonths[quarter]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});

const QuarterlyRow = memo(function QuarterlyRow({
  project,
  roadmap,
}: {
  project: Project;
  roadmap: ProjectRoadmap;
}) {
  const Icon = project.icon;
  const isLive = project.status === "live";

  return (
    <div
      className="flex items-stretch border-b border-white/5 group relative hover:bg-white/[0.02] transition-colors"
      style={{ background: "rgba(255,255,255,0.01)" }}
    >
      <div className="w-56 flex-shrink-0 flex items-center gap-3 px-5 py-4 border-r border-white/10">
        <div
          className={`w-9 h-9 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
          style={{ boxShadow: `0 0 15px ${project.accentColor}40` }}
        >
          <Icon size={18} className="text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-sm truncate" style={{ color: project.accentColor }}>
              {project.shortName}
            </span>
            {isLive && (
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
            )}
          </div>
          <span className="text-[9px] text-white/40 uppercase tracking-wider">
            {isLive ? "Live" : `${project.progress}%`}
          </span>
        </div>
      </div>
      <div className="flex-1 grid grid-cols-4">
        {roadmap.quarters.map((milestone, i) => (
          <div key={milestone.quarter} className="border-r border-white/5 last:border-r-0">
            <MilestoneBar milestone={milestone} gradient={project.gradient} accentColor={project.accentColor} index={i} />
          </div>
        ))}
      </div>
    </div>
  );
});

export const QuarterlyView = memo(function QuarterlyView({ projects, getRoadmap }: QuarterlyViewProps) {
  const showTodayIndicator = useDeferredRender(300);
  const loadedCount = useProgressiveLoad(projects.length, 1, 1000);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <QuarterlyHeader />
      <div className="relative max-h-[calc(100vh-260px)] overflow-y-auto">
        {showTodayIndicator && <TodayIndicator offsetLeft={224} />}
        {projects.slice(0, loadedCount).map((project, index) => {
          const roadmap = getRoadmap(project.id);
          if (!roadmap) return null;
          return (
            <LazyRow key={project.id} index={index} height={73}>
              <QuarterlyRow project={project} roadmap={roadmap} />
            </LazyRow>
          );
        })}
      </div>
    </motion.div>
  );
});

export default QuarterlyView;
