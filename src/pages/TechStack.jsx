import { useState } from "react";
import SectionHeading from "../components/common/SectionHeading.jsx";
import Reveal from "../components/common/Reveal.jsx";
import TechStackBtns from "../components/techStack/TechStackBtns.jsx";
import TechStackDetails from "../components/techStack/TechStackDetails.jsx";
import ThreeTechSphere from "../components/ThreeTechSphere.jsx";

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
              <ThreeTechSphere
                selectedCategory={activeCategory}
                onSelectTech={setSelectedTech}
                selectedTech={selectedTech}
              />
            </Reveal>
          </div>

          <TechStackDetails selectedTech={selectedTech} />
        </div>
      </div>
    </section>
  );
}

