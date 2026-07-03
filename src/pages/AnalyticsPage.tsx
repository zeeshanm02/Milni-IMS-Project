import { useMemo } from "react";
import { AppShell } from "../components/layout/AppShell";
import { useInventoryStore } from "../store/useInventoryStore";
import { useViewModeStore } from "../store/useViewModeStore";
import {
  getMonthlyRevenue,
  getCategoryRentalCounts,
  getLateReturnRate,
  getAverageRentalDuration,
  getTopCustomers,
} from "../utils/analytics";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export function AnalyticsPage() {
  const items = useInventoryStore((s) => s.items);
  const mode = useViewModeStore((s) => s.mode);

  const revenue = useMemo(() => getMonthlyRevenue(items), [items]);
  const categories = useMemo(() => getCategoryRentalCounts(items), [items]);
  const lateRate = useMemo(() => getLateReturnRate(items), [items]);
  const avgDuration = useMemo(() => getAverageRentalDuration(items), [items]);
  const topCustomers = useMemo(() => getTopCustomers(items), [items]);

  const wrapperClass = mode === "desktop" ? "flex flex-col gap-5" : "px-4 pb-8 flex flex-col gap-5 pt-1";
  const statGrid = "grid grid-cols-2 gap-3";

  return (
    <AppShell title="Analytics">
      <div className={wrapperClass}>
        <div className="bg-white rounded-2xl p-4">
          <h2 className="text-sm font-semibold text-[#1C1420] mb-3">Monthly Revenue</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={revenue}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1C142010" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#8A6F7A" }} />
              <YAxis tick={{ fontSize: 11, fill: "#8A6F7A" }} width={40} />
              <Tooltip
                formatter={(v) => [`$${v}`, "Revenue"]}
                contentStyle={{ fontSize: 12, borderRadius: 8 }}
              />
              <Line type="monotone" dataKey="revenue" stroke="#C9A227" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-4">
          <h2 className="text-sm font-semibold text-[#1C1420] mb-3">Most Rented Categories</h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={categories} layout="vertical" margin={{ left: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1C142010" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11, fill: "#8A6F7A" }} />
              <YAxis
                type="category"
                dataKey="category"
                tick={{ fontSize: 11, fill: "#1C1420" }}
                width={90}
              />
              <Tooltip contentStyle={{ fontSize: 12, borderRadius: 8 }} />
              <Bar dataKey="count" fill="#9B2242" radius={[0, 6, 6, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className={statGrid}>
          <div className="bg-white rounded-2xl p-4 flex flex-col gap-1">
            <span className="text-xs text-[#8A6F7A]">Late Return Rate</span>
            <span className="text-2xl font-semibold text-[#1C1420]">{lateRate}%</span>
          </div>
          <div className="bg-white rounded-2xl p-4 flex flex-col gap-1">
            <span className="text-xs text-[#8A6F7A]">Avg. Rental Duration</span>
            <span className="text-2xl font-semibold text-[#1C1420]">{avgDuration} days</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 flex flex-col gap-3">
          <h2 className="text-sm font-semibold text-[#1C1420]">Top Customers</h2>
          {topCustomers.map((c, i) => (
            <div
              key={c.name}
              className="flex justify-between items-center border-b border-black/5 last:border-0 pb-2 last:pb-0"
            >
              <div className="flex items-center gap-2">
                <span className="text-xs text-[#8A6F7A] w-4">{i + 1}</span>
                <span className="text-sm text-[#1C1420]">{c.name}</span>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-sm font-medium text-[#1C1420]">${c.totalSpend}</span>
                <span className="text-xs text-[#8A6F7A]">{c.rentalCount} rentals</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}