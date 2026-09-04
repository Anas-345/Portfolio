import { CheckCircle2 } from "lucide-react";

export default function ContactMessageSent({ form, resetForm }) {
  return (
    <div className="flex h-full flex-col items-center justify-center py-12 text-center">
      <div className="relative flex size-20 items-center justify-center rounded-3xl bg-linear-to-br from-cyan-500 to-indigo-600 text-white shadow-[0_0_40px_rgba(6,182,212,0.5)] animate-bounce">
        <CheckCircle2 className="size-10" />
      </div>
      <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-white">
        Message Sent Successfully!
      </h3>
      <div className="mt-3 rounded-xl border border-cyan-400/30 bg-[#030917] p-3 font-mono text-xs text-cyan-200">
        STATUS: DELIVERED // MESSAGE RECEIVED
      </div>
      <p className="mt-3 max-w-md text-xs sm:text-sm leading-relaxed text-slate-300">
        Thanks, {form.name}! Your message has been received. I’ll get back to
        you as soon as I can.
      </p>
      <button
        type="button"
        onClick={resetForm}
        className="mt-8 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-7 py-2.5 font-mono text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500 hover:text-white"
      >
        Send Another Message
      </button>
    </div>
  );
}
