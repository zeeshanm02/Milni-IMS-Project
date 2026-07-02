import type { ItemStatus } from "../../types";

const statuses: ItemStatus[] = [
  "Available",
  "Reserved",
  "Rented",
  "Cleaning",
  "Alterations",
  "Retired",
];

export function StatusSelect({
  value,
  onChange,
}: {
  value: ItemStatus;
  onChange: (s: ItemStatus) => void;
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as ItemStatus)}
      className="w-full h-12 rounded-xl border border-black/10 bg-white px-3 text-base
                 focus:outline-none focus:ring-2 focus:ring-[#C9A227]"
    >
      {statuses.map((s) => (
        <option key={s} value={s}>
          {s}
        </option>
      ))}
    </select>
  );
}
