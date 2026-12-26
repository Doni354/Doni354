"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, FileText } from "lucide-react";
import { HeroWebGLScene } from "./HeroWebGLScene";
import { scrollToSection } from "@/components/shell/SmoothScrollProvider";
import { useIntro } from "@/components/shell/IntroProvider";
import { MagneticButton } from "@/components/ui/MagneticButton";

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

const PROOF_CELLS = [
  {
    code: "01",
    value: "FIKSI '24 GOLD",
    label: "National Winner · Digital Technology (Kemendikbud)",
    accent: "text-[#f5b841]",
    bar: "#f5b841",
  },
  {
    code: "02",
    value: "17 SHIPPED BUILDS",
    label: "Production Web Apps, APIs & IoT Hardware",
    accent: "text-[#00e5a0]",
    bar: "#00e5a0",
  },
  {
    code: "03",
    value: "REAL-TIME & IOT",
    label: "Firebase RTDB, Firestore, ESP32 & RFID",
    accent: "text-[#2d81ff]",
    bar: "#2d81ff",
  },
  {
    code: "04",
    value: "TELKOM UNIV",
    label: "S1 Software Engineering · SMKN 1 Boyolangu",
    accent: "text-[#f2f1ee]",
    bar: "#f2f1ee",
  },
];

interface HeroSectionProps {
  onInspectProject?: (projectId: string) => void;
  onOpenCV?: () => void;
}

function BladeWord({
  text,
  active,
  delayBase = 0,
  className = "",
}: {
  text: string;
  active: boolean;
  delayBase?: number;
  className?: string;
}) {
  return (
    <span className={`inline-flex whitespace-nowrap ${className}`} aria-label={text}>
      {text.split("").map((ch, idx) => (
        <span key={idx} className="inline-block overflow-hidden">
          <motion.span
            aria-hidden="true"
            initial={{
              x: "-105%",
              opacity: 0,
              clipPath: "inset(0 100% 0 0)",
            }}
            animate={
              active
                ? {
                    x: "0%",
                    opacity: 1,
                    clipPath: "inset(0 0% 0 0)",
                  }
                : undefined
            }
            transition={{
              duration: 0.68,
              delay: delayBase + idx * 0.028,
              ease: EXPO_EASE,
            }}
            className="inline-block will-change-transform"
          >
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export function HeroSection({ onInspectProject, onOpenCV }: HeroSectionProps) {
  const { isAtLeast } = useIntro();
  const wordmarkActive = isAtLeast("wordmark");
  const burstActive = isAtLeast("burst");

  return (
    <section
      id="hero"
      data-surface="dark"
      className="relative min-h-[calc(100svh-48px)] mt-12 bg-[#0e1013] cad-grid-dark flex flex-col justify-between overflow-hidden border-b border-[var(--line-dark)]"
    >
      {/* Three.js Interactive WebGL Telemetry Galaxy */}
      <HeroWebGLScene onInspectProject={onInspectProject} />

      {/* Radial HeroScrim Contrast Pocket Behind Left Copy Stack (ArtCraft Technique) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(62% 72% at 24% 52%, rgba(14, 16, 19, 0.84) 0%, rgba(14, 16, 19, 0.45) 55%, rgba(14, 16, 19, 0) 100%)",
        }}
      />

      {/* Top Coordinate Metadata Rail + Animated Architectural Draw-Rule */}
      <div className="relative z-10 border-b border-[var(--line-dark)] px-5 sm:px-8 lg:px-10 py-3 flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] sm:text-[11px] tracking-[0.14em] uppercase text-[#f2f1ee]/60 pointer-events-none">
        <div className="flex items-center gap-3">
          <span className="inline-block w-2 h-2 bg-[#00e5a0] animate-pulse" aria-hidden="true" />
          <span className="text-[#f2f1ee]">OPEN TO WORK &amp; COLLABORATIONS</span>
        </div>
        <div className="flex items-center gap-5">
          <span className="hidden md:inline text-[#f2f1ee]/45">
            CLICK CANVAS FOR SHOCKWAVE · HOVER NODES TO LOCK
          </span>
          <span>7.2575° S · 112.7521° E</span>
          <span className="hidden sm:inline text-[#f5b841]">FIKSI 2024 NATIONAL GOLD</span>
        </div>
      </div>

      {/* Main Display Typography Stage */}
      <div className="relative z-10 flex-1 flex flex-col justify-center px-5 sm:px-8 lg:px-10 py-10 sm:py-14 pointer-events-none">
        <div className="max-w-5xl pointer-events-auto">
          {/* Corner Crosshair Eyebrow */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={wordmarkActive ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 0.55, ease: EXPO_EASE }}
            className="flex items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase text-[#00e5a0] mb-4"
          >
            <span className="cad-tick text-[#00e5a0]" aria-hidden="true" />
            <span>00 / SYSTEMS PORTFOLIO — SURABAYA, INDONESIA</span>
          </motion.div>

          {/* Blade-Mask Per-Character Kinetic Display Headline */}
          <h1 className="font-display font-black uppercase tracking-[-0.048em] leading-[0.88] text-[clamp(2.35rem,6.3vw,6.15rem)] select-none">
            <span className="block text-[#f2f1ee]">
              <BladeWord text="AIDIL FITRAH" active={wordmarkActive} delayBase={0.02} />
            </span>
            <span className="block text-stroke-light hover:text-[#00e5a0] transition-colors duration-300">
              <BladeWord text="ROMADHONI" active={wordmarkActive} delayBase={0.18} />
            </span>
          </h1>

          {/* Blur-Up Editorial Copy (ArtCraft Signature Reveal) */}
          <motion.div
            initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={burstActive ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
            transition={{ duration: 0.85, ease: EXPO_EASE }}
            className="mt-8 max-w-2xl"
          >
            <p className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#f2f1ee]/92 leading-snug">
              Full-Stack Web Developer &amp; IoT Systems Engineer.
            </p>
            <p className="mt-4 text-sm sm:text-base text-[#f2f1ee]/68 leading-relaxed max-w-xl">
              Software Engineering undergraduate at{" "}
              <span className="text-[#f2f1ee] font-medium">Telkom University Surabaya</span> and
              alumnus of SMK Negeri 1 Boyolangu. I architect real-time IoT telemetry dashboards,
              GoLang &amp; Laravel APIs, and production Next.js platforms.
            </p>
          </motion.div>

          {/* Razor-Sharp 0px Magnetic Action Bar */}
          <motion.div
            initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
            animate={burstActive ? { opacity: 1, y: 0, filter: "blur(0px)" } : undefined}
            transition={{ duration: 0.8, delay: 0.1, ease: EXPO_EASE }}
            className="mt-9 grid grid-cols-2 sm:flex sm:flex-wrap items-stretch border border-[var(--line-dark-strong)] w-full sm:w-fit bg-[#0e1013]/88 backdrop-blur-sm"
          >
            <MagneticButton
              onClick={() => scrollToSection("featured")}
              cursorMode="action"
              className="group col-span-2 sm:col-span-1 px-6 py-3.5 bg-[#f2f1ee] text-[#0e1013] hover:bg-[#00e5a0] transition-colors duration-150 font-mono text-xs font-bold tracking-[0.12em] uppercase flex items-center justify-center sm:justify-start gap-2.5 border-b sm:border-b-0 border-[var(--line-dark-strong)] cursor-pointer"
            >
              <span>Explore Builds</span>
              <ArrowDown
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>

            <MagneticButton
              onClick={onOpenCV}
              cursorMode="inspect"
              className="group px-4 sm:px-6 py-3.5 sm:border-l border-[var(--line-dark-strong)] text-[#f2f1ee] hover:bg-[#f2f1ee] hover:text-[#0e1013] transition-colors duration-150 font-mono text-xs tracking-[0.12em] uppercase flex items-center justify-center sm:justify-start gap-2 cursor-pointer"
            >
              <FileText
                className="w-3.5 h-3.5 text-[#00e5a0] group-hover:text-[#0e1013] transition-colors"
                aria-hidden="true"
              />
              <span>Preview CV</span>
            </MagneticButton>

            <MagneticButton
              onClick={() => scrollToSection("contact")}
              cursorMode="action"
              className="group px-4 sm:px-6 py-3.5 border-l border-[var(--line-dark-strong)] text-[#f2f1ee]/85 hover:bg-[#00e5a0] hover:text-[#080a0d] transition-colors duration-150 font-mono text-xs tracking-[0.12em] uppercase flex items-center justify-center sm:justify-start gap-2 cursor-pointer"
            >
              <span>Contact</span>
              <ArrowUpRight
                className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      {/* Bottom 4-Cell Continuous 1px Hairline Proof Matrix with Top Wipe Hover */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 border-t border-[var(--line-dark)] bg-[#0b0d10]/90 backdrop-blur-sm">
        {PROOF_CELLS.map((cell, idx) => (
          <div
            key={cell.code}
            className={`group relative px-5 sm:px-7 py-5 hover:bg-[#12161c] transition-colors duration-200 ${
              idx > 0 ? "border-t sm:border-t-0 sm:border-l border-[var(--line-dark)]" : ""
            } ${idx === 2 ? "sm:border-t xl:border-t-0 sm:border-l-0 xl:border-l" : ""}`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{ backgroundColor: cell.bar }}
            />
            <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[#f2f1ee]/40 mb-1.5">
              <span>SPEC // {cell.code}</span>
              <span className="cad-tick text-[#f2f1ee]/25 group-hover:text-[#00e5a0] transition-colors" />
            </div>
            <div
              className={`font-display font-extrabold text-lg sm:text-xl tracking-[-0.02em] ${cell.accent}`}
            >
              {cell.value}
            </div>
            <div className="mt-1 text-xs text-[#f2f1ee]/60 leading-snug">{cell.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
