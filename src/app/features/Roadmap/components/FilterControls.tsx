"use client";

import { memo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter, SortAsc, SortDesc, X, Check, ChevronDown } from "lucide-react";
import type { ProjectCategory } from "@/data/projects";

export type SortOption = "name" | "progress" | "category";
export type SortDirection = "asc" | "desc";

export interface FilterState {
  status: ("live" | "development")[];
  categories: ProjectCategory[];
  progressRange: [number, number];
}

export interface SortState {
  by: SortOption;
  direction: SortDirection;
}

interface FilterControlsProps {
  filters: FilterState;
  sort: SortState;
  onFiltersChange: (filters: FilterState) => void;
  onSortChange: (sort: SortState) => void;
}

const categoryColors: Record<ProjectCategory, string> = {
  "ai-tools": "#8b5cf6",
  productivity: "#06b6d4",
  creative: "#f97316",
  business: "#10b981",
  developer: "#6366f1",
};

const categoryLabels: Record<ProjectCategory, string> = {
  "ai-tools": "AI Tools",
  productivity: "Productivity",
  creative: "Creative",
  business: "Business",
  developer: "Developer",
};

export const FilterControls = memo(function FilterControls({
  filters,
  sort,
  onFiltersChange,
  onSortChange,
}: FilterControlsProps) {
  const [isOpen, setIsOpen] = useState(false);
  const activeFilterCount =
    (filters.status.length < 2 ? 1 : 0) +
    (filters.categories.length < 5 ? 1 : 0) +
    (filters.progressRange[0] > 0 || filters.progressRange[1] < 100 ? 1 : 0);

  const toggleStatus = (status: "live" | "development") => {
    const newStatus = filters.status.includes(status)
      ? filters.status.filter((s) => s !== status)
      : [...filters.status, status];
    if (newStatus.length > 0) {
      onFiltersChange({ ...filters, status: newStatus });
    }
  };

  const toggleCategory = (category: ProjectCategory) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    if (newCategories.length > 0) {
      onFiltersChange({ ...filters, categories: newCategories });
    }
  };

  const resetFilters = () => {
    onFiltersChange({
      status: ["live", "development"],
      categories: ["ai-tools", "productivity", "creative", "business", "developer"],
      progressRange: [0, 100],
    });
  };

  return (
    <div className="relative">
      {/* Toggle button */}
      <motion.button
        className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all"
        style={{
          background: isOpen ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
          border: `1px solid ${isOpen ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.08)"}`,
        }}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ background: "rgba(255,255,255,0.08)" }}
        whileTap={{ scale: 0.97 }}
      >
        <Filter size={14} className="text-white/60" />
        <span className="text-xs font-medium text-white/70">Filter</span>
        {activeFilterCount > 0 && (
          <motion.span
            className="flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-bold"
            style={{ background: "#f59e0b", color: "#000" }}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
          >
            {activeFilterCount}
          </motion.span>
        )}
        <ChevronDown
          size={12}
          className="text-white/40 transition-transform"
          style={{ transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </motion.button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="absolute top-full left-0 mt-2 w-72 rounded-xl overflow-hidden z-50"
            style={{
              background: "rgba(0,0,0,0.9)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.1)",
              boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
            }}
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
              <span className="text-sm font-semibold text-white">Filters & Sort</span>
              <motion.button
                className="text-white/40 hover:text-white/70 transition-colors"
                onClick={resetFilters}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={16} />
              </motion.button>
            </div>

            {/* Status filter */}
            <div className="px-4 py-3 border-b border-white/5">
              <span className="text-[10px] font-medium text-white/40 uppercase tracking-wider">
                Status
              </span>
              <div className="flex gap-2 mt-2">
                {(["live", "development"] as const).map((status) => {
                  const isActive = filters.status.includes(status);
                  return (
                    <motion.button
                      key={status}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all"
                      style={{
                        background: isActive
                          ? status === "live"
                            ? "rgba(16,185,129,0.2)"
                            : "rgba(245,158,11,0.2)"
                          : "rgba(255,255,255,0.05)",
                        border: `1px solid ${
                          isActive
                            ? status === "live"
                              ? "rgba(16,185,129,0.4)"
                              : "rgba(245,158,11,0.4)"
                            : "rgba(255,255,255,0.1)"
                        }`,
                        color: isActive
                          ? status === "live"
                            ? "#10b981"
                            : "#f59e0b"
                          : "rgba(255,255,255,0.5)",
                      }}
                      onClick={() => toggleStatus(status)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isActive && <Check size={10} />}
                      {status === "live" ? "Live" : "In Dev"}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Category filter */}
            <div className="px-4 py-3 border-b border-white/5">
              <span className="text-[10px] font-medium text-white/40 uppercase tracking-wider">
                Category
              </span>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {(Object.keys(categoryLabels) as ProjectCategory[]).map((category) => {
                  const isActive = filters.categories.includes(category);
                  const color = categoryColors[category];
                  return (
                    <motion.button
                      key={category}
                      className="flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-medium transition-all"
                      style={{
                        background: isActive ? `${color}20` : "rgba(255,255,255,0.03)",
                        border: `1px solid ${isActive ? `${color}40` : "rgba(255,255,255,0.08)"}`,
                        color: isActive ? color : "rgba(255,255,255,0.4)",
                      }}
                      onClick={() => toggleCategory(category)}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {isActive && <Check size={8} />}
                      {categoryLabels[category]}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Sort options */}
            <div className="px-4 py-3">
              <span className="text-[10px] font-medium text-white/40 uppercase tracking-wider">
                Sort By
              </span>
              <div className="flex items-center gap-2 mt-2">
                {(["name", "progress", "category"] as SortOption[]).map((option) => {
                  const isActive = sort.by === option;
                  return (
                    <motion.button
                      key={option}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all"
                      style={{
                        background: isActive ? "rgba(6,182,212,0.2)" : "rgba(255,255,255,0.03)",
                        border: `1px solid ${isActive ? "rgba(6,182,212,0.4)" : "rgba(255,255,255,0.08)"}`,
                        color: isActive ? "#06b6d4" : "rgba(255,255,255,0.5)",
                      }}
                      onClick={() =>
                        onSortChange({
                          by: option,
                          direction: isActive && sort.direction === "asc" ? "desc" : "asc",
                        })
                      }
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {option.charAt(0).toUpperCase() + option.slice(1)}
                      {isActive &&
                        (sort.direction === "asc" ? (
                          <SortAsc size={10} />
                        ) : (
                          <SortDesc size={10} />
                        ))}
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
});

export default FilterControls;
