"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, ArrowLeft, Printer } from "lucide-react";
import { CVDocumentSheet } from "@/components/cv/CVDocumentSheet";
import type { CVLang } from "@/data/cv";

export default function CVPage() {
  const [lang, setLang] = useState<CVLang>("en");

  return (
    <div className="min-h-screen bg-[#0e1013] text-[#f2f1ee] print:bg-white print:min-h-0">
      {/* Non-Printable Architectural Utility Topbar */}
      <header className="print:hidden sticky top-0 z-50 h-12 bg-[#0b0d10]/95 backdrop-blur-md border-b border-[var(--line-dark)] flex items-stretch justify-between select-none">
        <div className="flex items-stretch">
          <Link
            href="/"
            className="px-4 sm:px-5 border-r border-[var(--line-dark)] bg-[#f2f1ee] text-[#0e1013] hover:bg-[#00e5a0] transition-colors font-mono text-[11px] font-bold tracking-[0.12em] uppercase flex items-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>PORTFOLIO</span>
          </Link>
          <div className="hidden sm:flex items-center px-4 font-mono text-[11px] tracking-[0.14em] uppercase text-[#f2f1ee]/65">
            DOC // CV-AIDIL-2026 · 1-PAGE ATS A4
          </div>
        </div>

        <div className="flex items-stretch">
          {/* Language Switcher */}
          <div className="flex items-stretch border-l border-[var(--line-dark)] font-mono text-[11px] uppercase">
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-3.5 cursor-pointer transition-colors ${
                lang === "en"
                  ? "bg-[#1a1e24] text-[#00e5a0] font-bold"
                  : "text-[#f2f1ee]/55 hover:text-[#f2f1ee]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("id")}
              className={`px-3.5 border-l border-[var(--line-dark)] cursor-pointer transition-colors ${
                lang === "id"
                  ? "bg-[#1a1e24] text-[#00e5a0] font-bold"
                  : "text-[#f2f1ee]/55 hover:text-[#f2f1ee]"
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="px-4 border-l border-[var(--line-dark)] text-[#f2f1ee] hover:bg-white/5 transition-colors font-mono text-[11px] tracking-[0.12em] uppercase flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5 text-[#00e5a0]" />
            <span className="hidden sm:inline">Print / Save PDF</span>
          </button>

          <a
            href="/assets/CV.pdf"
            download="CV-Aidil-Fitrah-Romadhoni.pdf"
            className="px-4 sm:px-5 border-l border-[var(--line-dark)] bg-[#00e5a0] text-[#080a0d] hover:bg-[#f2f1ee] transition-colors font-mono text-[11px] font-bold tracking-[0.12em] uppercase flex items-center gap-2"
          >
            <ArrowDownToLine className="w-3.5 h-3.5" />
            <span>PDF</span>
          </a>
        </div>
      </header>

      {/* Centered A4 Sheet Stage */}
      <main className="py-8 sm:py-12 px-4 sm:px-6 print:p-0">
        <CVDocumentSheet lang={lang} />
      </main>
    </div>
  );
}

