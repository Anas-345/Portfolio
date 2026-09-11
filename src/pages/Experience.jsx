import SectionHeading from "../components/common/SectionHeading.jsx";
import Reveal from "../components/common/Reveal.jsx";
import { experienceRoadmap } from "../data/experienceRoadmap.js";
import ExperienceCard from "../components/Experience/ExperienceCard.jsx";

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <SectionHeading
            eyebrow="[04] Journey & Trajectory"
            title="Academic Foundations & Engineering Milestones"
            description="Tracking the orbital trajectory from theoretical computer science coursework to continuous autonomous full-stack product shipping."
          />
        </Reveal>

        <div className="relative mt-16 pl-8 sm:pl-10 before:absolute before:top-3 before:bottom-3 before:left-4 sm:before:left-5 before:w-0.5 before:bg-linear-to-b before:from-cyan-400 before:via-indigo-500 before:to-purple-600/30 before:shadow-[0_0_10px_#22d3ee]">
          <div className="space-y-12">
            {experienceRoadmap.map((item, index) => (
              <ExperienceCard key={item.role + index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
