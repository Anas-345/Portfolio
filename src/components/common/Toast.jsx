import { CheckCircle2, X } from 'lucide-react'

export default function Toast({ message, visible, onClose }) {
  if (!visible) return null

  return (
    <div
      role="alert"
      className="fixed top-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-rose-400/50 bg-[#1a070e]/95 px-5 py-3.5 text-sm text-white shadow-[0_15px_35px_-5px_rgba(0,0,0,0.9),0_0_25px_rgba(225,29,72,0.4)] backdrop-blur-xl animate-float-slow"
    >
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-rose-500/20 text-rose-300">
        <CheckCircle2 className="size-4 text-amber-400" />
      </div>
      <p className="font-medium text-rose-100">{message}</p>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Dismiss toast"
          className="ml-2 text-rose-300/60 hover:text-white transition"
        >
          <X className="size-4" />
        </button>
      )}
    </div>
  )
}

