import type { ItemStatus } from "../../types";
import { statusColors } from "../../theme/Tokens";

export function StatusBadge({ status }: { status: ItemStatus }) {
  const { bg, text } = statusColors[status];
  return (
    <span
      className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium whitespace-nowrap"
      style={{ backgroundColor: bg, color: text }}
    >
      {status}
    </span>
  );
}
