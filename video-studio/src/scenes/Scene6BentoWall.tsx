import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { ALL_WALL_PROJECTS, STACK_ITEMS } from '../data/portfolio';
import { PillBadge } from '../components/Primitives';
import { COLORS, FONTS, SAFE_PADDING } from '../theme';

export const Scene6BentoWall: React.FC = () => {
  const frame = useCurrentFrame(); // 0..330 (global 1920..2250)
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 16, stiffness: 130 } });
  const centerSpring = spring({ frame: frame - 14, fps, config: { damping: 14, stiffness: 150 } });
  const exitFade = interpolate(frame, [312, 330], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  const col1 = [...ALL_WALL_PROJECTS.slice(0, 6), ...ALL_WALL_PROJECTS.slice(0, 6)];
  const col2 = [
    ...ALL_WALL_PROJECTS.slice(6, 11),
    ALL_WALL_PROJECTS[0],
    ...ALL_WALL_PROJECTS.slice(6, 11),
    ALL_WALL_PROJECTS[0],
  ];
  const col3 = [...ALL_WALL_PROJECTS.slice(11, 17), ...ALL_WALL_PROJECTS.slice(11, 17)];

  const scrollUp = interpolate(frame, [0, 330], [0, -680]);
  const scrollDown = interpolate(frame, [0, 330], [-640, 40]);
  const wallScale = interpolate(frame, [0, 330], [1.06, 1.0]);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0A0C11', opacity: exitFade, overflow: 'hidden' }}>
      {/* Tilted 3-Column 17-Project Kinetic Wall */}
      <AbsoluteFill
        style={{
          opacity: enter * 0.72,
          transform: `perspective(1300px) rotateX(10deg) rotateZ(-5deg) scale(${wallScale})`,
          transformOrigin: 'center center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '-160px -120px',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gap: 24,
          }}
        >
          {[
            { items: col1, y: scrollUp },
            { items: col2, y: scrollDown },
            { items: col3, y: scrollUp * 1.12 },
          ].map((col, ci) => (
            <div
              key={ci}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
                transform: `translateY(${col.y}px)`,
              }}
            >
              {col.items.map((proj, idx) => (
                <div
                  key={`${proj.id}-${idx}`}
                  style={{
                    borderRadius: 20,
                    overflow: 'hidden',
                    backgroundColor: '#141925',
                    border: '1.5px solid rgba(255,255,255,0.14)',
                    boxShadow: '0 18px 36px rgba(0,0,0,0.65)',
                  }}
                >
                  <div style={{ height: 225, overflow: 'hidden', backgroundColor: '#0E121C' }}>
                    <Img
                      src={staticFile(proj.img)}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: proj.portrait ? 'contain' : 'cover',
                        objectPosition: 'top center',
                      }}
                    />
                  </div>
                  <div
                    style={{
                      padding: '12px 16px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                    }}
                  >
                    <span style={{ fontFamily: FONTS.sans, fontSize: 19, fontWeight: 800, color: '#F4F6FA' }}>
                      {proj.name}
                    </span>
                    <span style={{ fontFamily: FONTS.mono, fontSize: 14, color: COLORS.emeraldGlow }}>
                      {proj.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </AbsoluteFill>

      {/* Studio Radial Vignette for Crystal-Clear Foreground Readability */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse 88% 58% at 50% 48%, rgba(10, 12, 17, 0.88) 0%, rgba(10, 12, 17, 0.56) 62%, rgba(10, 12, 17, 0.92) 100%)',
        }}
      />

      {/* Centered Tactile Glass Spotlight Card */}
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
            padding: '54px 44px',
            borderRadius: 36,
            backgroundColor: 'rgba(18, 22, 32, 0.88)',
            border: '1.5px solid rgba(52, 211, 153, 0.36)',
            boxShadow: '0 40px 100px rgba(0, 0, 0, 0.85), inset 0 1px 0 rgba(255, 255, 255, 0.14)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            gap: 28,
            opacity: centerSpring,
            transform: `scale(${0.9 + centerSpring * 0.1}) translateY(${(1 - centerSpring) * 40}px)`,
          }}
        >
          <PillBadge tone="dark" dot>
            FULL PORTFOLIO ECOSYSTEM
          </PillBadge>

          <div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 134,
                fontWeight: 900,
                lineHeight: 0.95,
                letterSpacing: '-0.05em',
                color: COLORS.emeraldGlow,
              }}
            >
              17
            </div>
            <div
              style={{
                fontFamily: FONTS.sans,
                fontSize: 44,
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: '#FFFFFF',
                marginTop: 10,
              }}
            >
              Shipped Projects &amp; Systems
            </div>
          </div>

          {/* Tech Stack Pill Cloud */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: 12,
              marginTop: 6,
            }}
          >
            {STACK_ITEMS.map((item, idx) => {
              const s = spring({ frame: frame - 26 - idx * 3, fps, config: { damping: 14, stiffness: 180 } });
              return (
                <span
                  key={item}
                  style={{
                    padding: '10px 20px',
                    borderRadius: 12,
                    backgroundColor: 'rgba(255, 255, 255, 0.08)',
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    fontFamily: FONTS.mono,
                    fontSize: 20,
                    fontWeight: 700,
                    color: '#F1F5F9',
                    opacity: s,
                    transform: `translateY(${(1 - s) * 16}px)`,
                  }}
                >
                  {item}
                </span>
              );
            })}
          </div>

          {/* Career Proof Bar */}
          <div
            style={{
              marginTop: 12,
              paddingTop: 24,
              borderTop: '1px solid rgba(255,255,255,0.12)',
              width: '100%',
              display: 'flex',
              justifyContent: 'space-around',
              fontFamily: FONTS.mono,
              fontSize: 18,
              fontWeight: 700,
              color: COLORS.dark.inkSecondary,
            }}
          >
            <span>HALTECH</span>
            <span style={{ color: COLORS.emeraldGlow }}>·</span>
            <span>PT ELECOMP</span>
            <span style={{ color: COLORS.emeraldGlow }}>·</span>
            <span>TELKOM UNIV</span>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

