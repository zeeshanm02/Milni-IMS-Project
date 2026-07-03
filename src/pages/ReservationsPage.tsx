
import { useMemo } from "react";
import { Link } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { useInventoryStore } from "../store/useInventoryStore";
import { getUpcomingPickups, getExpectedReturns, dateBucket } from "../utils/reservations";
import type { UpcomingPickup } from "../utils/reservations";

const buckets = ["Today", "Tomorrow", "This Week", "Later"] as const;

export function ReservationsPage() {
  const items = useInventoryStore((s) => s.items);
  const pickups = useMemo(() => getUpcomingPickups(items), [items]);
  const returns = useMemo(() => getExpectedReturns(items), [items]);

  const grouped = useMemo(() => {
    const map: Record<(typeof buckets)[number], UpcomingPickup[]> = {
      Today: [],
      Tomorrow: [],
      "This Week": [],
      Later: [],
    };
    for (const p of pickups) {
      map[dateBucket(p.pickupDate)].push(p);
    }
    return map;
  }, [pickups]);

  const overdue = returns.filter((r) => r.isOverdue);

  return (
    <AppShell title="Reservations">
      <div className="px-4 pb-8 flex flex-col gap-5 pt-1">
        {overdue.length > 0 && (
          <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-[#9B2242]">Overdue Returns</h2>
            {overdue.map((r) => (
              <Link
                key={r.itemId}
                to={`/item/${r.itemId}`}
                className="flex justify-between items-center border-b border-black/5 last:border-0 pb-2 last:pb-0"
              >
                <span className="text-sm text-[#1C1420]">{r.itemName}</span>
                <span className="text-xs text-[#9B2242]">Due {r.returnDate}</span>
              </Link>
            ))}
          </div>
        )}

        {buckets.map((bucket) =>
          grouped[bucket].length > 0 ? (
            <div key={bucket} className="bg-white rounded-2xl p-4 flex flex-col gap-3">
              <h2 className="text-sm font-semibold text-[#1C1420]">{bucket}</h2>
              {grouped[bucket].map((p) => (
                <Link
                  key={`${p.itemId}-${p.pickupDate}`}
                  to={`/item/${p.itemId}`}
                  className="flex justify-between items-center border-b border-black/5 last:border-0 pb-2 last:pb-0"
                >
                  <div className="flex flex-col">
                    <span className="text-sm text-[#1C1420]">{p.itemName}</span>
                    <span className="text-xs text-[#8A6F7A]">{p.customerName}</span>
                  </div>
                  <span className="text-xs text-[#8A6F7A]">{p.pickupDate}</span>
                </Link>
              ))}
            </div>
          ) : null
        )}

        {pickups.length === 0 && overdue.length === 0 && (
          <p className="text-center text-[#8A6F7A] text-sm py-10">No upcoming pickups scheduled.</p>
        )}
      </div>
    </AppShell>
  );
}
