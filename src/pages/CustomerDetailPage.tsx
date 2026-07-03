import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { useInventoryStore } from "../store/useInventoryStore";
import { customers } from "../data/customers";
import { getCustomerSummaries, getRentalsForCustomer } from "../utils/customerStats";

export function CustomerDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const items = useInventoryStore((s) => s.items);

  const summary = useMemo(() => getCustomerSummaries(items, customers).find((c) => c.id === id), [items, id]);
  const rentals = useMemo(() => (id ? getRentalsForCustomer(items, id) : []), [items, id]);

  if (!summary) {
    return (
      <AppShell title="Not found">
        <div className="p-4">
          <p className="text-[#8A6F7A]">Customer not found.</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={summary.name}>
      <div className="px-4 pb-8 flex flex-col gap-4">
        <button onClick={() => navigate(-1)} className="self-start text-sm text-[#8A6F7A] font-medium">
          ← Back
        </button>

        <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-lg font-semibold text-[#1C1420]">{summary.name}</p>
              <p className="text-sm text-[#8A6F7A]">{summary.phone}</p>
              <p className="text-sm text-[#8A6F7A]">{summary.email}</p>
            </div>
            <span className="text-xs font-medium px-2 py-1 rounded-full bg-[#C9A22720] text-[#96791C]">
              {summary.loyaltyTier}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-black/5">
            <div>
              <p className="text-xs text-[#8A6F7A]">Lifetime Spend</p>
              <p className="text-sm font-medium text-[#1C1420]">${summary.lifetimeSpend}</p>
            </div>
            <div>
              <p className="text-xs text-[#8A6F7A]">Total Rentals</p>
              <p className="text-sm font-medium text-[#1C1420]">{summary.rentalCount}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 flex flex-col gap-2">
          <h2 className="text-sm font-semibold text-[#1C1420]">Preferences</h2>
          <p className="text-xs text-[#8A6F7A]">Measurements: {summary.measurements}</p>
          <p className="text-xs text-[#8A6F7A]">Sizes: {summary.preferredSizes.join(", ")}</p>
          <p className="text-xs text-[#8A6F7A]">Colors: {summary.preferredColors.join(", ")}</p>
          {summary.notes && <p className="text-xs text-[#8A6F7A] italic pt-1">"{summary.notes}"</p>}
        </div>

        <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-[#1C1420]">Rental History</h2>
          {rentals.length === 0 ? (
            <p className="text-xs text-[#8A6F7A]">No rentals yet.</p>
          ) : (
            rentals.map((r) => (
              <Link
                key={r.rentalNumber}
                to={`/item/${r.itemId}`}
                className="flex justify-between items-center border-b border-black/5 last:border-0 pb-2 last:pb-0"
              >
                <div className="flex flex-col">
                  <span className="text-sm text-[#1C1420]">{r.itemName}</span>
                  <span className="text-xs text-[#8A6F7A]">
                    {r.pickupDate} → {r.returnDate}
                  </span>
                </div>
                <span className="text-sm font-medium text-[#1C1420]">${r.price}</span>
              </Link>
            ))
          )}
        </div>
      </div>
    </AppShell>
  );
}