import { useState } from 'react'
import {
  Atom,
  CheckCircle2,
  Code,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Globe,
  Layers,
  Leaf,
  Radio,
  Send,
  Server,
  Sparkles,
  Terminal,
  TerminalSquare,
  Wind,
  Zap,
} from 'lucide-react'
import SectionHeading from './common/SectionHeading.jsx'
import Reveal from './common/Reveal.jsx'
import ThreeTechSphere from './ThreeTechSphere.jsx'
import { techCategories, projects } from '../data.js'

const iconMap = {
  Atom,
  Wind,
  Code,
  Sparkles,
  Globe,
  Server,
  Terminal,
  Cpu,
  Radio,
  Database,
  Leaf,
  Layers,
  GitBranch,
  Zap,
  Send,
  TerminalSquare,
}

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedTech, setSelectedTech] = useState({
    name: 'React 19',
    level: 'Advanced',
    icon: 'Atom',
    desc: 'Component architecture, custom hooks, concurrent features, and state optimization.',
    categoryId: 'frontend',
    categoryLabel: 'Frontend Engineering',
  })

  // Find projects that use the selected tech
  const relatedProjects = projects.filter((p) =>
    p.tech.some((t) => t.toLowerCase().includes(selectedTech?.name.toLowerCase().split(' ')[0]))
  )

  const Icon = iconMap[selectedTech?.icon] || Code

  return (
    <section id="skills" className="scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow="Interactive 3D Tech Cosmos"
            title="Modern Engineering Toolkit & 3D Matrix"
            description="Explore my technical stack in true 3D space. Drag the celestial sphere to navigate frameworks, libraries, and distributed database systems."
          />
        </Reveal>

        {/* 3D Category Filters */}
        <Reveal delay={80}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              onClick={() => setActiveCategory('all')}
              className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
                activeCategory === 'all'
                  ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/50 scale-105'
                  : 'border border-white/10 bg-[#081024]/80 text-slate-400 hover:border-white/20 hover:text-white'
              }`}
            >
              All Dimensions (15 Techs)
            </button>

            {techCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/50 scale-105'
                    : 'border border-white/10 bg-[#081024]/80 text-slate-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Main 3D Interactive Cosmos & Telemetry Deck */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12 items-start">
          {/* 3D Canvas Sphere (7 cols) */}
          <div className="lg:col-span-7">
            <Reveal delay={120} direction="scale">
              <ThreeTechSphere
                selectedCategory={activeCategory}
                onSelectTech={setSelectedTech}
                selectedTech={selectedTech}
              />
            </Reveal>
          </div>

          {/* Selected Tech Telemetry Deck (5 cols) */}
          <div className="lg:col-span-5">
            <Reveal delay={180} direction="up">
              <div className="rounded-3xl border border-white/10 bg-[#070e20]/90 p-7 shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_30px_rgba(6,182,212,0.12)] backdrop-blur-2xl transition-all">
                {/* Header with Icon and Category */}
                <div className="flex items-start justify-between gap-4 border-b border-white/8 pb-5">
                  <div className="flex items-center gap-4">
                    <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 text-cyan-300 border border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
                      <Icon className="size-7" />
                    </div>
                    <div>
                      <span className="font-mono text-xs text-cyan-400 uppercase tracking-wider">
                        {selectedTech?.categoryLabel || 'Full-Stack'}
                      </span>
                      <h3 className="font-display text-2xl font-bold text-white">
                        {selectedTech?.name}
                      </h3>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider border ${
                      selectedTech?.level === 'Advanced'
                        ? 'border-cyan-400/40 bg-cyan-500/15 text-cyan-300 shadow-[0_0_10px_rgba(6,182,212,0.3)]'
                        : 'border-indigo-400/40 bg-indigo-500/15 text-indigo-300'
                    }`}
                  >
                    {selectedTech?.level}
                  </span>
                </div>

                {/* Description Body */}
                <div className="mt-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Architectural Focus
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    {selectedTech?.desc}
                  </p>
                </div>

                {/* Real-World Projects Associated with this tech */}
                <div className="mt-6 border-t border-white/8 pt-5">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <FolderGit2 className="size-3.5 text-cyan-400" />
                    Production Applications Built With This:
                  </h4>

                  {relatedProjects.length > 0 ? (
                    <div className="mt-3 space-y-2.5">
                      {relatedProjects.map((p) => (
                        <div
                          key={p.title}
                          className="flex items-center justify-between rounded-xl border border-white/6 bg-[#0b1428] px-3.5 py-2.5 text-xs text-slate-300 transition-all hover:border-cyan-400/40 hover:bg-[#0f1d38]"
                        >
                          <span className="font-medium text-white">{p.title}</span>
                          <a
                            href={p.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1 text-cyan-300 hover:text-white"
                          >
                            <span>Live</span>
                            <ExternalLink className="size-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-slate-400 italic">
                      Integrated across core full-stack templates & systems.
                    </p>
                  )}
                </div>

                {/* Interactive Exploration Hint */}
                <div className="mt-6 flex items-center gap-2 rounded-2xl bg-cyan-950/30 border border-cyan-400/20 p-3.5 text-xs text-cyan-200">
                  <Sparkles className="size-4 shrink-0 text-cyan-400" />
                  <span>
                    Click any other glowing node on the 3D sphere to inspect architecture telemetry.
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
