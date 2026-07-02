import { useNavigate, useParams } from "react-router-dom";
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
          <StatusSelect
            value={item.status}
            onChange={(s) => updateStatus(item.id, s)}
          />
        </div>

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
