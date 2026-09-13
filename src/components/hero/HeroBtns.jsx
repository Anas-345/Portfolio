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
          className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 overflow-hidden rounded-full bg-linear-to-r from-rose-600 via-rose-500 to-amber-600 px-6 sm:px-8 py-3.5 text-xs sm:text-sm font-semibold text-white shadow-[0_0_30px_rgba(225,29,72,0.55)] transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_0_45px_rgba(225,29,72,0.85)]"
        >
          <span className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-white/30 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
          <FolderGit2 className="size-4.5" />
          Explore Projects
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>

        <a
          href="#skills"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-rose-500/30 bg-[#1e0a12]/80 px-6 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold text-rose-100 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-rose-400/70 hover:bg-rose-500/20 hover:text-white hover:shadow-[0_0_25px_rgba(225,29,72,0.4)]"
        >
          <Sparkles className="size-4 text-amber-400" />
          3D Tech Ecosystem
        </a>

        <a
          href="#contact"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-rose-500/30 bg-[#1e0a12]/80 px-6 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold text-rose-100 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-rose-400/70 hover:bg-rose-500/20 hover:text-white hover:shadow-[0_0_25px_rgba(225,29,72,0.4)]"
        >
          <Mail className="size-4 text-rose-400" />
          Get In Touch
        </a>

        <button
          onClick={handleCopy}
          aria-label="Copy Email Address"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-5 py-3.5 text-xs font-semibold text-amber-200 backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-amber-400/50 hover:text-white hover:bg-amber-500/20 hover:shadow-[0_0_20px_rgba(245,158,11,0.35)]"
          title="Copy Email"
        >
          {copied ? (
            <>
              <Check className="size-4 text-emerald-400" />
              <span className="text-emerald-300">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="size-4 text-amber-400" />
              <span>Copy Email</span>
            </>
          )}
        </button>
      </div>
    </Reveal>
  );
}

