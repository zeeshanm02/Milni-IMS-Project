import { useMemo } from "react";
import { Link } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { useInventoryStore } from "../store/useInventoryStore";
import { getTodayNotifications } from "../utils/notifications";

const severityColor: Record<string, string> = {
  danger: "#9B2242",
  warning: "#C9A227",
  info: "#2F5233",
};

export function NotificationsPage() {
  const items = useInventoryStore((s) => s.items);
  const notifications = useMemo(() => getTodayNotifications(items), [items]);

  return (
    <AppShell title="Today">
      <div className="px-4 pb-8 flex flex-col gap-2 pt-1">
        {notifications.length === 0 ? (
          <p className="text-center text-[#8A6F7A] text-sm py-10">Nothing needs attention today.</p>
        ) : (
          notifications.map((n) => (
            <Link key={n.id} to={n.link ?? "#"} className="bg-white rounded-2xl p-4 flex items-start gap-3">
              <span className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: severityColor[n.severity] }} />
              <span className="text-sm text-[#1C1420]">{n.text}</span>
            </Link>
          ))
        )}
      </div>
    </AppShell>
  );
}