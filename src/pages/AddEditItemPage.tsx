import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { useInventoryStore } from "../store/useInventoryStore";
import type { InventoryItem, Category, Gender, ItemStatus } from "../types";

const categories: Category[] = [
  "Lehenga",
  "Sari",
  "Kurta",
  "Sherwani",
  "Semi Formal",
  "Jewelry",
  "Jodhpuri",
];
const genders: Gender[] = ["Women", "Men", "Unisex"];
const statuses: ItemStatus[] = [
  "Available",
  "Reserved",
  "Rented",
  "Cleaning",
  "Alterations",
  "Retired",
];

function nextId(items: InventoryItem[]): string {
  const max = items.reduce((m, it) => {
    const n = parseInt(it.id.replace("AYK-", ""), 10);
    return Number.isNaN(n) ? m : Math.max(m, n);
  }, 0);
  return `AYK-${String(max + 1).padStart(6, "0")}`;
}

const emptyForm = {
  name: "",
  category: "Lehenga" as Category,
  gender: "Women" as Gender,
  size: "",
  color: "",
  price: "",
  status: "Available" as ItemStatus,
  condition: "5",
  rackLocation: "",
  notes: "",
};

export function AddEditItemPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const items = useInventoryStore((s) => s.items);
  const upsertItem = useInventoryStore((s) => s.upsertItem);

  const existing = id ? items.find((it) => it.id === id) : undefined;
  const isEditing = Boolean(existing);

  const [form, setForm] = useState(
    existing
      ? {
          name: existing.name,
          category: existing.category,
          gender: existing.gender,
          size: existing.size,
          color: existing.color,
          price: String(existing.price),
          status: existing.status,
          condition: String(existing.condition),
          rackLocation: existing.rackLocation,
          notes: existing.notes ?? "",
        }
      : emptyForm,
  );

  function update<K extends keyof typeof form>(
    key: K,
    value: (typeof form)[K],
  ) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const now = new Date().toISOString().slice(0, 10);
    const itemId = existing ? existing.id : nextId(items);

    const item: InventoryItem = {
      id: itemId,
      sku: itemId,
      name: form.name.trim(),
      category: form.category,
      gender: form.gender,
      size: form.size.trim(),
      color: form.color.trim(),
      price: Number(form.price) || 0,
      status: form.status,
      condition: (Number(form.condition) || 5) as InventoryItem["condition"],
      rackLocation: form.rackLocation.trim(),
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
      notes: form.notes.trim() || undefined,
    };

    upsertItem(item);
    navigate(`/item/${itemId}`);
  }

  return (
    <AppShell title={isEditing ? "Edit Item" : "Add Item"}>
      <form onSubmit={handleSubmit} className="px-4 pb-8 flex flex-col gap-4">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="self-start text-sm text-[#8A6F7A] font-medium"
        >
          ← Cancel
        </button>

        <FormField label="Name">
          <input
            required
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="h-12 rounded-xl border border-black/10 bg-white px-3 text-base w-full"
            placeholder="Aashu Lehenga (Rose Gold)"
          />
        </FormField>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Category">
            <select
              value={form.category}
              onChange={(e) => update("category", e.target.value as Category)}
              className="h-12 rounded-xl border border-black/10 bg-white px-3 text-base w-full"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </FormField>

          <FormField label="Gender">
            <select
              value={form.gender}
              onChange={(e) => update("gender", e.target.value as Gender)}
              className="h-12 rounded-xl border border-black/10 bg-white px-3 text-base w-full"
            >
              {genders.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Size">
            <input
              required
              value={form.size}
              onChange={(e) => update("size", e.target.value)}
              className="h-12 rounded-xl border border-black/10 bg-white px-3 text-base w-full"
              placeholder="M (Tall)"
            />
          </FormField>

          <FormField label="Color">
            <input
              required
              value={form.color}
              onChange={(e) => update("color", e.target.value)}
              className="h-12 rounded-xl border border-black/10 bg-white px-3 text-base w-full"
              placeholder="Rose Gold"
            />
          </FormField>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Price ($)">
            <input
              required
              type="number"
              inputMode="numeric"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              className="h-12 rounded-xl border border-black/10 bg-white px-3 text-base w-full"
              placeholder="180"
            />
          </FormField>

          <FormField label="Condition (1-5)">
            <input
              required
              type="number"
              inputMode="numeric"
              min={1}
              max={5}
              value={form.condition}
              onChange={(e) => update("condition", e.target.value)}
              className="h-12 rounded-xl border border-black/10 bg-white px-3 text-base w-full"
            />
          </FormField>
        </div>

        <FormField label="Rack Location">
          <input
            required
            value={form.rackLocation}
            onChange={(e) => update("rackLocation", e.target.value)}
            className="h-12 rounded-xl border border-black/10 bg-white px-3 text-base w-full"
            placeholder="Rack B-4"
          />
        </FormField>

        <FormField label="Status">
          <select
            value={form.status}
            onChange={(e) => update("status", e.target.value as ItemStatus)}
            className="h-12 rounded-xl border border-black/10 bg-white px-3 text-base w-full"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Notes (optional)">
          <textarea
            value={form.notes}
            onChange={(e) => update("notes", e.target.value)}
            rows={3}
            className="rounded-xl border border-black/10 bg-white px-3 py-2 text-base w-full resize-none"
            placeholder="Minor bead repair on hem, June 2025"
          />
        </FormField>

        <button
          type="submit"
          className="h-12 rounded-xl bg-[#1C1420] text-white font-medium mt-2"
        >
          {isEditing ? "Save Changes" : "Add Item"}
        </button>
      </form>
    </AppShell>
  );
}

function FormField({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-[#1C1420]">{label}</span>
      {children}
    </label>
  );
}
