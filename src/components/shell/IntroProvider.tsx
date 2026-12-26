"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import gsap from "gsap";

export type IntroPhase = "boot" | "wordmark" | "instruments" | "burst" | "complete";

interface IntroContextValue {
  phase: IntroPhase;
  elapsed: number;
  fastForwarded: boolean;
  isAtLeast: (target: IntroPhase) => boolean;
}

const PHASE_ORDER: Record<IntroPhase, number> = {
  boot: 0,
  wordmark: 1,
  instruments: 2,
  burst: 3,
  complete: 4,
};

const IntroContext = createContext<IntroContextValue>({
  phase: "complete",
  elapsed: 3,
  fastForwarded: false,
  isAtLeast: () => true,
});

export function IntroProvider({ children }: { children: React.ReactNode }) {
  const [phase, setPhase] = useState<IntroPhase>("boot");
  const [elapsed, setElapsed] = useState(0);
  const [fastForwarded, setFastForwarded] = useState(false);

  const timeRef = useRef(0);
  const scaleRef = useRef(1);
  const phaseRef = useRef<IntroPhase>("boot");

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      phaseRef.current = "complete";
      setPhase("complete");
      setElapsed(3);
      return;
    }

    const triggerFastForward = () => {
      if (phaseRef.current === "complete") return;
      if (scaleRef.current < 4) {
        scaleRef.current = 4;
        setFastForwarded(true);
      }
    };

    window.addEventListener("wheel", triggerFastForward, { passive: true, once: true });
    window.addEventListener("pointerdown", triggerFastForward, { passive: true, once: true });
    window.addEventListener("keydown", triggerFastForward, { passive: true, once: true });
    window.addEventListener("touchstart", triggerFastForward, { passive: true, once: true });

    let last = performance.now();

    const tick = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000) * scaleRef.current;
      last = now;
      timeRef.current += dt;
      const t = timeRef.current;

      let nextPhase: IntroPhase = "boot";
      if (t >= 2.2) nextPhase = "complete";
      else if (t >= 0.78) nextPhase = "burst";
      else if (t >= 0.48) nextPhase = "instruments";
      else if (t >= 0.14) nextPhase = "wordmark";

      if (nextPhase !== phaseRef.current) {
        phaseRef.current = nextPhase;
        setPhase(nextPhase);
        setElapsed(t);
      }

      if (nextPhase === "complete") {
        gsap.ticker.remove(tick);
      }
    };

    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener("wheel", triggerFastForward);
      window.removeEventListener("pointerdown", triggerFastForward);
      window.removeEventListener("keydown", triggerFastForward);
      window.removeEventListener("touchstart", triggerFastForward);
    };
  }, []);

  const isAtLeast = (target: IntroPhase) => PHASE_ORDER[phase] >= PHASE_ORDER[target];

  return (
    <IntroContext.Provider value={{ phase, elapsed, fastForwarded, isAtLeast }}>
      {children}
    </IntroContext.Provider>
  );
}

export function useIntro() {
  return useContext(IntroContext);
}

