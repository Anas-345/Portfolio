import { Sparkles } from 'lucide-react'

export default function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-400/40 bg-rose-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-rose-300 shadow-[0_0_20px_rgba(225,29,72,0.25)]">
        <Sparkles className="size-3 text-amber-400" />
        {eyebrow}
      </span>
      <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-balance text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-rose-100/80">
          {description}
        </p>
      )}
    </div>
  )
}

