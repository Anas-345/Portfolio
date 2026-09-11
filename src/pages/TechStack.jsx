import { useState, lazy, Suspense } from "react";
import { Orbit } from "lucide-react";

import SectionHeading from "../components/common/SectionHeading.jsx";
import Reveal from "../components/common/Reveal.jsx";
import TechStackBtns from "../components/techStack/TechStackBtns.jsx";
import TechStackDetails from "../components/techStack/TechStackDetails.jsx";

const ThreeTechSphere = lazy(() => import("../components/ThreeTechSphere.jsx"));

function SphereFallback() {
  return (
    <div className="relative w-full h-95 sm:h-115 overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#060c1c]/90 p-6 flex flex-col items-center justify-center gap-4 shadow-[0_20px_50px_rgba(0,0,0,0.8)] backdrop-blur-2xl">
      <div className="relative flex size-16 items-center justify-center rounded-2xl bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 shadow-[0_0_20px_rgba(6,182,212,0.4)]">
        <Orbit className="size-8 animate-spin text-cyan-400" style={{ animationDuration: '4s' }} />
      </div>
      <div className="text-center">
        <h4 className="font-display text-base font-bold text-white">Loading 3D Tech Matrix...</h4>
        <p className="font-mono text-xs text-cyan-300 mt-1">Initializing WebGL Bloom Shaders</p>
      </div>
    </div>
  );
}

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedTech, setSelectedTech] = useState({
    name: "React 19",
    level: "Advanced",
    icon: "Atom",
    desc: "Component architecture, custom hooks, concurrent features, and state optimization.",
    categoryId: "frontend",
    categoryLabel: "Frontend Engineering",
  });

  return (
    <section id="skills" className="scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Interactive 3D Tech Cosmos"
            title="Modern Engineering Toolkit & 3D Matrix"
            description="Explore my technical stack in true 3D space. Drag the celestial sphere to navigate frameworks, libraries, and distributed database systems."
          />
        </Reveal>

        <TechStackBtns
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-7">
            <Reveal delay={120} direction="scale">
              <Suspense fallback={<SphereFallback />}>
                <ThreeTechSphere
                  selectedCategory={activeCategory}
                  onSelectTech={setSelectedTech}
                  selectedTech={selectedTech}
                />
              </Suspense>
            </Reveal>
          </div>

          <TechStackDetails selectedTech={selectedTech} />
        </div>
      </div>
    </section>
  );
}
