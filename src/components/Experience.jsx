import { Briefcase, Calendar, CheckCircle2, Compass, GraduationCap, MapPin, Orbit, Sparkles } from 'lucide-react'
import SectionHeading from './common/SectionHeading.jsx'
import Reveal from './common/Reveal.jsx'
import { experienceRoadmap } from '../data.js'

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

        {/* Cosmic Timeline Container */}
        <div className="relative mt-16 pl-6 sm:pl-10 before:absolute before:top-3 before:bottom-3 before:left-3 sm:before:left-5 before:w-[2px] before:bg-linear-to-b before:from-cyan-400 before:via-indigo-500 before:to-purple-600/30 before:shadow-[0_0_10px_#22d3ee]">
          <div className="space-y-12">
            {experienceRoadmap.map((item, index) => {
              const isEducation = item.type === 'Education'
              const Icon = isEducation ? GraduationCap : Briefcase

              return (
                <Reveal key={item.role} delay={index * 120}>
                  <div className="relative group">
                    {/* Timeline Node Icon Indicator */}
                    <div className="absolute -left-[31px] sm:-left-[43px] top-1.5 flex size-8 sm:size-9 items-center justify-center rounded-full border border-cyan-400/60 bg-[#050b18] text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.6)] transition-all duration-300 group-hover:scale-115 group-hover:bg-cyan-500 group-hover:text-white group-hover:shadow-[0_0_25px_rgba(6,182,212,0.9)]">
                      <Icon className="size-4 sm:size-4.5" />
                    </div>

                    {/* Timeline Cosmic Card */}
                    <div className="rounded-3xl border border-white/10 bg-[#060e22]/85 p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-[#0a1532]/95 hover:shadow-[0_20px_45px_-10px_rgba(6,182,212,0.2)]">
                      {/* Header row */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 font-mono text-xs font-semibold text-cyan-300">
                            <Calendar className="size-3.5" />
                            {item.period}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-400">
                            <MapPin className="size-3 text-cyan-400" />
                            {item.location}
                          </span>
                        </div>

                        <span className="rounded-md border border-indigo-400/40 bg-indigo-500/15 px-2.5 py-0.5 font-mono text-[11px] font-bold text-indigo-300 uppercase tracking-wider">
                          {item.type}
                        </span>
                      </div>

                      {/* Title & Organization */}
                      <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors">
                        {item.role}
                      </h3>
                      <p className="mt-1 font-mono font-semibold text-xs text-cyan-400">
                        {item.organization}
                      </p>

                      {/* Description */}
                      <p className="mt-3 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>

                      {/* Highlights */}
                      <div className="mt-5 space-y-2">
                        {item.highlights.map((highlight, hIndex) => (
                          <div key={hIndex} className="flex items-start gap-2.5 text-xs text-slate-300">
                            <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-cyan-400" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>

                      {/* Tags */}
                      <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/8 font-mono text-xs">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-white/8 bg-white/5 px-2.5 py-1 text-slate-400 group-hover:border-cyan-500/30 group-hover:text-cyan-300 transition-colors"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
