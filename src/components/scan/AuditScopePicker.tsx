import { useState } from "react";
import { useInventoryStore } from "../../store/useInventoryStore";
import { useScanSessionStore } from "../../store/useScanSessionStore";
import type { Category } from "../../types";

const categories: Category[] = ["Lehenga", "Sari", "Kurta", "Sherwani", "Semi Formal", "Jewelry", "Jodhpuri"];

export function AuditScopePicker() {
  const items = useInventoryStore((s) => s.items);
  const startAudit = useScanSessionStore((s) => s.startAudit);

  const racks = Array.from(new Set(items.map((it) => it.rackLocation))).sort();

  const [type, setType] = useState<"category" | "rack">("category");
  const [value, setValue] = useState<string>(categories[0]);

  function handleTypeChange(next: "category" | "rack") {
    setType(next);
    setValue(next === "category" ? categories[0] : racks[0] ?? "");
  }

  function handleStart() {
    if (!value) return;
    const expectedIds = items
      .filter((it) => (type === "category" ? it.category === value : it.rackLocation === value))
      .map((it) => it.id);
    startAudit({ type, value }, expectedIds);
  }

  return (
    <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
      <h2 className="text-sm font-semibold text-[#1C1420]">Start Inventory Audit</h2>
      <p className="text-xs text-[#8A6F7A]">
        Pick a scope, then sweep the camera across the rack. Each matched item ticks off live.
      </p>

      <div className="flex bg-[#F5EDE0] rounded-full p-1 gap-1">
        <button
          onClick={() => handleTypeChange("category")}
          className={`flex-1 h-9 rounded-full text-sm font-medium ${
            type === "category" ? "bg-[#1C1420] text-white" : "text-[#8A6F7A]"
          }`}
        >
          By Category
        </button>
        <button
          onClick={() => handleTypeChange("rack")}
          className={`flex-1 h-9 rounded-full text-sm font-medium ${
            type === "rack" ? "bg-[#1C1420] text-white" : "text-[#8A6F7A]"
          }`}
        >
          By Rack
        </button>
      </div>

      <select
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-12 rounded-xl border border-black/10 bg-white px-3 text-base w-full"
      >
        {(type === "category" ? categories : racks).map((v) => (
          <option key={v} value={v}>
            {v}
          </option>
        ))}
      </select>

      <button
        onClick={handleStart}
        className="h-12 rounded-xl bg-[#1C1420] text-white font-medium"
      >
        Start Audit
      </button>
    </div>
  );
}