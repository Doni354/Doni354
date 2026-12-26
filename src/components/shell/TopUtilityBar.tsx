"use client";

import { useEffect, useState } from "react";
import { FileText, Menu, X } from "lucide-react";
import { SITE_SECTIONS } from "@/data/portfolio";
import { scrollToSection } from "./SmoothScrollProvider";
import { useIntro } from "./IntroProvider";

interface TopUtilityBarProps {
  activeSection: string;
  onOpenCV: () => void;
}

export function TopUtilityBar({ activeSection, onOpenCV }: TopUtilityBarProps) {
  const { isAtLeast } = useIntro();
  const visible = isAtLeast("instruments");

  const [clock, setClock] = useState("--:--:--");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });

    const update = () => setClock(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleNav = (id: string) => {
    setMobileOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        data-surface="dark"
        className={`fixed top-0 left-0 right-0 z-50 h-12 bg-[#0e1013]/94 backdrop-blur-md border-b border-[var(--line-dark)] flex items-stretch select-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
      >
        {/* Brand Inverted Block with Cropped me5 Founder Avatar Mark */}
        <button
          type="button"
          data-cursor="action"
          onClick={() => handleNav("hero")}
          className="px-3 sm:px-4 bg-[#f2f1ee] text-[#0e1013] hover:bg-[#00e5a0] transition-colors duration-150 flex items-center gap-2.5 border-r border-[var(--line-dark)] shrink-0 cursor-pointer"
          aria-label="Back to top"
        >
          <img
            src="/assets/brand-logo.png"
            alt=""
            width={26}
            height={26}
            className="w-[26px] h-[26px] object-cover border border-[#0e1013] bg-[#0b0d10] shrink-0"
          />
          <span className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase">
            DONI354
          </span>
        </button>

        {/* Primary Monospace Nav with ArtCraft Hard-Invert Inner Block Hover */}
        <nav className="hidden md:flex items-stretch flex-1" aria-label="Primary navigation">
          {SITE_SECTIONS.filter((s) => s.id !== "hero").map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                data-cursor="action"
                onClick={() => handleNav(section.id)}
                className="group px-3.5 border-r border-[var(--line-dark)] font-mono text-[11px] tracking-[0.12em] uppercase flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
              >
                <span
                  className={`px-1.5 py-0.5 transition-colors duration-150 ${
                    isActive
                      ? "bg-[#f2f1ee] text-[#0e1013] font-bold"
                      : "text-[#f2f1ee]/65 group-hover:bg-[#f2f1ee] group-hover:text-[#0e1013]"
                  }`}
                >
                  <span className="opacity-55 mr-1.5">{section.code}</span>
                  <span>{section.short}</span>
                </span>
              </button>
            );
          })}
        </nav>

        {/* Mobile spacer */}
        <div className="flex-1 md:hidden" />

        {/* Live Surabaya Telemetry Clock */}
        <div className="hidden xl:flex items-center gap-2.5 px-4 border-l border-[var(--line-dark)] font-mono text-[11px] tracking-[0.1em] text-[#f2f1ee]/65">
          <span className="inline-block w-1.5 h-1.5 bg-[#00e5a0] animate-pulse" aria-hidden="true" />
          <span>SUB · ID</span>
          <span className="text-[#f2f1ee] tabular-nums">{clock} WIB</span>
        </div>

        {/* Flush CV Preview CTA */}
        <button
          type="button"
          onClick={onOpenCV}
          data-cursor="inspect"
          className="group px-4 sm:px-5 border-l border-[var(--line-dark)] bg-[#00e5a0] text-[#080a0d] hover:bg-[#f2f1ee] transition-colors duration-150 font-mono text-[11px] font-bold tracking-[0.12em] uppercase flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
          <span>VIEW CV</span>
        </button>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden w-12 border-l border-[var(--line-dark)] flex items-center justify-center text-[#f2f1ee] hover:bg-white/5 cursor-pointer"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>
      </header>

      {/* Mobile Full-Width Hairline Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="fixed top-12 left-0 right-0 z-40 md:hidden bg-[#0e1013] border-b border-[var(--line-dark-strong)]"
        >
          {SITE_SECTIONS.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleNav(section.id)}
                className={`w-full px-5 py-3.5 border-b border-[var(--line-dark)] flex items-center justify-between font-mono text-xs tracking-[0.14em] uppercase cursor-pointer ${
                  isActive ? "bg-[#171b21] text-[#00e5a0]" : "text-[#f2f1ee]/80"
                }`}
              >
                <span>{section.label}</span>
                <span className="opacity-50">{section.code}</span>
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
}
