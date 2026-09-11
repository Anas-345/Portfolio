import {
  ArrowRight,
  Check,
  Copy,
  FolderGit2,
  Mail,
  Sparkles,
} from "lucide-react";
import Reveal from "../common/Reveal";
import { useState } from "react";
import { profile } from "../../data/profile";

export default function HeroBtns({ onCopyEmail }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    if (onCopyEmail) onCopyEmail("Email copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  }

  return (
    <Reveal delay={400}>
      <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
        <a
          href="#projects"
          className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 overflow-hidden rounded-full bg-linear-to-r from-cyan-500 via-sky-500 to-indigo-600 px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_25px_rgba(6,182,212,0.4)] transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_0_40px_rgba(6,182,212,0.7)]"
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/25 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          <FolderGit2 className="size-4.5" />
          Explore Projects
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>

        <a
          href="#skills"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0b1220]/70 px-6 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyan-400/60 hover:bg-white/10 hover:text-white"
        >
          <Sparkles className="size-4 text-cyan-300" />
          3D Tech Ecosystem
        </a>

        <a
          href="#contact"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/15 bg-[#0b1220]/70 px-6 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold text-slate-200 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyan-400/60 hover:bg-white/10 hover:text-white"
        >
          <Mail className="size-4 text-cyan-300" />
          Get In Touch
        </a>

        <button
          onClick={handleCopy}
          aria-label="Copy Email Address"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3.5 text-xs font-semibold text-slate-300 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-cyan-400/40 hover:text-cyan-200 hover:bg-white/10"
          title="Copy Email"
        >
          {copied ? (
            <>
              <Check className="size-4 text-emerald-400" />
              <span className="text-emerald-300">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="size-4 text-slate-400" />
              <span>Copy Email</span>
            </>
          )}
        </button>
      </div>
    </Reveal>
  );
}
