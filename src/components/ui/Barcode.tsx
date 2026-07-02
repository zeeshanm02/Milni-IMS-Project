export function Barcode({ code }: { code: string }) {
  // deterministic bar pattern from the code string, so it's stable, not random per render
  const bars = code.split("").map((c) => (c.charCodeAt(0) % 4) + 1);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex items-end gap-[2px] h-12">
        {bars.map((w, i) => (
          <div
            key={i}
            className="bg-[#1C1420]"
            style={{ width: w, height: "100%" }}
          />
        ))}
      </div>
      <span className="font-mono text-sm tracking-wider text-[#1C1420]">
        {code}
      </span>
    </div>
  );
}
