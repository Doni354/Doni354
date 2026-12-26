"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { CAPABILITIES, SOCIAL_LINKS } from "@/data/portfolio";
import { StickySectionBar } from "@/components/shell/StickySectionBar";

const REEL_DURATION_MS = 4500;
const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

const PORTRAIT_FRAMES = [
  {
    id: "me",
    code: "01",
    src: "/assets/me.jpg",
    alt: "Portrait of Aidil Fitrah Romadhoni",
    stamp: "SURABAYA · ID",
    bwToColor: true,
  },
  {
    id: "stage",
    code: "02",
    src: "/assets/portrait-stage.jpg",
    alt: "Monochrome documentary event portrait of Aidil Fitrah Romadhoni",
    stamp: "FIELD · LEADERSHIP",
    bwToColor: false,
  },
  {
    id: "night",
    code: "03",
    src: "/assets/brand-logo.png",
    alt: "Low-key dark workspace portrait of Aidil Fitrah Romadhoni",
    stamp: "DONI354 · BUILDER",
    bwToColor: true,
  },
] as const;

const MARQUEE_ROW_1 = [
  "REAL-TIME TELEMETRY",
  "FULL-STACK SYSTEMS",
  "IOT HARDWARE",
  "FIKSI 2024 GOLD",
  "GOLANG & LARAVEL",
  "NEXT.JS & FIREBASE",
];

const MARQUEE_ROW_2 = [
  "TELKOM UNIVERSITY SURABAYA",
  "ESP32 & RFID",
  "MULTI-TENANT APIS",
  "PRODUCTION BUILDS",
  "SMKN 1 BOYOLANGU",
  "SURABAYA · ID",
];

export function AboutEditorial() {
  const [frameIdx, setFrameIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % PORTRAIT_FRAMES.length);
    }, REEL_DURATION_MS);

    return () => window.clearInterval(timer);
  }, [paused]);

  const activeFrame = PORTRAIT_FRAMES[frameIdx] ?? PORTRAIT_FRAMES[0];

  return (
    <section
      id="about"
      data-surface="paper"
      className="relative bg-[#f4f1e8] text-[#0e1013] cad-grid-light border-b border-[var(--line-light)]"
    >
      <StickySectionBar
        code="01"
        label="ABOUT & CAPABILITIES"
        meta="SURABAYA · TULUNGAGUNG · INDONESIA"
        variant="paper"
      />

      {/* Dual-Track Counter-Scrolling Kinetic Marquee (Victoria Mitsu Signature) */}
      <div className="marquee-pause border-b border-[var(--line-light)] py-6 sm:py-8 overflow-hidden select-none">
        <div className="animate-marquee-left">
          {[...MARQUEE_ROW_1, ...MARQUEE_ROW_1].map((item, idx) => (
            <span
              key={`r1-${idx}`}
              className="font-display font-black uppercase tracking-[-0.045em] text-[clamp(2.4rem,5.8vw,5.2rem)] leading-[0.9] text-[#0e1013] whitespace-nowrap pr-8"
            >
              {item} <span className="text-[#00b880]">/</span>
            </span>
          ))}
        </div>

        <div className="animate-marquee-right mt-2">
          {[...MARQUEE_ROW_2, ...MARQUEE_ROW_2].map((item, idx) => (
            <span
              key={`r2-${idx}`}
              className="font-display font-black uppercase tracking-[-0.045em] text-[clamp(2.2rem,5.2vw,4.6rem)] leading-[0.9] text-stroke-coral whitespace-nowrap pr-8"
            >
              {item} <span>·</span>
            </span>
          ))}
        </div>
      </div>

      {/* Editorial Bio + Auto-Cycling Portrait Reel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--line-light)]">
        {/* Portrait Column */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--line-light)] p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#0e1013]/60 mb-3 flex items-center justify-between gap-2">
              <span>
                PORTRAIT // {activeFrame.code} OF 0{PORTRAIT_FRAMES.length}
              </span>
              <div className="flex items-center gap-1.5" aria-label="Portrait reel slides">
                {PORTRAIT_FRAMES.map((frame, i) => (
                  <button
                    key={frame.id}
                    type="button"
                    data-cursor="action"
                    onClick={() => setFrameIdx(i)}
                    aria-label={`Show portrait ${frame.code}`}
                    className={`h-1.5 transition-all duration-300 cursor-pointer ${
                      i === frameIdx
                        ? "w-6 bg-[#0e1013]"
                        : "w-2 bg-[#0e1013]/25 hover:bg-[#0e1013]/60"
                    }`}
                  />
                ))}
              </div>
            </div>

            <div
              onPointerEnter={() => setPaused(true)}
              onPointerLeave={() => setPaused(false)}
              className="relative border border-[var(--line-light-strong)] bg-[#0e1013] overflow-hidden group aspect-[4/4.3]"
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeFrame.id}
                  src={activeFrame.src}
                  alt={activeFrame.alt}
                  width={960}
                  height={1032}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.65, ease: EXPO_EASE }}
                  className={`w-full h-full object-cover object-top transition-all duration-500 ${
                    activeFrame.bwToColor
                      ? "grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-[1.03]"
                      : "group-hover:scale-[1.03]"
                  }`}
                />
              </AnimatePresence>

              {/* Slim Animated Auto-Reel Progress Hairline */}
              <div className="absolute bottom-[36px] left-0 right-0 h-[2px] bg-white/15 z-20 overflow-hidden">
                {!paused && (
                  <motion.div
                    key={`bar-${frameIdx}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: REEL_DURATION_MS / 1000, ease: "linear" }}
                    className="h-full w-full origin-left bg-[#00e5a0]"
                  />
                )}
              </div>

              <div className="absolute bottom-0 left-0 right-0 z-20 bg-[#0e1013]/92 text-[#f2f1ee] px-4 py-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
                <span>AIDIL FITRAH ROMADHONI</span>
                <span className="text-[#00e5a0]">{activeFrame.stamp}</span>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-[var(--line-light)] flex flex-wrap gap-2 font-mono text-[10px] tracking-[0.12em] uppercase">
            <span className="px-2.5 py-1 border border-[var(--line-light-strong)] bg-[#eae6da]">
              SMKN 1 BOYOLANGU
            </span>
            <span className="px-2.5 py-1 border border-[var(--line-light-strong)] bg-[#eae6da]">
              TELKOM UNIV SURABAYA
            </span>
            <span className="px-2.5 py-1 bg-[#0e1013] text-[#f5b841]">
              FIKSI &apos;24 GOLD
            </span>
          </div>
        </div>

        {/* Narrative & Direct Channels Column */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div className="p-5 sm:p-8 lg:p-12">
            <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#0e1013]/55 mb-4">
              BACKGROUND // MONOGRAPH
            </div>
            <h2 className="font-display font-black uppercase tracking-[-0.04em] leading-[0.94] text-[clamp(2rem,4.4vw,3.9rem)] text-[#0e1013]">
              From school builds to{" "}
              <span className="font-serif italic font-normal lowercase tracking-normal">
                real-world
              </span>{" "}
              systems.
            </h2>

            <p className="mt-6 text-base sm:text-lg text-[#0e1013]/78 leading-relaxed max-w-2xl">
              Hey, I&apos;m <strong>Doni</strong>. My engineering path started at{" "}
              <strong>SMK Negeri 1 Boyolangu</strong> building production web apps and competing
              nationally. Now pursuing S1 Software Engineering at{" "}
              <strong>Telkom University Surabaya</strong>, I bridge physical IoT hardware with
              real-time cloud dashboards and build resilient full-stack platforms.
            </p>
          </div>

          {/* Direct Channels Hairline Grid */}
          <div className="border-t border-[var(--line-light)] grid grid-cols-2 sm:grid-cols-3">
            {SOCIAL_LINKS.map((social, idx) => (
              <a
                key={social.name}
                href={social.href}
                data-cursor="external"
                target={social.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={social.href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                className={`group relative p-4 sm:p-5 flex flex-col justify-between min-h-[84px] hover:bg-[#0e1013] hover:text-[#f2f1ee] transition-colors duration-150 ${
                  idx % 3 !== 0 ? "sm:border-l border-[var(--line-light)]" : ""
                } ${idx % 2 !== 0 ? "border-l sm:border-l border-[var(--line-light)]" : ""} ${
                  idx >= 2 ? "border-t sm:border-t-0 border-[var(--line-light)]" : ""
                } ${idx >= 3 ? "sm:border-t border-[var(--line-light)]" : ""}`}
              >
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase opacity-60">
                  <span>{social.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="font-mono text-xs font-semibold truncate mt-2">
                  {social.handle}
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Editorial Hairline Capability Ledger */}
      <div>
        <div className="px-5 sm:px-8 lg:px-10 py-4 border-b border-[var(--line-light)] flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase text-[#0e1013]/60">
          <span>CORE CAPABILITIES // LEDGER</span>
          <span>03 DISCIPLINES</span>
        </div>

        {CAPABILITIES.map((cap, idx) => (
          <motion.div
            key={cap.index}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: idx * 0.08, ease: EXPO_EASE }}
            className="group relative grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--line-light)] last:border-b-0 hover:bg-[#eae6da] transition-colors duration-150"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-[3px] bg-[#0e1013] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-200"
            />
            <div className="lg:col-span-1 px-5 sm:px-8 lg:px-10 pt-6 lg:py-8 font-mono text-xs font-bold tracking-[0.14em] text-[#0e1013]/50">
              {cap.index}
            </div>
            <div className="lg:col-span-4 px-5 sm:px-8 lg:px-6 py-2 lg:py-8">
              <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#00996a] font-semibold mb-1.5">
                {cap.kicker}
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl tracking-[-0.03em] uppercase">
                {cap.title}
              </h3>
            </div>
            <div className="lg:col-span-4 px-5 sm:px-8 lg:px-6 py-2 lg:py-8 text-sm text-[#0e1013]/75 leading-relaxed">
              {cap.description}
            </div>
            <div className="lg:col-span-3 px-5 sm:px-8 lg:px-6 pb-6 pt-2 lg:py-8 flex flex-wrap content-start gap-1.5">
              {cap.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 border border-[var(--line-light-strong)] font-mono text-[10px] tracking-[0.1em] uppercase"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
