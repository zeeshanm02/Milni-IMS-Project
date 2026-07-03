import type { InventoryItem } from "../types";

export interface MonthlyRevenue {
  month: string; // "2025-03"
  label: string; // "Mar 2025"
  revenue: number;
}

export function getMonthlyRevenue(items: InventoryItem[]): MonthlyRevenue[] {
  const map = new Map<string, number>();

  for (const item of items) {
    for (const r of item.rentalHistory) {
      const month = r.pickupDate.slice(0, 7); // "YYYY-MM"
      const total = r.price + (r.lateFee ?? 0) + (r.damageCharge ?? 0);
      map.set(month, (map.get(month) ?? 0) + total);
    }
  }

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return Array.from(map.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, revenue]) => {
      const [y, m] = month.split("-");
      return { month, label: `${monthNames[Number(m) - 1]} ${y}`, revenue };
    });
}

export interface CategoryCount {
  category: string;
  count: number;
}

export function getCategoryRentalCounts(items: InventoryItem[]): CategoryCount[] {
  const map = new Map<string, number>();

  for (const item of items) {
    map.set(item.category, (map.get(item.category) ?? 0) + item.rentalHistory.length);
  }

  return Array.from(map.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count);
}

export function getLateReturnRate(items: InventoryItem[]): number {
  let total = 0;
  let late = 0;

  for (const item of items) {
    for (const r of item.rentalHistory) {
      total++;
      if (r.status === "Returned Late") late++;
    }
  }

  return total === 0 ? 0 : Math.round((late / total) * 1000) / 10; // one decimal
}

export function getAverageRentalDuration(items: InventoryItem[]): number {
  let totalDays = 0;
  let count = 0;

  for (const item of items) {
    for (const r of item.rentalHistory) {
      const days =
        (new Date(r.returnDate).getTime() - new Date(r.pickupDate).getTime()) / (1000 * 60 * 60 * 24);
      totalDays += days;
      count++;
    }
  }

  return count === 0 ? 0 : Math.round((totalDays / count) * 10) / 10;
}

export interface TopCustomer {
  name: string;
  totalSpend: number;
  rentalCount: number;
}

export function getTopCustomers(items: InventoryItem[], limit = 5): TopCustomer[] {
  const map = new Map<string, TopCustomer>();

  for (const item of items) {
    for (const r of item.rentalHistory) {
      const spend = r.price + (r.lateFee ?? 0) + (r.damageCharge ?? 0);
      const existing = map.get(r.customerName);
      if (existing) {
        existing.totalSpend += spend;
        existing.rentalCount += 1;
      } else {
        map.set(r.customerName, { name: r.customerName, totalSpend: spend, rentalCount: 1 });
      }
    }
  }

  return Array.from(map.values())
    .sort((a, b) => b.totalSpend - a.totalSpend)
    .slice(0, limit);
}