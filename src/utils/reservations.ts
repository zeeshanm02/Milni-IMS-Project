import type { InventoryItem } from "../types";

export interface UpcomingPickup {
  itemId: string;
  itemName: string;
  customerName: string;
  customerId: string;
  pickupDate: string;
  returnDate: string;
}

export function getUpcomingPickups(items: InventoryItem[]): UpcomingPickup[] {
  const out: UpcomingPickup[] = [];
  for (const item of items) {
    for (const r of item.rentalHistory) {
      if (r.status === "Upcoming") {
        out.push({
          itemId: item.id,
          itemName: item.name,
          customerName: r.customerName,
          customerId: r.customerId,
          pickupDate: r.pickupDate,
          returnDate: r.returnDate,
        });
      }
    }
  }
  return out.sort((a, b) => a.pickupDate.localeCompare(b.pickupDate));
}

export interface ExpectedReturn {
  itemId: string;
  itemName: string;
  customerName: string;
  returnDate: string;
  isOverdue: boolean;
}

export function getExpectedReturns(items: InventoryItem[]): ExpectedReturn[] {
  const today = new Date().toISOString().slice(0, 10);
  const out: ExpectedReturn[] = [];
  for (const item of items) {
    for (const r of item.rentalHistory) {
      if (r.status === "Active") {
        out.push({
          itemId: item.id,
          itemName: item.name,
          customerName: r.customerName,
          returnDate: r.returnDate,
          isOverdue: r.returnDate < today,
        });
      }
    }
  }
  return out.sort((a, b) => a.returnDate.localeCompare(b.returnDate));
}

export function dateBucket(dateStr: string): "Today" | "Tomorrow" | "This Week" | "Later" {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  target.setHours(0, 0, 0, 0);
  const diffDays = Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  if (diffDays <= 0) return "Today";
  if (diffDays === 1) return "Tomorrow";
  if (diffDays <= 7) return "This Week";
  return "Later";
}