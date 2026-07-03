import { useEffect, useRef } from "react";
import JsBarcode from "jsbarcode";

export function RealBarcode({ code, width = 1.6, height = 40 }: { code: string; width?: number; height?: number }) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current) return;
    JsBarcode(svgRef.current, code, {
      format: "CODE128",
      width,
      height,
      fontSize: 12,
      margin: 4,
      displayValue: true,
      background: "#ffffff",
      lineColor: "#000000",
    });
  }, [code, width, height]);

  return <svg ref={svgRef} />;
}