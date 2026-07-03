import { RealBarcode } from "../ui/RealBarcode";
import type { InventoryItem } from "../../types";

export function Label({ item }: { item: InventoryItem }) {
  return (
    <div className="label-card border border-black/20 rounded-md p-2 flex flex-col items-center justify-between gap-1 bg-white overflow-hidden">
      <p className="text-[10px] font-semibold text-center leading-tight truncate w-full">{item.name}</p>
      <RealBarcode code={item.id} />
      <div className="flex justify-between w-full text-[9px] text-black/70">
        <span>{item.size}</span>
        <span>${item.price}</span>
      </div>
    </div>
  );
}