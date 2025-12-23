"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Film } from "lucide-react";
import Link from "next/link";
import { SMOOTH_TRANSITION } from "../types";

export const PageHeader = memo(function PageHeader() {
  return (
    <motion.header
      className="relative flex items-center justify-between px-12 py-6 border-b border-white/5"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, ...SMOOTH_TRANSITION }}
    >
      {/* Back button */}
      <Link href="/">
        <motion.div
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-white/50 hover:text-white transition-colors"
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.08)" }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={18} />
          <span className="text-sm font-medium">Back</span>
        </motion.div>
      </Link>

      {/* Title */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, ...SMOOTH_TRANSITION }}
      >
        <Film size={28} className="text-amber-400/80" />
        <h1
          className="text-3xl font-bold tracking-wider"
          style={{
            color: "#fff",
            textShadow: "0 0 30px rgba(255,200,100,0.4), 0 0 60px rgba(255,200,100,0.2)",
          }}
        >
          ROADMAP 2026
        </h1>
        <Film size={28} className="text-amber-400/80" />
      </motion.div>

      {/* Decorative element */}
      <motion.div
        className="w-24 h-1 rounded-full"
        style={{ background: "linear-gradient(90deg, transparent, rgba(255,200,100,0.3), transparent)" }}
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.header>
  );
});

export default PageHeader;
