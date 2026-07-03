import { useMemo } from "react";
import { Link } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { useInventoryStore } from "../store/useInventoryStore";
import { useViewModeStore } from "../store/useViewModeStore";
import { customers } from "../data/customers";
import { getCustomerSummaries } from "../utils/customerStats";

const tierColor: Record<string, string> = {
  Gold: "#C9A227",
  Silver: "#8A6F7A",
  Bronze: "#9B6B3F",
};

export function CustomersPage() {
  const items = useInventoryStore((s) => s.items);
  const mode = useViewModeStore((s) => s.mode);
  const summaries = useMemo(() => getCustomerSummaries(items, customers), [items]);

  const gridClass =
    mode === "desktop" ? "grid grid-cols-2 lg:grid-cols-3 gap-3 px-8 pb-8" : "px-4 pb-8 flex flex-col gap-2";

  return (
    <AppShell title="Customers">
      <div className={gridClass}>
        {summaries.map((c) => (
          <Link
            key={c.id}
            to={`/customers/${c.id}`}
            className="bg-white rounded-2xl p-4 flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="font-medium text-[#1C1420] truncate">{c.name}</p>
              <p className="text-xs text-[#8A6F7A] mt-0.5">
                {c.rentalCount} rentals · ${c.lifetimeSpend}
              </p>
            </div>
            <span
              className="text-xs font-medium px-2 py-1 rounded-full shrink-0"
              style={{ backgroundColor: `${tierColor[c.loyaltyTier]}20`, color: tierColor[c.loyaltyTier] }}
            >
              {c.loyaltyTier}
            </span>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}