"use client";

import { useEffect, useRef, useState } from "react";

type CursorMode = "default" | "inspect" | "action" | "external" | "copy" | "scrub" | "hero";
type SurfaceTone = "dark" | "paper" | "signal";

const MODE_LABELS: Record<CursorMode, string> = {
  default: "",
  inspect: "INSPECT",
  action: "SELECT",
  external: "OPEN ↗",
  copy: "COPY",
  scrub: "SCRUB",
  hero: "",
};

export function CADCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const coordRef = useRef<HTMLSpanElement | null>(null);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [surface, setSurface] = useState<SurfaceTone>("dark");
  const [pressed, setPressed] = useState(false);
  const [overTextInput, setOverTextInput] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.documentElement.dataset.cadCursor = "on";

    const target = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
    const ring = { x: target.x, y: target.y };
    let rafId = 0;

    const resolveTargetContext = (node: EventTarget | null) => {
      if (!(node instanceof Element)) return;
      const el = node;
      const tag = el.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
        setOverTextInput(true);
      } else {
        setOverTextInput(false);
      }

      const surfaceEl = el.closest("[data-surface]") as HTMLElement | null;
      const tone = (surfaceEl?.dataset.surface as SurfaceTone | undefined) ?? "dark";
      setSurface(tone);

      const cursorEl = el.closest("[data-cursor]") as HTMLElement | null;
      if (cursorEl?.dataset.cursor) {
        setMode(cursorEl.dataset.cursor as CursorMode);
        return;
      }

      const linkEl = el.closest("a") as HTMLAnchorElement | null;
      if (linkEl) {
        setMode(linkEl.target === "_blank" ? "external" : "action");
        return;
      }

      if (el.closest("button, [role='button']")) {
        setMode("action");
        return;
      }

      setMode("default");
    };

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      if (coordRef.current) {
        coordRef.current.textContent = `${String(Math.round(e.clientX)).padStart(4, "0")},${String(
          Math.round(e.clientY)
        ).padStart(4, "0")}`;
      }

      resolveTargetContext(e.target);
    };

    const onPointerDown = () => setPressed(true);
    const onPointerUp = () => setPressed(false);
    const onPointerLeave = () => setVisible(false);

    const loop = () => {
      ring.x += (target.x - ring.x) * 0.2;
      ring.y += (target.y - ring.y) * 0.2;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      delete document.documentElement.dataset.cadCursor;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, []);

  if (!enabled) return null;

  const isExpanded = mode !== "default" && mode !== "hero";
  const isLightSurface = surface === "paper" || surface === "signal";
  const strokeColor = isLightSurface ? "#0e1013" : mode === "inspect" ? "#00e5a0" : "#f2f1ee";
  const accentColor = isLightSurface ? "#0e1013" : "#00e5a0";
  const tagBg = isLightSurface ? "bg-[#0e1013] text-[#f2f1ee]" : "bg-[#00e5a0] text-[#080a0d]";
  const showCursor = visible && !overTextInput;

  const boxSize = isExpanded ? 34 : 20;
  const half = boxSize / 2;
  const scale = pressed ? 0.78 : 1;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[120] transition-opacity duration-150 ${
        showCursor ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Instant 1:1 Precision Inner Reticle */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 will-change-transform"
        style={{ marginLeft: -5, marginTop: -5 }}
      >
        <div className="relative w-[10px] h-[10px]">
          <span
            className="absolute left-[4.5px] top-0 w-px h-[10px]"
            style={{ backgroundColor: accentColor, opacity: 0.8 }}
          />
          <span
            className="absolute top-[4.5px] left-0 h-px w-[10px]"
            style={{ backgroundColor: accentColor, opacity: 0.8 }}
          />
          <span
            className="absolute left-[3.5px] top-[3.5px] w-[3px] h-[3px]"
            style={{ backgroundColor: strokeColor }}
          />
        </div>
      </div>

      {/* Damped Outer 4-Corner CAD Brackets + Context Micro-Tag */}
      <div ref={ringRef} className="fixed top-0 left-0 will-change-transform">
        <div
          className="relative transition-[width,height,margin,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            width: boxSize,
            height: boxSize,
            marginLeft: -half,
            marginTop: -half,
            transform: `scale(${scale})`,
          }}
        >
          {/* 4 Razor-Sharp 0px Corner Brackets */}
          <span
            className="absolute top-0 left-0 w-2 h-2 border-t-[1.5px] border-l-[1.5px]"
            style={{ borderColor: strokeColor }}
          />
          <span
            className="absolute top-0 right-0 w-2 h-2 border-t-[1.5px] border-r-[1.5px]"
            style={{ borderColor: strokeColor }}
          />
          <span
            className="absolute bottom-0 left-0 w-2 h-2 border-b-[1.5px] border-l-[1.5px]"
            style={{ borderColor: strokeColor }}
          />
          <span
            className="absolute bottom-0 right-0 w-2 h-2 border-b-[1.5px] border-r-[1.5px]"
            style={{ borderColor: strokeColor }}
          />

          {/* Contextual Action Micro-Tag */}
          {MODE_LABELS[mode] && (
            <span
              className={`absolute left-full top-1/2 -translate-y-1/2 ml-2.5 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.14em] uppercase whitespace-nowrap ${tagBg}`}
            >
              {MODE_LABELS[mode]}
            </span>
          )}

          {/* Live Coordinate Readout on Hero Canvas */}
          <span
            ref={coordRef}
            className={`absolute left-full top-1/2 -translate-y-1/2 ml-2.5 font-mono text-[9px] tracking-[0.1em] tabular-nums whitespace-nowrap transition-opacity duration-150 ${
              mode === "hero" ? "opacity-65 text-[#00e5a0]" : "opacity-0"
            }`}
          >
            0000,0000
          </span>
        </div>
      </div>
    </div>
  );
}

