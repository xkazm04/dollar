"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { Flag, CheckCircle, Circle } from "lucide-react";
import type { Project } from "@/data/projects";
import type { ProjectRoadmap } from "../types";
import { TodayIndicator } from "./TodayIndicator";
import { AnimatedProgressBar } from "./AnimatedProgressBar";
import { LazyRow } from "./LazyRow";
import { useProgressiveLoad, useDeferredRender } from "../hooks";

interface MilestonesViewProps {
  projects: Project[];
  getRoadmap: (id: string) => ProjectRoadmap | undefined;
}

const MilestoneNode = memo(function MilestoneNode({
  label,
  progress,
  accentColor,
  index,
  isLast,
}: {
  label: string;
  progress: number;
  accentColor: string;
  index: number;
  isLast: boolean;
}) {
  const isComplete = progress === 100;
  const isActive = progress >= 50 && progress < 100;

  return (
    <div className="flex-1 flex flex-col items-center relative">
      {!isLast && (
        <div
          className="absolute top-4 left-1/2 w-full h-0.5"
          style={{ background: `linear-gradient(90deg, ${accentColor}40, ${accentColor}20)` }}
        />
      )}

      <div
        className="relative z-10 w-8 h-8 rounded-full flex items-center justify-center transition-all"
        style={{
          background: isComplete
            ? `linear-gradient(135deg, ${accentColor}, ${accentColor}80)`
            : isActive
            ? `linear-gradient(135deg, ${accentColor}40, ${accentColor}20)`
            : "rgba(255,255,255,0.05)",
          border: `2px solid ${isComplete || isActive ? accentColor : "rgba(255,255,255,0.1)"}`,
          boxShadow: isComplete ? `0 0 20px ${accentColor}50` : isActive ? `0 0 15px ${accentColor}30` : "none",
        }}
      >
        {isComplete ? (
          <CheckCircle size={16} className="text-white" />
        ) : isActive ? (
          <Flag size={14} style={{ color: accentColor }} className="animate-pulse" />
        ) : (
          <Circle size={14} className="text-white/30" />
        )}
      </div>

      <span
        className="mt-2 text-[10px] font-semibold uppercase tracking-wider text-center px-1"
        style={{ color: isComplete || isActive ? accentColor : "rgba(255,255,255,0.3)" }}
      >
        {label}
      </span>

      <span className="text-[8px] font-mono mt-1" style={{ color: "rgba(255,255,255,0.4)" }}>
        {progress}%
      </span>
    </div>
  );
});

const MilestoneRow = memo(function MilestoneRow({
  project,
  roadmap,
  index,
}: {
  project: Project;
  roadmap: ProjectRoadmap;
  index: number;
}) {
  const Icon = project.icon;
  const showProgressBar = useDeferredRender(200 + index * 30);

  return (
    <div
      className="flex items-center gap-6 px-6 py-5 border-b border-white/5 group hover:bg-white/[0.02] transition-colors"
      style={{ background: "rgba(255,255,255,0.01)" }}
    >
      <div className="w-44 flex-shrink-0 flex items-center gap-3">
        <div
          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
          style={{ boxShadow: `0 0 20px ${project.accentColor}40` }}
        >
          <Icon size={20} className="text-white" />
        </div>
        <div className="flex-1">
          <span className="font-bold text-sm" style={{ color: project.accentColor }}>
            {project.shortName}
          </span>
          <div className="flex items-center gap-2 mt-1 w-20">
            {showProgressBar ? (
              <AnimatedProgressBar
                progress={project.progress || 100}
                gradient={project.gradient}
                accentColor={project.accentColor}
                delay={0.1}
                height="h-1.5"
                showTrail={false}
              />
            ) : (
              <div className="h-1.5 w-full bg-white/5 rounded-full" />
            )}
            <span className="text-[9px] font-mono text-white/40">
              {project.progress || 100}%
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-start gap-2 pt-1">
        {roadmap.quarters.map((milestone, i) => (
          <MilestoneNode
            key={milestone.quarter}
            label={milestone.milestoneLabel}
            progress={milestone.targetProgress}
            accentColor={project.accentColor}
            index={i}
            isLast={i === roadmap.quarters.length - 1}
          />
        ))}
      </div>
    </div>
  );
});

export const MilestonesView = memo(function MilestonesView({ projects, getRoadmap }: MilestonesViewProps) {
  const showTodayIndicator = useDeferredRender(300);
  const loadedCount = useProgressiveLoad(projects.length, 4, 30);

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        className="sticky top-0 z-30 flex items-center px-6 py-4 border-b border-white/10"
        style={{ background: "rgba(8,8,8,0.95)", backdropFilter: "blur(10px)" }}
      >
        <div className="w-44 flex-shrink-0">
          <span className="text-xs font-medium text-white/30 uppercase tracking-wider">Project</span>
        </div>
        <div className="flex-1 flex justify-around">
          {["Foundation", "Development", "Polish", "Launch"].map((phase) => (
            <span
              key={phase}
              className="text-xs font-semibold uppercase tracking-wider"
              style={{ color: "rgba(255,200,100,0.6)", textShadow: "0 0 10px rgba(255,200,100,0.2)" }}
            >
              {phase}
            </span>
          ))}
        </div>
      </div>

      <div className="relative max-h-[calc(100vh-260px)] overflow-y-auto">
        {showTodayIndicator && <TodayIndicator offsetLeft={176} />}
        {projects.slice(0, loadedCount).map((project, index) => {
          const roadmap = getRoadmap(project.id);
          if (!roadmap) return null;
          return (
            <LazyRow key={project.id} index={index} height={100}>
              <MilestoneRow project={project} roadmap={roadmap} index={index} />
            </LazyRow>
          );
        })}
      </div>
    </motion.div>
  );
});

export default MilestonesView;
