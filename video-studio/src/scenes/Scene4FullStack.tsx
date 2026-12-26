import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { BrowserWindow, PillBadge, StudioBackdrop } from '../components/Primitives';
import { COLORS, FONTS, SAFE_PADDING } from '../theme';

export const Scene4FullStack: React.FC = () => {
  const frame = useCurrentFrame(); // 0..480 (global 1110..1590)
  const { fps } = useVideoConfig();

  const exitFade = interpolate(frame, [462, 480], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Part A: 0..150 -> Vorce
  const inA = spring({ frame, fps, config: { damping: 16, stiffness: 140 } });
  const outA = interpolate(frame, [136, 150], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Part B: 150..330 -> Noury Tall Portrait Case Study Vertical Pan!
  const fb = frame - 150;
  const inB = spring({ frame: fb, fps, config: { damping: 16, stiffness: 135 } });
  const outB = interpolate(fb, [166, 180], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const nouryPan = interpolate(fb, [14, 165], [0, -51], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Part C: 330..480 -> INFRIA + Kasir.IDon + Animated Impact Counters
  const fc = frame - 330;
  const inC = spring({ frame: fc, fps, config: { damping: 15, stiffness: 140 } });
  const card2C = spring({ frame: fc - 14, fps, config: { damping: 15, stiffness: 140 } });
  const countProgress = interpolate(fc, [16, 75], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const permitsCount = Math.round(countProgress * 1000);
  const sitesCount = Math.round(countProgress * 25);
  const projectsCount = Math.round(countProgress * 17);

  return (
    <AbsoluteFill style={{ opacity: exitFade }}>
      <StudioBackdrop mode="light" driftY={frame * 0.25} />

      {/* PART A: VORCE PRODUCTION BACKEND */}
      {frame < 154 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: inA * outA,
            transform: `translateY(${(1 - inA) * 40}px)`,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 16 }}>
            <PillBadge tone="sky">02 / PRODUCTION BACKEND · HALTECH</PillBadge>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 68,
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
                color: COLORS.light.ink,
              }}
            >
              Vorce <span style={{ color: COLORS.sky }}>Task &amp; Ops API</span>
            </div>
            <div style={{ fontFamily: FONTS.sans, fontSize: 27, color: COLORS.light.inkSecondary, lineHeight: 1.45 }}>
              Multi-tenant Firestore architecture &amp; RESTful task lifecycle endpoints powering live
              web and Android apps.
            </div>
          </div>

          <BrowserWindow
            url="vorce.id"
            style={{
              transform: `scale(${interpolate(frame, [0, 150], [0.98, 1.03])})`,
            }}
          >
            <Img
              src={staticFile('assets/vorce.png')}
              style={{ width: '100%', height: 740, objectFit: 'cover', objectPosition: 'center' }}
            />
          </BrowserWindow>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {['Node.js', 'Cloud Firestore', 'RESTful API', 'Cloud Functions', 'Multi-Tenant Auth'].map((tag) => (
              <span
                key={tag}
                style={{
                  padding: '10px 18px',
                  borderRadius: 12,
                  backgroundColor: COLORS.skySoft,
                  border: '1px solid rgba(2,132,199,0.28)',
                  fontFamily: FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: COLORS.sky,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </AbsoluteFill>
      )}

      {/* PART B: NOURY VERTICAL CASE STUDY ZOOM PAN */}
      {frame >= 146 && frame < 334 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            opacity: inB * outB,
            transform: `translateY(${(1 - inB) * 45}px)`,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 12 }}>
            <PillBadge tone="emerald" dot>
              CASE STUDY ZOOM · LIVE COMMERCE APP
            </PillBadge>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 64,
                fontWeight: 900,
                lineHeight: 1.06,
                letterSpacing: '-0.04em',
                color: COLORS.light.ink,
              }}
            >
              Noury <span style={{ color: COLORS.emerald }}>POS &amp; Pre-Order</span>
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 20, fontWeight: 600, color: COLORS.light.inkSecondary }}>
              Next.js · Firebase · Cloudinary · Storefront + Booth POS + Audit
            </div>
          </div>

          {/* Full-Height Vertical Pan Viewport */}
          <div
            style={{
              flex: 1,
              borderRadius: 28,
              overflow: 'hidden',
              backgroundColor: '#FFFFFF',
              border: `2px solid ${COLORS.emeraldBorder}`,
              boxShadow: '0 30px 72px -18px rgba(5, 150, 105, 0.25)',
              position: 'relative',
            }}
          >
            <Img
              src={staticFile('assets/noury.png')}
              style={{
                width: '100%',
                height: 'auto',
                display: 'block',
                transform: `translateY(${nouryPan}%)`,
              }}
            />
            <div
              style={{
                position: 'absolute',
                right: 18,
                bottom: 18,
                padding: '9px 18px',
                borderRadius: 999,
                backgroundColor: 'rgba(10, 12, 17, 0.86)',
                border: '1px solid rgba(52, 211, 153, 0.35)',
                color: COLORS.emeraldGlow,
                fontFamily: FONTS.mono,
                fontSize: 16,
                fontWeight: 700,
                boxShadow: '0 8px 24px rgba(0, 0, 0, 0.28)',
              }}
            >
              SCROLLING FULL BOARD ↓
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* PART C: INFRIA + KASIR.IDON + LIVE METRIC COUNTERS */}
      {frame >= 326 && (
        <AbsoluteFill
          style={{
            padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 26,
            opacity: inC,
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 12,
              transform: `translateY(${(1 - inC) * 32}px)`,
            }}
          >
            <PillBadge tone="indigo">AI INFRASTRUCTURE &amp; FULL-STACK</PillBadge>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 64,
                fontWeight: 900,
                lineHeight: 1.06,
                letterSpacing: '-0.035em',
                color: COLORS.light.ink,
              }}
            >
              Built for <span style={{ color: COLORS.indigo }}>Real Scale</span>
            </div>
          </div>

          {/* Card 1: INFRIA */}
          <div
            style={{
              borderRadius: 24,
              overflow: 'hidden',
              backgroundColor: '#FFFFFF',
              border: '1.5px solid rgba(79,70,229,0.28)',
              boxShadow: '0 20px 44px -12px rgba(79,70,229,0.16)',
              display: 'flex',
              flexDirection: 'column',
              transform: `translateY(${(1 - inC) * 40}px)`,
            }}
          >
            <Img
              src={staticFile('assets/infria.png')}
              style={{ width: '100%', height: 455, objectFit: 'cover', objectPosition: 'top center' }}
            />
            <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: COLORS.light.ink }}>
                  INFRIA — AI Gateway &amp; RAG
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: COLORS.indigo, fontWeight: 600 }}>
                  Next.js · Node.js · n8n · Flutter SDK
                </div>
              </div>
              <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: COLORS.indigo }}>
                ONGOING R&amp;D
              </span>
            </div>
          </div>

          {/* Card 2: Kasir.IDon */}
          <div
            style={{
              borderRadius: 24,
              overflow: 'hidden',
              backgroundColor: '#FFFFFF',
              border: `1.5px solid ${COLORS.goldBorder}`,
              boxShadow: '0 20px 44px -12px rgba(180,83,9,0.16)',
              display: 'flex',
              flexDirection: 'column',
              opacity: card2C,
              transform: `translateY(${(1 - card2C) * 44}px)`,
            }}
          >
            <Img
              src={staticFile('assets/KasirIDon.jpg')}
              style={{ width: '100%', height: 415, objectFit: 'cover', objectPosition: 'top center' }}
            />
            <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 28, fontWeight: 800, color: COLORS.light.ink }}>
                  Kasir.IDon — Laravel POS
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 17, color: COLORS.gold, fontWeight: 600 }}>
                  Laravel · MySQL · Chart.js · Receipts
                </div>
              </div>
              <span style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: COLORS.gold }}>
                UKK DISTINCTION
              </span>
            </div>
          </div>

          {/* Impact Metric Counter Strip */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            {[
              { val: `${permitsCount.toLocaleString()}+`, label: 'SmartSchool Permits', sub: 'Production Rollout', color: COLORS.emerald },
              { val: `${sitesCount}+`, label: 'PT Elecomp Sites', sub: 'Client Delivery', color: COLORS.sky },
              { val: `${projectsCount}`, label: 'Shipped Builds', sub: 'Web + IoT Stack', color: COLORS.indigo },
            ].map((m) => (
              <div
                key={m.label}
                style={{
                  padding: '22px 20px',
                  borderRadius: 22,
                  backgroundColor: '#FFFFFF',
                  border: `1.5px solid ${COLORS.light.border}`,
                  borderTop: `4px solid ${m.color}`,
                  boxShadow: '0 16px 34px -12px rgba(15,23,42,0.12)',
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 42,
                    fontWeight: 900,
                    color: m.color,
                    fontVariantNumeric: 'tabular-nums',
                    lineHeight: 1.05,
                  }}
                >
                  {m.val}
                </div>
                <div style={{ fontFamily: FONTS.sans, fontSize: 18, fontWeight: 800, color: COLORS.light.ink, marginTop: 8 }}>
                  {m.label}
                </div>
                <div style={{ fontFamily: FONTS.mono, fontSize: 14, fontWeight: 600, color: COLORS.light.inkMuted, marginTop: 3 }}>
                  {m.sub}
                </div>
              </div>
            ))}
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

