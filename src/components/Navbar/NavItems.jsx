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
                ? "bg-linear-to-r from-rose-600/35 via-rose-500/25 to-amber-600/30 text-white border border-rose-400/60 shadow-[0_0_22px_rgba(225,29,72,0.45)] scale-105"
                : "text-rose-100/60 hover:bg-white/6 hover:text-white hover:border-white/10"
            }`}
          >
            <Icon
              className={`size-4 transition-transform duration-300 group-hover/node:scale-115 ${
                isActive
                  ? "text-rose-300 drop-shadow-[0_0_10px_#f43f5e]"
                  : "text-rose-200/50 group-hover/node:text-rose-200"
              }`}
            />

            <span
              className={`hidden md:inline-block font-mono tracking-tight transition-all duration-300 ${
                isActive ? "font-bold text-white" : "text-rose-200/70"
              }`}
            >
              {item.label}
            </span>

            {isActive && (
              <span className="sm:hidden size-1.5 rounded-full bg-rose-500 shadow-[0_0_8px_#f43f5e] animate-pulse" />
            )}

            <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 scale-0 rounded-lg border border-rose-400/40 bg-[#16070a]/95 px-3 py-1 font-mono text-[10px] text-rose-200 opacity-0 shadow-2xl backdrop-blur-md transition-all duration-200 group-hover/node:scale-100 group-hover/node:opacity-100 whitespace-nowrap">
              {item.label.toUpperCase()}
            </span>
          </button>
        );
      })}
    </div>
  );
}

