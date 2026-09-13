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
                ? "bg-linear-to-r from-rose-600 via-rose-500 to-amber-600 text-white shadow-[0_0_25px_rgba(225,29,72,0.5)] border border-rose-400/60 scale-105"
                : "border border-rose-500/20 bg-[#16070c]/80 text-rose-200/70 hover:border-rose-400/40 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </Reveal>
  );
}

