import { Terminal } from "lucide-react";
import Reveal from "../common/Reveal";
import TiltCard from "../common/TiltCard";

export default function HeroTerminal() {
  return (
    <Reveal delay={500} direction="scale">
      <div className="mx-auto mt-14 max-w-2xl text-left">
        <TiltCard
          maxTilt={7}
          spotlightColor="rgba(6, 182, 212, 0.25)"
          className="rounded-3xl border border-white/12 bg-[#070d1a]/95 shadow-[0_20px_50px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.15)] backdrop-blur-2xl transition-all duration-300 hover:border-cyan-500/50"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#0b1326]/90 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-rose-500/80 shadow-[0_0_6px_rgba(244,63,94,0.6)] inline-block" />
              <span className="size-3 rounded-full bg-amber-500/80 shadow-[0_0_6px_rgba(245,158,11,0.6)] inline-block" />
              <span className="size-3 rounded-full bg-emerald-500/80 shadow-[0_0_6px_rgba(16,185,129,0.6)] inline-block" />
              <span className="ml-3 font-mono text-[11px] text-slate-400">
                developer.config.js
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-cyan-400">
              <Terminal className="size-3.5" />
              <span>anas@portfolio</span>
            </div>
          </div>

          <pre className="p-5 font-mono text-xs text-slate-300 overflow-x-auto leading-relaxed">
            <code>
              <span className="text-purple-400">const</span>{" "}
              <span className="text-cyan-300">developer</span> = &#123;
              {"\n"}
              {"  "}name:{" "}
              <span className="text-emerald-300">&apos;Anas Munir&apos;</span>,
              {"\n"}
              {"  "}education:{" "}
              <span className="text-emerald-300">
                &apos;BS Computer Science (3rd Sem)&apos;
              </span>
              ,{"\n"}
              {"  "}focus: [
              <span className="text-amber-300">
                &apos;Full-Stack Architecture&apos;
              </span>
              ,{" "}
              <span className="text-amber-300">
                &apos;3D WebGL Graphics&apos;
              </span>
              ,{" "}
              <span className="text-amber-300">&apos;Realtime APIs&apos;</span>
              ],{"\n"}
              {"  "}stack: [
              <span className="text-sky-300">&apos;Three.js&apos;</span>,{" "}
              <span className="text-sky-300">&apos;React 19&apos;</span>,{" "}
              <span className="text-sky-300">&apos;Node.js&apos;</span>,{" "}
              <span className="text-sky-300">&apos;PostgreSQL&apos;</span>,{" "}
              <span className="text-sky-300">&apos;MongoDB&apos;</span>],
              {"\n"}
              {"  "}status:{" "}
              <span className="text-cyan-400">
                &apos;Ready to ship & collaborate 🚀&apos;
              </span>
              {"\n"}
              &#125;;
            </code>
          </pre>
        </TiltCard>
      </div>
    </Reveal>
  );
}
