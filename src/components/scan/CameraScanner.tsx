import { useEffect, useRef, useState } from "react";
import { BrowserMultiFormatReader } from "@zxing/browser";
import type { IScannerControls } from "@zxing/browser";

interface Props {
  active: boolean;
  onDecode: (code: string) => void;
}

export function CameraScanner({ active, onDecode }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlsRef = useRef<IScannerControls | null>(null);
  const lastScan = useRef<{ code: string; time: number }>({ code: "", time: 0 });
  const onDecodeRef = useRef(onDecode);
  onDecodeRef.current = onDecode;

  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!active || !videoRef.current) {
      controlsRef.current?.stop();
      controlsRef.current = null;
      return;
    }

    const reader = new BrowserMultiFormatReader();
    let cancelled = false;

    reader
      .decodeFromConstraints(
        { video: { facingMode: "environment" } },
        videoRef.current,
        (result) => {
          if (cancelled || !result) return;
          const code = result.getText();
          const now = Date.now();
          if (code === lastScan.current.code && now - lastScan.current.time < 2500) return;
          lastScan.current = { code, time: now };
          onDecodeRef.current(code);
        }
      )
      .then((controls) => {
        if (cancelled) {
          controls.stop();
        } else {
          controlsRef.current = controls;
        }
      })
      .catch((err) => {
        setError(err?.message ?? "Camera unavailable");
      });

    return () => {
      cancelled = true;
      controlsRef.current?.stop();
      controlsRef.current = null;
    };
  }, [active]);

  if (error) {
    return (
      <div className="aspect-square w-full rounded-2xl bg-[#1C1420] flex items-center justify-center p-6">
        <p className="text-white text-sm text-center">
          {error} — use manual entry below instead.
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-black">
      <video ref={videoRef} className="w-full h-full object-cover" muted playsInline />
      <div className="absolute inset-8 border-2 border-[#C9A227] rounded-xl pointer-events-none" />
    </div>
  );
}