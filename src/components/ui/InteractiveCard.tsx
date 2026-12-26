"use client";

import { useRef } from "react";

interface InteractiveCardProps {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
  spotColor?: string;
  cursorMode?: "inspect" | "action" | "external";
  showCornerTicks?: boolean;
}

export function InteractiveCard({
  children,
  className = "",
  accentColor = "#00e5a0",
  spotColor = "rgba(0, 229, 160, 0.12)",
  cursorMode,
  showCornerTicks = true,
}: InteractiveCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
    el.style.setProperty("--spot-alpha", "1");
  };

  const onPointerLeave = () => {
    if (ref.current) {
      ref.current.style.setProperty("--spot-alpha", "0");
    }
  };

  return (
    <div
      ref={ref}
      data-cursor={cursorMode}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={{ "--spot-color": spotColor } as React.CSSProperties}
      className={`interactive-card group relative overflow-hidden ${className}`}
    >
      {/* Layer 1: Top 2px Color-Coded Accent Wipe (ArtCraft Signature) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{ backgroundColor: accentColor }}
      />

      {/* Layer 2: Illuminated Architectural Corner Crosshairs */}
      {showCornerTicks && (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-1.5 right-1.5 z-20 w-2 h-2 border-t border-r opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ borderColor: accentColor }}
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 left-1.5 z-20 w-2 h-2 border-b border-l opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ borderColor: accentColor }}
          />
        </>
      )}

      <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
    </div>
  );
}

