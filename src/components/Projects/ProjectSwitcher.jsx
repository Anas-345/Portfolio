import Reveal from "../common/Reveal";

export default function ProjectSwitcher({
  setSelectedIndex,
  filteredProjects,
  currentProject,
}) {
  return (
    <Reveal delay={120}>
      <div className="mt-10 flex items-center justify-center gap-2 overflow-x-auto pb-2">
        {filteredProjects.map((p, idx) => {
          const PIcon = p.icon;
          const isActive = p.id === currentProject?.id;

          return (
            <button
              key={p.id || p.title}
              onClick={() => setSelectedIndex(idx)}
              className={`flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? "border-rose-400/70 bg-linear-to-r from-rose-600/30 to-amber-600/30 text-white shadow-[0_0_25px_rgba(225,29,72,0.4)] scale-105"
                  : "border-rose-500/20 bg-[#16070c]/70 text-rose-200/70 hover:border-rose-400/40 hover:text-white"
              }`}
            >
              <PIcon
                className={`size-4 ${isActive ? "text-amber-400 drop-shadow-[0_0_8px_#f59e0b]" : "text-rose-200/50"}`}
              />
              <span className="whitespace-nowrap">{p.title}</span>
            </button>
          );
        })}
      </div>
    </Reveal>
  );
}

