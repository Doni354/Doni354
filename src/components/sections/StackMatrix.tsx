"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { StickySectionBar } from "@/components/shell/StickySectionBar";
import { InteractiveCard } from "@/components/ui/InteractiveCard";

const COL_ACCENTS = [
  { hex: "#00e5a0", spot: "rgba(0, 229, 160, 0.12)" },
  { hex: "#2d81ff", spot: "rgba(45, 129, 255, 0.13)" },
  { hex: "#f5b841", spot: "rgba(245, 184, 65, 0.12)" },
  { hex: "#ff5a7a", spot: "rgba(255, 90, 122, 0.12)" },
  { hex: "#00e5a0", spot: "rgba(0, 229, 160, 0.12)" },
];

export function StackMatrix() {
  return (
    <section
      id="stack"
      data-surface="dark"
      className="relative bg-[#0e1013] text-[#f2f1ee] border-b border-[var(--line-dark)]"
    >
      <StickySectionBar
        code="05"
        label="STACK & TOOLBOX"
        meta="LANGUAGES · FRAMEWORKS · HARDWARE · QA"
        variant="graphite"
      />

      {/* Continuous 1px Hairline Skill Matrix with 5-Layer Hover (Surpassing ArtCraft!) */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 bg-[var(--line-dark)] gap-px border-b border-[var(--line-dark)]">
        {SKILL_GROUPS.map((group, idx) => {
          const accent = COL_ACCENTS[idx % COL_ACCENTS.length];
          return (
            <motion.div
              key={group.index}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.055, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#0e1013]"
            >
              <InteractiveCard
                accentColor={accent.hex}
                spotColor={accent.spot}
                className="h-full bg-[#0e1013] hover:bg-[#13171e] transition-colors p-6 sm:p-7"
              >
                <div className="xl:min-h-[88px]">
                  <div
                    className="font-mono text-[10px] tracking-[0.16em] font-bold mb-3"
                    style={{ color: accent.hex }}
                  >
                    {group.index} // {group.subtitle}
                  </div>
                  <h3 className="font-display font-extrabold text-xl tracking-[-0.025em] uppercase leading-tight">
                    {group.title}
                  </h3>
                </div>

                <ul className="mt-5 space-y-2 border-t border-[var(--line-dark)] pt-4 font-mono text-xs text-[#f2f1ee]/78 flex-1">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between py-0.5 px-1.5 -mx-1.5 hover:bg-[#f2f1ee] hover:text-[#080a0d] transition-colors duration-100"
                    >
                      <span>{item}</span>
                      <span className="opacity-35">+</span>
                    </li>
                  ))}
                </ul>
              </InteractiveCard>
            </motion.div>
          );
        })}
      </div>

      {/* GitHub Open Source Telemetry Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[var(--line-dark)]">
          <div className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#f2f1ee]/50 mb-2">
            OPEN SOURCE // GITHUB TELEMETRY
          </div>
          <h3 className="font-display font-black uppercase tracking-[-0.03em] text-2xl sm:text-3xl">
            Inspect the code behind the systems.
          </h3>
          <p className="mt-2 text-sm text-[#f2f1ee]/65 max-w-xl">
            Public repositories covering Laravel POS systems, Next.js commerce platforms, ESP32
            RFID hardware firmware, and BEM Goes to Desa 2026 builds on{" "}
            <span className="font-mono text-[#00e5a0]">@Doni354</span>.
          </p>
        </div>

        <div className="lg:col-span-5 grid grid-cols-2 h-full">
          <a
            href="https://github.com/Doni354"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="external"
            className="p-6 sm:p-8 border-r border-[var(--line-dark)] hover:bg-[#f2f1ee] hover:text-[#0e1013] transition-colors flex flex-col justify-between group"
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-60">
              PROFILE
            </span>
            <div className="mt-4 flex items-center justify-between font-display font-extrabold text-xl">
              <span>@Doni354</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </a>

          <a
            href="https://github.com/Doni354?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="external"
            className="p-6 sm:p-8 hover:bg-[#00e5a0] hover:text-[#080a0d] transition-colors flex flex-col justify-between group"
          >
            <span className="font-mono text-[10px] tracking-[0.14em] uppercase opacity-60">
              REPOSITORIES
            </span>
            <div className="mt-4 flex items-center justify-between font-display font-extrabold text-xl">
              <span>BROWSE</span>
              <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
