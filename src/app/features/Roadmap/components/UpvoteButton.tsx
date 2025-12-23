"use client";

import { memo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, TrendingUp } from "lucide-react";

interface UpvoteButtonProps {
  count: number;
  voted: boolean;
  onToggle: () => void;
  accentColor: string;
  size?: "sm" | "md";
}

export const UpvoteButton = memo(function UpvoteButton({
  count,
  voted,
  onToggle,
  accentColor,
  size = "sm",
}: UpvoteButtonProps) {
  const [showBurst, setShowBurst] = useState(false);
  const isTrending = count >= 15;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!voted) {
      setShowBurst(true);
      setTimeout(() => setShowBurst(false), 600);
    }
    onToggle();
  };

  const iconSize = size === "sm" ? 10 : 14;
  const padding = size === "sm" ? "px-1.5 py-0.5" : "px-2 py-1";
  const fontSize = size === "sm" ? "text-[8px]" : "text-[10px]";

  return (
    <motion.button
      className={`relative flex items-center gap-1 ${padding} rounded-full transition-all group`}
      style={{
        background: voted ? `${accentColor}30` : "rgba(255,255,255,0.05)",
        border: `1px solid ${voted ? accentColor : "rgba(255,255,255,0.1)"}`,
      }}
      onClick={handleClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      {/* Heart icon */}
      <motion.div
        animate={voted ? { scale: [1, 1.3, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        <Heart
          size={iconSize}
          fill={voted ? accentColor : "none"}
          stroke={voted ? accentColor : "rgba(255,255,255,0.4)"}
          className="transition-colors"
        />
      </motion.div>

      {/* Count */}
      <AnimatePresence mode="wait">
        <motion.span
          key={count}
          className={`${fontSize} font-bold font-mono`}
          style={{ color: voted ? accentColor : "rgba(255,255,255,0.5)" }}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.15 }}
        >
          {count}
        </motion.span>
      </AnimatePresence>

      {/* Trending indicator */}
      {isTrending && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          className="ml-0.5"
        >
          <TrendingUp size={iconSize - 2} style={{ color: "#f59e0b" }} />
        </motion.div>
      )}

      {/* Burst effect on upvote */}
      <AnimatePresence>
        {showBurst && (
          <>
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{
                  background: accentColor,
                  left: "50%",
                  top: "50%",
                }}
                initial={{ scale: 0, x: 0, y: 0, opacity: 1 }}
                animate={{
                  scale: [0, 1, 0],
                  x: Math.cos((i * 60 * Math.PI) / 180) * 20,
                  y: Math.sin((i * 60 * Math.PI) / 180) * 20,
                  opacity: [1, 1, 0],
                }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            ))}
            {/* Central flash */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ background: accentColor }}
              initial={{ opacity: 0.8, scale: 1 }}
              animate={{ opacity: 0, scale: 2 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
            />
          </>
        )}
      </AnimatePresence>

      {/* Glow on hover */}
      <motion.div
        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{
          boxShadow: `0 0 15px ${accentColor}40`,
        }}
      />
    </motion.button>
  );
});

export default UpvoteButton;
