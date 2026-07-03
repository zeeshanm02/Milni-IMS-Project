import { useMemo } from "react";
import { Link } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { useInventoryStore } from "../store/useInventoryStore";
import { useViewModeStore } from "../store/useViewModeStore";
import { getStatusCounts, getRecentActivity } from "../utils/dashboard";
import { statusColors } from "../theme/tokens";
import type { ItemStatus } from "../types";

const statusOrder: ItemStatus[] = ["Available", "Reserved", "Rented", "Cleaning", "Alterations", "Retired"];

export function DashboardPage() {
  const items = useInventoryStore((s) => s.items);
  const mode = useViewModeStore((s) => s.mode);

  const counts = useMemo(() => getStatusCounts(items), [items]);
  const activity = useMemo(() => getRecentActivity(items), [items]);

  const gridCols = mode === "desktop" ? "grid-cols-3 lg:grid-cols-6" : "grid-cols-2";
  const wrapperPad = mode === "desktop" ? "flex flex-col gap-5" : "px-4 pb-8 flex flex-col gap-5 pt-1";

  return (
    <AppShell title="Dashboard">
      <div className={wrapperPad}>
        <div className="bg-white rounded-2xl p-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#8A6F7A]">Total Inventory</p>
            <p className="text-2xl font-semibold text-[#1C1420]">{items.length}</p>
          </div>
          <Link to="/inventory" className="text-xs font-medium text-[#C9A227]">
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Link to="/customers" className="bg-white rounded-2xl p-4 flex flex-col gap-1">
            <span className="text-xs text-[#8A6F7A]">Customers</span>
            <span className="text-sm font-medium text-[#1C1420]">View records →</span>
          </Link>
          <Link to="/reservations" className="bg-white rounded-2xl p-4 flex flex-col gap-1">
            <span className="text-xs text-[#8A6F7A]">Reservations</span>
            <span className="text-sm font-medium text-[#1C1420]">Upcoming pickups →</span>
          </Link>
        </div>

        <div className={`grid ${gridCols} gap-3`}>
          {statusOrder.map((status) => {
            const { bg, text } = statusColors[status];
            return (
              <div key={status} className="bg-white rounded-2xl p-4 flex flex-col gap-1">
                <span
                  className="self-start text-xs font-medium px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: bg, color: text }}
                >
                  {status}
                </span>
                <span className="text-2xl font-semibold text-[#1C1420] mt-1">{counts[status]}</span>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-[#1C1420]">Recent Activity</h2>
          {activity.length === 0 ? (
            <p className="text-xs text-[#8A6F7A]">No recent activity yet.</p>
          ) : (
            activity.map((a) => (
              <div
                key={a.id}
                className="flex justify-between items-center border-b border-black/5 last:border-0 pb-2 last:pb-0"
              >
                <span className="text-sm text-[#1C1420]">{a.text}</span>
                <span className="text-xs text-[#8A6F7A] shrink-0 ml-2">{a.date}</span>
              </div>
            ))
          )}
        </div>
      </div>
    </AppShell>
  );
}