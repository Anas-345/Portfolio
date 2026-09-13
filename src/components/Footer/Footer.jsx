import { Rocket, Sparkles } from "lucide-react";
import { profile } from "../../data/profile.js";
import Statusbar from "./Statusbar.jsx";
import FooterBody from "./FooterBody.jsx";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-rose-500/25 bg-[#120508]/95 px-6 pt-16 pb-28 backdrop-blur-2xl">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-rose-500 to-transparent opacity-80 shadow-[0_0_20px_#f43f5e]" />

      <div className="mx-auto max-w-6xl">
        <Statusbar />
        <FooterBody />

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-rose-500/20 pt-8 sm:flex-row font-mono text-xs text-rose-200/60">
          <p>
            © {year} {profile.name} // All Systems Operational.
          </p>

          <p className="flex items-center gap-1.5">
            Engineered with{" "}
            <Sparkles
              className="size-3 text-rose-400 animate-pulse"
              aria-hidden="true"
            />{" "}
            using <span className="font-bold text-rose-300">Three.js</span>,{" "}
            <span className="font-bold text-amber-300">React 19</span> &{" "}
            <span className="font-bold text-rose-300">Tailwind</span>
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/15 px-4 py-1.5 font-bold text-rose-200 transition-all hover:bg-rose-500 hover:text-white hover:shadow-[0_0_20px_rgba(225,29,72,0.6)]"
          >
            <span>Warp To Top</span>
            <Rocket className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

