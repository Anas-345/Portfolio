import { Rocket, Sparkles } from "lucide-react";
import { profile } from "../../data/profile.js";
import Statusbar from "./Statusbar.jsx";
import FooterBody from "./FooterBody.jsx";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-cyan-400/20 bg-[#030713]/95 px-6 pt-16 pb-28 backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-cyan-400 to-transparent opacity-60 shadow-[0_0_15px_#22d3ee]" />

      <div className="mx-auto max-w-6xl">
        <Statusbar />
        <FooterBody />

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-8 sm:flex-row font-mono text-xs text-slate-500">
          <p>
            © {year} {profile.name} // All Systems Operational.
          </p>

          <p className="flex items-center gap-1.5">
            Engineered with{" "}
            <Sparkles
              className="size-3 text-cyan-400 animate-pulse"
              aria-hidden="true"
            />{" "}
            using <span className="font-bold text-cyan-300">Three.js</span>,{" "}
            <span className="font-bold text-sky-300">React 19</span> &{" "}
            <span className="font-bold text-indigo-300">Tailwind</span>
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1.5 font-bold text-cyan-300 transition-all hover:bg-cyan-500 hover:text-white hover:shadow-[0_0_15px_rgba(6,182,212,0.5)]"
          >
            <span>Warp To Top</span>
            <Rocket className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
