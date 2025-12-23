"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

export type TimelineZoomLevel = "year" | "h1" | "h2" | "q1" | "q2" | "q3" | "q4";

interface TimelineZoomProps {
  zoomLevel: TimelineZoomLevel;
  onZoomChange: (level: TimelineZoomLevel) => void;
}

const zoomOptions: { id: TimelineZoomLevel; label: string; range: string }[] = [
  { id: "year", label: "Full Year", range: "Jan - Dec" },
  { id: "h1", label: "H1", range: "Jan - Jun" },
  { id: "h2", label: "H2", range: "Jul - Dec" },
  { id: "q1", label: "Q1", range: "Jan - Mar" },
  { id: "q2", label: "Q2", range: "Apr - Jun" },
  { id: "q3", label: "Q3", range: "Jul - Sep" },
  { id: "q4", label: "Q4", range: "Oct - Dec" },
];

export const TimelineZoom = memo(function TimelineZoom({
  zoomLevel,
  onZoomChange,
}: TimelineZoomProps) {
  const currentIndex = zoomOptions.findIndex((o) => o.id === zoomLevel);
  const currentOption = zoomOptions[currentIndex];

  const canZoomIn = currentIndex < zoomOptions.length - 1 && zoomLevel === "year";
  const canZoomOut = zoomLevel !== "year";

  const handleZoomIn = () => {
    if (zoomLevel === "year") {
      onZoomChange("h1");
    }
  };

  const handleZoomOut = () => {
    onZoomChange("year");
  };

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-50 flex items-center gap-2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1.2 }}
    >
      {/* Zoom controls */}
      <div
        className="flex items-center gap-1 p-1 rounded-lg"
        style={{
          background: "rgba(0,0,0,0.8)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        <motion.button
          className="p-2 rounded-md transition-colors"
          style={{
            color: canZoomOut ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.2)",
            background: canZoomOut ? "rgba(255,255,255,0.05)" : "transparent",
          }}
          onClick={handleZoomOut}
          disabled={!canZoomOut}
          whileHover={canZoomOut ? { scale: 1.1, background: "rgba(255,255,255,0.1)" } : {}}
          whileTap={canZoomOut ? { scale: 0.9 } : {}}
        >
          <ZoomOut size={16} />
        </motion.button>

        <motion.button
          className="p-2 rounded-md transition-colors"
          style={{
            color: canZoomIn ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.2)",
            background: canZoomIn ? "rgba(255,255,255,0.05)" : "transparent",
          }}
          onClick={handleZoomIn}
          disabled={!canZoomIn}
          whileHover={canZoomIn ? { scale: 1.1, background: "rgba(255,255,255,0.1)" } : {}}
          whileTap={canZoomIn ? { scale: 0.9 } : {}}
        >
          <ZoomIn size={16} />
        </motion.button>
      </div>

      {/* Period selector */}
      <div
        className="flex items-center gap-1 p-1 rounded-lg"
        style={{
          background: "rgba(0,0,0,0.8)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.08)",
        }}
      >
        {zoomOptions.slice(0, 3).map((option) => (
          <motion.button
            key={option.id}
            className="relative px-3 py-1.5 rounded-md text-xs font-medium transition-all"
            style={{
              color: zoomLevel === option.id ? "#f59e0b" : "rgba(255,255,255,0.5)",
              background: zoomLevel === option.id ? "rgba(245,158,11,0.15)" : "transparent",
            }}
            onClick={() => onZoomChange(option.id)}
            whileHover={{ background: "rgba(255,255,255,0.05)" }}
            whileTap={{ scale: 0.95 }}
          >
            {option.label}
            {zoomLevel === option.id && (
              <motion.div
                className="absolute inset-0 rounded-md pointer-events-none"
                layoutId="zoomIndicator"
                style={{
                  border: "1px solid rgba(245,158,11,0.4)",
                  boxShadow: "0 0 10px rgba(245,158,11,0.2)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </motion.button>
        ))}

        {/* Divider */}
        <div className="w-px h-5 bg-white/10 mx-1" />

        {/* Quarter buttons */}
        {zoomOptions.slice(3).map((option) => (
          <motion.button
            key={option.id}
            className="relative px-2.5 py-1.5 rounded-md text-xs font-medium transition-all"
            style={{
              color: zoomLevel === option.id ? "#06b6d4" : "rgba(255,255,255,0.4)",
              background: zoomLevel === option.id ? "rgba(6,182,212,0.15)" : "transparent",
            }}
            onClick={() => onZoomChange(option.id)}
            whileHover={{ background: "rgba(255,255,255,0.05)" }}
            whileTap={{ scale: 0.95 }}
          >
            {option.label}
            {zoomLevel === option.id && (
              <motion.div
                className="absolute inset-0 rounded-md pointer-events-none"
                layoutId="zoomIndicator"
                style={{
                  border: "1px solid rgba(6,182,212,0.4)",
                  boxShadow: "0 0 10px rgba(6,182,212,0.2)",
                }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </motion.button>
        ))}
      </div>

      {/* Current range indicator */}
      <motion.div
        className="px-3 py-1.5 rounded-lg text-[10px] font-mono"
        style={{
          background: "rgba(0,0,0,0.8)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "rgba(255,200,100,0.7)",
        }}
        key={currentOption.range}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {currentOption.range} 2026
      </motion.div>
    </motion.div>
  );
});

export default TimelineZoom;
