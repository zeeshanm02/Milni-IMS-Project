import { NavLink } from "react-router-dom";

export function Sidebar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium ${
      isActive ? "bg-[#1C1420] text-white" : "text-[#1C1420] hover:bg-black/5"
    }`;

  return (
    <aside className="w-56 shrink-0 h-screen sticky top-0 bg-[#F5EDE0] border-r border-black/10 flex flex-col gap-1 p-4">
      <div className="px-2 pb-4">
        <h2 className="text-lg font-semibold text-[#1C1420]">Milni</h2>
        <p className="text-xs text-[#8A6F7A]">Inventory Pro</p>
      </div>
      <NavLink to="/" end className={linkClass}>Dashboard</NavLink>
      <NavLink to="/inventory" className={linkClass}>Inventory</NavLink>
      <NavLink to="/scan" className={linkClass}>Scan</NavLink>
      <NavLink to="/reservations" className={linkClass}>Reservations</NavLink>
      <NavLink to="/customers" className={linkClass}>Customers</NavLink>
      <NavLink to="/analytics" className={linkClass}>Analytics</NavLink>
      <NavLink to="/item/new" className={linkClass}>Add Item</NavLink>
    </aside>
  );
}