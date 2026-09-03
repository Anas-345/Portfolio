import { Sparkles } from 'lucide-react'

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-300 shadow-[0_0_15px_rgba(6,182,212,0.15)]">
        <Sparkles className="size-3 text-cyan-400" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-balance text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-slate-300">
          {description}
        </p>
      )}
    </div>
  )
}
