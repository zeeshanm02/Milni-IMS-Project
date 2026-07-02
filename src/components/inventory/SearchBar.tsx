import { useInventoryStore } from "../../store/useInventoryStore";

export function SearchBar() {
  const searchQuery = useInventoryStore((s) => s.searchQuery);
  const setSearchQuery = useInventoryStore((s) => s.setSearchQuery);

  return (
    <div className="sticky top-0 z-10 bg-[#F5EDE0] px-4 pt-3 pb-2">
      <input
        type="text"
        inputMode="search"
        placeholder="Search by name, SKU, or barcode"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full h-11 rounded-xl border border-black/10 bg-white px-4 text-base
                   focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
      />
    </div>
  );
}
