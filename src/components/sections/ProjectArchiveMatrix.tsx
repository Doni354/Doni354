"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUp, ArrowUpRight, Grid2x2, List, Sparkles } from "lucide-react";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "@/data/portfolio";
import { StickySectionBar } from "@/components/shell/StickySectionBar";
import { InteractiveCard } from "@/components/ui/InteractiveCard";
import { scrollToSection } from "@/components/shell/SmoothScrollProvider";

interface ProjectArchiveMatrixProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "fullstack", label: "FULL-STACK & API" },
  { id: "realtime", label: "IOT & HARDWARE" },
  { id: "ai", label: "AI & R&D" },
  { id: "webapp", label: "WEB APPS" },
];

const TONE_HEX: Record<ProjectItem["statusTone"], { hex: string; spot: string }> = {
  gold: { hex: "#f5b841", spot: "rgba(245, 184, 65, 0.13)" },
  signal: { hex: "#00e5a0", spot: "rgba(0, 229, 160, 0.12)" },
  cad: { hex: "#2d81ff", spot: "rgba(45, 129, 255, 0.14)" },
  coral: { hex: "#ff5a7a", spot: "rgba(255, 90, 122, 0.13)" },
};

const INITIAL_PREVIEW_COUNT = 8; // 8 projects + Slot #18 "TO BE CONTINUED" = exact 3x3 (9 cards)

export function ProjectArchiveMatrix({ onSelectProject }: ProjectArchiveMatrixProps) {
  const [filter, setFilter] = useState<ProjectCategory>("all");
  const [viewMode, setViewMode] = useState<"grid" | "ledger">("grid");
  const [expanded, setExpanded] = useState(false);

  const filtered = useMemo(() => {
    if (filter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.categories.includes(filter));
  }, [filter]);

  const counts = useMemo(() => {
    const map: Record<ProjectCategory, number> = {
      all: PROJECTS.length,
      fullstack: 0,
      realtime: 0,
      ai: 0,
      webapp: 0,
    };
    for (const p of PROJECTS) {
      for (const c of p.categories) map[c] += 1;
    }
    return map;
  }, []);

  const canCollapse = filter === "all" && viewMode === "grid";
  const visibleProjects =
    canCollapse && !expanded ? filtered.slice(0, INITIAL_PREVIEW_COUNT) : filtered;
  const hiddenCount = filtered.length - visibleProjects.length;

  // Show the #18 "TO BE CONTINUED" card in ALL view (makes both 3x3=9 and 3x6=18 exact!)
  // or whenever a filtered grid would otherwise leave a trailing gap on 3-col desktop.
  const showNextSlotCard =
    viewMode === "grid" && (filter === "all" || visibleProjects.length % 3 !== 0);

  return (
    <section
      id="archive"
      data-surface="dark"
      className="relative bg-[#0e1013] text-[#f2f1ee] border-b border-[var(--line-dark)]"
    >
      <StickySectionBar
        code="03"
        label="COMPLETE ARCHIVE"
        meta={`${visibleProjects.length} OF ${PROJECTS.length} SYSTEMS DISPLAYED`}
        variant="graphite"
      />

      {/* Toolbar: Category Filters + View Switcher */}
      <div className="border-b border-[var(--line-dark)] flex flex-wrap items-stretch justify-between">
        <div className="flex flex-wrap items-stretch" role="group" aria-label="Filter projects">
          {FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                data-cursor="action"
                onClick={() => setFilter(tab.id)}
                className={`px-4 sm:px-5 py-3.5 border-r border-[var(--line-dark)] font-mono text-[11px] tracking-[0.12em] uppercase flex items-center gap-2 transition-colors cursor-pointer ${
                  active
                    ? "bg-[#f2f1ee] text-[#0e1013] font-bold"
                    : "text-[#f2f1ee]/65 hover:text-[#f2f1ee] hover:bg-white/[0.04]"
                }`}
              >
                <span>{tab.label}</span>
                <span className={`text-[10px] ${active ? "opacity-70" : "opacity-45"}`}>
                  [{counts[tab.id]}]
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-stretch border-t sm:border-t-0 border-l border-[var(--line-dark)] ml-auto">
          <button
            type="button"
            data-cursor="action"
            onClick={() => setViewMode("grid")}
            className={`px-4 py-3.5 font-mono text-[11px] tracking-[0.12em] uppercase flex items-center gap-2 cursor-pointer ${
              viewMode === "grid"
                ? "bg-[#1a1e24] text-[#00e5a0]"
                : "text-[#f2f1ee]/55 hover:text-[#f2f1ee]"
            }`}
          >
            <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Matrix</span>
          </button>
          <button
            type="button"
            data-cursor="action"
            onClick={() => setViewMode("ledger")}
            className={`px-4 py-3.5 border-l border-[var(--line-dark)] font-mono text-[11px] tracking-[0.12em] uppercase flex items-center gap-2 cursor-pointer ${
              viewMode === "ledger"
                ? "bg-[#1a1e24] text-[#00e5a0]"
                : "text-[#f2f1ee]/55 hover:text-[#f2f1ee]"
            }`}
          >
            <List className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ledger</span>
          </button>
        </div>
      </div>

      {/* View 1: ArtCraft Continuous 1px Hairline Matrix with 5-Layer Hover Stack */}
      {viewMode === "grid" ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 bg-[var(--line-dark)] gap-px">
            {visibleProjects.map((project, idx) => {
              const tone = TONE_HEX[project.statusTone];
              const colDelay = (idx % 3) * 0.055;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.5, delay: colDelay, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-[#0e1013]"
                >
                  <InteractiveCard
                    accentColor={tone.hex}
                    spotColor={tone.spot}
                    className="h-full bg-[#0e1013] hover:bg-[#12161c] transition-colors duration-200"
                  >
                    <div>
                      {/* Top Index Strip */}
                      <div className="flex items-center justify-between border-b border-[var(--line-dark)] pr-4">
                        <div className="flex items-center gap-3">
                          <span
                            className="w-10 h-10 flex items-center justify-center font-mono text-xs font-bold text-[#080a0d] transition-transform duration-200 group-hover:scale-105"
                            style={{ backgroundColor: tone.hex }}
                          >
                            {project.index}
                          </span>
                          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f2f1ee]/55">
                            {project.categoryLabel}
                          </span>
                        </div>
                        <span
                          className="font-mono text-[10px] tracking-[0.12em] uppercase"
                          style={{ color: tone.hex }}
                        >
                          {project.status}
                        </span>
                      </div>

                      {/* Clickable Thumbnail */}
                      <button
                        type="button"
                        data-cursor="inspect"
                        onClick={() => onSelectProject(project)}
                        className="block w-full aspect-[16/10] overflow-hidden border-b border-[var(--line-dark)] bg-[#08090b] cursor-pointer"
                        aria-label={`Open case study for ${project.title}`}
                      >
                        <img
                          src={project.gallery[0]?.src}
                          alt={project.gallery[0]?.alt || project.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                        />
                      </button>

                      {/* Copy */}
                      <div className="p-5 sm:p-6">
                        <h3 className="font-display font-extrabold text-lg sm:text-xl tracking-[-0.025em] leading-snug text-[#f2f1ee]">
                          <button
                            type="button"
                            data-cursor="inspect"
                            onClick={() => onSelectProject(project)}
                            className="text-left group-hover:text-[#00e5a0] transition-colors cursor-pointer"
                          >
                            {project.title}
                          </button>
                        </h3>
                        <p className="mt-2.5 text-xs sm:text-sm text-[#f2f1ee]/62 leading-relaxed line-clamp-3">
                          {project.description}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {project.tech.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="px-2 py-0.5 border border-[var(--line-dark)] group-hover:border-[var(--line-dark-strong)] font-mono text-[10px] tracking-[0.08em] uppercase text-[#f2f1ee]/65 transition-colors"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Bottom Action Strip */}
                    <div className="border-t border-[var(--line-dark)] flex items-stretch font-mono text-[10px] tracking-[0.14em] uppercase">
                      <button
                        type="button"
                        data-cursor="inspect"
                        onClick={() => onSelectProject(project)}
                        className="flex-1 px-5 py-3 text-left text-[#f2f1ee]/80 group-hover:text-[#f2f1ee] hover:!bg-[#f2f1ee] hover:!text-[#0e1013] transition-colors font-semibold flex items-center justify-between cursor-pointer"
                      >
                        <span>CASE STUDY</span>
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="external"
                          className="px-4 py-3 border-l border-[var(--line-dark)] text-[#f2f1ee]/75 hover:bg-[#00e5a0] hover:text-[#080a0d] transition-colors flex items-center gap-1 font-semibold"
                        >
                          <span>LIVE</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="external"
                          className="px-4 py-3 border-l border-[var(--line-dark)] text-[#f2f1ee]/75 hover:bg-[#2d81ff] hover:text-[#f2f1ee] transition-colors flex items-center gap-1 font-semibold"
                        >
                          <span>CODE</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </InteractiveCard>
                </motion.article>
              );
            })}

            {/* Slot #18 — Symmetrical "TO BE CONTINUED" Architectural Blueprint Card */}
            {showNextSlotCard && (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                className="bg-[#0b0d10]"
              >
                <InteractiveCard
                  accentColor="#00e5a0"
                  spotColor="rgba(0, 229, 160, 0.16)"
                  className="h-full bg-[#0b0d10] cad-grid-dark hover:bg-[#10141a] transition-colors duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--line-dark)] pr-4">
                      <div className="flex items-center gap-3">
                        <span className="w-10 h-10 flex items-center justify-center font-mono text-xs font-bold bg-[#1a1e24] text-[#00e5a0] border-r border-[var(--line-dark)]">
                          18
                        </span>
                        <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f2f1ee]/55">
                          NEXT SYSTEM // SLOT
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[#00e5a0]">
                        <span className="w-1.5 h-1.5 bg-[#00e5a0] animate-pulse" />
                        IN PROGRESS
                      </span>
                    </div>

                    {/* Blueprint Schematic Preview Area */}
                    <div className="aspect-[16/10] border-b border-[var(--line-dark)] bg-[#08090b]/80 flex flex-col items-center justify-center p-6 text-center relative overflow-hidden">
                      <span className="cad-tick text-[#00e5a0]/50 absolute top-4 left-4" />
                      <span className="cad-tick text-[#00e5a0]/50 absolute bottom-4 right-4" />
                      <Sparkles className="w-7 h-7 text-[#00e5a0] mb-3 opacity-85" />
                      <div className="font-display font-black uppercase tracking-[-0.04em] text-2xl sm:text-3xl text-[#f2f1ee] leading-none">
                        TO BE
                        <br />
                        <span className="text-stroke-signal">CONTINUED</span>
                      </div>
                      <span className="mt-2.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[#f2f1ee]/45">
                        2026+ · OPEN ENGINEERING SLOT
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="font-display font-extrabold text-lg sm:text-xl tracking-[-0.025em] leading-snug text-[#f2f1ee]">
                        Building What&apos;s Next.
                      </h3>
                      <p className="mt-2.5 text-xs sm:text-sm text-[#f2f1ee]/65 leading-relaxed">
                        Always architecting new full-stack platforms, real-time IoT bridges, and
                        scalable backend APIs. Have an ambitious system to ship? Let&apos;s build
                        slot #18 together.
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {["NEXT.JS", "GOLANG", "FIREBASE", "IOT / AI"].map((t) => (
                          <span
                            key={t}
                            className="px-2 py-0.5 border border-[#00e5a0]/30 font-mono text-[10px] tracking-[0.08em] uppercase text-[#00e5a0]/85"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[var(--line-dark)] font-mono text-[10px] tracking-[0.14em] uppercase">
                    <button
                      type="button"
                      data-cursor="action"
                      onClick={() => scrollToSection("contact")}
                      className="w-full px-5 py-3 bg-[#00e5a0] text-[#080a0d] hover:bg-[#f2f1ee] transition-colors font-bold flex items-center justify-between cursor-pointer"
                    >
                      <span>INITIATE SLOT #18</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </InteractiveCard>
              </motion.article>
            )}
          </div>

          {/* Full-Width Architectural Expand / Collapse Archive Toggle Bar */}
          {canCollapse && (
            <div className="border-t border-[var(--line-dark)] bg-[#0b0d10]">
              <button
                type="button"
                data-cursor="action"
                onClick={() => setExpanded((prev) => !prev)}
                className="group w-full px-6 py-4 hover:bg-[#f2f1ee] hover:text-[#0e1013] transition-colors duration-150 font-mono text-xs font-bold tracking-[0.16em] uppercase flex items-center justify-center gap-3 cursor-pointer"
              >
                {expanded ? (
                  <>
                    <span>COLLAPSE ARCHIVE TO TOP 8 BUILDS</span>
                    <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
                  </>
                ) : (
                  <>
                    <span>
                      EXPAND FULL ARCHIVE (+{hiddenCount} MORE SYSTEMS · 17 TOTAL)
                    </span>
                    <ArrowDown className="w-4 h-4 text-[#00e5a0] group-hover:text-[#0e1013] transition-transform group-hover:translate-y-0.5" />
                  </>
                )}
              </button>
            </div>
          )}
        </>
      ) : (
        /* View 2: High-Density Engineering Index Ledger */
        <div className="divide-y divide-[var(--line-dark)]">
          <div className="hidden lg:grid lg:grid-cols-12 px-6 py-3 font-mono text-[10px] tracking-[0.14em] uppercase text-[#f2f1ee]/45 bg-[#0b0d10]">
            <span className="col-span-1">#</span>
            <span className="col-span-4">PROJECT</span>
            <span className="col-span-2">STATUS</span>
            <span className="col-span-3">STACK</span>
            <span className="col-span-2 text-right">ACTION</span>
          </div>
          {filtered.map((project) => (
            <div
              key={project.id}
              data-cursor="inspect"
              onClick={() => onSelectProject(project)}
              className="group relative grid grid-cols-1 lg:grid-cols-12 items-center gap-3 px-5 sm:px-6 py-4 hover:bg-[#141820] transition-colors cursor-pointer"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] bg-[#00e5a0] scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-200"
              />
              <span className="lg:col-span-1 font-mono text-xs text-[#00e5a0] font-bold">
                {project.index}
              </span>
              <div className="lg:col-span-4">
                <div className="font-display font-bold text-base group-hover:text-[#00e5a0] transition-colors">
                  {project.title}
                </div>
                <div className="font-mono text-[10px] text-[#f2f1ee]/45 uppercase mt-0.5">
                  {project.timeline}
                </div>
              </div>
              <div className="lg:col-span-2 font-mono text-[10px] tracking-[0.12em] uppercase text-[#f2f1ee]/75">
                {project.status}
              </div>
              <div className="lg:col-span-3 flex flex-wrap gap-1">
                {project.tech.slice(0, 3).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 border border-[var(--line-dark)] font-mono text-[10px] text-[#f2f1ee]/65"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="lg:col-span-2 flex items-center lg:justify-end gap-3 font-mono text-[11px] uppercase">
                <span className="text-[#00e5a0] group-hover:underline">INSPECT →</span>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="external"
                    onClick={(e) => e.stopPropagation()}
                    className="text-[#f2f1ee]/70 hover:text-[#f2f1ee]"
                  >
                    LIVE ↗
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
