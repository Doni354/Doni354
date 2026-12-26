"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        const next = PROJECTS[(currentIndex + 1) % PROJECTS.length];
        onSelectProject(next);
      }
      if (e.key === "ArrowLeft") {
        const prev = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
        onSelectProject(prev);
      }
    };

    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose, onSelectProject]);

  if (!project) return null;

  const currentIndex = PROJECTS.findIndex((p) => p.id === project.id);
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const activeImg = project.gallery[activeImageIdx] ?? project.gallery[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      data-lenis-prevent
      className="fixed inset-0 z-[70] bg-black/82 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 lg:p-6 overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[1380px] h-[100dvh] sm:h-[92vh] lg:h-[88vh] max-h-[820px] bg-[#0e1013] text-[#f2f1ee] border border-[var(--line-dark-strong)] flex flex-col overflow-hidden">
        {/* Top Modal Utility Bar */}
        <header className="h-11 border-b border-[var(--line-dark)] flex items-stretch justify-between shrink-0 bg-[#0b0d10]">
          <div className="flex items-center gap-3 px-4 sm:px-5 font-mono text-[11px] tracking-[0.14em] uppercase min-w-0">
            <span className="text-[#00e5a0] font-bold shrink-0">
              {project.index} / {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <span className="text-[#f2f1ee]/30">|</span>
            <span className="text-[#f2f1ee]/70 hidden sm:inline truncate">
              {project.categoryLabel}
            </span>
            <span className="px-2 py-0.5 bg-[#1a1e24] text-[#f5b841] text-[10px] shrink-0">
              {project.status}
            </span>
          </div>

          <div className="flex items-stretch shrink-0">
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="w-11 border-l border-[var(--line-dark)] flex items-center justify-center hover:bg-white/5 cursor-pointer"
              aria-label="Previous project"
              title="Previous (←)"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="w-11 border-l border-[var(--line-dark)] flex items-center justify-center hover:bg-white/5 cursor-pointer"
              aria-label="Next project"
              title="Next (→)"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-11 border-l border-[var(--line-dark)] bg-[#f2f1ee] text-[#0e1013] hover:bg-[#00e5a0] flex items-center justify-center cursor-pointer"
              aria-label="Close case study"
              title="Close (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Main 2-Column Precision Inspector (Fits All Info At Once on Desktop) */}
        <div
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden grid grid-cols-1 lg:grid-cols-12 overscroll-contain"
        >
          {/* Left Pane: Visual Stage + Specs + Stack + Actions */}
          <div className="lg:col-span-6 bg-[#07090b] border-b lg:border-b-0 lg:border-r border-[var(--line-dark)] flex flex-col min-h-0">
            {/* Image Stage */}
            <div className="flex-1 min-h-[220px] p-4 flex flex-col justify-between bg-[#07090b]">
              <div className="flex-1 min-h-0 border border-[var(--line-dark)] bg-[#0b0d10] flex items-center justify-center overflow-hidden">
                <img
                  src={activeImg?.src}
                  alt={activeImg?.alt || project.title}
                  className="w-full h-full max-h-[340px] lg:max-h-full object-contain"
                />
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <p className="font-mono text-[10px] text-[#f2f1ee]/55 truncate max-w-full sm:max-w-[65%]">
                  {activeImg?.caption}
                </p>
                {project.gallery.length > 1 && (
                  <div className="flex items-center border border-[var(--line-dark)] shrink-0">
                    {project.gallery.map((img, i) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setActiveImageIdx(i)}
                        className={`px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] uppercase cursor-pointer ${
                          i === activeImageIdx
                            ? "bg-[#00e5a0] text-[#080a0d] font-bold"
                            : "text-[#f2f1ee]/65 hover:text-[#f2f1ee]"
                        }`}
                      >
                        {img.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 4-Cell Spec Matrix */}
            <dl className="grid grid-cols-2 border-t border-[var(--line-dark)] font-mono text-[11px] shrink-0 bg-[#0b0d10]">
              <div className="px-4 py-2.5 border-b border-r border-[var(--line-dark)]">
                <dt className="text-[9px] tracking-[0.14em] uppercase text-[#f2f1ee]/45">ROLE</dt>
                <dd className="mt-0.5 text-[#f2f1ee] truncate">{project.role}</dd>
              </div>
              <div className="px-4 py-2.5 border-b border-[var(--line-dark)]">
                <dt className="text-[9px] tracking-[0.14em] uppercase text-[#f2f1ee]/45">
                  TIMELINE
                </dt>
                <dd className="mt-0.5 text-[#f2f1ee] truncate">{project.timeline}</dd>
              </div>
              <div className="px-4 py-2.5 border-r border-[var(--line-dark)]">
                <dt className="text-[9px] tracking-[0.14em] uppercase text-[#f2f1ee]/45">SCOPE</dt>
                <dd className="mt-0.5 text-[#f2f1ee] truncate">{project.scope}</dd>
              </div>
              <div className="px-4 py-2.5">
                <dt className="text-[9px] tracking-[0.14em] uppercase text-[#f2f1ee]/45">
                  OUTCOME
                </dt>
                <dd className="mt-0.5 text-[#00e5a0] truncate">{project.outcome}</dd>
              </div>
            </dl>

            {/* Environment + Action Links */}
            <div className="border-t border-[var(--line-dark)] px-4 py-3 flex flex-wrap items-center justify-between gap-3 shrink-0 bg-[#0e1013]">
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[9px] tracking-[0.14em] uppercase text-[#f2f1ee]/45">
                  ENVIRONMENT
                </div>
                <p className="font-mono text-[11px] text-[#f2f1ee]/80 truncate mt-0.5">
                  {project.environment}
                </p>
              </div>

              <div className="flex items-stretch border border-[var(--line-dark-strong)] shrink-0">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 bg-[#00e5a0] text-[#080a0d] hover:bg-[#f2f1ee] font-mono text-[10px] font-bold tracking-[0.12em] uppercase flex items-center gap-1.5"
                  >
                    <span>{project.liveLabel || "Live"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-3.5 py-2 text-[#f2f1ee] hover:bg-white/5 font-mono text-[10px] tracking-[0.12em] uppercase flex items-center gap-1.5 ${
                      project.liveUrl ? "border-l border-[var(--line-dark-strong)]" : ""
                    }`}
                  >
                    <span>{project.repoLabel || "Repo"}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
                {!project.liveUrl && !project.githubUrl && (
                  <span className="px-3 py-2 font-mono text-[10px] text-[#f2f1ee]/55 uppercase">
                    Private Build
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Pane: Narrative + Challenge/Solution + Deliverables */}
          <div
            data-lenis-prevent
            className="lg:col-span-6 p-5 sm:p-6 flex flex-col justify-between gap-4 lg:overflow-y-auto overscroll-contain min-h-0"
          >
            {/* Title & Summary */}
            <div>
              <h2
                id="case-study-title"
                className="font-display font-black uppercase tracking-[-0.035em] text-xl sm:text-2xl xl:text-[28px] leading-[1.02]"
              >
                {project.title}
              </h2>
              <p className="mt-2 text-xs sm:text-[13px] text-[#f2f1ee]/72 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Tags */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 border border-[var(--line-dark)] font-mono text-[10px] tracking-[0.08em] uppercase text-[#f2f1ee]/75"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            {/* Challenge / Solution Compact Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 border border-[var(--line-dark)] bg-[#0b0d10]">
              <div className="p-3.5 border-b sm:border-b-0 sm:border-r border-[var(--line-dark)]">
                <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#ff5a7a] mb-1.5">
                  01 // CHALLENGE
                </h3>
                <p className="text-xs text-[#f2f1ee]/72 leading-relaxed">{project.challenge}</p>
              </div>
              <div className="p-3.5">
                <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#00e5a0] mb-1.5">
                  02 // SOLUTION
                </h3>
                <p className="text-xs text-[#f2f1ee]/72 leading-relaxed">{project.solution}</p>
              </div>
            </div>

            {/* Deliverables */}
            <div>
              <h3 className="font-mono text-[10px] tracking-[0.14em] uppercase text-[#f2f1ee]/50 mb-2">
                KEY DELIVERABLES
              </h3>
              <ol className="divide-y divide-[var(--line-dark)] border border-[var(--line-dark)]">
                {project.features.map((feat, idx) => (
                  <li key={idx} className="px-3.5 py-2 text-xs text-[#f2f1ee]/82 flex gap-2.5 leading-snug">
                    <span className="font-mono text-[10px] text-[#00e5a0] shrink-0 pt-0.5">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>

        {/* Modal Footer Pager */}
        <footer className="h-11 border-t border-[var(--line-dark)] bg-[#0b0d10] flex items-stretch justify-between font-mono text-[11px] uppercase shrink-0">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="px-4 sm:px-5 border-r border-[var(--line-dark)] hover:bg-white/5 flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="truncate max-w-[140px] sm:max-w-[260px]">{prevProject.shortTitle}</span>
          </button>
          <span className="hidden md:flex items-center text-[10px] text-[#f2f1ee]/40 tracking-[0.14em]">
            ← / → SWITCH · ESC CLOSE
          </span>
          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="px-4 sm:px-5 border-l border-[var(--line-dark)] hover:bg-white/5 flex items-center gap-2 cursor-pointer"
          >
            <span className="truncate max-w-[140px] sm:max-w-[260px]">{nextProject.shortTitle}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </footer>
      </div>
    </div>
  );
}

