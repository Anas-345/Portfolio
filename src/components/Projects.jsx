import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  CheckSquare,
  Cpu,
  ExternalLink,
  Eye,
  MessageSquare,
  ShoppingBag,
  Terminal,
} from 'lucide-react'
import BrandIcon from './common/BrandIcon.jsx'
import SectionHeading from './common/SectionHeading.jsx'
import Reveal from './common/Reveal.jsx'
import ProjectModal from './ProjectModal.jsx'
import ThreeProjectHologram from './ThreeProjectHologram.jsx'
import { projects } from '../data/projects.js'

const iconMap = { CheckSquare, MessageSquare, ShoppingBag, Terminal }

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [activeModalProject, setActiveModalProject] = useState(null)

  const categories = ['All', 'Full Stack', 'Backend & APIs']

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory)

  // Bound index safely
  const currentProject = filteredProjects[selectedIndex % filteredProjects.length] || filteredProjects[0]

  const nextProject = () => {
    setSelectedIndex((prev) => (prev + 1) % filteredProjects.length)
  }

  const prevProject = () => {
    setSelectedIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length)
  }

  const Icon = iconMap[currentProject?.icon] || CheckSquare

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

        {/* Filter Categories */}
        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category)
                  setSelectedIndex(0)
                }}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/50 scale-105'
                    : 'border border-white/10 bg-[#081024]/80 text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Interactive Project Switcher Strip */}
        <Reveal delay={120}>
          <div className="mt-10 flex items-center justify-center gap-2 overflow-x-auto pb-2">
            {filteredProjects.map((p, idx) => {
              const PIcon = iconMap[p.icon] || CheckSquare
              const isActive = p.id === currentProject?.id

              return (
                <button
                  key={p.id || p.title}
                  onClick={() => setSelectedIndex(idx)}
                  className={`flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                    isActive
                      ? 'border-cyan-400/60 bg-gradient-to-r from-cyan-500/25 to-indigo-500/25 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] scale-105'
                      : 'border-white/8 bg-[#091224]/70 text-slate-400 hover:border-white/20 hover:text-slate-200'
                  }`}
                >
                  <PIcon className={`size-4 ${isActive ? 'text-cyan-300' : 'text-slate-400'}`} />
                  <span className="whitespace-nowrap">{p.title}</span>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Main Interactive 3D Project Command Stage */}
        {currentProject && (
          <div className="mt-8">
            <Reveal key={currentProject.id} delay={150} direction="scale">
              <div className="overflow-hidden rounded-3xl border border-white/12 bg-[#060d1c]/95 shadow-[0_20px_60px_rgba(0,0,0,0.85),0_0_40px_rgba(6,182,212,0.12)] backdrop-blur-2xl">
                {/* HUD Top Status Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/8 bg-[#09142b]/90 px-6 py-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    <span className="font-mono text-xs text-emerald-300 font-semibold">
                      STATUS: PRODUCTION ONLINE
                    </span>
                    <span className="text-slate-500">•</span>
                    <span className="font-mono text-xs text-cyan-300">{currentProject.category}</span>
                  </div>

                  {/* Navigation Arrows */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={prevProject}
                      aria-label="Previous Project"
                      className="flex size-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-cyan-500/20 hover:text-cyan-200 hover:border-cyan-400/40"
                    >
                      <ArrowLeft className="size-4" />
                    </button>
                    <span className="font-mono text-xs text-slate-400 px-1">
                      {(selectedIndex % filteredProjects.length) + 1} / {filteredProjects.length}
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

                {/* Main Content Grid */}
                <div className="grid lg:grid-cols-12 items-center p-6 sm:p-10 gap-8">
                  {/* Left: 3D Holographic Geometry Canvas (5 cols) */}
                  <div className="lg:col-span-5 flex flex-col items-center justify-center">
                    <div className="relative w-full rounded-2xl border border-white/8 bg-[#040814]/70 p-4 shadow-inner">
                      <ThreeProjectHologram project={currentProject} />
                    </div>
                  </div>

                  {/* Right: Detailed Telemetry & Action Center (7 cols) */}
                  <div className="lg:col-span-7 flex flex-col justify-between">
                    <div>
                      {/* Tagline */}
                      <p className="text-xs font-mono font-semibold uppercase tracking-wider text-cyan-400">
                        {currentProject.tagline}
                      </p>

                      {/* Title */}
                      <h3 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                        {currentProject.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-4 text-sm sm:text-base leading-relaxed text-slate-300">
                        {currentProject.description}
                      </p>

                      {/* Key Architectural Highlights */}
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

                      {/* Tech Stack Chips */}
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

                    {/* Action Links & Modal Trigger */}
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
                          className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 px-6 py-2.5 text-xs font-semibold text-white shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(6,182,212,0.7)]"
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
        )}
      </div>

      {/* Blueprint Architecture Modal */}
      {activeModalProject && (
        <ProjectModal
          project={activeModalProject}
          onClose={() => setActiveModalProject(null)}
        />
      )}
    </section>
  )
}
