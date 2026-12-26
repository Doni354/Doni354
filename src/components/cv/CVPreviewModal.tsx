"use client";

import { useEffect, useState } from "react";
import { ArrowDownToLine, ArrowUpRight, FileText, Globe, Printer, X } from "lucide-react";
import { CVDocumentSheet } from "./CVDocumentSheet";
import type { CVLang } from "@/data/cv";

interface CVPreviewModalProps {
  open: boolean;
  onClose: () => void;
}

export function CVPreviewModal({ open, onClose }: CVPreviewModalProps) {
  const [mode, setMode] = useState<"dossier" | "pdf">("dossier");
  const [lang, setLang] = useState<CVLang>("en");

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.__lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Curriculum Vitae Preview"
      data-lenis-prevent
      data-surface="dark"
      className="fixed inset-0 z-[75] bg-black/84 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4 lg:p-6 overscroll-contain"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[1040px] h-[100dvh] sm:h-[92vh] bg-[#0e1013] text-[#f2f1ee] border border-[var(--line-dark-strong)] flex flex-col overflow-hidden">
        {/* Top CAD Document Inspector Bar */}
        <header className="h-12 border-b border-[var(--line-dark)] bg-[#0b0d10] flex items-stretch justify-between shrink-0 select-none">
          <div className="flex items-stretch min-w-0">
            <div className="hidden md:flex items-center gap-2 px-4 border-r border-[var(--line-dark)] font-mono text-[11px] tracking-[0.14em] uppercase">
              <FileText className="w-3.5 h-3.5 text-[#00e5a0]" />
              <span className="text-[#00e5a0] font-bold">CV</span>
              <span className="text-[#f2f1ee]/40">//</span>
              <span className="text-[#f2f1ee]/75">1-PAGE ATS</span>
            </div>

            {/* Mode Switcher */}
            <div className="flex items-stretch font-mono text-[10px] sm:text-[11px] tracking-[0.1em] uppercase">
              <button
                type="button"
                data-cursor="action"
                onClick={() => setMode("dossier")}
                className={`px-3 sm:px-4 border-r border-[var(--line-dark)] transition-colors cursor-pointer ${
                  mode === "dossier"
                    ? "bg-[#f2f1ee] text-[#0e1013] font-bold"
                    : "text-[#f2f1ee]/65 hover:text-[#f2f1ee] hover:bg-white/[0.04]"
                }`}
              >
                Interactive
              </button>
              <button
                type="button"
                data-cursor="action"
                onClick={() => setMode("pdf")}
                className={`px-3 sm:px-4 border-r border-[var(--line-dark)] transition-colors cursor-pointer ${
                  mode === "pdf"
                    ? "bg-[#f2f1ee] text-[#0e1013] font-bold"
                    : "text-[#f2f1ee]/65 hover:text-[#f2f1ee] hover:bg-white/[0.04]"
                }`}
              >
                PDF Sheet
              </button>
            </div>

            {/* EN / ID Toggle (Active in Interactive Mode) */}
            {mode === "dossier" && (
              <div className="flex items-stretch font-mono text-[10px] tracking-[0.1em] uppercase">
                <span className="hidden sm:flex items-center px-2.5 text-[#f2f1ee]/40">
                  <Globe className="w-3 h-3" />
                </span>
                <button
                  type="button"
                  data-cursor="action"
                  onClick={() => setLang("en")}
                  className={`px-2.5 sm:px-3 border-r border-[var(--line-dark)] cursor-pointer transition-colors ${
                    lang === "en"
                      ? "bg-[#1a1e24] text-[#00e5a0] font-bold"
                      : "text-[#f2f1ee]/55 hover:text-[#f2f1ee]"
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  data-cursor="action"
                  onClick={() => setLang("id")}
                  className={`px-2.5 sm:px-3 border-r border-[var(--line-dark)] cursor-pointer transition-colors ${
                    lang === "id"
                      ? "bg-[#1a1e24] text-[#00e5a0] font-bold"
                      : "text-[#f2f1ee]/55 hover:text-[#f2f1ee]"
                  }`}
                >
                  ID
                </button>
              </div>
            )}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-stretch shrink-0">
            <a
              href="/cv"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="external"
              className="hidden sm:flex items-center gap-1.5 px-3.5 border-l border-[var(--line-dark)] text-[#f2f1ee]/75 hover:text-[#f2f1ee] hover:bg-white/5 font-mono text-[10px] tracking-[0.12em] uppercase"
              title="Open standalone /cv page"
            >
              <span>/CV</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              data-cursor="action"
              onClick={() => window.open("/cv", "_blank", "noopener,noreferrer")}
              className="hidden lg:flex items-center gap-1.5 px-3.5 border-l border-[var(--line-dark)] text-[#f2f1ee]/75 hover:text-[#f2f1ee] hover:bg-white/5 font-mono text-[10px] tracking-[0.12em] uppercase cursor-pointer"
              title="Open print-ready A4 view"
            >
              <Printer className="w-3.5 h-3.5 text-[#00e5a0]" />
              <span>Print</span>
            </button>

            <a
              href="/assets/CV.pdf"
              download="CV-Aidil-Fitrah-Romadhoni.pdf"
              data-cursor="action"
              className="px-3.5 sm:px-4 border-l border-[var(--line-dark)] bg-[#00e5a0] text-[#080a0d] hover:bg-[#f2f1ee] transition-colors font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.12em] uppercase flex items-center gap-1.5"
            >
              <ArrowDownToLine className="w-3.5 h-3.5" />
              <span>Download</span>
            </a>

            <button
              type="button"
              data-cursor="action"
              onClick={onClose}
              className="w-12 border-l border-[var(--line-dark)] bg-[#f2f1ee] text-[#0e1013] hover:bg-[#ff5a7a] hover:text-white transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Close CV preview"
              title="Close (Esc)"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Scrollable Document Viewport */}
        <div
          data-lenis-prevent
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain bg-[#14171c] cad-grid-dark"
        >
          {mode === "dossier" ? (
            <div className="p-4 sm:p-6 lg:p-8">
              <CVDocumentSheet lang={lang} />
            </div>
          ) : (
            <div className="w-full h-full flex flex-col">
              <iframe
                src="/assets/CV.pdf#view=FitH"
                title="Aidil Fitrah Romadhoni — Curriculum Vitae PDF"
                className="w-full flex-1 min-h-[540px] border-0 bg-[#1a1d22]"
              />
            </div>
          )}
        </div>

        {/* Bottom Status Footer */}
        <footer className="h-9 border-t border-[var(--line-dark)] bg-[#0b0d10] px-4 flex items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase text-[#f2f1ee]/50 shrink-0">
          <span>AIDIL FITRAH ROMADHONI · SURABAYA, ID</span>
          <span className="hidden sm:inline">CLICK LINKS TO VERIFY · ESC TO CLOSE</span>
        </footer>
      </div>
    </div>
  );
}

