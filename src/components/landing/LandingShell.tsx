"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Cinema from "@/app/features/Cinema";
import MainTitle from "@/app/features/MainTitle";
import TheCut from "@/app/features/TheCut";
import ViewTabs from "./ViewTabs";
import type { LandingViewId } from "./views";

const VIEWS = { cinema: Cinema, title: MainTitle, cut: TheCut } as const;

export default function LandingShell({ initialView }: { initialView: LandingViewId }) {
  const [view, setView] = useState<LandingViewId>(initialView);

  const changeView = useCallback((next: LandingViewId) => {
    setView(next);
    // Keep the choice shareable without a navigation (the page is a single screen).
    const url = new URL(window.location.href);
    url.searchParams.set("view", next);
    window.history.replaceState(null, "", url);
  }, []);

  const View = VIEWS[view];

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-black">
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <View tabs={<ViewTabs current={view} onChange={changeView} />} />
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
