import type { InventoryItem, Customer } from "../types";

export interface CustomerSummary extends Customer {
  lifetimeSpend: number;
  rentalCount: number;
  lastRentalDate: string | null;
  loyaltyTier: "Bronze" | "Silver" | "Gold";
}

export function getCustomerSummaries(items: InventoryItem[], customers: Customer[]): CustomerSummary[] {
  const spendMap = new Map<string, { spend: number; count: number; lastDate: string | null }>();

  for (const item of items) {
    for (const r of item.rentalHistory) {
      if (r.status === "Upcoming") continue;
      const spend = r.price + (r.lateFee ?? 0) + (r.damageCharge ?? 0);
      const entry = spendMap.get(r.customerId) ?? { spend: 0, count: 0, lastDate: null as string | null };
      entry.spend += spend;
      entry.count += 1;
      if (!entry.lastDate || r.pickupDate > entry.lastDate) entry.lastDate = r.pickupDate;
      spendMap.set(r.customerId, entry);
    }
  }

  return customers
    .map((c) => {
      const stats = spendMap.get(c.id) ?? { spend: 0, count: 0, lastDate: null };
      const tier: CustomerSummary["loyaltyTier"] =
        stats.spend >= 1200 ? "Gold" : stats.spend >= 500 ? "Silver" : "Bronze";
      return {
        ...c,
        lifetimeSpend: stats.spend,
        rentalCount: stats.count,
        lastRentalDate: stats.lastDate,
        loyaltyTier: tier,
      };
    })
    .sort((a, b) => b.lifetimeSpend - a.lifetimeSpend);
}

export interface CustomerRentalEntry {
  itemId: string;
  itemName: string;
  rentalNumber: string;
  pickupDate: string;
  returnDate: string;
  price: number;
  status: string;
}

export function getRentalsForCustomer(items: InventoryItem[], customerId: string): CustomerRentalEntry[] {
  const out: CustomerRentalEntry[] = [];
  for (const item of items) {
    for (const r of item.rentalHistory) {
      if (r.customerId === customerId) {
        out.push({
          itemId: item.id,
          itemName: item.name,
          rentalNumber: r.rentalNumber,
          pickupDate: r.pickupDate,
          returnDate: r.returnDate,
          price: r.price,
          status: r.status,
        });
      }
    }
  }
  return out.sort((a, b) => b.pickupDate.localeCompare(a.pickupDate));
}