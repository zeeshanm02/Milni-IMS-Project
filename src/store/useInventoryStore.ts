import { create } from "zustand";
import type { InventoryItem, ItemStatus } from "../types";
import { items as seedItems } from "../data/items";

interface InventoryState {
  items: InventoryItem[];
  searchQuery: string;
  categoryFilter: string | null;
  statusFilter: ItemStatus | null;
  setSearchQuery: (q: string) => void;
  setCategoryFilter: (c: string | null) => void;
  setStatusFilter: (s: ItemStatus | null) => void;
  updateStatus: (id: string, status: ItemStatus) => void;
  upsertItem: (item: InventoryItem) => void;
  getItem: (id: string) => InventoryItem | undefined;
}

export const useInventoryStore = create<InventoryState>((set, get) => ({
  items: seedItems,
  searchQuery: "",
  categoryFilter: null,
  statusFilter: null,
  setSearchQuery: (q) => set({ searchQuery: q }),
  setCategoryFilter: (c) => set({ categoryFilter: c }),
  setStatusFilter: (s) => set({ statusFilter: s }),
  updateStatus: (id, status) =>
    set((state) => ({
      items: state.items.map((it) =>
        it.id === id ? { ...it, status, updatedAt: new Date().toISOString().slice(0, 10) } : it
      ),
    })),
  upsertItem: (item) =>
    set((state) => {
      const exists = state.items.some((it) => it.id === item.id);
      return {
        items: exists
          ? state.items.map((it) => (it.id === item.id ? item : it))
          : [...state.items, item],
      };
    }),
  getItem: (id) => get().items.find((it) => it.id === id),
}));