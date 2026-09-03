import { CheckCircle2, Sparkles, X } from 'lucide-react'

export default function Toast({ message, visible, onClose }) {
  if (!visible) return null

  return (
    <div
      role="alert"
      className="fixed top-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-cyan-400/40 bg-[#091024]/90 px-5 py-3.5 text-sm text-white shadow-[0_15px_30px_-5px_rgba(0,0,0,0.8),0_0_20px_rgba(6,182,212,0.3)] backdrop-blur-xl animate-float-slow"
    >
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300">
        <CheckCircle2 className="size-4" />
      </div>
      <p className="font-medium text-slate-200">{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Dismiss toast"
          className="ml-2 text-slate-400 hover:text-white transition"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}
