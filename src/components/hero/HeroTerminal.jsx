import { Terminal } from "lucide-react";
import Reveal from "../common/Reveal";
import TiltCard from "../common/TiltCard";

export default function HeroTerminal() {
  return (
    <Reveal delay={500} direction="scale">
      <div className="mx-auto mt-14 max-w-2xl text-left">
        <TiltCard
          maxTilt={7}
          spotlightColor="rgba(225, 29, 72, 0.35)"
          className="rounded-3xl border border-rose-500/30 bg-[#16070c]/95 shadow-[0_20px_50px_rgba(0,0,0,0.9),0_0_35px_rgba(225,29,72,0.25)] backdrop-blur-2xl transition-all duration-300 hover:border-rose-400/60 hover:shadow-[0_0_45px_rgba(225,29,72,0.4)]"
        >
          <div className="flex items-center justify-between border-b border-rose-500/20 bg-[#1f0a12]/90 px-5 py-3">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-rose-500/90 shadow-[0_0_8px_rgba(244,63,94,0.7)] inline-block" />
              <span className="size-3 rounded-full bg-amber-500/90 shadow-[0_0_8px_rgba(245,158,11,0.7)] inline-block" />
              <span className="size-3 rounded-full bg-emerald-500/90 shadow-[0_0_8px_rgba(16,185,129,0.7)] inline-block" />
              <span className="ml-3 font-mono text-[11px] text-rose-200/60">
                developer.config.js
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-rose-400">
              <Terminal className="size-3.5" />
              <span>anas@portfolio</span>
            </div>
          </div>

          <pre className="p-5 font-mono text-xs text-rose-100/90 overflow-x-auto leading-relaxed">
            <code>
              <span className="text-rose-400 font-semibold">const</span>{" "}
              <span className="text-amber-300 font-bold">developer</span> = &#123;
              {"\n"}
              {"  "}name:{" "}
              <span className="text-amber-200">&apos;Anas Munir&apos;</span>,
              {"\n"}
              {"  "}education:{" "}
              <span className="text-amber-200">
                &apos;BS Computer Science (3rd Sem)&apos;
              </span>
              ,{"\n"}
              {"  "}focus: [
              <span className="text-rose-300">
                &apos;Full-Stack Architecture&apos;
              </span>
              ,{" "}
              <span className="text-rose-300">
                &apos;3D WebGL Graphics&apos;
              </span>
              ,{" "}
              <span className="text-rose-300">&apos;Realtime APIs&apos;</span>
              ],{"\n"}
              {"  "}stack: [
              <span className="text-amber-400">&apos;Three.js&apos;</span>,{" "}
              <span className="text-amber-400">&apos;React 19&apos;</span>,{" "}
              <span className="text-amber-400">&apos;Node.js&apos;</span>,{" "}
              <span className="text-amber-400">&apos;PostgreSQL&apos;</span>,{" "}
              <span className="text-amber-400">&apos;MongoDB&apos;</span>],
              {"\n"}
              {"  "}status:{" "}
              <span className="text-rose-400 font-semibold">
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

