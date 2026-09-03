import { Cpu, Orbit, Sparkles, Terminal, UserCheck } from 'lucide-react'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import TiltCard from './TiltCard.jsx'
import ThreeOriginCore from './ThreeOriginCore.jsx'
import { aboutBento, stats } from '../data.js'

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

        {/* Bento Grid with 3D Tilt & 3D Neural Origin Centerpiece */}
        <div className="mt-14 grid gap-6 md:grid-cols-3 items-stretch">
          {/* Main 3D Neural Origin Card (2 cols) */}
          <Reveal delay={100} className="md:col-span-2">
            <TiltCard
              maxTilt={5}
              spotlightColor="rgba(6, 182, 212, 0.25)"
              className="group relative h-full overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#070e22]/90 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_35px_rgba(6,182,212,0.15)] backdrop-blur-2xl transition-all duration-300 hover:border-cyan-400/60"
            >
              <div className="grid gap-6 sm:grid-cols-12 items-center">
                {/* Left Info (7 cols) */}
                <div className="sm:col-span-7">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-[10px] font-semibold text-cyan-300">
                      <Sparkles className="size-3 text-cyan-400" />
                      ACADEMIC & CODE GENESIS
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">NODE_01</span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-white group-hover:text-cyan-100 transition-colors">
                    BS Computer Science & Software Systems
                  </h3>

                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                    Currently in my 3rd semester of Computer Science. I combine algorithmic rigor with modern full-stack development, architecting high-concurrency Node.js microservices, optimized databases, and reactive React/Three.js interfaces.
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

                {/* Right Interactive 3D Neural Origin Canvas (5 cols) */}
                <div className="sm:col-span-5 flex items-center justify-center">
                  <ThreeOriginCore />
                </div>
              </div>
            </TiltCard>
          </Reveal>

          {/* Philosophy Card (1 col) */}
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
                  <span className="font-mono text-[10px] text-slate-500">NODE_02</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-white group-hover:text-purple-100 transition-colors">
                  Clean Architecture & System Scalability
                </h3>

                <p className="mt-3 text-xs sm:text-sm leading-relaxed text-slate-300">
                  I prioritize maintainability, clean separation of concerns, and robust error handling. Every line of code is written with performance, accessibility, and scalability in mind.
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-white/8 font-mono text-[11px] text-cyan-400 flex items-center gap-1.5">
                <Terminal className="size-3.5" />
                <span>Zero Technical Debt</span>
              </div>
            </TiltCard>
          </Reveal>
        </div>

        {/* Cosmic Metrics Stats Grid */}
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal key={stat.label} delay={index * 80} direction="scale">
              <TiltCard
                maxTilt={8}
                spotlightColor="rgba(99, 102, 241, 0.25)"
                className="group relative rounded-2xl border border-white/8 bg-[#060c1c]/80 p-6 text-center backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-[#0a142c] hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
              >
                <p className="bg-linear-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text font-display text-3xl sm:text-4xl font-extrabold text-transparent">
                  {stat.value}
                </p>
                <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
                  {stat.label}
                </p>
                <p className="mt-0.5 font-mono text-[10px] text-slate-400">{stat.sub}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
