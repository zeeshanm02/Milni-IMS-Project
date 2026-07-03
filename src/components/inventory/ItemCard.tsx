import { Link } from "react-router-dom";
import type { InventoryItem } from "../../types";
import { StatusBadge } from "./StatusBadge";

interface Props {
  item: InventoryItem;
  selectable?: boolean;
  selected?: boolean;
  onToggleSelect?: () => void;
}

export function ItemCard({ item, selectable, selected, onToggleSelect }: Props) {
  const content = (
    <div className="flex items-center gap-3 bg-white rounded-2xl p-3 shadow-sm active:scale-[0.98] transition-transform">
      {selectable && (
        <div
          className={`w-5 h-5 rounded-md border-2 shrink-0 flex items-center justify-center ${
            selected ? "bg-[#1C1420] border-[#1C1420]" : "border-black/20"
          }`}
        >
          {selected && <span className="text-white text-xs">✓</span>}
        </div>
      )}
      <div className="w-16 h-16 rounded-xl bg-[#1C1420]/5 shrink-0 flex items-center justify-center text-[#8A6F7A] text-xs">
        {item.category}
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-medium text-[#1C1420] truncate">{item.name}</p>
        <p className="text-xs text-[#8A6F7A] mt-0.5">
          {item.id} · {item.size}
        </p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-sm font-semibold text-[#1C1420]">${item.price}</span>
          <StatusBadge status={item.status} />
        </div>
      </div>
    </div>
  );

  if (selectable) {
    return (
      <button onClick={onToggleSelect} className="w-full text-left">
        {content}
      </button>
    );
  }

  return (
    <Link to={`/item/${item.id}`}>
      {content}
    </Link>
  );
}