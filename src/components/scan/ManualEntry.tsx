import { useState } from "react";

export function ManualEntry({ onSubmit }: { onSubmit: (code: string) => void }) {
  const [value, setValue] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!value.trim()) return;
    onSubmit(value.trim().toUpperCase());
    setValue("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Enter code, e.g. AYK-000012"
        className="flex-1 h-11 rounded-xl border border-black/10 bg-white px-3 text-base"
      />
      <button
        type="submit"
        className="h-11 px-4 rounded-xl bg-[#1C1420] text-white text-sm font-medium shrink-0"
      >
        Go
      </button>
    </form>
  );
}