import type { InventoryItem, ItemStatus } from "../types";

export type StatusCounts = Record<ItemStatus, number>;

export function getStatusCounts(items: InventoryItem[]): StatusCounts {
  const counts: StatusCounts = {
    Available: 0,
    Reserved: 0,
    Rented: 0,
    Cleaning: 0,
    Alterations: 0,
    Retired: 0,
  };
  for (const item of items) counts[item.status]++;
  return counts;
}

export interface ActivityEntry {
  id: string;
  date: string;
  text: string;
}

export function getRecentActivity(items: InventoryItem[], limit = 8): ActivityEntry[] {
  const entries: ActivityEntry[] = [];

  for (const item of items) {
    for (const r of item.rentalHistory) {
      entries.push({
        id: `${item.id}-return-${r.rentalNumber}`,
        date: r.returnDate,
        text: `${r.customerName} returned ${item.name}`,
      });
      entries.push({
        id: `${item.id}-pickup-${r.rentalNumber}`,
        date: r.pickupDate,
        text: `${r.customerName} picked up ${item.name}`,
      });
    }
    for (const c of item.cleaningHistory) {
      entries.push({
        id: `${item.id}-clean-${c.date}`,
        date: c.date,
        text: `${item.name} completed ${c.type.toLowerCase()} at ${c.assignedTo}`,
      });
    }
  }

  const today = new Date();
  return entries
    .filter((e) => new Date(e.date) <= today)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}