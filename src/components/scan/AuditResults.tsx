import { useInventoryStore } from "../../store/useInventoryStore";
import { useScanSessionStore } from "../../store/useScanSessionStore";

export function AuditResults() {
  const items = useInventoryStore((s) => s.items);
  const expectedIds = useScanSessionStore((s) => s.auditExpectedIds);
  const scannedIds = useScanSessionStore((s) => s.auditScannedIds);
  const unexpectedIds = useScanSessionStore((s) => s.auditUnexpectedIds);
  const resetAudit = useScanSessionStore((s) => s.resetAudit);

  const missingItems = items.filter((it) => expectedIds.includes(it.id) && !scannedIds.includes(it.id));
  const unexpectedItems = items.filter((it) => unexpectedIds.includes(it.id));

  return (
    <div className="flex flex-col gap-4">
      <div className="bg-white rounded-2xl p-4 flex flex-col gap-1">
        <span className="text-xs text-[#8A6F7A]">Audit Complete</span>
        <span className="text-2xl font-semibold text-[#1C1420]">
          {scannedIds.length} / {expectedIds.length} scanned
        </span>
      </div>

      <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-[#9B2242]">Missing ({missingItems.length})</h2>
        {missingItems.length === 0 ? (
          <p className="text-xs text-[#8A6F7A]">Nothing missing — full match.</p>
        ) : (
          missingItems.map((it) => (
            <div key={it.id} className="flex justify-between border-b border-black/5 last:border-0 pb-2 last:pb-0">
              <span className="text-sm text-[#1C1420]">{it.name}</span>
              <span className="text-xs text-[#8A6F7A]">{it.id}</span>
            </div>
          ))
        )}
      </div>

      {unexpectedItems.length > 0 && (
        <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-[#C9A227]">Unexpected ({unexpectedItems.length})</h2>
          {unexpectedItems.map((it) => (
            <div key={it.id} className="flex justify-between border-b border-black/5 last:border-0 pb-2 last:pb-0">
              <span className="text-sm text-[#1C1420]">{it.name}</span>
              <span className="text-xs text-[#8A6F7A]">{it.id}</span>
            </div>
          ))}
        </div>
      )}

      <button onClick={resetAudit} className="h-12 rounded-xl bg-[#1C1420] text-white font-medium">
        Start New Audit
      </button>
    </div>
  );
}