"use client";

import { memo, useState, useMemo, lazy, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects as allProjects, type Project } from "@/data/projects";
import { getRoadmapForProject } from "./roadmapData";
import type { RoadmapView } from "./types";
import {
  BackgroundEffects,
  FilmBorders,
  PageHeader,
  RoadmapViewSwitcher,
  TimelineZoom,
  FilterControls,
  ViewSkeleton,
  type TimelineZoomLevel,
  type FilterState,
  type SortState,
} from "./components";
import { useDeferredRender } from "./hooks";

// Lazy load view components for code splitting
const QuarterlyView = lazy(() => import("./components/QuarterlyView"));
const MilestonesView = lazy(() => import("./components/MilestonesView"));
const FeaturesView = lazy(() => import("./components/FeaturesView"));

const defaultFilters: FilterState = {
  status: ["live", "development"],
  categories: ["ai-tools", "productivity", "creative", "business", "developer"],
  progressRange: [0, 100],
};

const defaultSort: SortState = {
  by: "name",
  direction: "asc",
};

export const Roadmap = memo(function Roadmap() {
  const [currentView, setCurrentView] = useState<RoadmapView>("quarterly");
  const [zoomLevel, setZoomLevel] = useState<TimelineZoomLevel>("year");
  const [filters, setFilters] = useState<FilterState>(defaultFilters);
  const [sort, setSort] = useState<SortState>(defaultSort);

  // Defer non-critical visual elements
  const showBackgroundEffects = useDeferredRender(100);
  const showFilmBorders = useDeferredRender(200);

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    let result = allProjects.filter((project) => {
      // Status filter
      if (!filters.status.includes(project.status)) return false;
      // Category filter
      if (!filters.categories.includes(project.category)) return false;
      // Progress filter
      const progress = project.progress || 100;
      if (progress < filters.progressRange[0] || progress > filters.progressRange[1]) return false;
      return true;
    });

    // Sort
    result = [...result].sort((a, b) => {
      let comparison = 0;
      switch (sort.by) {
        case "name":
          comparison = a.shortName.localeCompare(b.shortName);
          break;
        case "progress":
          comparison = (a.progress || 100) - (b.progress || 100);
          break;
        case "category":
          comparison = a.category.localeCompare(b.category);
          break;
      }
      return sort.direction === "asc" ? comparison : -comparison;
    });

    return result;
  }, [filters, sort]);

  return (
    <div
      className="relative min-h-screen overflow-hidden"
      style={{ background: "#080808" }}
    >
      {/* Background effects - deferred for faster initial paint */}
      {showBackgroundEffects && <BackgroundEffects />}

      {/* Film sprocket borders - deferred for faster initial paint */}
      {showFilmBorders && <FilmBorders />}

      {/* Main content area */}
      <motion.div
        className="relative z-10 mx-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Page header with filter controls */}
        <div className="flex items-center justify-between">
          <PageHeader />
        </div>

        {/* Filter bar */}
        <motion.div
          className="flex items-center justify-between mt-4 mb-2 px-2"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <FilterControls
            filters={filters}
            sort={sort}
            onFiltersChange={setFilters}
            onSortChange={setSort}
          />
          <motion.div
            className="text-xs text-white/40"
            key={filteredProjects.length}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            Showing {filteredProjects.length} of {allProjects.length} projects
          </motion.div>
        </motion.div>

        {/* Glassmorphism container */}
        <motion.div
          className="mb-20 rounded-xl overflow-hidden"
          style={{
            background: "rgba(0,0,0,0.7)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 8px 32px rgba(0,0,0,0.5)",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          {/* View content with lazy loading and transitions */}
          <Suspense fallback={<ViewSkeleton />}>
            <AnimatePresence mode="wait">
              {currentView === "quarterly" && (
                <QuarterlyView
                  key="quarterly"
                  projects={filteredProjects}
                  getRoadmap={getRoadmapForProject}
                />
              )}
              {currentView === "milestones" && (
                <MilestonesView
                  key="milestones"
                  projects={filteredProjects}
                  getRoadmap={getRoadmapForProject}
                />
              )}
              {currentView === "features" && (
                <FeaturesView
                  key="features"
                  projects={filteredProjects}
                />
              )}
            </AnimatePresence>
          </Suspense>
        </motion.div>
      </motion.div>

      {/* View switcher */}
      <RoadmapViewSwitcher
        currentView={currentView}
        onViewChange={setCurrentView}
      />

      {/* Timeline zoom controls */}
      <TimelineZoom
        zoomLevel={zoomLevel}
        onZoomChange={setZoomLevel}
      />
    </div>
  );
});

export default Roadmap;
