"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects, featuredProjects } from "@/data/projects";
import NebulaOrbit from "@/components/concepts/NebulaOrbit";
import NeuralNetwork from "@/components/concepts/NeuralNetwork";
import Projector from "@/app/features/Projector";
import ConceptSwitcher, {
  ConceptType,
} from "@/components/ui/ConceptSwitcher";
import OrbitModeSwitcher, {
  OrbitMode,
} from "@/components/ui/OrbitModeSwitcher";
import SocialLinks from "@/components/ui/SocialLinks";

export default function Home() {
  const [currentConcept, setCurrentConcept] = useState<ConceptType>("projector");
  const [orbitMode, setOrbitMode] = useState<OrbitMode>("full");

  // Select projects based on orbit mode
  const activeProjects = orbitMode === "full" ? projects : featuredProjects;

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black">
      {/* Social links - always visible */}
      <SocialLinks />

      {/* Concept views with transitions */}
      <AnimatePresence mode="wait">
        {currentConcept === "nebula" && (
          <motion.div
            key={`nebula-${orbitMode}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <NebulaOrbit projects={activeProjects} orbitMode={orbitMode} />
          </motion.div>
        )}

        {currentConcept === "neural" && (
          <motion.div
            key={`neural-${orbitMode}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <NeuralNetwork projects={activeProjects} orbitMode={orbitMode} />
          </motion.div>
        )}

        {currentConcept === "projector" && (
          <motion.div
            key={`projector-${orbitMode}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Projector projects={activeProjects} orbitMode={orbitMode} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Concept switcher - always visible */}
      <ConceptSwitcher current={currentConcept} onChange={setCurrentConcept} />

      {/* Orbit mode switcher - always visible */}
      <OrbitModeSwitcher current={orbitMode} onChange={setOrbitMode} />
    </main>
  );
}
