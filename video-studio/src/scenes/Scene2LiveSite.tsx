import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCursor, BrowserWindow, PillBadge, StudioBackdrop } from '../components/Primitives';
import { COLORS, FONTS, SAFE_PADDING } from '../theme';

const ShowcaseLayer: React.FC<{
  dark: boolean;
  frame: number;
  fps: number;
}> = ({ dark, frame, fps }) => {
  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 120 } });
  const phoneEnter = spring({ frame: frame - 14, fps, config: { damping: 15, stiffness: 115 } });

  // Smooth mobile scroll inside iPhone frame
  const mobileScrollY = interpolate(frame, [20, 360], [0, -760], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const desktopScale = interpolate(frame, [0, 390], [1.0, 1.06]);
  const ink = dark ? COLORS.dark.ink : COLORS.light.ink;
  const inkSub = dark ? COLORS.dark.inkSecondary : COLORS.light.inkSecondary;

  return (
    <AbsoluteFill>
      <StudioBackdrop mode={dark ? 'dark' : 'light'} driftY={frame * 0.25} />

      <AbsoluteFill
        style={{
          padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
          display: 'flex',
          flexDirection: 'column',
          gap: 32,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 14,
            opacity: enter,
            transform: `translateY(${(1 - enter) * 28}px)`,
          }}
        >
          <PillBadge tone={dark ? 'dark' : 'emerald'} dot>
            {dark ? '01 / OBSIDIAN DARK MODE' : '01 / LIVE PORTFOLIO'}
          </PillBadge>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: '-0.035em',
              color: ink,
            }}
          >
            Tactile Bento &amp;
            <br />
            <span style={{ color: dark ? COLORS.emeraldGlow : COLORS.emerald }}>
              Spatial Engineering
            </span>
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 26,
              fontWeight: 500,
              color: inkSub,
            }}
          >
            Responsive across desktop &amp; mobile · Instant theme switch
          </div>
        </div>

        {/* Desktop Live Browser Capture */}
        <div
          style={{
            position: 'relative',
            opacity: enter,
            transform: `translateY(${(1 - enter) * 40}px)`,
          }}
        >
          <BrowserWindow dark={dark} url="doni354.vercel.app">
            <div style={{ overflow: 'hidden', height: 525 }}>
              <Img
                src={staticFile(dark ? 'captures/desktop-hero-dark.png' : 'captures/desktop-hero-light.png')}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transform: `scale(${desktopScale})`,
                  transformOrigin: 'top center',
                }}
              />
            </div>
          </BrowserWindow>

          {/* Overlapping Sleek Mobile Phone Mockup */}
          <div
            style={{
              position: 'absolute',
              right: -12,
              top: 320,
              width: 344,
              height: 675,
              borderRadius: 46,
              padding: 11,
              backgroundColor: dark ? '#1D2230' : '#141517',
              boxShadow: dark
                ? '0 40px 84px rgba(0,0,0,0.9), 0 0 0 1.5px rgba(255,255,255,0.18)'
                : '0 36px 76px rgba(15,23,42,0.34), 0 0 0 1.5px rgba(255,255,255,0.2)',
              opacity: phoneEnter,
              transform: `translateY(${(1 - phoneEnter) * 90}px)`,
            }}
          >
            {/* Dynamic Island Notch */}
            <div
              style={{
                position: 'absolute',
                top: 20,
                left: '50%',
                transform: 'translateX(-50%)',
                width: 86,
                height: 22,
                borderRadius: 999,
                backgroundColor: '#0A0C11',
                zIndex: 10,
              }}
            />
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: 36,
                overflow: 'hidden',
                backgroundColor: dark ? COLORS.dark.canvas : COLORS.light.canvas,
              }}
            >
              <Img
                src={staticFile(dark ? 'captures/mobile-scroll-dark.png' : 'captures/mobile-scroll-light.png')}
                style={{
                  width: '100%',
                  height: 'auto',
                  display: 'block',
                  transform: `translateY(${mobileScrollY}px)`,
                }}
              />
            </div>
          </div>

          {/* Bottom-Left Floating Feature Specs Card */}
          <div
            style={{
              marginTop: 42,
              width: 540,
              padding: '26px 28px',
              borderRadius: 24,
              backgroundColor: dark ? COLORS.dark.surface : '#FFFFFF',
              border: `1.5px solid ${dark ? COLORS.dark.border : COLORS.light.border}`,
              boxShadow: dark
                ? '0 22px 48px rgba(0,0,0,0.65)'
                : '0 20px 44px -12px rgba(15,23,42,0.14)',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              opacity: phoneEnter,
              transform: `translateY(${(1 - phoneEnter) * 30}px)`,
            }}
          >
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: dark ? COLORS.emeraldGlow : COLORS.emerald,
                letterSpacing: '0.06em',
              }}
            >
              ARCHITECTURE HIGHLIGHTS
            </div>
            {[
              'Layered CSS Tokens & 60fps Scroll Motion',
              'Interactive Case Study Modal + Full Zoom',
              'Grid & Single-Row Index Switcher',
            ].map((item) => (
              <div
                key={item}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  fontFamily: FONTS.sans,
                  fontSize: 22,
                  fontWeight: 600,
                  color: ink,
                }}
              >
                <span style={{ color: COLORS.emeraldBright, fontWeight: 900 }}>▹</span>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Scene2LiveSite: React.FC = () => {
  const frame = useCurrentFrame(); // 0..390 (global 270..660)
  const { fps } = useVideoConfig();

  // Diagonal Light -> Dark wipe at local frame 210 (global frame 480 = 0:08.0!)
  const wipe = spring({ frame: frame - 210, fps, config: { damping: 22, stiffness: 85 } });
  const wipeP = interpolate(wipe, [0, 1], [-10, 210]);
  const clipPoly = `polygon(0% 0%, ${wipeP}% 0%, ${wipeP - 70}% 100%, 0% 100%)`;

  // Keycap toast appears at 178, presses down at 206..218, exits at 268
  const keyIn = spring({ frame: frame - 178, fps, config: { damping: 14, stiffness: 190 } });
  const keyOut = interpolate(frame, [264, 286], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const isPressed = frame >= 206 && frame <= 220;

  // Animated studio cursor gliding across Desktop preview
  const cursorX = interpolate(frame, [25, 85, 145, 200], [180, 610, 740, 820], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const cursorY = interpolate(frame, [25, 85, 145, 200], [720, 625, 625, 495], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const click1 = interpolate(frame, [85, 108], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const click2 = interpolate(frame, [145, 168], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorOpacity =
    interpolate(frame, [15, 30], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [195, 215], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const exitFade = interpolate(frame, [372, 390], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: exitFade }}>
      {/* Base Warm Light Layer */}
      <ShowcaseLayer dark={false} frame={frame} fps={fps} />

      {/* Diagonal Wipe Obsidian Dark Layer */}
      {frame >= 208 && (
        <AbsoluteFill style={{ clipPath: clipPoly }}>
          <ShowcaseLayer dark={true} frame={frame} fps={fps} />
        </AbsoluteFill>
      )}

      {/* Animated Cursor */}
      <AnimatedCursor
        x={cursorX}
        y={cursorY}
        clickProgress={frame < 130 ? click1 : click2}
        opacity={cursorOpacity}
      />

      {/* Tactile 'T' Keycap Dark Mode Indicator */}
      {frame >= 176 && frame <= 290 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 245,
            transform: `translateX(-50%) translateY(${(1 - keyIn) * 40}px) scale(${0.92 + keyIn * 0.08})`,
            opacity: keyIn * keyOut,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 18,
            padding: '16px 28px',
            borderRadius: 22,
            backgroundColor: 'rgba(18, 22, 32, 0.94)',
            border: '1.5px solid rgba(52, 211, 153, 0.45)',
            boxShadow: '0 24px 56px rgba(0, 0, 0, 0.55)',
            zIndex: 60,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundColor: isPressed ? COLORS.emeraldBright : '#252B3B',
              border: '2px solid rgba(255,255,255,0.22)',
              boxShadow: isPressed ? 'inset 0 2px 6px rgba(0,0,0,0.4)' : '0 6px 0 #0B0E14',
              transform: isPressed ? 'translateY(5px)' : 'translateY(0px)',
              display: 'grid',
              placeItems: 'center',
              fontFamily: FONTS.mono,
              fontSize: 28,
              fontWeight: 800,
              color: '#FFFFFF',
            }}
          >
            T
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontFamily: FONTS.sans, fontSize: 24, fontWeight: 800, color: '#FFFFFF' }}>
              Instant Dark Mode
            </span>
            <span style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.emeraldGlow }}>
              Press T anytime · Light &amp; Dark Tokens
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

