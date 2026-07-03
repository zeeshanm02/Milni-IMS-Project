import { useCallback, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { CameraScanner } from "../components/scan/CameraScanner";
import { ModeTabs } from "../components/scan/ModeTabs";
import { ManualEntry } from "../components/scan/ManualEntry";
import { AuditScopePicker } from "../components/scan/AuditScopePicker";
import { AuditProgress } from "../components/scan/AuditProgress";
import { AuditResults } from "../components/scan/AuditResults";
import { useInventoryStore } from "../store/useInventoryStore";
import { useScanSessionStore } from "../store/useScanSessionStore";
import { playSuccessBeep, playErrorBeep, vibrate } from "../utils/scanFeedback";

export function ScanPage() {
  const navigate = useNavigate();
  const items = useInventoryStore((s) => s.items);
  const updateStatus = useInventoryStore((s) => s.updateStatus);

  const mode = useScanSessionStore((s) => s.mode);
  const events = useScanSessionStore((s) => s.events);
  const addEvent = useScanSessionStore((s) => s.addEvent);
  const clearSession = useScanSessionStore((s) => s.clearSession);

  const auditScope = useScanSessionStore((s) => s.auditScope);
  const auditActive = useScanSessionStore((s) => s.auditActive);
  const auditExpectedIds = useScanSessionStore((s) => s.auditExpectedIds);
  const scanAuditItem = useScanSessionStore((s) => s.scanAuditItem);

  const [flash, setFlash] = useState<"success" | "error" | null>(null);
  const [cameraActive, setCameraActive] = useState(true);

  const handleScan = useCallback(
    (rawCode: string) => {
      const code = rawCode.trim().toUpperCase();
      const item = items.find((it) => it.id === code);

      if (!item) {
        playErrorBeep();
        vibrate(200);
        setFlash("error");
        setTimeout(() => setFlash(null), 500);
        if (mode !== "audit") {
          addEvent({ itemId: code, itemName: "Unknown code", time: new Date().toISOString(), status: "not-found" });
        }
        return;
      }

      playSuccessBeep();
      vibrate(60);
      setFlash("success");
      setTimeout(() => setFlash(null), 400);

      if (mode === "lookup") {
        setCameraActive(false);
        navigate(`/item/${item.id}`);
        return;
      }

      if (mode === "checkout") {
        updateStatus(item.id, "Rented");
        addEvent({ itemId: item.id, itemName: item.name, time: new Date().toISOString(), status: "success" });
        return;
      }

      if (mode === "checkin") {
        updateStatus(item.id, "Cleaning");
        addEvent({ itemId: item.id, itemName: item.name, time: new Date().toISOString(), status: "success" });
        return;
      }

      if (mode === "audit") {
        if (!auditActive) return;
        scanAuditItem(item.id, auditExpectedIds.includes(item.id));
      }
    },
    [items, mode, navigate, updateStatus, addEvent, auditActive, auditExpectedIds, scanAuditItem]
  );

  const showCamera = mode !== "audit" || auditActive;

  return (
    <AppShell title="Scan">
      <div className="px-4 pb-8 flex flex-col gap-4 pt-1">
        <ModeTabs />

        {mode === "audit" && !auditActive && !auditScope && <AuditScopePicker />}

        {showCamera && (
          <>
            <div
              className={`rounded-2xl transition-shadow ${
                flash === "success" ? "ring-4 ring-[#2F5233]" : flash === "error" ? "ring-4 ring-[#9B2242]" : ""
              }`}
            >
              <CameraScanner active={cameraActive} onDecode={handleScan} />
            </div>

            <p className="text-xs text-center text-[#8A6F7A]">
              {mode === "lookup" && "Scan a barcode to open that item."}
              {mode === "checkout" && "Scanned items are marked Rented."}
              {mode === "checkin" && "Scanned items are marked Cleaning."}
              {mode === "audit" && "Sweep across the rack — matches tick off automatically."}
            </p>

            <ManualEntry onSubmit={handleScan} />
          </>
        )}

        {mode === "audit" && auditActive && <AuditProgress />}
        {mode === "audit" && !auditActive && auditScope && <AuditResults />}

        {(mode === "checkout" || mode === "checkin") && (
          <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <h2 className="text-sm font-semibold text-[#1C1420]">
                This Session ({events.filter((e) => e.status === "success").length})
              </h2>
              {events.length > 0 && (
                <button onClick={clearSession} className="text-xs text-[#8A6F7A] font-medium">
                  Clear
                </button>
              )}
            </div>
            {events.length === 0 ? (
              <p className="text-xs text-[#8A6F7A]">No scans yet.</p>
            ) : (
              events.map((e, i) => (
                <div
                  key={`${e.itemId}-${e.time}-${i}`}
                  className="flex justify-between items-center border-b border-black/5 last:border-0 pb-2 last:pb-0"
                >
                  <span className={`text-sm ${e.status === "not-found" ? "text-[#9B2242]" : "text-[#1C1420]"}`}>
                    {e.status === "not-found" ? `Not found: ${e.itemId}` : e.itemName}
                  </span>
                  <span className="text-xs text-[#8A6F7A]">
                    {new Date(e.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </AppShell>
  );
}