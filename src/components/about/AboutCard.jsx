import Reveal from "../common/Reveal";
import TiltCard from "../common/TiltCard";

export default function AboutCard({ stat, index }) {
  return (
    <Reveal key={stat.label} delay={index * 80} direction="scale">
      <TiltCard
        maxTilt={8}
        spotlightColor="rgba(99, 102, 241, 0.25)"
        className="group relative rounded-2xl border border-white/8 bg-[#060c1c]/80 p-6 text-center backdrop-blur-xl transition-all duration-300 hover:border-cyan-400/50 hover:bg-[#0a142c] hover:shadow-[0_0_20px_rgba(6,182,212,0.2)]"
      >
        <p className="bg-linear-to-r from-cyan-300 via-sky-400 to-indigo-400 bg-clip-text font-display text-3xl sm:text-4xl font-extrabold text-transparent">
          {stat.value}
        </p>
        <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-slate-200">
          {stat.label}
        </p>
        <p className="mt-0.5 font-mono text-[10px] text-slate-400">
          {stat.sub}
        </p>
      </TiltCard>
    </Reveal>
  );
}
