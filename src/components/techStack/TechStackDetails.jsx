import { projects } from "../../data/projects";
import Reveal from "../common/Reveal";
import {
  Atom,
  Code,
  Cpu,
  Database,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Globe,
  Layers,
  Leaf,
  Radio,
  Send,
  Server,
  Sparkles,
  Terminal,
  TerminalSquare,
  Wind,
  Zap,
} from "lucide-react";

const iconMap = {
  Atom,
  Wind,
  Code,
  Sparkles,
  Globe,
  Server,
  Terminal,
  Cpu,
  Radio,
  Database,
  Leaf,
  Layers,
  GitBranch,
  Zap,
  Send,
  TerminalSquare,
};

export default function TechStackDetails({ selectedTech }) {
  const relatedProjects = projects.filter((p) =>
    p.tech.some((t) =>
      t.toLowerCase().includes(selectedTech?.name.toLowerCase().split(" ")[0]),
    ),
  );

  const Icon = iconMap[selectedTech?.icon] || Code;

  return (
    <div className="lg:col-span-5">
      <Reveal delay={180} direction="up">
        <div className="rounded-3xl border border-rose-500/30 bg-[#16070c]/90 p-5 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_35px_rgba(225,29,72,0.25)] backdrop-blur-2xl transition-all">
          <div className="flex items-start justify-between gap-4 border-b border-rose-500/20 pb-5">
            <div className="flex items-center gap-4">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-rose-600/30 to-amber-600/25 text-rose-300 border border-rose-400/40 shadow-[0_0_25px_rgba(225,29,72,0.4)]">
                <Icon className="size-7" />
              </div>
              <div>
                <span className="font-mono text-xs text-rose-400 uppercase tracking-wider">
                  {selectedTech?.categoryLabel || "Full-Stack"}
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  {selectedTech?.name}
                </h3>
              </div>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider border ${
                selectedTech?.level === "Advanced"
                  ? "border-rose-400/50 bg-rose-500/20 text-rose-200 shadow-[0_0_15px_rgba(225,29,72,0.35)]"
                  : "border-amber-400/50 bg-amber-500/20 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.3)]"
              }`}
            >
              {selectedTech?.level}
            </span>
          </div>

          <div className="mt-5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-rose-200/60">
              Architectural Focus
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-rose-100">
              {selectedTech?.desc}
            </p>
          </div>

          <div className="mt-6 border-t border-rose-500/20 pt-5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-rose-200/60 flex items-center gap-1.5">
              <FolderGit2 className="size-3.5 text-rose-400" />
              Production Applications Built With This:
            </h4>

            {relatedProjects.length > 0 ? (
              <div className="mt-3 space-y-2.5">
                {relatedProjects.map((p) => (
                  <div
                    key={p.title}
                    className="flex items-center justify-between rounded-xl border border-rose-500/20 bg-[#1e0a12] px-3.5 py-2.5 text-xs text-rose-100 transition-all hover:border-rose-400/50 hover:bg-[#280c18]"
                  >
                    <span className="font-medium text-white">{p.title}</span>
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-rose-300 hover:text-white"
                    >
                      <span>Live</span>
                      <ExternalLink className="size-3" />
                    </a>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-rose-200/50 italic">
                Integrated across core full-stack templates & systems.
              </p>
            )}
          </div>

          <div className="mt-6 flex items-center gap-2 rounded-2xl bg-rose-950/40 border border-rose-500/30 p-3.5 text-xs text-rose-200 shadow-[0_0_20px_rgba(225,29,72,0.2)]">
            <Sparkles className="size-4 shrink-0 text-amber-400" />
            <span>
              Click any other glowing node on the 3D sphere to inspect
              architecture telemetry.
            </span>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

