import { Metadata } from "next";
import { Roadmap } from "@/app/features/Roadmap";

export const metadata: Metadata = {
  title: "Roadmap 2026 | Dollar Store",
  description: "Development roadmap for Dollar Store projects throughout 2026",
};

export default function RoadmapPage() {
  return <Roadmap />;
}
