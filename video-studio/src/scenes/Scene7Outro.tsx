import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { PillBadge, StudioBackdrop } from '../components/Primitives';
import { COLORS, FONTS, SAFE_PADDING } from '../theme';

export const Scene7Outro: React.FC = () => {
  const frame = useCurrentFrame(); // 0..270 (global 2250..2520)
  const { fps } = useVideoConfig();

  const cardIn = spring({ frame, fps, config: { damping: 14, stiffness: 130 } });
  const ctaIn = spring({ frame: frame - 26, fps, config: { damping: 13, stiffness: 170 } });
  const metaIn = spring({ frame: frame - 42, fps, config: { damping: 16, stiffness: 150 } });

  // Gentle breathing sheen on CTA button
  const sheenX = interpolate(frame, [55, 145], [-140, 240], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pulse = 1 + Math.sin(frame * 0.14) * 0.16;

  return (
    <AbsoluteFill>
      <StudioBackdrop mode="light" driftY={frame * 0.15} />

      <AbsoluteFill
        style={{
          padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            padding: '72px 48px',
            borderRadius: 42,
            backgroundColor: '#FFFFFF',
            border: `1.5px solid ${COLORS.light.border}`,
            boxShadow:
              'inset 0 1px 0 rgba(255,255,255,0.95), 0 38px 90px -18px rgba(15, 23, 42, 0.2)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 30,
            opacity: cardIn,
            transform: `translateY(${(1 - cardIn) * 48}px) scale(${0.94 + cardIn * 0.06})`,
          }}
        >
          {/* Portrait Avatar with Tactile Gradient Ring */}
          <div
            style={{
              width: 204,
              height: 204,
              borderRadius: 50,
              padding: 6,
              background: `linear-gradient(135deg, ${COLORS.emeraldBright}, ${COLORS.skyBright}, ${COLORS.goldBright})`,
              boxShadow: '0 24px 52px -10px rgba(5, 150, 105, 0.44)',
            }}
          >
            <Img
              src={staticFile('assets/me.jpg')}
              style={{ width: '100%', height: '100%', borderRadius: 44, objectFit: 'cover' }}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 72,
                fontWeight: 900,
                lineHeight: 1.04,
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
                fontFamily: FONTS.mono,
                fontSize: 23,
                fontWeight: 700,
                color: COLORS.light.inkMuted,
              }}
            >
              @Doni354 · Full-Stack &amp; IoT Engineer
            </div>
          </div>

          {/* Open to Work Live Pill */}
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 12 }}>
            <PillBadge tone="emerald">
              <span
                style={{
                  width: 11,
                  height: 11,
                  borderRadius: '50%',
                  backgroundColor: COLORS.emeraldBright,
                  boxShadow: '0 0 12px #10B981',
                  transform: `scale(${pulse})`,
                }}
              />
              OPEN TO WORK &amp; COLLABORATIONS
            </PillBadge>
          </div>

          {/* Tactile Embossed Emerald URL CTA Pill */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, marginTop: 6 }}>
            <div
              style={{
                position: 'relative',
                overflow: 'hidden',
                padding: '26px 52px',
                borderRadius: 26,
                background: 'linear-gradient(180deg, #10B981 0%, #059669 100%)',
                border: '1.5px solid #047857',
                boxShadow:
                  'inset 0 1.5px 0 rgba(255,255,255,0.4), 0 18px 42px -6px rgba(5, 150, 105, 0.5)',
                opacity: ctaIn,
                transform: `scale(${0.9 + ctaIn * 0.1})`,
              }}
            >
              {/* Specular Sweep Highlight */}
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: `${sheenX}%`,
                  width: 96,
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent)',
                  transform: 'skewX(-24deg)',
                }}
              />
              <span
                style={{
                  position: 'relative',
                  fontFamily: FONTS.mono,
                  fontSize: 38,
                  fontWeight: 800,
                  color: '#FFFFFF',
                  letterSpacing: '-0.01em',
                }}
              >
                doni354.vercel.app ↗
              </span>
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 20,
                fontWeight: 600,
                color: COLORS.light.inkSecondary,
                opacity: metaIn,
              }}
            >
              Explore all 17 live builds, case studies &amp; CV
            </div>
          </div>

          {/* Footer Proof Handles */}
          <div
            style={{
              marginTop: 12,
              paddingTop: 24,
              borderTop: `1px solid ${COLORS.light.border}`,
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.light.inkSecondary,
              opacity: metaIn,
              transform: `translateY(${(1 - metaIn) * 14}px)`,
            }}
          >
            <span>github.com/Doni354</span>
            <span style={{ color: COLORS.gold }}>★ FIKSI '24 Gold</span>
            <span>Surabaya, ID</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

