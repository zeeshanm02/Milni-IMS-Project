import { useInventoryStore } from "../../store/useInventoryStore";
import type { Category } from "../../types";

const categories: Category[] = [
  "Lehenga",
  "Sari",
  "Kurta",
  "Sherwani",
  "Semi Formal",
  "Jewelry",
  "Jodhpuri",
];

export function FilterChips() {
  const categoryFilter = useInventoryStore((s) => s.categoryFilter);
  const setCategoryFilter = useInventoryStore((s) => s.setCategoryFilter);

  return (
    <div className="flex gap-2 overflow-x-auto px-4 pb-3 -mx-4 no-scrollbar">
      <button
        onClick={() => setCategoryFilter(null)}
        className={`shrink-0 px-3 h-9 rounded-full text-sm font-medium border ${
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
          className={`shrink-0 px-3 h-9 rounded-full text-sm font-medium border whitespace-nowrap ${
            categoryFilter === c
              ? "bg-[#1C1420] text-white border-[#1C1420]"
              : "bg-white text-[#1C1420] border-black/10"
          }`}
        >
          {c}
        </button>
      ))}
    </div>
  );
}
