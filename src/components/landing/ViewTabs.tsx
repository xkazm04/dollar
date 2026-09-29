"use client";

import { LANDING_VIEWS, type LandingViewId } from "./views";

interface ViewTabsProps {
  current: LandingViewId;
  onChange: (view: LandingViewId) => void;
}

/**
 * Header tab switch between the landing views. Deliberately unopinionated: a view themes it by
 * setting these CSS variables on any ancestor (or by passing a className via a wrapper):
 *   --tabs-font, --tabs-size, --tabs-fg, --tabs-fg-active, --tabs-bg, --tabs-bg-active,
 *   --tabs-border, --tabs-radius, --tabs-tracking, --tabs-transform
 */
export default function ViewTabs({ current, onChange }: ViewTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="Landing view"
      className="inline-flex items-center gap-0.5 p-0.5"
      style={{
        fontFamily: "var(--tabs-font, inherit)",
        fontSize: "var(--tabs-size, 11px)",
        letterSpacing: "var(--tabs-tracking, 0.14em)",
        textTransform: "var(--tabs-transform, uppercase)" as React.CSSProperties["textTransform"],
        background: "var(--tabs-bg, rgba(255,255,255,0.04))",
        border: "1px solid var(--tabs-border, rgba(255,255,255,0.12))",
        borderRadius: "var(--tabs-radius, 999px)",
      }}
    >
      {LANDING_VIEWS.map((view) => {
        const active = view.id === current;
        return (
          <button
            key={view.id}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(view.id)}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              // Arrow keys inside the tablist only; stop them reaching a view's own arrow navigation.
              e.preventDefault();
              e.stopPropagation();
              const i = LANDING_VIEWS.findIndex((v) => v.id === current);
              const next = LANDING_VIEWS[(i + (e.key === "ArrowRight" ? 1 : LANDING_VIEWS.length - 1)) % LANDING_VIEWS.length];
              onChange(next.id);
            }}
            className="cursor-pointer px-3 py-1.5 transition-colors duration-200 focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-1"
            style={{
              color: active ? "var(--tabs-fg-active, #fff)" : "var(--tabs-fg, rgba(255,255,255,0.55))",
              background: active ? "var(--tabs-bg-active, rgba(255,255,255,0.12))" : "transparent",
              borderRadius: "var(--tabs-radius, 999px)",
            }}
          >
            {view.label}
          </button>
        );
      })}
    </div>
  );
}
