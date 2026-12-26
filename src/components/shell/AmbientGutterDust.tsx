"use client";

const LEFT_PARTICLES = [
  { left: "6px", size: "2px", dur: "19s", delay: "-3s", drift: "5px", opacity: "0.32" },
  { left: "14px", size: "3px", dur: "24s", delay: "-11s", drift: "-4px", opacity: "0.24" },
  { left: "9px", size: "2px", dur: "17s", delay: "-7s", drift: "4px", opacity: "0.36" },
  { left: "18px", size: "2px", dur: "27s", delay: "-16s", drift: "-3px", opacity: "0.22" },
  { left: "4px", size: "2.5px", dur: "21s", delay: "-19s", drift: "5px", opacity: "0.28" },
];

const RIGHT_PARTICLES = [
  { right: "68px", size: "2px", dur: "22s", delay: "-5s", drift: "-5px", opacity: "0.32" },
  { right: "76px", size: "3px", dur: "18s", delay: "-13s", drift: "4px", opacity: "0.24" },
  { right: "71px", size: "2px", dur: "25s", delay: "-9s", drift: "-4px", opacity: "0.34" },
  { right: "82px", size: "2px", dur: "20s", delay: "-15s", drift: "3px", opacity: "0.22" },
  { right: "66px", size: "2.5px", dur: "26s", delay: "-2s", drift: "-4px", opacity: "0.28" },
];

export function AmbientGutterDust() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 top-12 z-[2] hidden xl:block overflow-hidden"
    >
      {LEFT_PARTICLES.map((p, i) => (
        <span
          key={`l-${i}`}
          className="ambient-dust-dot"
          style={
            {
              left: p.left,
              "--dust-size": p.size,
              "--dust-dur": p.dur,
              "--dust-delay": p.delay,
              "--dust-drift": p.drift,
              "--dust-opacity": p.opacity,
              "--dust-color": i % 2 === 0 ? "rgba(0, 229, 160, 0.52)" : "rgba(45, 129, 255, 0.5)",
            } as React.CSSProperties
          }
        />
      ))}

      {RIGHT_PARTICLES.map((p, i) => (
        <span
          key={`r-${i}`}
          className="ambient-dust-dot"
          style={
            {
              right: p.right,
              "--dust-size": p.size,
              "--dust-dur": p.dur,
              "--dust-delay": p.delay,
              "--dust-drift": p.drift,
              "--dust-opacity": p.opacity,
              "--dust-color": i % 2 === 0 ? "rgba(45, 129, 255, 0.5)" : "rgba(0, 229, 160, 0.52)",
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

