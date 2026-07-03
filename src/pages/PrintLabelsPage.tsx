import { useMemo, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { useInventoryStore } from "../store/useInventoryStore";
import { Label } from "../components/print/Label";

export function PrintLabelsPage() {
  const [searchParams] = useSearchParams();
  const items = useInventoryStore((s) => s.items);
  const [copies, setCopies] = useState(1);

  const ids = useMemo(() => (searchParams.get("ids") ?? "").split(",").filter(Boolean), [searchParams]);
  const selectedItems = useMemo(() => items.filter((it) => ids.includes(it.id)), [items, ids]);

  const labelList = useMemo(() => {
    const out: typeof selectedItems = [];
    for (const item of selectedItems) {
      for (let i = 0; i < copies; i++) out.push(item);
    }
    return out;
  }, [selectedItems, copies]);

  return (
    <div className="min-h-screen bg-[#EDE7DD]">
      <div className="no-print sticky top-0 bg-white border-b border-black/10 px-4 py-3 flex items-center justify-between gap-3 z-10">
        <Link to="/inventory" className="text-sm text-[#8A6F7A] font-medium">
          ← Back
        </Link>
        <div className="flex items-center gap-2">
          <label className="text-sm text-[#1C1420]">Copies per item</label>
          <input
            type="number"
            min={1}
            max={20}
            value={copies}
            onChange={(e) => setCopies(Math.max(1, Number(e.target.value) || 1))}
            className="w-16 h-9 rounded-lg border border-black/10 px-2 text-sm"
          />
        </div>
        <button
          onClick={() => window.print()}
          className="h-9 px-4 rounded-full bg-[#1C1420] text-white text-sm font-medium"
        >
          Print
        </button>
      </div>

      {selectedItems.length === 0 ? (
        <p className="no-print text-center text-[#8A6F7A] text-sm py-10">
          No items selected. Go back and select items to print.
        </p>
      ) : (
        <div className="print-grid p-4">
          {labelList.map((item, i) => (
            <Label key={`${item.id}-${i}`} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}