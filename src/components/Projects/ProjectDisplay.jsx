import { ArrowLeft, ArrowRight, Cpu, ExternalLink, Eye } from "lucide-react";
import Reveal from "../common/Reveal";
import ThreeProjectHologram from "../ThreeProjectHologram";
import BrandIcon from "../common/BrandIcon";

export default function ProjectDisplay({
  currentProject,
  prevProject,
  nextProject,
  selectedIndex,
  filteredProjects,
  setActiveModalProject,
}) {
  return (
    <div className="mt-8">
      <Reveal delay={150} direction="scale">
        <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#060d1c]/95 shadow-[0_20px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(6,182,212,0.12)] backdrop-blur-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-[#09142b]/90 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
              <span className="font-mono text-xs text-emerald-300 font-semibold">
                STATUS: PRODUCTION ONLINE
              </span>
              <span className="text-slate-500">•</span>
              <span className="font-mono text-xs text-cyan-300">
                {currentProject.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevProject}
                aria-label="Previous Project"
                className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-cyan-500/20 hover:text-cyan-200 hover:border-cyan-400/40"
              >
                <ArrowLeft className="size-4" />
              </button>
              <span className="font-mono text-xs text-slate-400 px-1">
                {(selectedIndex % filteredProjects.length) + 1} /{" "}
                {filteredProjects.length}
              </span>
              <button
                onClick={nextProject}
                aria-label="Next Project"
                className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-cyan-500/20 hover:text-cyan-200 hover:border-cyan-400/40"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 items-center p-6 sm:p-10 gap-8">
            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="relative w-full rounded-2xl border border-white/8 bg-[#040814]/70 p-4 shadow-inner">
                <ThreeProjectHologram project={currentProject} />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
                  {currentProject.tagline}
                </p>

                <h3 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                  {currentProject.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                  {currentProject.description}
                </p>

                <div className="mt-6 rounded-2xl border border-white/6 bg-[#091224]/80 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                    <Cpu className="size-3.5 text-cyan-400" />
                    Key Architectural Highlights
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-300">
                    {currentProject.features?.slice(0, 3).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-cyan-400 font-bold">›</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {currentProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-medium text-cyan-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6">
                <button
                  onClick={() => setActiveModalProject(currentProject)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-semibold text-slate-200 transition-all duration-200 hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-200"
                >
                  <Eye className="size-4 text-cyan-400" />
                  Complete Blueprint & Metrics
                </button>

                <div className="flex items-center gap-3">
                  <a
                    href={currentProject.source}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#091224] px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-white/30 hover:text-white"
                  >
                    <BrandIcon name="Github" className="size-4" />
                    Source Code
                  </a>
                  <a
                    href={currentProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-cyan-500 to-indigo-600 px-6 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.7)]"
                  >
                    <ExternalLink className="size-4" />
                    Launch Application
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
