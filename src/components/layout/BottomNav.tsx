import { NavLink } from "react-router-dom";

export function BottomNav() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex-1 flex flex-col items-center justify-center gap-0.5 py-2 text-xs font-medium ${
      isActive ? "text-[#C9A227]" : "text-[#8A6F7A]"
    }`;

  return (
    <nav className="sticky bottom-0 left-0 right-0 flex bg-white border-t border-black/10 pb-[env(safe-area-inset-bottom)]">
      <NavLink to="/" end className={linkClass}>
        <span className="text-lg">☰</span>
        Inventory
      </NavLink>
      <NavLink to="/item/new" className={linkClass}>
        <span className="text-lg">+</span>
        Add Item
      </NavLink>
    </nav>
  );
}
