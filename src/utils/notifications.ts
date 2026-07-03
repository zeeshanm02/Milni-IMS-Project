import type { InventoryItem } from "../types";
import { getUpcomingPickups, getExpectedReturns } from "./reservations";

export interface NotificationItem {
  id: string;
  type: "pickup" | "overdue" | "cleaning" | "lowstock";
  text: string;
  severity: "info" | "warning" | "danger";
  link?: string;
}

export function getTodayNotifications(items: InventoryItem[]): NotificationItem[] {
  const notifications: NotificationItem[] = [];
  const today = new Date().toISOString().slice(0, 10);

  const pickups = getUpcomingPickups(items).filter((p) => p.pickupDate === today);
  for (const p of pickups) {
    notifications.push({
      id: `pickup-${p.itemId}`,
      type: "pickup",
      text: `${p.customerName} is scheduled to pick up ${p.itemName} today`,
      severity: "info",
      link: `/item/${p.itemId}`,
    });
  }

  const returns = getExpectedReturns(items);
  for (const r of returns) {
    if (r.isOverdue) {
      notifications.push({
        id: `overdue-${r.itemId}`,
        type: "overdue",
        text: `${r.itemName} is overdue for return (was due ${r.returnDate})`,
        severity: "danger",
        link: `/item/${r.itemId}`,
      });
    } else if (r.returnDate === today) {
      notifications.push({
        id: `return-${r.itemId}`,
        type: "overdue",
        text: `${r.itemName} is expected back from ${r.customerName} today`,
        severity: "warning",
        link: `/item/${r.itemId}`,
      });
    }
  }

  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - 2);
  const cutoff = cutoffDate.toISOString().slice(0, 10);
  for (const item of items) {
    for (const c of item.cleaningHistory) {
      if (c.date >= cutoff && c.date <= today) {
        notifications.push({
          id: `clean-${item.id}-${c.date}`,
          type: "cleaning",
          text: `${item.name} completed cleaning at ${c.assignedTo}`,
          severity: "info",
          link: `/item/${item.id}`,
        });
      }
    }
  }

  const categoryAvailable = new Map<string, number>();
  for (const item of items) {
    if (item.status === "Available") {
      categoryAvailable.set(item.category, (categoryAvailable.get(item.category) ?? 0) + 1);
    }
  }
  for (const [category, count] of categoryAvailable) {
    if (count <= 2) {
      notifications.push({
        id: `lowstock-${category}`,
        type: "lowstock",
        text: `Only ${count} ${category}${count === 1 ? "" : "s"} currently available`,
        severity: "warning",
        link: "/inventory",
      });
    }
  }

  return notifications;
}