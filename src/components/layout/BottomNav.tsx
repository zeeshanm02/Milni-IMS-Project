import { NavLink } from "react-router-dom";

export function BottomNav() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium ${
      isActive ? "text-[#C9A227]" : "text-[#8A6F7A]"
    }`;

  return (
    <nav className="sticky bottom-0 left-0 right-0 flex items-center bg-white border-t border-black/10 pb-[env(safe-area-inset-bottom)]">
      <NavLink to="/" end className={linkClass}>
        <span className="text-lg">◆</span>
        Dashboard
      </NavLink>
      <NavLink to="/inventory" className={linkClass}>
        <span className="text-lg">☰</span>
        Inventory
      </NavLink>

      <NavLink to="/scan" className="flex-1 flex flex-col items-center -mt-4">
        <span className="w-12 h-12 rounded-full bg-[#1C1420] text-white flex items-center justify-center text-xl shadow-lg">
          ⌗
        </span>
      </NavLink>

      <NavLink to="/analytics" className={linkClass}>
        <span className="text-lg">▲</span>
        Analytics
      </NavLink>
      <NavLink to="/item/new" className={linkClass}>
        <span className="text-lg">+</span>
        Add
      </NavLink>
    </nav>
  );
}