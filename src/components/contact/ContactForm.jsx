import { Activity, Send, Terminal, Zap } from "lucide-react";
import { useState } from "react";

export default function ContactForm({ setForm, setSent, form }) {
  const [transmitting, setTransmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setTransmitting(true);
    setTimeout(() => {
      setTransmitting(false);
      setSent(true);
    }, 1200);
  }

  const inputClasses =
    "w-full rounded-2xl border border-white/10 bg-[#040816]/80 px-4 py-3.5 font-mono text-xs text-white placeholder-slate-500 outline-none transition-all duration-200 focus:border-cyan-400 focus:bg-[#071026] focus:ring-2 focus:ring-cyan-500/25 shadow-inner";

  return (
    <form onSubmit={handleSubmit} className="flex h-full flex-col gap-4">
      <div className="flex items-center justify-between border-b border-white/8 pb-3 text-xs font-mono text-slate-400">
        <div className="flex items-center gap-2">
          <Terminal className="size-3.5 text-cyan-400" />
          <span className="text-white font-semibold">CONTACT_TERMINAL</span>
        </div>
        <span className="text-cyan-300 text-[11px]">[READY TO CONNECT]</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {[
          {
            name: "name",
            type: "text",
            value: form.name,
            placeholder: "e.g. John",
            label: "Your name",
          },
          {
            name: "email",
            type: "email",
            value: form.email,
            placeholder: "example@gmail.com",
            label: "Your email",
          },
        ].map((i) => (
          <div key={i.name}>
            <label
              htmlFor={i.name}
              className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300"
            >
              {i.label}
            </label>
            <input
              id={i.name}
              name={i.name}
              type={i.type}
              required
              value={i.value}
              onChange={handleChange}
              placeholder={i.placeholder}
              className={inputClasses}
            />
          </div>
        ))}
      </div>

      <div>
        <label
          htmlFor="subject"
          className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300"
        >
          COMMUNICATION TOPIC
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={handleChange}
          placeholder="Project Uplink / Full-Stack Role / Engineering Discussion"
          className={inputClasses}
        />
      </div>

      <div className="flex flex-1 flex-col">
        <label
          htmlFor="message"
          className="mb-1.5 block font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300"
        >
          YOUR MESSAGE
        </label>
        <textarea
          id="message"
          name="message"
          required
          value={form.message}
          onChange={handleChange}
          placeholder="Write your transmission coordinates, project specs, or inquiry here..."
          rows={5}
          className={`${inputClasses} flex-1 resize-none`}
        />
      </div>

      <button
        type="submit"
        disabled={transmitting}
        className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-linear-to-r from-cyan-500 via-sky-500 to-indigo-600 px-8 py-4 font-mono text-xs font-bold uppercase tracking-wider text-white shadow-[0_0_30px_rgba(6,182,212,0.4)] transition-all duration-300 hover:scale-[1.01] hover:shadow-[0_0_40px_rgba(6,182,212,0.7)] disabled:opacity-75"
      >
        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />

        {transmitting ? (
          <>
            <Activity className="size-4 animate-spin" />
            <span>Sending Message...</span>
          </>
        ) : (
          <>
            <Send className="size-4" />
            <span>Send Message</span>
            <Zap className="size-3.5 text-cyan-200" />
          </>
        )}
      </button>
    </form>
  );
}
