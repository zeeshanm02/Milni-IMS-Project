import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useInventoryStore } from "../../store/useInventoryStore";
import { getTodayNotifications } from "../../utils/notifications";

export function NotificationBell() {
  const items = useInventoryStore((s) => s.items);
  const count = useMemo(() => getTodayNotifications(items).length, [items]);

  return (
    <Link
      to="/notifications"
      className="relative w-9 h-9 rounded-full bg-white flex items-center justify-center shadow-sm border border-black/10 shrink-0"
    >
      <span className="text-base">🔔</span>
      {count > 0 && (
        <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#9B2242] text-white text-[10px] font-medium flex items-center justify-center">
          {count}
        </span>
      )}
    </Link>
  );
}