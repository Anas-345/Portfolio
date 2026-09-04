import { CheckSquare, MessageSquare, ShoppingBag, Terminal } from "lucide-react";
import Reveal from "../common/Reveal";

const iconMap = { CheckSquare, MessageSquare, ShoppingBag, Terminal };

export default function ProjectSwitcher({
  setSelectedIndex,
  filteredProjects,
  currentProject,
}) {
  return (
    <Reveal delay={120}>
      <div className="mt-10 flex items-center justify-center gap-2 overflow-x-auto pb-2">
        {filteredProjects.map((p, idx) => {
          const PIcon = iconMap[p.icon] || CheckSquare;
          const isActive = p.id === currentProject?.id;

          return (
            <button
              key={p.id || p.title}
              onClick={() => setSelectedIndex(idx)}
              className={`flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? "border-cyan-400/60 bg-linear-to-r from-cyan-500/25 to-indigo-500/25 text-white shadow-[0_0_20px_rgba(6,182,212,0.3)] scale-105"
                  : "border-white/8 bg-[#091224]/70 text-slate-400 hover:border-white/20 hover:text-slate-200"
              }`}
            >
              <PIcon
                className={`size-4 ${isActive ? "text-cyan-300" : "text-slate-400"}`}
              />
              <span className="whitespace-nowrap">{p.title}</span>
            </button>
          );
        })}
      </div>
    </Reveal>
  );
}
