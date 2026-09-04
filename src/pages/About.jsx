import AboutCard from "../components/about/AboutCard.jsx";
import AboutCards from "../components/about/AboutCards.jsx";
import Reveal from "../components/common/Reveal.jsx";
import SectionHeading from "../components/common/SectionHeading.jsx";
import { stats } from "../data/stats.js";

export default function About() {
  return (
    <section id="about" className="scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="[02] Origin & Architecture"
            title="Computer Science Core & Full-Stack Engineering"
            description="Bridging deep theoretical computer science fundamentals with distributed real-world full-stack architecture to build resilient digital systems."
          />
        </Reveal>

        <AboutCards />

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <AboutCard key={index} stat={stat} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
