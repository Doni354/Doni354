"use client";

import { useEffect, useRef, useState } from "react";
import { SITE_SECTIONS } from "@/data/portfolio";
import { scrollToSection } from "./SmoothScrollProvider";
import { useIntro } from "./IntroProvider";

interface DraftingRulerProps {
  activeSection: string;
}

const TICKS = Array.from({ length: 101 }, (_, i) => i);
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const SECTION_CODES: Record<string, string> = {
  hero: "TOP",
  about: "ABT",
  featured: "BLD",
  archive: "ARC",
  journey: "JRN",
  stack: "STK",
  contact: "CNT",
};

function OdometerReadout({ value }: { value: number }) {
  const clamped = Math.min(100, Math.max(0, Math.round(value)));
  const str = String(clamped).padStart(3, "0");
  const d0 = Number(str[0]);
  const d1 = Number(str[1]);
  const d2 = Number(str[2]);

  return (
    <span className="inline-flex items-center font-mono text-[9px] font-bold tracking-[0.06em] text-[#00e5a0] tabular-nums">
      {[d0, d1, d2].map((digit, idx) => (
        <span key={idx} className="ruler-digit-viewport w-[6.5px]">
          <span
            className="ruler-digit-col"
            style={{ transform: `translate3d(0, ${-digit * 11}px, 0)` }}
          >
            {DIGITS.map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
      <span className="ml-[1px] text-[8px] opacity-80">%</span>
    </span>
  );
}

export function DraftingRuler({ activeSection }: DraftingRulerProps) {
  const { isAtLeast } = useIntro();
  const instrumentsReady = isAtLeast("instruments");

  const railRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const tickRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const ghostRef = useRef<HTMLDivElement | null>(null);
  const ghostLabelRef = useRef<HTMLSpanElement | null>(null);

  const [progress, setProgress] = useState(0);
  const [viewportRatio, setViewportRatio] = useState(0.15);
  const [sectionPositions, setSectionPositions] = useState<Record<string, number>>({});
  const [hovered, setHovered] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [dragging, setDragging] = useState(false);

  const hoverTimerRef = useRef<number | null>(null);
  const dragStateRef = useRef({ active: false, startY: 0, moved: false });
  const scrollMetaRef = useRef({ scrollY: 0, lastScrollY: 0, vel: 0, docH: 1, vh: 900 });

  // Enable ArtCraft native scrollbar suppression on desktop fine-pointer
  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine) and (hover: hover) and (min-width: 1024px)");
    const syncRulerAttr = () => {
      if (mq.matches) {
        document.documentElement.dataset.ruler = "on";
      } else {
        delete document.documentElement.dataset.ruler;
      }
    };
    syncRulerAttr();
    mq.addEventListener("change", syncRulerAttr);
    return () => {
      mq.removeEventListener("change", syncRulerAttr);
      delete document.documentElement.dataset.ruler;
    };
  }, []);

  // Measure section fractional positions + live scroll velocity tick stretch
  useEffect(() => {
    let rafId = 0;

    const measureSections = () => {
      const docH = Math.max(1, document.documentElement.scrollHeight);
      const vh = window.innerHeight || 900;
      const maxScroll = Math.max(1, docH - vh);
      scrollMetaRef.current.docH = docH;
      scrollMetaRef.current.vh = vh;
      setViewportRatio(Math.min(1, vh / docH));

      const map: Record<string, number> = {};
      for (const sec of SITE_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          map[sec.id] = Math.min(100, Math.max(0, (top / maxScroll) * 100));
        }
      }
      setSectionPositions(map);
    };

    const tickLoop = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const meta = scrollMetaRef.current;
      const maxScroll = Math.max(1, meta.docH - meta.vh);
      const pct = Math.min(100, Math.max(0, (scrollY / maxScroll) * 100));

      const rawVel = Math.abs(scrollY - meta.lastScrollY);
      meta.lastScrollY = scrollY;
      meta.scrollY = scrollY;
      meta.vel = meta.vel * 0.84 + rawVel * 0.16;
      const velFactor = Math.min(1, meta.vel / 42);

      // Update React progress smoothly (rounded to 0.25% precision)
      setProgress((prev) => (Math.abs(prev - pct) > 0.12 ? pct : prev));

      // Apply scroll-velocity stretch directly to nearby ticks (zero React re-render overhead!)
      if (instrumentsReady) {
        for (let i = 0; i <= 100; i++) {
          const el = tickRefs.current[i];
          if (!el) continue;
          const distPct = Math.abs(i - pct);
          const isMajor = i % 5 === 0;
          if (velFactor > 0.02 && distPct < 10) {
            const falloff = 1 - distPct / 10;
            const boost = falloff * falloff * velFactor;
            el.style.transform = `scaleX(${(1 + 0.75 * boost).toFixed(3)})`;
            el.style.opacity = String(Math.min(1, (isMajor ? 0.78 : 0.34) + 0.58 * boost));
          } else {
            el.style.transform = "scaleX(1)";
            el.style.opacity = isMajor ? "0.78" : "0.34";
          }
        }
      }

      rafId = requestAnimationFrame(tickLoop);
    };

    measureSections();
    const ro = new ResizeObserver(measureSections);
    ro.observe(document.body);
    window.addEventListener("resize", measureSections, { passive: true });
    rafId = requestAnimationFrame(tickLoop);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", measureSections);
    };
  }, [instrumentsReady]);

  const clientYToPercent = (clientY: number) => {
    const rail = railRef.current;
    if (!rail) return 0;
    const rect = rail.getBoundingClientRect();
    const pad = 16;
    const usable = Math.max(1, rect.height - pad * 2);
    return Math.min(100, Math.max(0, ((clientY - rect.top - pad) / usable) * 100));
  };

  const scrollToPercent = (pct: number, immediateLerp = false) => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - document.documentElement.clientHeight
    );
    const targetY = (pct / 100) * maxScroll;
    if (window.__lenis) {
      if (immediateLerp) {
        window.__lenis.scrollTo(targetY, { lerp: 0.22 });
      } else {
        window.__lenis.scrollTo(targetY, { duration: 1.05 });
      }
    } else {
      window.scrollTo({ top: targetY, behavior: immediateLerp ? "auto" : "smooth" });
    }
  };

  const updateGhostIndicator = (clientY: number) => {
    const rail = railRef.current;
    if (!rail || !ghostRef.current) return;
    const rect = rail.getBoundingClientRect();
    const clampedY = Math.min(rect.height - 16, Math.max(16, clientY - rect.top));
    ghostRef.current.style.transform = `translate3d(0, ${clampedY}px, 0)`;
    if (ghostLabelRef.current) {
      const pct = clientYToPercent(clientY);
      ghostLabelRef.current.textContent = `${String(Math.round(pct)).padStart(3, "0")}%`;
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    setHovered(true);
    updateGhostIndicator(e.clientY);
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => setZoomed(true), 140);
  };

  const handlePointerLeave = () => {
    if (dragStateRef.current.active) return;
    setHovered(false);
    if (hoverTimerRef.current) window.clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = window.setTimeout(() => setZoomed(false), 140);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // Allow clicks directly on section jump buttons to handle themselves
    if ((e.target as HTMLElement).closest("button")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStateRef.current = { active: true, startY: e.clientY, moved: false };
    setDragging(true);
    setZoomed(true);
    updateGhostIndicator(e.clientY);
    scrollToPercent(clientYToPercent(e.clientY), true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updateGhostIndicator(e.clientY);
    if (!dragStateRef.current.active) return;
    if (Math.abs(e.clientY - dragStateRef.current.startY) > 4) {
      dragStateRef.current.moved = true;
    }
    scrollToPercent(clientYToPercent(e.clientY), true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    e.currentTarget.releasePointerCapture(e.pointerId);
    if (!dragStateRef.current.moved) {
      scrollToPercent(clientYToPercent(e.clientY), false);
    }
    dragStateRef.current.active = false;
    setDragging(false);
  };

  const flipReadoutAbove = progress > 91;
  const bracketHeightPct = Math.max(5, viewportRatio * 100);
  const bracketTopPct = (progress / 100) * (100 - bracketHeightPct);

  return (
    <aside
      ref={railRef}
      role="scrollbar"
      aria-label="Interactive CAD page drafting scrollbar"
      aria-controls="main-content"
      aria-orientation="vertical"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
      data-cursor="scrub"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="hidden lg:block fixed top-12 right-0 bottom-0 w-[60px] z-40 select-none overflow-hidden"
    >
      {/* 8-Stop Frosted Glass Feather Backdrop */}
      <div className="pointer-events-none absolute inset-0 ruler-glass-backdrop border-l border-[var(--line-dark)]" />

      {/* Inner Track (16px top/bottom inset matching ArtCraft proportions) */}
      <div ref={trackRef} className="relative w-full h-full py-4">
        {/* Shaded Visible Viewport Bracket (Illuminates on Hover / Minimap Zoom) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 bg-[#f2f1ee]/[0.09] border-y border-[#f2f1ee]/45 transition-opacity duration-200 ${
            zoomed || dragging ? "opacity-100" : "opacity-0"
          }`}
          style={{
            top: `calc(16px + (100% - 32px) * ${bracketTopPct / 100})`,
            height: `calc((100% - 32px) * ${bracketHeightPct / 100})`,
          }}
        />

        {/* 101 Precision Architectural Ticks (0% -> 100%) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative w-full h-full"
        >
          {TICKS.map((tick) => {
            const isMajor = tick % 5 === 0;
            const showLabel = tick % 10 === 0 && tick > 0 && tick < 100;
            const cascadeDelay = `${tick * 6}ms`;

            return (
              <div
                key={tick}
                className="absolute right-0 flex items-center justify-end"
                style={{ top: `${tick}%`, transform: "translateY(-50%)" }}
              >
                {showLabel && (
                  <span
                    className={`mr-1.5 font-mono text-[8px] tracking-[0.06em] tabular-nums transition-opacity duration-200 ${
                      zoomed
                        ? "text-[#f2f1ee]/65 opacity-100"
                        : "text-[#f2f1ee]/32 opacity-75"
                    }`}
                  >
                    {String(tick).padStart(2, "0")}
                  </span>
                )}
                <span
                  ref={(el) => {
                    tickRefs.current[tick] = el;
                  }}
                  className="block h-px origin-right bg-[#f2f1ee] transition-[transform,opacity] duration-300 ease-out"
                  style={{
                    width: isMajor ? "18px" : "8px",
                    transform: instrumentsReady ? "scaleX(1)" : "scaleX(0)",
                    opacity: instrumentsReady ? (isMajor ? 0.78 : 0.34) : 0,
                    transitionDelay: instrumentsReady ? "0ms" : cascadeDelay,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Interactive Section Jump Pins Mapped to True Document Positions */}
        <div className="absolute inset-x-0 inset-y-4 pointer-events-none">
          {SITE_SECTIONS.map((sec, idx) => {
            const topPct = sectionPositions[sec.id] ?? (idx / (SITE_SECTIONS.length - 1)) * 100;
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                data-cursor="action"
                onClick={(e) => {
                  e.stopPropagation();
                  scrollToSection(sec.id);
                }}
                title={`Jump to ${sec.code} / ${sec.label}`}
                style={{ top: `${topPct}%` }}
                className={`pointer-events-auto absolute left-0 -translate-y-1/2 pl-1.5 pr-1 py-0.5 flex items-center gap-1 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "text-[#00e5a0] opacity-100"
                    : zoomed
                    ? "text-[#f2f1ee]/85 opacity-100 hover:text-[#00e5a0]"
                    : "text-[#f2f1ee]/35 opacity-60 hover:opacity-100 hover:text-[#f2f1ee]"
                }`}
              >
                <span
                  className={`block w-1.5 h-1.5 transition-transform ${
                    isActive ? "bg-[#00e5a0] scale-110" : "bg-[#f2f1ee]/45"
                  }`}
                />
                <span className="font-mono text-[7.5px] font-bold tracking-[0.08em] uppercase leading-none">
                  {SECTION_CODES[sec.id] ?? sec.short.slice(0, 3)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Hover Ghost Bar + Target Preview Percentage (Surpassing ArtCraft!) */}
        <div
          ref={ghostRef}
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 right-0 z-20 transition-opacity duration-150 ${
            hovered || dragging ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="w-full h-[2px] bg-[#f2f1ee]" />
          <span
            ref={ghostLabelRef}
            className="absolute right-1.5 -top-4 px-1 py-[1px] bg-[#f2f1ee] text-[#080a0d] font-mono text-[8px] font-bold tracking-[0.06em] tabular-nums"
          >
            000%
          </span>
        </div>

        {/* Active Laser Scroll Needle + Mechanical 3-Digit Odometer */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 right-0 z-30"
          style={{
            top: `calc(16px + (100% - 32px) * ${progress / 100})`,
          }}
        >
          <div
            className="w-full h-[1.5px] bg-[#00e5a0]"
            style={{ boxShadow: "0 0 8px rgba(0, 229, 160, 0.72)" }}
          />
          <div
            className={`absolute left-1 px-1 py-[1px] bg-[#080a0d]/92 border border-[#00e5a0]/45 transition-[top] duration-150 ${
              flipReadoutAbove ? "-top-[18px]" : "top-[4px]"
            }`}
          >
            <OdometerReadout value={progress} />
          </div>
        </div>
      </div>
    </aside>
  );
}
