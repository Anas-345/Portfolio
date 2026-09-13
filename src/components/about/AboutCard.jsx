import Reveal from "../common/Reveal";
import TiltCard from "../common/TiltCard";

export default function AboutCard({ stat, index }) {
  return (
    <Reveal delay={index * 80} direction="scale">
      <TiltCard
        maxTilt={8}
        spotlightColor="rgba(225, 29, 72, 0.3)"
        className="group relative rounded-2xl border border-rose-500/20 bg-[#16070b]/80 p-6 text-center backdrop-blur-xl transition-all duration-300 hover:border-rose-400/60 hover:bg-[#1f0b12] hover:shadow-[0_0_25px_rgba(225,29,72,0.3)]"
      >
        <p className="bg-linear-to-r from-rose-300 via-rose-500 to-amber-400 bg-clip-text font-display text-3xl sm:text-4xl font-extrabold text-transparent drop-shadow-[0_0_12px_rgba(225,29,72,0.4)]">
          {stat.value}
        </p>
        <p className="mt-2 font-mono text-xs font-bold uppercase tracking-wider text-rose-100">
          {stat.label}
        </p>
        <p className="mt-0.5 font-mono text-[10px] text-rose-200/60">
          {stat.sub}
        </p>
      </TiltCard>
    </Reveal>
  );
}

