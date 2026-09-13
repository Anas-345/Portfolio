import { profile } from "../../data/profile";
import useTypewriter from "../../hooks/useHero";
import Reveal from "../common/Reveal";

export default function HeroHeade() {
  const typed = useTypewriter(profile.roles);
  return (
    <>
      <Reveal delay={0} direction="down">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-rose-500/40 bg-[#1e0a11]/90 px-4.5 py-1.5 text-xs font-medium text-rose-200 shadow-[0_0_30px_rgba(225,29,72,0.35)] backdrop-blur-xl transition-all duration-300 hover:border-rose-400 hover:shadow-[0_0_40px_rgba(225,29,72,0.6)]">
          <span className="relative flex size-2.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-85" />
            <span className="relative inline-flex size-2.5 rounded-full bg-rose-500 shadow-[0_0_12px_#f43f5e]" />
          </span>
          <span className="font-semibold text-white">{profile.status}</span>
          <span className="hidden sm:inline text-rose-400/60">•</span>
          <span className="hidden sm:inline text-rose-100/80">
            {profile.location}
          </span>
        </div>
      </Reveal>

      <Reveal delay={100} duration={850}>
        <h1 className="mt-8 font-display text-4xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl leading-[1.1]">
          Hi, I&apos;m{" "}
          <span className="text-gradient-aurora animate-pulse-glow drop-shadow-[0_0_25px_rgba(225,29,72,0.4)]">
            {profile.name}
          </span>
        </h1>
      </Reveal>

      <Reveal delay={200}>
        <p className="mt-6 flex min-h-10 flex-wrap sm:flex-nowrap items-center justify-center gap-1.5 sm:gap-2 text-base sm:text-2xl md:text-3xl font-bold text-slate-100 px-2">
          <span className="text-rose-200/60 font-medium">I build as a</span>
          <span className="text-gradient-cyan border-b-2 border-rose-500/80 pb-0.5 shadow-[0_4px_15px_rgba(225,29,72,0.3)]">
            {typed}
          </span>
          <span
            className="inline-block h-6 sm:h-7 w-1 animate-pulse bg-rose-500 shadow-[0_0_12px_#f43f5e]"
            aria-hidden="true"
          />
        </p>
      </Reveal>

      <Reveal delay={300}>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-rose-100/80 sm:text-lg">
          {profile.tagline}
        </p>
      </Reveal>
    </>
  );
}

