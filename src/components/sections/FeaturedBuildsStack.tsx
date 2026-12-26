"use client";

import { ArrowUpRight, Expand } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { StickySectionBar } from "@/components/shell/StickySectionBar";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface FeaturedBuildsStackProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedBuildsStack({ onSelectProject }: FeaturedBuildsStackProps) {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <section
      id="featured"
      data-surface="dark"
      className="relative bg-[#07090b] text-[#f2f1ee] border-b border-[var(--line-dark)]"
    >
      <StickySectionBar
        code="02"
        label="FEATURED BUILDS"
        meta="04 FLAGSHIP SYSTEMS · SCROLL TO INSPECT"
        variant="obsidian"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Victoria Mitsu Signature: Sideways Sticky Section Label */}
        <div className="hidden lg:flex lg:col-span-2 border-r border-[var(--line-dark)] relative">
          <div className="sticky top-[88px] h-[calc(100vh-88px)] w-full flex flex-col items-center justify-between py-10 px-4">
            <span className="font-mono text-[10px] tracking-[0.18em] text-[#00e5a0] uppercase">
              01 — 04
            </span>
            <div className="writing-vertical rotate-180 font-display font-black uppercase tracking-[-0.04em] text-5xl xl:text-6xl leading-none select-none">
              <span className="text-[#f2f1ee]">FEATURED </span>
              <span className="text-stroke-signal">BUILDS</span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.16em] text-[#f2f1ee]/45 uppercase">
              SCROLL
            </span>
          </div>
        </div>

        {/* Sticky Stacked Flagship Cards */}
        <div className="lg:col-span-10">
          {featured.map((project, idx) => {
            const badgeColor =
              project.statusTone === "gold"
                ? "bg-[#f5b841] text-[#080a0d]"
                : project.statusTone === "signal"
                ? "bg-[#00e5a0] text-[#080a0d]"
                : "bg-[#2d81ff] text-[#f2f1ee]";

            return (
              <article
                key={project.id}
                className="lg:sticky bg-[#07090b] border-b border-[var(--line-dark)] last:border-b-0"
                style={{ top: `${88 + idx * 14}px` }}
              >
                <div className="grid grid-cols-1 xl:grid-cols-12">
                  {/* Left: Project Spec & Narrative */}
                  <div className="xl:col-span-5 p-6 sm:p-8 lg:p-10 border-b xl:border-b-0 xl:border-r border-[var(--line-dark)] flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="font-mono text-xs tracking-[0.14em] text-[#f2f1ee]/50">
                          {project.index} / 04 · {project.categoryLabel.toUpperCase()}
                        </span>
                        <span
                          className={`px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.12em] uppercase ${badgeColor}`}
                        >
                          {project.status}
                        </span>
                      </div>

                      <h3 className="font-display font-black uppercase tracking-[-0.035em] leading-[0.95] text-2xl sm:text-3xl lg:text-4xl text-[#f2f1ee]">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-sm text-[#f2f1ee]/68 leading-relaxed">
                        {project.description}
                      </p>

                      {/* Mini Engineering Spec Table */}
                      <dl className="mt-6 border-t border-[var(--line-dark)] grid grid-cols-2 font-mono text-[11px]">
                        <div className="py-3 pr-3 border-b border-r border-[var(--line-dark)]">
                          <dt className="text-[9px] tracking-[0.14em] uppercase text-[#f2f1ee]/45">
                            ROLE
                          </dt>
                          <dd className="mt-1 text-[#f2f1ee]">{project.role}</dd>
                        </div>
                        <div className="py-3 pl-3 border-b border-[var(--line-dark)]">
                          <dt className="text-[9px] tracking-[0.14em] uppercase text-[#f2f1ee]/45">
                            OUTCOME
                          </dt>
                          <dd className="mt-1 text-[#00e5a0]">{project.outcome}</dd>
                        </div>
                      </dl>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="px-2 py-1 border border-[var(--line-dark)] font-mono text-[10px] tracking-[0.1em] uppercase text-[#f2f1ee]/75"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Bar */}
                    <div className="mt-8 flex flex-wrap items-stretch border border-[var(--line-dark-strong)] w-fit">
                      <MagneticButton
                        onClick={() => onSelectProject(project)}
                        cursorMode="inspect"
                        className="group px-5 py-3 bg-[#f2f1ee] text-[#07090b] hover:bg-[#00e5a0] transition-colors font-mono text-[11px] font-bold tracking-[0.12em] uppercase flex items-center gap-2 cursor-pointer"
                      >
                        <Expand className="w-3.5 h-3.5 transition-transform group-hover:scale-110" aria-hidden="true" />
                        <span>Inspect Case Study</span>
                      </MagneticButton>

                      {project.liveUrl && (
                        <MagneticButton
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          cursorMode="external"
                          className="group px-5 py-3 border-l border-[var(--line-dark-strong)] text-[#f2f1ee] hover:bg-[#00e5a0] hover:text-[#080a0d] transition-colors font-mono text-[11px] tracking-[0.12em] uppercase flex items-center gap-2"
                        >
                          <span>Live</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </MagneticButton>
                      )}

                      {project.githubUrl && (
                        <MagneticButton
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          cursorMode="external"
                          className="group px-5 py-3 border-l border-[var(--line-dark-strong)] text-[#f2f1ee] hover:bg-[#2d81ff] hover:text-[#f2f1ee] transition-colors font-mono text-[11px] tracking-[0.12em] uppercase flex items-center gap-2"
                        >
                          <span>Repo</span>
                          <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                        </MagneticButton>
                      )}
                    </div>
                  </div>

                  {/* Right: Architectural Framed Screenshot */}
                  <div className="xl:col-span-7 bg-[#0c0e12] p-5 sm:p-8 flex items-center justify-center">
                    <button
                      type="button"
                      data-cursor="inspect"
                      onClick={() => onSelectProject(project)}
                      className="group relative w-full border border-[var(--line-dark-strong)] hover:border-[#00e5a0]/70 transition-colors bg-[#07090b] overflow-hidden cursor-pointer text-left"
                      aria-label={`Inspect ${project.shortTitle} case study`}
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-[#00e5a0] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                      />
                      <div className="h-7 px-3 border-b border-[var(--line-dark)] flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[#f2f1ee]/45 uppercase bg-[#0b0d10]">
                        <span>FIG.{project.index} — {project.gallery[0]?.label}</span>
                        <span className="group-hover:text-[#00e5a0] transition-colors">
                          OPEN SPECS ↗
                        </span>
                      </div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#0e1013]">
                        <img
                          src={project.gallery[0]?.src}
                          alt={project.gallery[0]?.alt || project.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </div>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

