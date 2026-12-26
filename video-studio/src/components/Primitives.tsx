import React from 'react';
import { COLORS, FONTS } from '../theme';

export const StudioBackdrop: React.FC<{
  mode?: 'light' | 'dark' | 'gold';
  driftY?: number;
}> = ({ mode = 'light', driftY = 0 }) => {
  const isDark = mode === 'dark';
  const isGold = mode === 'gold';

  const bg = isDark ? COLORS.dark.canvas : isGold ? '#FAF7EE' : COLORS.light.canvas;
  const dot = isDark ? COLORS.dark.dot : COLORS.light.dot;

  const ambientTop = isDark
    ? 'radial-gradient(ellipse 90% 42% at 50% 0%, rgba(16, 185, 129, 0.16), transparent 68%)'
    : isGold
    ? 'radial-gradient(ellipse 95% 45% at 50% 0%, rgba(245, 158, 11, 0.20), transparent 66%)'
    : 'radial-gradient(ellipse 90% 42% at 25% 0%, rgba(16, 185, 129, 0.14), transparent 65%)';

  const ambientBottom = isDark
    ? 'radial-gradient(ellipse 80% 35% at 80% 95%, rgba(56, 189, 248, 0.12), transparent 65%)'
    : isGold
    ? 'radial-gradient(ellipse 85% 38% at 80% 92%, rgba(16, 185, 129, 0.12), transparent 65%)'
    : 'radial-gradient(ellipse 80% 38% at 85% 88%, rgba(2, 132, 199, 0.11), transparent 65%)';

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: bg,
        backgroundImage: `${ambientTop}, ${ambientBottom}, radial-gradient(${dot} 1.5px, transparent 1.5px)`,
        backgroundSize: '100% 100%, 100% 100%, 28px 28px',
        backgroundPosition: `0 0, 0 0, 0 ${driftY}px`,
      }}
    />
  );
};

export const PillBadge: React.FC<{
  children: React.ReactNode;
  tone?: 'emerald' | 'gold' | 'sky' | 'indigo' | 'amber' | 'neutral' | 'dark';
  dot?: boolean;
}> = ({ children, tone = 'emerald', dot = false }) => {
  const stylesByTone: Record<string, { bg: string; border: string; color: string }> = {
    emerald: { bg: COLORS.emeraldSoft, border: COLORS.emeraldBorder, color: COLORS.emerald },
    gold: { bg: COLORS.goldSoft, border: COLORS.goldBorder, color: COLORS.gold },
    sky: { bg: COLORS.skySoft, border: 'rgba(2, 132, 199, 0.30)', color: COLORS.sky },
    indigo: { bg: COLORS.indigoSoft, border: 'rgba(79, 70, 229, 0.30)', color: COLORS.indigo },
    amber: { bg: COLORS.amberSoft, border: 'rgba(251, 146, 60, 0.38)', color: COLORS.amberBright },
    neutral: { bg: '#FFFFFF', border: COLORS.light.border, color: COLORS.light.inkSecondary },
    dark: { bg: 'rgba(24, 29, 42, 0.92)', border: 'rgba(255, 255, 255, 0.16)', color: '#E2E8F0' },
  };
  const st = stylesByTone[tone];

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: '10px 20px',
        borderRadius: 999,
        backgroundColor: st.bg,
        border: `1.5px solid ${st.border}`,
        color: st.color,
        fontFamily: FONTS.mono,
        fontSize: 21,
        fontWeight: 700,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        boxShadow: '0 4px 14px -4px rgba(15, 23, 42, 0.08)',
      }}
    >
      {dot && (
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: '50%',
            backgroundColor: COLORS.emeraldBright,
            boxShadow: '0 0 12px #10B981',
          }}
        />
      )}
      {children}
    </div>
  );
};

export const BrowserWindow: React.FC<{
  url?: string;
  dark?: boolean;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ url = 'doni354.vercel.app', dark = false, children, style }) => {
  return (
    <div
      style={{
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: dark ? COLORS.dark.surface : '#FFFFFF',
        border: `1.5px solid ${dark ? 'rgba(255,255,255,0.16)' : 'rgba(20,21,23,0.12)'}`,
        boxShadow: dark
          ? '0 36px 80px -18px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255,255,255,0.12)'
          : '0 32px 72px -18px rgba(15, 23, 42, 0.22), inset 0 1px 0 rgba(255,255,255,0.95)',
        ...style,
      }}
    >
      {/* Window Chrome */}
      <div
        style={{
          height: 44,
          padding: '0 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: dark ? '#161B27' : '#F3F2EC',
          borderBottom: `1px solid ${dark ? 'rgba(255,255,255,0.09)' : 'rgba(20,21,23,0.08)'}`,
        }}
      >
        <div style={{ display: 'flex', gap: 8 }}>
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#EF4444' }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#F59E0B' }} />
          <span style={{ width: 11, height: 11, borderRadius: '50%', background: '#10B981' }} />
        </div>
        <div
          style={{
            padding: '4px 18px',
            borderRadius: 999,
            backgroundColor: dark ? 'rgba(255,255,255,0.07)' : '#FFFFFF',
            border: `1px solid ${dark ? 'rgba(255,255,255,0.08)' : 'rgba(20,21,23,0.07)'}`,
            fontFamily: FONTS.mono,
            fontSize: 15,
            color: dark ? '#A4AEC0' : '#575B63',
            fontWeight: 600,
          }}
        >
          {url}
        </div>
        <div style={{ width: 42 }} />
      </div>
      {children}
    </div>
  );
};

export const AnimatedCursor: React.FC<{
  x: number;
  y: number;
  clickProgress?: number; // 0 to 1 ripple
  opacity?: number;
}> = ({ x, y, clickProgress = 0, opacity = 1 }) => {
  const scale = clickProgress > 0 && clickProgress < 0.4 ? 0.86 : 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        opacity,
        pointerEvents: 'none',
        zIndex: 50,
        transform: `translate(-6px, -4px) scale(${scale})`,
      }}
    >
      {clickProgress > 0 && clickProgress < 1 && (
        <div
          style={{
            position: 'absolute',
            left: -22,
            top: -22,
            width: 56,
            height: 56,
            borderRadius: '50%',
            border: `3px solid ${COLORS.emeraldBright}`,
            transform: `scale(${0.4 + clickProgress * 1.4})`,
            opacity: 1 - clickProgress,
          }}
        />
      )}
      <svg width="40" height="44" viewBox="0 0 28 32" fill="none">
        <path
          d="M3 2L24 14.5L14.5 17.5L10.5 27L3 2Z"
          fill="#141517"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

