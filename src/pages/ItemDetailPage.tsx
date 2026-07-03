import { Link, useNavigate, useParams } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { Barcode } from "../components/ui/Barcode";
import { StatusSelect } from "../components/ui/StatusSelect";
import { useInventoryStore } from "../store/useInventoryStore";

export function ItemDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const item = useInventoryStore((s) => s.items.find((it) => it.id === id));
  const updateStatus = useInventoryStore((s) => s.updateStatus);

  if (!item) {
    return (
      <AppShell title="Not found">
        <div className="p-4">
          <p className="text-[#8A6F7A]">Item not found.</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={item.name}>
      <div className="px-4 pb-8 flex flex-col gap-5">
        <button
          onClick={() => navigate(-1)}
          className="self-start text-sm text-[#8A6F7A] font-medium"
        >
          ← Back
        </button>

        <div className="bg-white rounded-2xl p-5 flex flex-col items-center gap-2">
          <Barcode code={item.id} />
        </div>

        <Link
          to={`/print?ids=${item.id}`}
          className="text-center text-sm text-[#C9A227] font-medium -mt-3"
        >
          Print Label →
        </Link>

        <div className="bg-white rounded-2xl p-4 grid grid-cols-2 gap-y-3 gap-x-4">
          <Field label="Category" value={item.category} />
          <Field label="Size" value={item.size} />
          <Field label="Color" value={item.color} />
          <Field label="Price" value={`$${item.price}`} />
          <Field label="Condition" value={`${item.condition} / 5`} />
          <Field label="Rack" value={item.rackLocation} />
          <Field label="Created" value={item.createdAt} />
          <Field label="Updated" value={item.updatedAt} />
        </div>

        <div className="bg-white rounded-2xl p-4 flex flex-col gap-2">
          <label className="text-sm font-medium text-[#1C1420]">Status</label>
          <StatusSelect value={item.status} onChange={(s) => updateStatus(item.id, s)} />
        </div>

        {item.rentalHistory.length > 0 && (
          <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-[#1C1420]">Rental History</h2>
            {[...item.rentalHistory].reverse().map((r) => (
              <div
                key={r.rentalNumber}
                className="flex flex-col gap-0.5 border-b border-black/5 last:border-0 pb-2 last:pb-0"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-[#1C1420]">{r.customerName}</span>
                  <span className="text-xs text-[#8A6F7A]">{r.rentalNumber}</span>
                </div>
                <span className="text-xs text-[#8A6F7A]">
                  {r.pickupDate} → {r.returnDate} · ${r.price}
                </span>
                <div className="flex gap-2 mt-0.5 flex-wrap">
                  <span
                    className={`text-xs ${
                      r.status === "Returned Late" ? "text-[#9B2242]" : "text-[#2F5233]"
                    }`}
                  >
                    {r.status}
                  </span>
                  {r.lateFee && <span className="text-xs text-[#9B2242]">Late fee ${r.lateFee}</span>}
                  {r.damageCharge && (
                    <span className="text-xs text-[#9B2242]">Damage ${r.damageCharge}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {item.cleaningHistory.length > 0 && (
          <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
            <h2 className="text-sm font-semibold text-[#1C1420]">Cleaning History</h2>
            {[...item.cleaningHistory].reverse().map((c, i) => (
              <div
                key={i}
                className="flex justify-between items-center border-b border-black/5 last:border-0 pb-2 last:pb-0"
              >
                <div className="flex flex-col">
                  <span className="text-sm text-[#1C1420]">
                    {c.type} · {c.assignedTo}
                  </span>
                  <span className="text-xs text-[#8A6F7A]">
                    {c.date} · ${c.cost}
                  </span>
                </div>
                <span
                  className={`text-xs font-medium ${
                    c.inspectionPassed ? "text-[#2F5233]" : "text-[#9B2242]"
                  }`}
                >
                  {c.inspectionPassed ? "Passed" : "Failed"}
                </span>
              </div>
            ))}
          </div>
        )}

        <button
          onClick={() => navigate(`/item/${item.id}/edit`)}
          className="h-12 rounded-xl bg-[#1C1420] text-white font-medium"
        >
          Edit Item
        </button>
      </div>
    </AppShell>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-[#8A6F7A]">{label}</p>
      <p className="text-sm font-medium text-[#1C1420]">{value}</p>
    </div>
  );
}