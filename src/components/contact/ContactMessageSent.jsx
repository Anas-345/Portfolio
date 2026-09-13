import { CheckCircle2 } from "lucide-react";

export default function ContactMessageSent({ form, resetForm }) {
  return (
    <div className="flex h-full flex-col items-center justify-center py-12 text-center">
      <div className="relative flex size-20 items-center justify-center rounded-3xl bg-linear-to-br from-rose-600 via-rose-500 to-amber-600 text-white shadow-[0_0_45px_rgba(225,29,72,0.6)] animate-bounce">
        <CheckCircle2 className="size-10 text-white" />
      </div>
      <h3 className="mt-6 font-display text-2xl sm:text-3xl font-bold text-white">
        Message Sent Successfully!
      </h3>
      <div className="mt-3 rounded-xl border border-rose-400/30 bg-[#1e0a12] p-3 font-mono text-xs text-rose-200 shadow-[0_0_15px_rgba(225,29,72,0.2)]">
        STATUS: DELIVERED // MESSAGE RECEIVED
      </div>
      <p className="mt-3 max-w-md text-xs sm:text-sm leading-relaxed text-rose-100/80">
        Thanks, {form.name}! Your message has been received. I’ll get back to
        you as soon as I can.
      </p>
      <button
        type="button"
        onClick={resetForm}
        className="mt-8 rounded-full border border-rose-400/40 bg-rose-500/15 px-7 py-2.5 font-mono text-xs font-semibold text-rose-200 transition hover:bg-rose-500 hover:text-white hover:shadow-[0_0_20px_rgba(225,29,72,0.4)]"
      >
        Send Another Message
      </button>
    </div>
  );
}

