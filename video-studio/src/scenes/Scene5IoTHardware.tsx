import React from 'react';
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { PillBadge, StudioBackdrop } from '../components/Primitives';
import { COLORS, FONTS, SAFE_PADDING } from '../theme';

export const Scene5IoTHardware: React.FC = () => {
  const frame = useCurrentFrame(); // 0..330 (global 1590..1920)
  const { fps } = useVideoConfig();

  const headerIn = spring({ frame, fps, config: { damping: 15, stiffness: 140 } });
  const schematicIn = spring({ frame: frame - 14, fps, config: { damping: 15, stiffness: 120 } });
  const rfidIn = spring({ frame: frame - 32, fps, config: { damping: 15, stiffness: 120 } });

  // Glowing laser scanline sweeping cleanly over the PIR wiring schematic
  const scanPercent = interpolate(frame, [28, 220], [-8, 108], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // RFID scan triggers cleanly at local frame 200 (global frame 1790 -> synced with RFID beep!)
  const rfidScanned = frame >= 200;
  const rfidPop = spring({ frame: frame - 200, fps, config: { damping: 12, stiffness: 200 } });

  const exitFade = interpolate(frame, [312, 330], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ opacity: exitFade }}>
      <StudioBackdrop mode="dark" driftY={frame * 0.25} />

      <AbsoluteFill
        style={{
          padding: `${SAFE_PADDING.top}px ${SAFE_PADDING.right}px ${SAFE_PADDING.bottom}px ${SAFE_PADDING.left}px`,
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 14,
            opacity: headerIn,
            transform: `translateY(${(1 - headerIn) * 30}px)`,
          }}
        >
          <PillBadge tone="amber">03 / EMBEDDED &amp; HARDWARE</PillBadge>
          <div
            style={{
              fontFamily: FONTS.sans,
              fontSize: 68,
              fontWeight: 900,
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              color: COLORS.dark.ink,
            }}
          >
            Code Meets <span style={{ color: COLORS.emeraldGlow }}>Real Hardware</span>
          </div>
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 19,
              fontWeight: 600,
              color: COLORS.dark.inkSecondary,
              letterSpacing: '0.04em',
            }}
          >
            SYS-ID: ESP32 · RC522 RFID · PIR-LM2596-RLY12V
          </div>
        </div>

        {/* Upper Card: PIR Wiring Schematic + Live Laser Scanline */}
        <div
          style={{
            borderRadius: 26,
            overflow: 'hidden',
            backgroundColor: COLORS.dark.surface,
            border: '1.5px solid rgba(52, 211, 153, 0.32)',
            boxShadow: '0 28px 64px -16px rgba(0, 0, 0, 0.85)',
            opacity: schematicIn,
            transform: `translateY(${(1 - schematicIn) * 44}px)`,
          }}
        >
          <div style={{ position: 'relative', height: 530, overflow: 'hidden', backgroundColor: '#0A0F1A' }}>
            <Img
              src={staticFile('assets/piralarm.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                padding: 12,
                transform: `scale(${interpolate(frame, [0, 330], [1.0, 1.04])})`,
              }}
            />

            {/* Animated Circuit Scanline */}
            {frame >= 28 && frame <= 230 && (
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: `${scanPercent}%`,
                  height: 4,
                  background: `linear-gradient(90deg, transparent, ${COLORS.emeraldGlow}, ${COLORS.skyBright}, transparent)`,
                  boxShadow: `0 0 26px 8px rgba(52, 211, 153, 0.45)`,
                }}
              />
            )}
          </div>

          <div
            style={{
              padding: '18px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderTop: '1px solid rgba(255,255,255,0.09)',
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.sans, fontSize: 26, fontWeight: 800, color: '#FFFFFF' }}>
                IoT PIR Motion Alarm — BEM GTD 2026
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 16, color: COLORS.dark.inkSecondary, marginTop: 2 }}>
                Dual-Rail 12V/5V Power Isolation · HC-SR501 · 115dB Siren
              </div>
            </div>
            <span
              style={{
                padding: '6px 14px',
                borderRadius: 999,
                backgroundColor: COLORS.emeraldSoft,
                border: `1px solid ${COLORS.emeraldBorder}`,
                fontFamily: FONTS.mono,
                fontSize: 15,
                fontWeight: 700,
                color: COLORS.emeraldGlow,
              }}
            >
              SCHEMATIC
            </span>
          </div>
        </div>

        {/* Lower Split Card: Real RFID Hardware Unit + Live Cloud Log Terminal */}
        <div
          style={{
            flex: 1,
            borderRadius: 26,
            overflow: 'hidden',
            backgroundColor: COLORS.dark.surface,
            border: `1.5px solid ${rfidScanned ? 'rgba(52, 211, 153, 0.55)' : COLORS.dark.border}`,
            boxShadow: '0 26px 60px -16px rgba(0, 0, 0, 0.85)',
            display: 'grid',
            gridTemplateColumns: '340px 1fr',
            opacity: rfidIn,
            transform: `translateY(${(1 - rfidIn) * 50}px)`,
          }}
        >
          <div style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#0E121B' }}>
            <Img
              src={staticFile('assets/rfid.png')}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 35%',
              }}
            />
          </div>

          <div
            style={{
              padding: '28px 28px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: COLORS.amberBright }}>
                ESP32 + RC522 + WIFI CLOUD
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 32,
                  fontWeight: 900,
                  color: '#FFFFFF',
                  lineHeight: 1.15,
                  marginTop: 8,
                }}
              >
                IoT RFID Attendance Unit
              </div>
              <div
                style={{
                  fontFamily: FONTS.sans,
                  fontSize: 20,
                  color: COLORS.dark.inkSecondary,
                  lineHeight: 1.48,
                  marginTop: 10,
                }}
              >
                Contactless smartcard terminal logging real-time timestamps straight to Google Sheets.
              </div>

              {/* Hardware Telemetry Spec Grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 12,
                  marginTop: 22,
                }}
              >
                {[
                  { k: 'PROTOCOL', v: 'SPI 13.56MHz', c: COLORS.skyBright },
                  { k: 'SYNC LATENCY', v: '18ms Cloud API', c: COLORS.emeraldGlow },
                  { k: 'DISPLAY', v: '16×2 I2C LCD', c: COLORS.amberBright },
                  { k: 'STATUS', v: rfidScanned ? 'CARD VERIFIED' : 'SCANNING...', c: rfidScanned ? COLORS.emeraldGlow : COLORS.skyBright },
                ].map((spec) => (
                  <div
                    key={spec.k}
                    style={{
                      padding: '12px 14px',
                      borderRadius: 12,
                      backgroundColor: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.09)',
                    }}
                  >
                    <div style={{ fontFamily: FONTS.mono, fontSize: 12, fontWeight: 700, color: COLORS.dark.inkMuted }}>
                      {spec.k}
                    </div>
                    <div style={{ fontFamily: FONTS.mono, fontSize: 16, fontWeight: 700, color: spec.c, marginTop: 4 }}>
                      {spec.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Simulated Hardware Serial Telemetry */}
            <div
              style={{
                padding: '18px 20px',
                borderRadius: 16,
                backgroundColor: '#090C12',
                border: '1px solid rgba(255,255,255,0.1)',
                fontFamily: FONTS.mono,
                fontSize: 17,
                lineHeight: 1.65,
                display: 'flex',
                flexDirection: 'column',
                gap: 4,
              }}
            >
              <div style={{ color: '#64748B' }}>&gt; WiFi SSID connected (18ms)</div>
              <div style={{ color: COLORS.skyBright }}>&gt; RC522 scanner ready...</div>
              {rfidScanned && (
                <div
                  style={{
                    color: COLORS.emeraldGlow,
                    fontWeight: 700,
                    opacity: rfidPop,
                    transform: `translateY(${(1 - rfidPop) * 10}px)`,
                  }}
                >
                  ✓ UID 04:A8:3F → Sheets Logged
                </div>
              )}
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

