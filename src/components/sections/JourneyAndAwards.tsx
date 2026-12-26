"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AWARDS, EDUCATION, WORK_EXPERIENCE } from "@/data/portfolio";
import { StickySectionBar } from "@/components/shell/StickySectionBar";

const EXPO_EASE = [0.16, 1, 0.3, 1] as const;

export function JourneyAndAwards() {
  const [selectedAwardId, setSelectedAwardId] = useState(AWARDS[0].id);
  const activeAward = AWARDS.find((a) => a.id === selectedAwardId) ?? AWARDS[0];

  return (
    <section
      id="journey"
      data-surface="dark"
      className="relative bg-[#07090b] text-[#f2f1ee] border-b border-[var(--line-dark)] overflow-hidden"
    >
      <StickySectionBar
        code="04"
        label="RECOGNITION & JOURNEY"
        meta="FIKSI 2024 NATIONAL GOLD · EXPERIENCE · EDUCATION"
        variant="obsidian"
      />

      {/* Interactive Split-Panel Recognition Index with Staggered Scroll & AnimatePresence */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[var(--line-dark)]">
        {/* Left Tabs */}
        <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[var(--line-dark)] flex flex-col">
          <div className="px-5 sm:px-8 py-5 border-b border-[var(--line-dark)] font-mono text-[10px] tracking-[0.16em] uppercase text-[#f2f1ee]/50 flex items-center justify-between">
            <span>AWARDS &amp; MILESTONES // SELECT ENTRY</span>
            <span className="cad-tick text-[#00e5a0]/60" aria-hidden="true" />
          </div>

          <div className="flex-1 flex flex-col divide-y divide-[var(--line-dark)]">
            {AWARDS.map((award, idx) => {
              const isActive = award.id === activeAward.id;
              return (
                <motion.button
                  key={award.id}
                  type="button"
                  data-cursor="action"
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.07, ease: EXPO_EASE }}
                  onClick={() => setSelectedAwardId(award.id)}
                  className={`group relative p-5 sm:p-7 text-left transition-colors duration-200 flex flex-col gap-2 cursor-pointer ${
                    isActive
                      ? "bg-[#00e5a0] text-[#080a0d]"
                      : "bg-[#07090b] text-[#f2f1ee] hover:bg-[#11151a]"
                  }`}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] uppercase">
                    <span className="font-bold">
                      {award.index} // {award.year}
                    </span>
                    <span className={isActive ? "opacity-80 font-semibold" : "opacity-45"}>
                      {award.level}
                    </span>
                  </div>
                  <div className="font-display font-extrabold text-lg sm:text-xl tracking-[-0.025em] leading-snug">
                    {award.title}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Detail Proof Panel (Smooth AnimatePresence Switch + Uncropped HD FIKSI Frame) */}
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#0a0d11]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAward.id}
              initial={{ opacity: 0, y: 14, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(3px)" }}
              transition={{ duration: 0.38, ease: EXPO_EASE }}
              className="flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase text-[#f5b841] mb-4">
                  <span>{activeAward.level}</span>
                  <span className="text-[#f2f1ee]/50">{activeAward.year}</span>
                </div>

                <h3 className="font-display font-black uppercase tracking-[-0.035em] text-2xl sm:text-3xl lg:text-4xl leading-tight">
                  {activeAward.title}
                </h3>
                <p className="mt-2 font-mono text-xs text-[#00e5a0] uppercase tracking-[0.1em]">
                  {activeAward.organization}
                </p>
                <p className="mt-4 text-sm sm:text-base text-[#f2f1ee]/72 leading-relaxed max-w-2xl">
                  {activeAward.description}
                </p>
              </div>

              {activeAward.image && (
                <motion.div
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.55, ease: EXPO_EASE }}
                  className="mt-6 border border-[var(--line-dark-strong)] bg-[#07090b] overflow-hidden"
                >
                  <div className="h-7 px-3 border-b border-[var(--line-dark)] bg-[#0b0d10] flex items-center justify-between font-mono text-[9.5px] tracking-[0.14em] uppercase text-[#f2f1ee]/50">
                    <span>FIG.{activeAward.index} // PUSPRESNAS KEMENDIKBUD</span>
                    <span className="text-[#f5b841]">NATIONAL GOLD MEDAL</span>
                  </div>
                  <div className="bg-[#07090b] flex items-center justify-center">
                    <img
                      src={activeAward.image}
                      alt={activeAward.title}
                      loading="lazy"
                      className="w-full max-h-[410px] object-contain"
                    />
                  </div>
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Animated Draw-Rule Divider */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, ease: EXPO_EASE }}
        className="origin-left h-px w-full bg-[#00e5a0]/30"
      />

      {/* 2-Column Architectural Ledger: Work Experience & Education */}
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Work Experience */}
        <div className="border-b lg:border-b-0 lg:border-r border-[var(--line-dark)]">
          <div className="px-5 sm:px-8 py-4 border-b border-[var(--line-dark)] bg-[#0b0d10] flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase">
            <span className="text-[#00e5a0] font-bold">WORK EXPERIENCE</span>
            <span className="text-[#f2f1ee]/45">03 ROLES</span>
          </div>

          <div className="divide-y divide-[var(--line-dark)]">
            {WORK_EXPERIENCE.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, delay: idx * 0.09, ease: EXPO_EASE }}
                className="group relative p-5 sm:p-8 hover:bg-[#0e1218] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] bg-[#00e5a0] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-200"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase mb-2">
                  <span className={exp.current ? "text-[#00e5a0] font-bold" : "text-[#f2f1ee]/50"}>
                    {exp.period}
                  </span>
                  <span className="text-[#f2f1ee]/45">{exp.location}</span>
                </div>
                <h4 className="font-display font-extrabold text-xl tracking-[-0.025em] group-hover:text-[#00e5a0] transition-colors">
                  {exp.role}
                </h4>
                <div className="font-mono text-xs text-[#2d81ff] mt-1">{exp.organization}</div>
                <ul className="mt-4 space-y-2 text-sm text-[#f2f1ee]/68">
                  {exp.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2.5 leading-relaxed">
                      <span className="font-mono text-[#00e5a0] shrink-0">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <div className="px-5 sm:px-8 py-4 border-b border-[var(--line-dark)] bg-[#0b0d10] flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase">
            <span className="text-[#2d81ff] font-bold">EDUCATION</span>
            <span className="text-[#f2f1ee]/45">ACADEMIC TRACK</span>
          </div>

          <div className="divide-y divide-[var(--line-dark)]">
            {EDUCATION.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.58, delay: idx * 0.09, ease: EXPO_EASE }}
                className="group relative p-5 sm:p-8 hover:bg-[#0e1218] transition-colors"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] bg-[#2d81ff] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-200"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] uppercase mb-2">
                  <span className={edu.current ? "text-[#00e5a0] font-bold" : "text-[#f2f1ee]/50"}>
                    {edu.period}
                  </span>
                  <span className="text-[#f2f1ee]/45">{edu.location}</span>
                </div>
                <h4 className="font-display font-extrabold text-xl tracking-[-0.025em] group-hover:text-[#2d81ff] transition-colors">
                  {edu.role}
                </h4>
                <div className="font-mono text-xs text-[#f5b841] mt-1">{edu.organization}</div>
                <ul className="mt-4 space-y-2 text-sm text-[#f2f1ee]/68">
                  {edu.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2.5 leading-relaxed">
                      <span className="font-mono text-[#2d81ff] shrink-0">—</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
