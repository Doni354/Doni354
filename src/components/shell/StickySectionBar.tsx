interface StickySectionBarProps {
  code: string;
  label: string;
  meta: string;
  variant?: "graphite" | "paper" | "obsidian";
}

export function StickySectionBar({
  code,
  label,
  meta,
  variant = "graphite",
}: StickySectionBarProps) {
  const styles = {
    graphite:
      "bg-[#0e1013]/90 text-[#f2f1ee] border-[var(--line-dark)]",
    obsidian:
      "bg-[#07090b]/90 text-[#f2f1ee] border-[var(--line-dark)]",
    paper:
      "bg-[#f4f1e8]/92 text-[#0e1013] border-[var(--line-light)]",
  }[variant];

  const muted =
    variant === "paper" ? "text-[#0e1013]/55" : "text-[#f2f1ee]/50";

  return (
    <div
      className={`sticky top-12 z-30 h-10 backdrop-blur-md border-y px-5 sm:px-8 lg:px-10 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase ${styles}`}
    >
      <div className="flex items-center gap-3">
        <span className="text-[#00e5a0] font-bold">{code}</span>
        <span className={muted}>/</span>
        <span className="font-semibold">{label}</span>
      </div>
      <span className={`hidden sm:inline ${muted}`}>{meta}</span>
    </div>
  );
}

