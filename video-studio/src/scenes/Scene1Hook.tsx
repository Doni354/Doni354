import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrowserWindow, PillBadge, StudioBackdrop } from '../components/Primitives';
import { COLORS, FONTS, SAFE_PADDING } from '../theme';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0-115): Kinetic Hook Text
  const line1 = spring({ frame: frame - 4, fps, config: { damping: 16, stiffness: 160 } });
  const line2 = spring({ frame: frame - 18, fps, config: { damping: 16, stiffness: 160 } });
  const line3 = spring({ frame: frame - 32, fps, config: { damping: 15, stiffness: 170 } });
  const phase1Out = interpolate(frame, [96, 118], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const phase1Lift = interpolate(frame, [96, 118], [0, -70], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Phase 2 (120-270): Beat Drop -> Identity Lockup + Rising Live Portfolio Browser
  const p2 = frame - 120;
  const idSpring = spring({ frame: p2, fps, config: { damping: 14, stiffness: 150 } });
  const browserSpring = spring({ frame: p2 - 14, fps, config: { damping: 16, stiffness: 110 } });
  const badge1 = spring({ frame: p2 - 28, fps, config: { damping: 14, stiffness: 180 } });
  const badge2 = spring({ frame: p2 - 44, fps, config: { damping: 14, stiffness: 180 } });

  const driftY = interpolate(frame, [0, 270], [0, 36]);
  const exitFade = interpolate(frame, [252, 270], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: exitFade }}>
      <StudioBackdrop mode="light" driftY={driftY} />

      {/* Phase 1: Kinetic Hook */}
      {frame < 124 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
            justifyContent: 'center',
            alignItems: 'flex-start',
            opacity: phase1Out,
            transform: `translateY(${phase1Lift}px)`,
          }}
        >
          <div style={{ marginBottom: 34, opacity: line1, transform: `translateY(${(1 - line1) * 24}px)` }}>
            <PillBadge tone="emerald" dot>
              DONI354 · PORTFOLIO 2026
            </PillBadge>
          </div>

          <div style={{ overflow: 'hidden', paddingBottom: 8 }}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 96,
                fontWeight: 900,
                lineHeight: 1.03,
                letterSpacing: '-0.045em',
                color: COLORS.light.ink,
                transform: `translateY(${(1 - line1) * 110}px)`,
              }}
            >
              FROM SCHOOL
            </div>
          </div>

          <div style={{ overflow: 'hidden', paddingBottom: 8 }}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 96,
                fontWeight: 900,
                lineHeight: 1.03,
                letterSpacing: '-0.045em',
                color: COLORS.light.ink,
                transform: `translateY(${(1 - line2) * 110}px)`,
              }}
            >
              BUILDS TO
            </div>
          </div>

          <div style={{ overflow: 'hidden', paddingBottom: 14 }}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 102,
                fontWeight: 900,
                lineHeight: 1.03,
                letterSpacing: '-0.045em',
                color: COLORS.emerald,
                transform: `translateY(${(1 - line3) * 120}px)`,
              }}
            >
              REAL SYSTEMS.
            </div>
          </div>

          <div
            style={{
              marginTop: 28,
              fontFamily: FONTS.mono,
              fontSize: 24,
              fontWeight: 600,
              color: COLORS.light.inkSecondary,
              letterSpacing: '0.06em',
              opacity: line3,
              transform: `translateY(${(1 - line3) * 20}px)`,
            }}
          >
            FULL-STACK WEB · REAL-TIME IOT · CLOUD APIS
          </div>
        </AbsoluteFill>
      )}

      {/* Phase 2: Identity Hero + Live Portfolio Browser Preview */}
      {frame >= 116 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 38,
          }}
        >
          {/* Identity Block */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 24,
              opacity: idSpring,
              transform: `translateY(${(1 - idSpring) * 48}px) scale(${0.95 + idSpring * 0.05})`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
              <div
                style={{
                  width: 118,
                  height: 118,
                  borderRadius: 30,
                  padding: 4,
                  background: `linear-gradient(135deg, ${COLORS.emeraldBright}, ${COLORS.skyBright})`,
                  boxShadow: '0 14px 32px -8px rgba(5, 150, 105, 0.42)',
                }}
              >
                <Img
                  src={staticFile('assets/me.jpg')}
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: 26,
                    objectFit: 'cover',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ opacity: badge1, transform: `scale(${0.9 + badge1 * 0.1})`, transformOrigin: 'left' }}>
                  <PillBadge tone="gold">★ FIKSI '24 NATIONAL GOLD</PillBadge>
                </div>
                <div style={{ opacity: badge2, transform: `scale(${0.9 + badge2 * 0.1})`, transformOrigin: 'left' }}>
                  <PillBadge tone="emerald" dot>
                    TELKOM UNIV SURABAYA
                  </PillBadge>
                </div>
              </div>
            </div>

            <div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 84,
                  fontWeight: 900,
                  lineHeight: 1.02,
                  letterSpacing: '-0.04em',
                  color: COLORS.light.ink,
                }}
              >
                Aidil Fitrah
                <br />
                <span style={{ color: COLORS.emerald }}>Romadhoni</span>
              </div>
              <div
                style={{
                  marginTop: 16,
                  fontFamily: FONTS.sans,
                  fontSize: 31,
                  fontWeight: 700,
                  color: COLORS.light.inkSecondary,
                  letterSpacing: '-0.02em',
                }}
              >
                Full-Stack Web Developer &amp; IoT Systems Engineer
              </div>
            </div>

            {/* Compact Bento Proof Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr 1fr',
                gap: 14,
                opacity: badge2,
                transform: `translateY(${(1 - badge2) * 18}px)`,
              }}
            >
              {[
                { k: '17 BUILDS', v: 'Shipped Portfolio', accent: COLORS.emerald },
                { k: 'ESP32 + CLOUD', v: 'Live IoT Telemetry', accent: COLORS.sky },
                { k: 'FULL-STACK', v: 'Laravel · Go · Next', accent: COLORS.indigo },
              ].map((stat) => (
                <div
                  key={stat.k}
                  style={{
                    padding: '16px 18px',
                    borderRadius: 18,
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    border: `1.5px solid ${COLORS.light.border}`,
                    boxShadow: '0 10px 24px -10px rgba(15, 23, 42, 0.12)',
                  }}
                >
                  <div style={{ fontFamily: FONTS.mono, fontSize: 17, fontWeight: 800, color: stat.accent }}>
                    {stat.k}
                  </div>
                  <div
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 18,
                      fontWeight: 700,
                      color: COLORS.light.ink,
                      marginTop: 4,
                    }}
                  >
                    {stat.v}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Rising 3D Tilted Browser Preview of Live Site */}
          <div
            style={{
              perspective: 1400,
              opacity: browserSpring,
              transform: `translateY(${(1 - browserSpring) * 120}px)`,
            }}
          >
            <BrowserWindow
              url="doni354.vercel.app"
              style={{
                transform: `rotateX(${interpolate(p2, [0, 150], [10, 3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })}deg) rotateY(-3deg) scale(${interpolate(p2, [0, 150], [0.98, 1.03], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })})`,
              }}
            >
              <Img
                src={staticFile('captures/desktop-hero-light.png')}
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </BrowserWindow>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

