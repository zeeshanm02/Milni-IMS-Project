import { useInventoryStore } from "../../store/useInventoryStore";
import type { Category } from "../../types";

const categories: Category[] = ["Lehenga", "Sari", "Kurta", "Sherwani", "Semi Formal", "Jewelry", "Jodhpuri"];

export function FilterChips() {
  const categoryFilter = useInventoryStore((s) => s.categoryFilter);
  const setCategoryFilter = useInventoryStore((s) => s.setCategoryFilter);

  return (
    <div className="relative pb-3 border-b border-black/5">
      <div className="flex gap-2 overflow-x-auto px-4 no-scrollbar scroll-px-4">
        <button
          onClick={() => setCategoryFilter(null)}
          className={`shrink-0 px-4 h-9 rounded-full text-sm font-medium border transition-colors ${
            categoryFilter === null
              ? "bg-[#1C1420] text-white border-[#1C1420]"
              : "bg-white text-[#1C1420] border-black/10"
          }`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setCategoryFilter(c)}
            className={`shrink-0 px-4 h-9 rounded-full text-sm font-medium border whitespace-nowrap transition-colors ${
              categoryFilter === c
                ? "bg-[#1C1420] text-white border-[#1C1420]"
                : "bg-white text-[#1C1420] border-black/10"
            }`}
          >
            {c}
          </button>
        ))}
        <div className="shrink-0 w-2" />
      </div>

      {/* fade cue on the right edge to signal there's more to scroll */}
      <div className="pointer-events-none absolute top-0 right-0 h-9 w-10 bg-gradient-to-r from-transparent to-[#F5EDE0]" />
    </div>
  );
}