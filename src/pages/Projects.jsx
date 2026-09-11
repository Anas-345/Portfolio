import { useState } from "react";
import SectionHeading from "../components/common/SectionHeading.jsx";
import Reveal from "../components/common/Reveal.jsx";
import ProjectSwitcher from "../components/Projects/ProjectSwitcher.jsx";
import ProjectDisplay from "../components/Projects/ProjectDisplay.jsx";
import { projects } from "../data/projects.js";
import ProjectModal from "../components/Projects/ProjectModal.jsx";
import ProjectFilters from "../components/Projects/ProjectFilters.jsx";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeModalProject, setActiveModalProject] = useState(null);

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  const currentProject =
    filteredProjects[selectedIndex % filteredProjects.length] ||
    filteredProjects[0];

  function nextProject() {
    setSelectedIndex((prev) => (prev + 1) % filteredProjects.length);
  }

  function prevProject() {
    setSelectedIndex(
      (prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length,
    );
  }

  return (
    <section id="projects" className="scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Interactive 3D Project Deck"
            title="Production Applications & Systems Architecture"
            description="Inspect full-stack software, distributed messaging engines, and developer tooling through an interactive 3D command viewport."
          />
        </Reveal>

        <ProjectFilters
          setSelectedIndex={setSelectedIndex}
          setSelectedCategory={setSelectedCategory}
          selectedCategory={selectedCategory}
        />

        <div className="hidden md:block">
          <ProjectSwitcher
            setSelectedIndex={setSelectedIndex}
            filteredProjects={filteredProjects}
            currentProject={currentProject}
          />
        </div>

        {currentProject && (
          <ProjectDisplay
            currentProject={currentProject}
            prevProject={prevProject}
            nextProject={nextProject}
            selectedIndex={selectedIndex}
            filteredProjects={filteredProjects}
            setActiveModalProject={setActiveModalProject}
          />
        )}
      </div>

      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  );
}
