import { useEffect } from 'react'
import { CheckSquare, ExternalLink, MessageSquare, ShoppingBag, Terminal, X, CheckCircle2, Cpu, ShieldCheck } from 'lucide-react'
import BrandIcon from './common/BrandIcon.jsx'

const iconMap = { CheckSquare, MessageSquare, ShoppingBag, Terminal }

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, onClose])

  if (!project) return null
  const Icon = iconMap[project.icon] || CheckSquare

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#02050f]/85 backdrop-blur-xl transition-opacity"
      />

      {/* Modal Card */}
      <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-cyan-400/30 bg-[#060e20]/95 p-6 sm:p-8 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95),0_0_40px_rgba(6,182,212,0.25)] backdrop-blur-3xl animate-float-slow">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close project blueprint"
          className="absolute top-5 right-5 flex size-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400 transition hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-white"
        >
          <X className="size-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 text-cyan-300 border border-cyan-400/30 shadow-[0_0_20px_rgba(6,182,212,0.3)]">
            <Icon className="size-7" />
          </div>
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              {project.category} // BLUEPRINT
            </span>
            <h2 className="font-display text-2xl font-bold text-white">
              {project.title}
            </h2>
          </div>
        </div>

        {/* Tagline & Long Description */}
        <p className="mt-4 font-mono text-xs font-semibold text-cyan-200">
          {project.tagline}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-300">
          {project.longDescription || project.description}
        </p>

        {/* Key Architectural Highlights */}
        {project.highlights && (
          <div className="mt-6">
            <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <Cpu className="size-3.5 text-cyan-400" />
              Key Engineering Highlights & System Metrics
            </h4>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-2 rounded-xl border border-white/6 bg-[#091224] p-2.5 text-xs text-slate-300">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-cyan-400" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Chips */}
        <div className="mt-6">
          <h4 className="font-mono text-xs uppercase tracking-wider text-slate-400">
            Deployed Architecture Stack
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-1 font-mono text-xs font-medium text-cyan-200"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/8 pt-6">
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-indigo-600 px-7 py-3 text-xs font-mono font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all hover:scale-105 hover:shadow-[0_0_35px_rgba(6,182,212,0.7)]"
          >
            <ExternalLink className="size-4" />
            Launch Live Deployment
          </a>
          <a
            href={project.source}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#091224] px-6 py-3 text-xs font-mono font-semibold text-slate-200 transition-all hover:border-cyan-400/50 hover:text-white hover:bg-white/10"
          >
            <BrandIcon name="Github" className="size-4" />
            Source Repository
          </a>
        </div>
      </div>
    </div>
  )
}
