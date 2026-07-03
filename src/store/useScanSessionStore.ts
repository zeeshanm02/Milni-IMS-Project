import { create } from "zustand";

export type ScanMode = "lookup" | "checkout" | "checkin" | "audit";

export interface ScanEvent {
  itemId: string;
  itemName: string;
  time: string;
  status: "success" | "not-found";
}

export interface AuditScope {
  type: "category" | "rack";
  value: string;
}

interface ScanSessionState {
  mode: ScanMode;
  events: ScanEvent[];
  setMode: (m: ScanMode) => void;
  addEvent: (e: ScanEvent) => void;
  clearSession: () => void;

  auditScope: AuditScope | null;
  auditExpectedIds: string[];
  auditScannedIds: string[];
  auditUnexpectedIds: string[];
  auditActive: boolean;
  startAudit: (scope: AuditScope, expectedIds: string[]) => void;
  scanAuditItem: (id: string, wasExpected: boolean) => void;
  endAudit: () => void;
  resetAudit: () => void;
}

export const useScanSessionStore = create<ScanSessionState>((set) => ({
  mode: "lookup",
  events: [],
  setMode: (m) =>
    set({
      mode: m,
      events: [],
      auditScope: null,
      auditExpectedIds: [],
      auditScannedIds: [],
      auditUnexpectedIds: [],
      auditActive: false,
    }),
  addEvent: (e) => set((s) => ({ events: [e, ...s.events] })),
  clearSession: () => set({ events: [] }),

  auditScope: null,
  auditExpectedIds: [],
  auditScannedIds: [],
  auditUnexpectedIds: [],
  auditActive: false,
  startAudit: (scope, expectedIds) =>
    set({
      auditScope: scope,
      auditExpectedIds: expectedIds,
      auditScannedIds: [],
      auditUnexpectedIds: [],
      auditActive: true,
    }),
  scanAuditItem: (id, wasExpected) =>
    set((s) => {
      if (s.auditScannedIds.includes(id) || s.auditUnexpectedIds.includes(id)) return s;
      return wasExpected
        ? { auditScannedIds: [...s.auditScannedIds, id] }
        : { auditUnexpectedIds: [...s.auditUnexpectedIds, id] };
    }),
  endAudit: () => set({ auditActive: false }),
  resetAudit: () =>
    set({
      auditScope: null,
      auditExpectedIds: [],
      auditScannedIds: [],
      auditUnexpectedIds: [],
      auditActive: false,
    }),
}));