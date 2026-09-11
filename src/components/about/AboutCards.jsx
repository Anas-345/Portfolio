import { Sparkles, Terminal } from "lucide-react";
import { lazy, Suspense } from "react";
import Reveal from "../common/Reveal";
import TiltCard from "../common/TiltCard";

const ThreeOriginCore = lazy(() => import("../ThreeOriginCore"));

function CoreFallback() {
  return (
    <div className="relative flex aspect-video sm:aspect-4/3 w-full max-w-85 items-center justify-center mx-auto rounded-2xl bg-cyan-950/20 border border-cyan-400/20 p-6 backdrop-blur-md">
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="relative flex size-12 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-400/30">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400/30" />
          <Sparkles className="size-6 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
        </div>
        <span className="font-mono text-xs font-semibold text-cyan-200">
          Initializing Neural Core...
        </span>
      </div>
    </div>
  );
}

export default function AboutCards() {
  return (
    <div className="mt-14 grid gap-6 md:grid-cols-3 items-stretch">
      <Reveal delay={100} className="md:col-span-2">
        <TiltCard
          maxTilt={5}
          spotlightColor="rgba(6, 182, 212, 0.25)"
          className="group relative h-full overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#070e22]/90 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_35px_rgba(6,182,212,0.15)] backdrop-blur-2xl transition-all duration-300 hover:border-cyan-400/60"
        >
          <div className="grid gap-6 sm:grid-cols-12 items-center">
            <div className="sm:col-span-7">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-[10px] font-semibold text-cyan-300">
                  <Sparkles className="size-3 text-cyan-400" />
                  ACADEMIC & CODE GENESIS
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  NODE_01
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold text-white group-hover:text-cyan-100 transition-colors">
                BS Computer Science
              </h3>

              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                Currently in my 3rd semester of Computer Science. I combine
                algorithmic rigor with modern full-stack development,
                architecting Node.js server with express, optimized databases,
                and reactive React/Three.js interfaces.
              </p>

              <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/8 font-mono text-xs">
                <span className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 text-cyan-200">
                  Data Structures & Algorithms
                </span>
                <span className="rounded-lg border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-1 text-indigo-200">
                  Object Oriented Systems
                </span>
                <span className="rounded-lg border border-purple-400/30 bg-purple-500/10 px-2.5 py-1 text-purple-200">
                  Database Normalization
                </span>
              </div>
            </div>

            <div className="sm:col-span-5 flex items-center justify-center">
              <Suspense fallback={<CoreFallback />}>
                <ThreeOriginCore />
              </Suspense>
            </div>
          </div>
        </TiltCard>
      </Reveal>

      <Reveal delay={180} className="md:col-span-1">
        <TiltCard
          maxTilt={6}
          spotlightColor="rgba(168, 85, 247, 0.25)"
          className="group relative flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#070e22]/85 p-7 backdrop-blur-xl transition-all duration-300 hover:border-purple-400/50 hover:shadow-[0_20px_45px_-10px_rgba(168,85,247,0.25)]"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/30 bg-purple-500/10 px-3 py-1 font-mono text-[10px] font-semibold text-purple-300">
                <Sparkles className="size-3 text-purple-400" />
                ENGINEERING PHILOSOPHY
              </span>
              <span className="font-mono text-[10px] text-slate-500">
                NODE_02
              </span>
            </div>

            <h3 className="mt-4 font-display text-xl font-bold text-white group-hover:text-purple-100 transition-colors">
              Clean Architecture & System Scalability
            </h3>

            <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
              I prioritize maintainability, clean separation of concerns, and
              robust error handling. Every line of code is written with
              performance, accessibility, and scalability in mind.
            </p>
          </div>

          <div className="mt-6 pt-4 border-t border-white/8 font-mono text-[11px] text-cyan-400 flex items-center gap-1.5">
            <Terminal className="size-3.5" />
            <span>Zero Technical Debt</span>
          </div>
        </TiltCard>
      </Reveal>
    </div>
  );
}
