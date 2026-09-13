import { useEffect } from 'react'
import { CheckSquare, ExternalLink, MessageSquare, ShoppingBag, Terminal, X, CheckCircle2, Cpu } from 'lucide-react'
import BrandIcon from '../common/BrandIcon.jsx'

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
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#080205]/90 backdrop-blur-xl transition-opacity"
      />

      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-rose-500/30 bg-[#16070c]/95 p-6 sm:p-8 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.95),0_0_40px_rgba(225,29,72,0.3)] backdrop-blur-3xl">
        
        <button
          onClick={onClose}
          aria-label="Close project blueprint"
          className="absolute top-5 right-5 flex size-9 items-center justify-center rounded-full border border-rose-500/20 bg-rose-500/10 text-rose-200 transition hover:border-rose-400 hover:bg-rose-500/25 hover:text-white"
        >
          <X className="size-5" />
        </button>

        <div className="flex items-center gap-4">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-rose-600/30 to-amber-600/25 text-rose-300 border border-rose-400/40 shadow-[0_0_25px_rgba(225,29,72,0.4)]">
            <Icon className="size-7" />
          </div>
          <div>
            <span className="font-mono text-xs uppercase tracking-wider text-rose-400">
              {project.category} // BLUEPRINT
            </span>
            <h2 className="font-display text-2xl font-bold text-white">
              {project.title}
            </h2>
          </div>
        </div>

        <p className="mt-4 font-mono text-xs font-semibold text-rose-200">
          {project.tagline}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-rose-100/80">
          {project.longDescription || project.description}
        </p>

        {project.highlights && (
          <div className="mt-6">
            <h4 className="font-mono text-xs uppercase tracking-wider text-rose-200/60 flex items-center gap-1.5">
              <Cpu className="size-3.5 text-amber-400" />
              Key Engineering Highlights & System Metrics
            </h4>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.highlights.map((highlight, index) => (
                <div key={index} className="flex items-start gap-2 rounded-xl border border-rose-500/20 bg-[#1f0b13] p-2.5 text-xs text-rose-100">
                  <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-amber-400" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6">
          <h4 className="font-mono text-xs uppercase tracking-wider text-rose-200/60">
            Deployed Architecture Stack
          </h4>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-lg border border-rose-400/30 bg-rose-500/15 px-2.5 py-1 font-mono text-xs font-medium text-rose-200 shadow-[0_0_10px_rgba(225,29,72,0.2)]"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-rose-500/20 pt-6">
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-linear-to-r from-rose-600 via-rose-500 to-amber-600 px-7 py-3 text-xs font-mono font-bold uppercase tracking-wider text-white shadow-[0_0_25px_rgba(225,29,72,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_35px_rgba(225,29,72,0.8)]"
          >
            <ExternalLink className="size-4" />
            Launch Live Deployment
          </a>
          <a
            href={project.source}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-rose-500/30 bg-[#1f0b13] px-6 py-3 text-xs font-mono font-semibold text-rose-200 transition-all hover:border-rose-400/60 hover:text-white hover:bg-rose-500/20"
          >
            <BrandIcon name="Github" className="size-4" />
            Source Repository
          </a>
        </div>
      </div>
    </div>
  )
}

