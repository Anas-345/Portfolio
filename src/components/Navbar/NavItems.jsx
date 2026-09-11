export default function NavItems({ navItems, activeSection }) {
  function scrollTo(id) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  }

  return (
    <div className="flex items-center gap-1 sm:gap-1.5">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = activeSection === item.id;

        return (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            aria-label={`Jump to ${item.label}`}
            className={`group/node relative flex items-center justify-center gap-1.5 rounded-full p-2 sm:px-3 sm:py-2 text-xs font-semibold transition-all duration-300 ${
              isActive
                ? "bg-linear-to-r from-cyan-500/25 via-sky-500/20 to-indigo-500/25 text-white border border-cyan-400/60 shadow-[0_0_20px_rgba(6,182,212,0.35)] scale-105"
                : "text-slate-400 hover:bg-white/6 hover:text-slate-100 hover:border-white/10"
            }`}
          >
            <Icon
              className={`size-4 transition-transform duration-300 group-hover/node:scale-115 ${
                isActive
                  ? "text-cyan-300 drop-shadow-[0_0_8px_#22d3ee]"
                  : "text-slate-400 group-hover/node:text-cyan-200"
              }`}
            />

            <span
              className={`hidden md:inline-block font-mono tracking-tight transition-all duration-300 ${
                isActive ? "font-bold text-white" : "text-slate-400"
              }`}
            >
              {item.label}
            </span>

            {isActive && (
              <span className="sm:hidden size-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee] animate-pulse" />
            )}

            <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 scale-0 rounded-lg border border-cyan-400/30 bg-[#060e20]/95 px-3 py-1 font-mono text-[10px] text-cyan-200 opacity-0 shadow-2xl backdrop-blur-md transition-all duration-200 group-hover/node:scale-100 group-hover/node:opacity-100 whitespace-nowrap">
              {item.label.toUpperCase()}
            </span>
          </button>
        );
      })}
    </div>
  );
}
