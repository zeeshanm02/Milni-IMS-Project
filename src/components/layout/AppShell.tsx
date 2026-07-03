import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { Sidebar } from "./Sidebar";
import { ViewModeToggle } from "./ViewModeToggle";
import { NotificationBell } from "./NotificationBell";
import { useViewModeStore } from "../../store/useViewModeStore";

export function AppShell({ children, title }: { children: ReactNode; title: string }) {
  const mode = useViewModeStore((s) => s.mode);

  if (mode === "desktop") {
    return (
      <div className="min-h-dvh bg-[#EDE7DD] flex">
        <div className="no-print">
          <ViewModeToggle />
        </div>
        <div className="no-print">
          <Sidebar />
        </div>
        <div className="flex-1 flex flex-col">
          <header className="no-print px-8 pt-6 pb-4 flex items-center justify-between">
            <h1 className="text-2xl font-semibold text-[#1C1420]">{title}</h1>
            <NotificationBell />
          </header>
          <main className="flex-1 px-8 pb-8">{children}</main>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-[#EDE7DD] flex justify-center">
      <div className="no-print">
        <ViewModeToggle />
      </div>
      <div className="flex flex-col h-dvh w-full max-w-md bg-[#F5EDE0] shadow-xl">
        <header className="no-print px-4 pt-[max(env(safe-area-inset-top),12px)] pb-2 bg-[#F5EDE0] flex items-center justify-between">
          <h1 className="text-xl font-semibold text-[#1C1420]">{title}</h1>
          <NotificationBell />
        </header>
        <main className="flex-1 overflow-y-auto">{children}</main>
        <div className="no-print">
          <BottomNav />
        </div>
      </div>
    </div>
  );
}