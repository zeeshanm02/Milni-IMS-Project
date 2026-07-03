import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { SearchBar } from "../components/inventory/SearchBar";
import { FilterChips } from "../components/inventory/FilterChips";
import { ItemCard } from "../components/inventory/ItemCard";
import { useInventoryStore } from "../store/useInventoryStore";
import { useViewModeStore } from "../store/useViewModeStore";

export function InventoryListPage() {
  const items = useInventoryStore((s) => s.items);
  const searchQuery = useInventoryStore((s) => s.searchQuery);
  const categoryFilter = useInventoryStore((s) => s.categoryFilter);
  const mode = useViewModeStore((s) => s.mode);

  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = categoryFilter === null || item.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [items, searchQuery, categoryFilter]);

  function toggleSelectMode() {
    setSelectMode((v) => !v);
    setSelectedIds([]);
  }

  function toggleSelected(id: string) {
    setSelectedIds((ids) => (ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]));
  }

  const gridClass =
    mode === "desktop"
      ? "grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 px-8 pb-24"
      : "px-4 pb-24 flex flex-col gap-2";

  return (
    <AppShell title="Inventory">
      <SearchBar />
      <FilterChips />

      <div className="px-4 pb-2 flex justify-end">
        <button
          onClick={toggleSelectMode}
          className="text-xs font-medium text-[#8A6F7A]"
        >
          {selectMode ? "Cancel" : "Select for Printing"}
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-[#8A6F7A] text-sm py-10">No items match your search.</p>
      ) : (
        <div className={gridClass}>
          {filtered.map((item) => (
            <ItemCard
              key={item.id}
              item={item}
              selectable={selectMode}
              selected={selectedIds.includes(item.id)}
              onToggleSelect={() => toggleSelected(item.id)}
            />
          ))}
        </div>
      )}

      {selectMode && selectedIds.length > 0 && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-20">
          <Link
            to={`/print?ids=${selectedIds.join(",")}`}
            className="h-11 px-5 rounded-full bg-[#1C1420] text-white text-sm font-medium shadow-lg flex items-center gap-2"
          >
            Print {selectedIds.length} Label{selectedIds.length > 1 ? "s" : ""}
          </Link>
        </div>
      )}
    </AppShell>
  );
}