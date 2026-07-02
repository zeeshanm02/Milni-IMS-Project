import type { ReactNode } from "react";
import { BottomNav } from "./BottomNav";

export function AppShell({
  children,
  title,
}: {
  children: ReactNode;
  title: string;
}) {
  return (
    <div className="flex flex-col h-[100dvh] bg-[#F5EDE0]">
      <header className="px-4 pt-[max(env(safe-area-inset-top),12px)] pb-2 bg-[#F5EDE0]">
        <h1 className="text-xl font-semibold text-[#1C1420]">{title}</h1>
      </header>
      <main className="flex-1 overflow-y-auto">{children}</main>
      <BottomNav />
    </div>
  );
}
