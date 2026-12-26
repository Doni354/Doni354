import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { AnimatedCursor, PillBadge, StudioBackdrop } from '../components/Primitives';
import { COLORS, FONTS, SAFE_PADDING } from '../theme';

export const Scene3VeLinkedGold: React.FC = () => {
  const frame = useCurrentFrame(); // 0..450 (global 660..1110)
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: { damping: 14, stiffness: 140 } });
  const podiumIn = spring({ frame: frame - 16, fps, config: { damping: 15, stiffness: 120 } });
  const stageIn = spring({ frame: frame - 32, fps, config: { damping: 15, stiffness: 115 } });

  // Switch VeLinked Case Study tab at local frame 225 (global 885)
  const tabSwitch = spring({ frame: frame - 225, fps, config: { damping: 18, stiffness: 140 } });
  const showSecond = frame >= 225;

  // Animated cursor clicks Tab 02 right at local frame 225
  const cursorX = interpolate(frame, [175, 222], [290, 455], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorY = interpolate(frame, [175, 222], [1160, 902], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const cursorOp =
    interpolate(frame, [170, 185], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) *
    interpolate(frame, [245, 265], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const clickProg = interpolate(frame, [222, 245], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const podiumZoom = interpolate(frame, [0, 450], [1.0, 1.07]);
  const exitFade = interpolate(frame, [432, 450], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: exitFade }}>
      <StudioBackdrop mode="gold" driftY={frame * 0.2} />

      <AbsoluteFill
        style={{
          padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {/* Gold Recognition Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 14,
            opacity: headerIn,
            transform: `translateY(${(1 - headerIn) * 32}px)`,
          }}
        >
          <PillBadge tone="gold">★ NATIONAL GOLD MEDAL · FIKSI 2024</PillBadge>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 70,
              fontWeight: 900,
              lineHeight: 1.04,
              letterSpacing: '-0.04em',
              color: COLORS.light.ink,
            }}
          >
            VeLinked <span style={{ color: COLORS.gold }}>IoT Fleet</span>
          </div>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 25,
              fontWeight: 600,
              color: COLORS.light.inkSecondary,
            }}
          >
            Digital Technology Champion · Puspresnas Kemendikbud RI
          </div>
        </div>

        {/* Podium Photo Card */}
        <div
          style={{
            borderRadius: 26,
            overflow: 'hidden',
            border: `2px solid ${COLORS.goldBorder}`,
            boxShadow: '0 24px 56px -14px rgba(180, 83, 9, 0.25)',
            position: 'relative',
            height: 465,
            opacity: podiumIn,
            transform: `translateY(${(1 - podiumIn) * 44}px)`,
          }}
        >
          <Img
            src={staticFile('assets/fiksi2024.png')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 22%',
              transform: `scale(${podiumZoom})`,
            }}
          />
          <div
            style={{
              position: 'absolute',
              insetInline: 0,
              bottom: 0,
              padding: '28px 24px 18px',
              background: 'linear-gradient(180deg, transparent 0%, rgba(15, 23, 42, 0.86) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span style={{ fontFamily: FONTS.sans, fontSize: 22, fontWeight: 800, color: '#FFFFFF' }}>
              VeLinked Team · SMKN 1 Boyolangu
            </span>
            <span
              style={{
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: '#FBBF24',
              }}
            >
              GOLD MEDAL
            </span>
          </div>
        </div>

        {/* Interactive Case Study 2-View Stage */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            padding: 22,
            borderRadius: 28,
            backgroundColor: '#FFFFFF',
            border: `1.5px solid ${COLORS.light.border}`,
            boxShadow: '0 28px 64px -16px rgba(15, 23, 42, 0.16)',
            opacity: stageIn,
            transform: `translateY(${(1 - stageIn) * 56}px)`,
          }}
        >
          {/* Gallery Tab Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { label: '01 · Live Track GPS', active: !showSecond },
                { label: '02 · Fleet Dashboard', active: showSecond },
              ].map((t) => (
                <div
                  key={t.label}
                  style={{
                    padding: '10px 18px',
                    borderRadius: 12,
                    fontFamily: FONTS.mono,
                    fontSize: 18,
                    fontWeight: 700,
                    backgroundColor: t.active ? COLORS.emerald : COLORS.light.recessed,
                    color: t.active ? '#FFFFFF' : COLORS.light.inkSecondary,
                  }}
                >
                  {t.label}
                </div>
              ))}
            </div>
            <span style={{ fontFamily: FONTS.mono, fontSize: 17, fontWeight: 700, color: COLORS.emerald }}>
              CASE STUDY
            </span>
          </div>

          {/* Sliding 2-View Screenshot Viewport (Exact 16:9 Widescreen Fit) */}
          <div
            style={{
              height: 500,
              position: 'relative',
              borderRadius: 18,
              overflow: 'hidden',
              backgroundColor: '#F8FAFC',
              border: `1px solid ${COLORS.light.border}`,
            }}
          >
            <div
              style={{
                display: 'flex',
                width: '200%',
                height: '100%',
                transform: `translateX(${-tabSwitch * 50}%)`,
              }}
            >
              <div style={{ width: '50%', height: '100%', backgroundColor: '#F8FAFC' }}>
                <Img
                  src={staticFile('assets/VeLinked.png')}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }}
                />
              </div>
              <div style={{ width: '50%', height: '100%', backgroundColor: '#F8FAFC' }}>
                <Img
                  src={staticFile('assets/VeLinkedB.png')}
                  style={{ width: '100%', height: '100%', objectFit: 'contain', objectPosition: 'center' }}
                />
              </div>
            </div>
          </div>

          {/* Live Telemetry Chips + Achievement Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              {['ESP32 Telemetry', 'Firebase Realtime DB', 'Cloud Firestore', 'WebSockets'].map((chip) => (
                <span
                  key={chip}
                  style={{
                    padding: '8px 15px',
                    borderRadius: 10,
                    backgroundColor: COLORS.emeraldSoft,
                    border: `1px solid ${COLORS.emeraldBorder}`,
                    fontFamily: FONTS.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    color: COLORS.emerald,
                  }}
                >
                  {chip}
                </span>
              ))}
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: 12,
                borderTop: `1px solid ${COLORS.light.border}`,
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                color: COLORS.light.inkSecondary,
              }}
            >
              <span>REAL-TIME VEHICLE TRACKING</span>
              <span style={{ color: COLORS.gold }}>★ 1ST PLACE NATIONAL · 2024</span>
            </div>
          </div>
        </div>
      </AbsoluteFill>

      <AnimatedCursor x={cursorX} y={cursorY} clickProgress={clickProg} opacity={cursorOp} />
    </AbsoluteFill>
  );
};

