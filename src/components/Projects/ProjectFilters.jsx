import Reveal from "../common/Reveal";

const categories = ["All", "Full Stack", "Frontend"];

export default function ProjectFilters({
  setSelectedCategory,
  selectedCategory,
  setSelectedIndex,
}) {
  return (
    <Reveal delay={80}>
      <div className="mt-8 sm:mt-10 flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto overflow-y-hidden no-scrollbar pb-2 sm:pb-0 px-2 sm:px-0">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => {
              setSelectedCategory(category);
              setSelectedIndex(0);
            }}
            className={`shrink-0 rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition-all duration-300 ${
              selectedCategory === category
                ? "bg-linear-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/25 border border-cyan-400/50 scale-105"
                : "border border-white/10 bg-[#081024]/80 text-slate-400 hover:border-white/20 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </Reveal>
  );
}
