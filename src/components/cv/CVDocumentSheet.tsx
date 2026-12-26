"use client";

import { CV_DATA, type CVLang } from "@/data/cv";

interface CVDocumentSheetProps {
  lang: CVLang;
}

export function CVDocumentSheet({ lang }: CVDocumentSheetProps) {
  const cv = CV_DATA[lang];

  return (
    <article
      id="cv-a4-sheet"
      data-surface="paper"
      className="cv-a4-sheet w-full max-w-[794px] mx-auto bg-white text-[#111317] border border-[#111317]/20 px-7 sm:px-10 py-7 sm:py-8 print:w-[210mm] print:max-w-none print:min-h-[296mm] print:border-0 print:px-[12mm] print:py-[10mm]"
    >
      {/* Header Block (ATS-Clean Single Column, Clickable Links, Normal Word Spacing) */}
      <header className="border-b-[1.5px] border-[#111317] pb-2.5 print:pb-2">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
          <h1 className="font-sans font-extrabold uppercase tracking-[0.02em] text-[21px] sm:text-[23px] print:text-[20px] leading-none text-[#0e1013]">
            {cv.name}
          </h1>
          <span className="font-mono text-[9.5px] tracking-[0.04em] text-[#454a54]">
            {cv.location}
          </span>
        </div>

        <p className="mt-1 font-sans text-[11.5px] print:text-[11px] font-semibold text-[#0b6b4c]">
          {cv.headline}
        </p>

        <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[9px] print:text-[8.6px] text-[#2c3038]">
          <a href={`mailto:${cv.email}`} className="hover:text-[#0b6b4c] underline underline-offset-2">
            {cv.email}
          </a>
          <span className="opacity-35">·</span>
          <a
            href={cv.phoneHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0b6b4c]"
          >
            {cv.phone}
          </a>
          <span className="opacity-35">·</span>
          <a
            href={cv.portfolioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0b6b4c] underline underline-offset-2"
          >
            {cv.portfolioLabel}
          </a>
          <span className="opacity-35">·</span>
          <a
            href={cv.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0b6b4c] underline underline-offset-2"
          >
            {cv.githubLabel}
          </a>
          <span className="opacity-35">·</span>
          <a
            href={cv.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#0b6b4c] underline underline-offset-2"
          >
            {cv.linkedinLabel}
          </a>
        </div>
      </header>

      {/* Summary */}
      <section className="mt-3 print:mt-2.5">
        <h2 className="font-mono text-[9px] font-bold tracking-[0.14em] uppercase text-[#0e1013] border-b border-[#111317]/20 pb-0.5 mb-1.5 print:mb-1">
          {cv.sectionTitles.summary}
        </h2>
        <p className="text-[10.2px] print:text-[9.6px] leading-[1.42] print:leading-[1.36] text-[#22262e]">
          {cv.summary}
        </p>
      </section>

      {/* Work Experience */}
      <section className="mt-3 print:mt-2.5">
        <h2 className="font-mono text-[9px] font-bold tracking-[0.14em] uppercase text-[#0e1013] border-b border-[#111317]/20 pb-0.5 mb-1.5 print:mb-1.5">
          {cv.sectionTitles.experience}
        </h2>
        <div className="space-y-2.5 print:space-y-2">
          {cv.experience.map((exp, idx) => (
            <div key={idx} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <h3 className="text-[11px] print:text-[10.5px] font-bold text-[#0e1013]">
                  {exp.role}{" "}
                  <span className="font-normal text-[#454a54]">— {exp.organization}</span>
                </h3>
                <span className="font-mono text-[9px] font-semibold text-[#454a54]">
                  {exp.period}
                </span>
              </div>
              <ul className="mt-0.5 space-y-0.5 pl-3.5 list-disc marker:text-[#0b6b4c]">
                {exp.bullets.map((b, bIdx) => (
                  <li
                    key={bIdx}
                    className="text-[10px] print:text-[9.4px] leading-[1.38] print:leading-[1.32] text-[#22262e]"
                  >
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Key Engineering Systems */}
      <section className="mt-3 print:mt-2.5">
        <h2 className="font-mono text-[9px] font-bold tracking-[0.14em] uppercase text-[#0e1013] border-b border-[#111317]/20 pb-0.5 mb-1.5 print:mb-1.5">
          {cv.sectionTitles.projects}
        </h2>
        <div className="space-y-1.5 print:space-y-1.5">
          {cv.projects.map((proj, idx) => (
            <div key={idx} className="break-inside-avoid">
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <div className="text-[10.5px] print:text-[10px] font-bold text-[#0e1013]">
                  {proj.url ? (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#0b6b4c] underline decoration-[#111317]/30 underline-offset-2"
                    >
                      {proj.name}
                    </a>
                  ) : (
                    proj.name
                  )}
                </div>
                <span className="font-mono text-[8.8px] text-[#454a54]">{proj.period}</span>
              </div>
              <div className="font-mono text-[8.6px] text-[#0b6b4c] font-semibold">{proj.tag}</div>
              <p className="text-[9.8px] print:text-[9.2px] leading-[1.36] print:leading-[1.3] text-[#22262e] mt-0.5">
                {proj.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mt-3 print:mt-2.5 break-inside-avoid">
        <h2 className="font-mono text-[9px] font-bold tracking-[0.14em] uppercase text-[#0e1013] border-b border-[#111317]/20 pb-0.5 mb-1.5 print:mb-1">
          {cv.sectionTitles.education}
        </h2>
        <div className="space-y-1">
          {cv.education.map((edu, idx) => (
            <div key={idx}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                <div className="text-[10.5px] print:text-[10px] font-bold text-[#0e1013]">
                  {edu.institution}{" "}
                  <span className="font-normal text-[#2c3038]">— {edu.degree}</span>
                </div>
                <span className="font-mono text-[9px] font-semibold text-[#454a54]">
                  {edu.period}
                </span>
              </div>
              <p className="text-[9.5px] print:text-[9px] text-[#454a54] leading-[1.32]">
                {edu.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ATS-Clean Inline Technical Skills (Zero Bordered Tables!) */}
      <section className="mt-3 print:mt-2.5 break-inside-avoid">
        <h2 className="font-mono text-[9px] font-bold tracking-[0.14em] uppercase text-[#0e1013] border-b border-[#111317]/20 pb-0.5 mb-1.5 print:mb-1">
          {cv.sectionTitles.skills}
        </h2>
        <div className="space-y-0.5">
          {cv.skills.map((row, idx) => (
            <p
              key={idx}
              className="text-[9.8px] print:text-[9.2px] leading-[1.38] print:leading-[1.32] text-[#22262e]"
            >
              <strong className="font-semibold text-[#0e1013]">{row.category}:</strong> {row.items}
            </p>
          ))}
        </div>
      </section>

      {/* Honors & Certifications */}
      <section className="mt-3 print:mt-2.5 break-inside-avoid">
        <h2 className="font-mono text-[9px] font-bold tracking-[0.14em] uppercase text-[#0e1013] border-b border-[#111317]/20 pb-0.5 mb-1.5 print:mb-1">
          {cv.sectionTitles.honors}
        </h2>
        <ul className="space-y-0.5 pl-3.5 list-disc marker:text-[#0b6b4c]">
          {cv.honors.map((honor, idx) => (
            <li
              key={idx}
              className="text-[9.8px] print:text-[9.2px] leading-[1.36] print:leading-[1.3] text-[#22262e]"
            >
              {honor}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
