import { Sparkles, Terminal } from "lucide-react";
import Reveal from "../common/Reveal";
import TiltCard from "../common/TiltCard";
import ThreeOriginCore from "../ThreeOriginCore";

export default function AboutCards() {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-3 items-stretch">
      <Reveal delay={100} className="md:col-span-2">
        <TiltCard
          maxTilt={5}
          spotlightColor="rgba(225, 29, 72, 0.35)"
          className="group relative h-full overflow-hidden rounded-3xl border border-rose-500/30 bg-[#16070c]/90 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_40px_rgba(225,29,72,0.25)] backdrop-blur-2xl transition-all duration-300 hover:border-rose-400/70 hover:shadow-[0_0_50px_rgba(225,29,72,0.4)]"
        >
          <div className="grid gap-6 sm:grid-cols-12 items-center">
            <div className="sm:col-span-7">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/40 bg-rose-500/15 px-3 py-1 font-mono text-[10px] font-semibold text-rose-300">
                  <Sparkles className="size-3 text-rose-400" />
                  ACADEMIC & CODE GENESIS
                </span>
                <span className="font-mono text-[10px] text-rose-200/50">
                  NODE_01
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white group-hover:text-rose-200 transition-colors">
                BS Computer Science
              </h3>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-rose-100/80">
                Currently in my 3rd semester of Computer Science. I combine
                algorithmic rigor with modern full-stack development,
                architecting Node.js server with express, optimized databases,
                and reactive React/Three.js interfaces.
              </p>

              <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-rose-500/20 font-mono text-xs">
                <span className="rounded-lg border border-rose-400/30 bg-rose-500/15 px-2.5 py-1 text-rose-200 shadow-[0_0_10px_rgba(225,29,72,0.2)]">
                  Data Structures & Algorithms
                </span>
                <span className="rounded-lg border border-amber-400/30 bg-amber-500/15 px-2.5 py-1 text-amber-200 shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                  Object Oriented Systems
                </span>
                <span className="rounded-lg border border-rose-400/30 bg-rose-500/15 px-2.5 py-1 text-rose-200 shadow-[0_0_10px_rgba(225,29,72,0.2)]">
                  Database Normalization
                </span>
              </div>
            </div>

            <div className="sm:col-span-5 flex items-center justify-center">
              <ThreeOriginCore />
            </div>
          </div>
        </TiltCard>
      </Reveal>

      <Reveal delay={180} className="md:col-span-1">
        <TiltCard
          maxTilt={6}
          spotlightColor="rgba(245, 158, 11, 0.35)"
          className="group relative flex h-full flex-col justify-between rounded-3xl border border-amber-500/25 bg-[#16070c]/85 p-7 backdrop-blur-xl transition-all duration-300 hover:border-amber-400/60 hover:shadow-[0_20px_45px_-10px_rgba(245,158,11,0.3)]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 font-mono text-[10px] font-semibold text-amber-300">
                <Sparkles className="size-3 text-amber-400" />
                ENGINEERING PHILOSOPHY
              </span>
              <span className="font-mono text-[10px] text-amber-200/50">
                NODE_02
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold text-white group-hover:text-amber-200 transition-colors">
              Clean Architecture & System Scalability
            </h3>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-rose-100/80">
              I prioritize maintainability, clean separation of concerns, and
              robust error handling. Every line of code is written with
              performance, accessibility, and scalability in mind.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-rose-500/20 font-mono text-[11px] text-amber-400 flex items-center gap-1.5">
            <Terminal className="size-3.5" />
            <span>Zero Technical Debt</span>
          </div>
        </TiltCard>
      </Reveal>
    </div>
  );
}

