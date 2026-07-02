import { useMemo } from "react";
import { AppShell } from "../components/layout/AppShell";
import { SearchBar } from "../components/inventory/SearchBar";
import { FilterChips } from "../components/inventory/FilterChips";
import { ItemCard } from "../components/inventory/ItemCard";
import { useInventoryStore } from "../store/useInventoryStore";

export function InventoryListPage() {
  const items = useInventoryStore((s) => s.items);
  const searchQuery = useInventoryStore((s) => s.searchQuery);
  const categoryFilter = useInventoryStore((s) => s.categoryFilter);

  const filtered = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.id.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory =
        categoryFilter === null || item.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [items, searchQuery, categoryFilter]);

  return (
    <AppShell title="Inventory">
      <SearchBar />
      <FilterChips />
      <div className="px-4 pb-6 flex flex-col gap-2">
        {filtered.length === 0 ? (
          <p className="text-center text-[#8A6F7A] text-sm py-10">
            No items match your search.
          </p>
        ) : (
          filtered.map((item) => <ItemCard key={item.id} item={item} />)
        )}
      </div>
    </AppShell>
  );
}
