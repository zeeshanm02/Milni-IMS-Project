import { useViewModeStore } from "../../store/useViewModeStore";

export function ViewModeToggle() {
  const mode = useViewModeStore((s) => s.mode);
  const setMode = useViewModeStore((s) => s.setMode);

  return (
    <div className="hidden md:flex fixed top-4 right-4 z-50 bg-white rounded-full shadow-lg border border-black/10 p-1 gap-1">
      <button
        onClick={() => setMode("mobile")}
        className={`px-3 py-1.5 rounded-full text-xs font-medium ${
          mode === "mobile" ? "bg-[#1C1420] text-white" : "text-[#8A6F7A]"
        }`}
      >
        Mobile
      </button>
      <button
        onClick={() => setMode("desktop")}
        className={`px-3 py-1.5 rounded-full text-xs font-medium ${
          mode === "desktop" ? "bg-[#1C1420] text-white" : "text-[#8A6F7A]"
        }`}
      >
        Desktop
      </button>
    </div>
  );
}