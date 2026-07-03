import { useScanSessionStore } from "../../store/useScanSessionStore";
import type { ScanMode } from "../../store/useScanSessionStore";

const modes: { key: ScanMode; label: string }[] = [
  { key: "lookup", label: "Lookup" },
  { key: "checkout", label: "Out" },
  { key: "checkin", label: "In" },
  { key: "audit", label: "Audit" },
];

export function ModeTabs() {
  const mode = useScanSessionStore((s) => s.mode);
  const setMode = useScanSessionStore((s) => s.setMode);

  return (
    <div className="flex bg-white rounded-full p-1 gap-1 border border-black/10">
      {modes.map((m) => (
        <button
          key={m.key}
          onClick={() => setMode(m.key)}
          className={`flex-1 h-9 rounded-full text-sm font-medium transition-colors ${
            mode === m.key ? "bg-[#1C1420] text-white" : "text-[#8A6F7A]"
          }`}
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}