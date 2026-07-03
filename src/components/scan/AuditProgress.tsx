import { useScanSessionStore } from "../../store/useScanSessionStore";

export function AuditProgress() {
  const scope = useScanSessionStore((s) => s.auditScope);
  const expectedIds = useScanSessionStore((s) => s.auditExpectedIds);
  const scannedIds = useScanSessionStore((s) => s.auditScannedIds);
  const unexpectedIds = useScanSessionStore((s) => s.auditUnexpectedIds);
  const endAudit = useScanSessionStore((s) => s.endAudit);
  const resetAudit = useScanSessionStore((s) => s.resetAudit);

  const percent = expectedIds.length === 0 ? 0 : Math.round((scannedIds.length / expectedIds.length) * 100);

  return (
    <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
      <div className="flex justify-between items-center">
        <h2 className="text-sm font-semibold text-[#1C1420]">Auditing: {scope?.value}</h2>
        <button onClick={resetAudit} className="text-xs text-[#8A6F7A] font-medium">
          Cancel
        </button>
      </div>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 rounded-full bg-[#F5EDE0] overflow-hidden">
          <div className="h-full bg-[#C9A227] transition-all" style={{ width: `${percent}%` }} />
        </div>
        <span className="text-sm font-medium text-[#1C1420] shrink-0">
          {scannedIds.length} / {expectedIds.length}
        </span>
      </div>

      {unexpectedIds.length > 0 && (
        <p className="text-xs text-[#9B2242]">{unexpectedIds.length} unexpected item(s) scanned</p>
      )}

      <button onClick={endAudit} className="h-11 rounded-xl bg-[#1C1420] text-white text-sm font-medium">
        Finish Audit
      </button>
    </div>
  );
}