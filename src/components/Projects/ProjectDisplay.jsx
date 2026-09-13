import { ArrowLeft, ArrowRight, Cpu, ExternalLink, Eye } from "lucide-react";
import Reveal from "../common/Reveal";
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
        <div className="overflow-hidden rounded-3xl border border-rose-500/30 bg-[#16070c]/95 shadow-[0_20px_60px_rgba(0,0,0,0.9),0_0_40px_rgba(225,29,72,0.2)] backdrop-blur-2xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rose-500/20 bg-[#200a12]/90 px-6 py-4">
            <div className="flex items-center gap-3">
              <span className="flex size-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              <span className="font-mono text-xs text-emerald-300 font-semibold">
                STATUS: PRODUCTION ONLINE
              </span>
              <span className="text-rose-400/50">•</span>
              <span className="font-mono text-xs text-rose-300">
                {currentProject.category}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevProject}
                aria-label="Previous Project"
                className="flex size-8 items-center justify-center rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-200 transition hover:bg-rose-500/25 hover:text-white hover:border-rose-400"
              >
                <ArrowLeft className="size-4" />
              </button>
              <span className="font-mono text-xs text-rose-200/70 px-1">
                {(selectedIndex % filteredProjects.length) + 1} /{" "}
                {filteredProjects.length}
              </span>
              <button
                onClick={nextProject}
                aria-label="Next Project"
                className="flex size-8 items-center justify-center rounded-full border border-rose-500/30 bg-rose-500/10 text-rose-200 transition hover:bg-rose-500/25 hover:text-white hover:border-rose-400"
              >
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 items-center p-6 sm:p-10 gap-8">
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono font-semibold uppercase tracking-wider text-rose-400">
                  {currentProject.tagline}
                </p>

                <h3 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                  {currentProject.title}
                </h3>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-rose-100/80">
                  {currentProject.description}
                </p>

                <div className="mt-6 rounded-2xl border border-rose-500/20 bg-[#1f0b13]/80 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-rose-200/70 mb-2.5 flex items-center gap-1.5">
                    <Cpu className="size-3.5 text-amber-400" />
                    Key Architectural Highlights
                  </h4>
                  <ul className="space-y-1.5 text-xs text-rose-100/90">
                    {currentProject.highlights?.slice(0, 3).map((feat, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-rose-400 font-bold">›</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {currentProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-rose-400/30 bg-rose-500/15 px-3 py-1 font-mono text-xs font-medium text-rose-200 shadow-[0_0_10px_rgba(225,29,72,0.2)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-rose-500/20 pt-6">
                <button
                  onClick={() => setActiveModalProject(currentProject)}
                  className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-5 py-2.5 text-xs font-semibold text-rose-200 transition-all duration-200 hover:border-rose-400 hover:bg-rose-500/20 hover:text-white hover:shadow-[0_0_20px_rgba(225,29,72,0.3)]"
                >
                  <Eye className="size-4 text-amber-400" />
                  Complete Blueprint & Metrics
                </button>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={currentProject.source}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-rose-500/20 bg-[#1e0a12] px-4 py-2.5 text-xs font-semibold text-rose-200 transition hover:border-rose-400/40 hover:text-white"
                  >
                    <BrandIcon name="Github" className="size-4" />
                    Source Code
                  </a>
                  <a
                    href={currentProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-rose-600 via-rose-500 to-amber-600 px-6 py-2.5 text-xs font-semibold text-white shadow-[0_0_25px_rgba(225,29,72,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_35px_rgba(225,29,72,0.8)]"
                  >
                    <ExternalLink className="size-4" />
                    Launch Application
                  </a>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex lg:col-span-5 flex-col items-center justify-center">
              <div className="w-full rounded-2xl border border-rose-500/30 bg-[#1c080f]/90 p-6 shadow-[0_15px_40px_rgba(0,0,0,0.7),0_0_30px_rgba(225,29,72,0.2)] backdrop-blur-xl transition-all hover:border-rose-400/60">
                <div className="flex items-center justify-between border-b border-rose-500/20 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="size-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="size-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="size-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="font-mono text-[10px] text-rose-300">LIVE_APP_FRAME</span>
                </div>

                <div className="mt-5 flex flex-col items-center text-center p-4 rounded-xl border border-rose-500/20 bg-[#16060b]/80">
                  <div className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-rose-600/30 to-amber-600/25 text-rose-300 border border-rose-400/40 shadow-[0_0_25px_rgba(225,29,72,0.4)] mb-3">
                    {currentProject.icon ? <currentProject.icon className="size-7" /> : <Cpu className="size-7" />}
                  </div>
                  <h4 className="font-display text-lg font-bold text-white">{currentProject.title}</h4>
                  <p className="mt-1 font-mono text-xs text-rose-400">{currentProject.category} // {currentProject.id}</p>

                  <div className="mt-4 grid grid-cols-2 gap-2 w-full text-left font-mono text-[11px]">
                    <div className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-2 text-rose-100">
                      <span className="text-rose-200/50 block text-[9px] uppercase">Responsiveness</span>
                      <span className="text-emerald-400 font-semibold">100% Mobile Ready</span>
                    </div>
                    <div className="rounded-lg border border-rose-500/20 bg-rose-500/10 p-2 text-rose-100">
                      <span className="text-rose-200/50 block text-[9px] uppercase">Deployment</span>
                      <span className="text-amber-300 font-semibold">Vercel Live</span>
                    </div>
                  </div>

                  <a
                    href={currentProject.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-rose-600 via-rose-500 to-amber-600 px-4 py-2.5 text-xs font-mono font-bold uppercase text-white shadow-[0_0_20px_rgba(225,29,72,0.5)] transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(225,29,72,0.8)]"
                  >
                    <ExternalLink className="size-4" />
                    Open Live App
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

