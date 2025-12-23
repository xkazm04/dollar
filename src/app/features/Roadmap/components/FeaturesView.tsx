"use client";

import { memo, useMemo } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import type { Project } from "@/data/projects";
import { TodayIndicator } from "./TodayIndicator";
import { UpvoteButton } from "./UpvoteButton";
import { LazyRow } from "./LazyRow";
import { useFeatureUpvotes, useProgressiveLoad, useDeferredRender } from "../hooks";

interface FeaturesViewProps {
  projects: Project[];
}

function generateFeatureTimeline(project: Project) {
  const baseProgress = project.progress || 100;
  return project.features.map((feature, index) => {
    const startQ = Math.floor(index / 1.5) + 1;
    const endQ = Math.min(startQ + 1 + Math.floor(Math.random() * 2), 4);
    const featureProgress = Math.min(100, baseProgress + (index === 0 ? 20 : index === 1 ? 0 : -20));
    return {
      ...feature,
      startQuarter: startQ,
      endQuarter: endQ,
      progress: Math.max(0, Math.min(100, featureProgress)),
    };
  });
}

const FeatureBar = memo(function FeatureBar({
  feature,
  featureKey,
  accentColor,
  gradient,
  upvoteData,
  onUpvote,
  index,
}: {
  feature: ReturnType<typeof generateFeatureTimeline>[0];
  featureKey: string;
  accentColor: string;
  gradient: string;
  upvoteData: { count: number; voted: boolean };
  onUpvote: () => void;
  index: number;
}) {
  const startPercent = ((feature.startQuarter - 1) / 4) * 100;
  const widthPercent = ((feature.endQuarter - feature.startQuarter + 1) / 4) * 100;

  return (
    <div className="relative h-8 mb-1.5">
      <motion.div
        className="absolute top-0 h-full rounded-md overflow-hidden group cursor-pointer transition-all hover:scale-[1.02] hover:z-10"
        style={{
          left: `${startPercent}%`,
          width: `${widthPercent}%`,
          background: "rgba(255,255,255,0.03)",
          border: `1px solid ${accentColor}30`,
        }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4, delay: 0.3 + index * 0.15 }}
      >
        {/* Animated progress fill */}
        <motion.div
          className={`h-full bg-gradient-to-r ${gradient} relative overflow-hidden`}
          style={{ opacity: 0.7 }}
          initial={{ width: 0 }}
          animate={{ width: `${feature.progress}%` }}
          transition={{
            duration: 0.8,
            delay: 0.5 + index * 0.15,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        >
          {/* Light sweep effect */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)`,
              width: "40%",
            }}
            initial={{ x: "-100%" }}
            animate={{ x: "350%" }}
            transition={{
              duration: 1,
              delay: 0.8 + index * 0.15,
              ease: "easeOut",
            }}
          />
        </motion.div>

        <div className="absolute inset-0 flex items-center px-2 gap-1.5">
          <Sparkles size={10} style={{ color: accentColor }} className="flex-shrink-0" />
          <span className="text-[9px] font-semibold text-white truncate">{feature.label}</span>
          <div className="ml-auto flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
            <UpvoteButton
              count={upvoteData.count}
              voted={upvoteData.voted}
              onToggle={onUpvote}
              accentColor={accentColor}
            />
          </div>
          <span className="text-[8px] font-mono text-white/50 flex-shrink-0 group-hover:hidden">
            {feature.progress}%
          </span>
        </div>
      </motion.div>
    </div>
  );
});

const FeatureRow = memo(function FeatureRow({
  project,
  getUpvoteData,
  toggleUpvote,
}: {
  project: Project;
  getUpvoteData: (key: string) => { count: number; voted: boolean };
  toggleUpvote: (key: string) => void;
}) {
  const Icon = project.icon;
  const featureTimeline = useMemo(() => generateFeatureTimeline(project), [project]);

  return (
    <div
      className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
      style={{ background: "rgba(255,255,255,0.01)" }}
    >
      <div className="flex items-stretch">
        <div className="w-48 flex-shrink-0 flex items-center gap-3 px-5 py-4 border-r border-white/10">
          <div
            className={`w-9 h-9 rounded-lg bg-gradient-to-br ${project.gradient} flex items-center justify-center`}
            style={{ boxShadow: `0 0 15px ${project.accentColor}40` }}
          >
            <Icon size={18} className="text-white" />
          </div>
          <div className="min-w-0">
            <span className="font-bold text-sm truncate block" style={{ color: project.accentColor }}>
              {project.shortName}
            </span>
            <span className="text-[9px] text-white/40">{project.features.length} features</span>
          </div>
        </div>

        <div className="flex-1 relative py-3 px-3">
          <div className="absolute inset-0 flex pointer-events-none">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="flex-1 border-r border-white/5 last:border-r-0" />
            ))}
          </div>

          <div className="relative z-10">
            {featureTimeline.map((feature, index) => {
              const featureKey = `${project.id}-${feature.label}`;
              return (
                <FeatureBar
                  key={feature.label}
                  feature={feature}
                  featureKey={featureKey}
                  accentColor={project.accentColor}
                  gradient={project.gradient}
                  upvoteData={getUpvoteData(featureKey)}
                  onUpvote={() => toggleUpvote(featureKey)}
                  index={index}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
});

export const FeaturesView = memo(function FeaturesView({ projects }: FeaturesViewProps) {
  const { getUpvoteData, toggleUpvote } = useFeatureUpvotes();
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
      <div
        className="sticky top-0 z-30 flex items-stretch border-b border-white/10"
        style={{ background: "rgba(8,8,8,0.95)", backdropFilter: "blur(10px)" }}
      >
        <div className="w-48 flex-shrink-0 flex items-center px-5 py-3 border-r border-white/10">
          <span className="text-xs font-medium text-white/30 uppercase tracking-wider">Project</span>
        </div>
        <div className="flex-1 grid grid-cols-4">
          {["Q1", "Q2", "Q3", "Q4"].map((quarter) => (
            <div
              key={quarter}
              className="flex items-center justify-center py-3 border-r border-white/5 last:border-r-0"
            >
              <span className="text-sm font-bold" style={{ color: "#06b6d4", textShadow: "0 0 15px rgba(6,182,212,0.3)" }}>
                {quarter}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative max-h-[calc(100vh-260px)] overflow-y-auto">
        {showTodayIndicator && <TodayIndicator offsetLeft={192} />}
        {projects.slice(0, loadedCount).map((project, index) => (
          <LazyRow key={project.id} index={index} height={120}>
            <FeatureRow
              project={project}
              getUpvoteData={getUpvoteData}
              toggleUpvote={toggleUpvote}
            />
          </LazyRow>
        ))}
      </div>

      <div className="flex items-center justify-center gap-6 py-3 border-t border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-2 rounded bg-gradient-to-r from-violet-500 to-purple-600 opacity-70" />
          <span className="text-[9px] text-white/40 uppercase tracking-wider">In Progress</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-2 rounded bg-white/10" />
          <span className="text-[9px] text-white/40 uppercase tracking-wider">Planned</span>
        </div>
        <div className="flex items-center gap-2 text-[9px] text-white/40">
          <span>Hover features to</span>
          <span className="text-pink-400">upvote</span>
        </div>
      </div>
    </motion.div>
  );
});

export default FeaturesView;
