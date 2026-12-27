import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS } from "../theme";

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Sub-beats within 0..480 frames (0s..16s)
  const isTitleBeat = frame >= 200; // ~6.7s "Nah, di situlah peran ilmu Nahwu"
  const isAgendaBeat = frame >= 300; // ~10.0s "Dalam 2 menit..."

  const introPop = spring({ frame, fps, config: { damping: 14 } });
  const titlePop = spring({
    frame: Math.max(0, frame - 200),
    fps,
    config: { damping: 13 },
  });
  const agendaPop = spring({
    frame: Math.max(0, frame - 300),
    fps,
    config: { damping: 14 },
  });

  // Harakat switcher during the first 6.7s
  const activeIdx = Math.min(2, Math.floor(frame / 62));
  const harakatExamples = [
    { word: "المُسْلِمُ", mark: "Dhammah (-u)", role: "Subjek (Pelaku)", color: COLORS.isim },
    { word: "المُسْلِمَ", mark: "Fathah (-a)", role: "Objek (Sasaran)", color: COLORS.fiil },
    { word: "المُسْلِمِ", mark: "Kasrah (-i)", role: "Jar (Kepunyaan/Arah)", color: COLORS.harf },
  ];

  // Smooth exit at end of scene
  const sceneExit = interpolate(frame, [455, 480], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "160px 72px 300px",
        opacity: sceneExit,
        fontFamily: FONTS.sans,
      }}
    >
      {!isTitleBeat && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 44,
            width: "100%",
            transform: `scale(${interpolate(introPop, [0, 1], [0.9, 1])})`,
            opacity: introPop,
          }}
        >
          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              backgroundColor: "rgba(251, 191, 36, 0.14)",
              border: `1px solid ${COLORS.fiilBorder}`,
              color: COLORS.goldBright,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: 1.5,
            }}
          >
            BEDA HARAKAT = BEDA ARTI?
          </div>

          <div
            style={{
              fontSize: 54,
              fontWeight: 800,
              color: COLORS.text,
              textAlign: "center",
              lineHeight: 1.2,
            }}
          >
            Satu kata, tiga fungsi berbeda
          </div>

          {/* 3 Harakat comparison cards */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 24,
              width: "100%",
            }}
          >
            {harakatExamples.map((item, idx) => {
              const isActive = idx === activeIdx;
              const appear = spring({
                frame: Math.max(0, frame - idx * 24),
                fps,
                config: { damping: 14 },
              });
              return (
                <div
                  key={item.mark}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "28px 40px",
                    borderRadius: 28,
                    backgroundColor: isActive
                      ? "rgba(18, 44, 52, 0.96)"
                      : COLORS.bgCard,
                    border: `2px solid ${isActive ? item.color : COLORS.borderSubtle}`,
                    boxShadow: isActive
                      ? `0 18px 48px rgba(0,0,0,0.45), 0 0 28px ${item.color}33`
                      : "none",
                    transform: `scale(${isActive ? 1.03 : 0.98}) translateY(${interpolate(
                      appear,
                      [0, 1],
                      [28, 0]
                    )}px)`,
                    opacity: appear,
                  }}
                >
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <span
                      style={{
                        fontSize: 28,
                        fontWeight: 700,
                        color: item.color,
                      }}
                    >
                      {item.mark}
                    </span>
                    <span
                      style={{
                        fontSize: 26,
                        color: COLORS.textMuted,
                        fontWeight: 500,
                      }}
                    >
                      {item.role}
                    </span>
                  </div>

                  <div
                    dir="rtl"
                    lang="ar"
                    style={{
                      fontFamily: FONTS.arabic,
                      fontSize: 82,
                      fontWeight: 700,
                      color: isActive ? item.color : COLORS.text,
                      lineHeight: 1.5,
                    }}
                  >
                    {item.word}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {isTitleBeat && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 36,
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
              transform: `scale(${interpolate(titlePop, [0, 1], [0.85, 1])})`,
              opacity: titlePop,
            }}
          >
            <div
              dir="rtl"
              lang="ar"
              style={{
                fontFamily: FONTS.arabic,
                fontSize: 120,
                fontWeight: 700,
                color: COLORS.gold,
                lineHeight: 1.5,
                textShadow: "0 12px 40px rgba(229, 185, 92, 0.3)",
              }}
            >
              عِلْمُ النَّحْوِ
            </div>
            <div
              style={{
                fontSize: 74,
                fontWeight: 800,
                color: COLORS.text,
                letterSpacing: -1,
              }}
            >
              Ilmu Nahwu
            </div>
            <div
              style={{
                width: 140,
                height: 5,
                borderRadius: 999,
                background: `linear-gradient(90deg, transparent, ${COLORS.gold}, transparent)`,
              }}
            />
          </div>

          {isAgendaBeat && (
            <div
              style={{
                marginTop: 24,
                width: "100%",
                padding: "40px 38px",
                borderRadius: 32,
                backgroundColor: COLORS.bgCard,
                border: `1.5px solid ${COLORS.border}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 28,
                transform: `translateY(${interpolate(agendaPop, [0, 1], [34, 0])}px)`,
                opacity: agendaPop,
              }}
            >
              <div
                style={{
                  padding: "8px 24px",
                  borderRadius: 999,
                  backgroundColor: "rgba(229, 185, 92, 0.16)",
                  color: COLORS.gold,
                  fontSize: 24,
                  fontWeight: 700,
                  letterSpacing: 1.6,
                }}
              >
                BEDAH DASAR • ± 2 MENIT
              </div>
              <div
                style={{
                  fontSize: 48,
                  fontWeight: 800,
                  color: COLORS.text,
                  textAlign: "center",
                  lineHeight: 1.25,
                }}
              >
                Kalam &amp; Tiga Jenis Kata
              </div>

              <div
                style={{
                  display: "flex",
                  gap: 20,
                  marginTop: 6,
                }}
              >
                {[
                  { ar: "اِسْمٌ", id: "Isim", color: COLORS.isim, bg: COLORS.isimBg, border: COLORS.isimBorder },
                  { ar: "فِعْلٌ", id: "Fi'il", color: COLORS.fiil, bg: COLORS.fiilBg, border: COLORS.fiilBorder },
                  { ar: "حَرْفٌ", id: "Harf", color: COLORS.harf, bg: COLORS.harfBg, border: COLORS.harfBorder },
                ].map((chip) => (
                  <div
                    key={chip.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 6,
                      padding: "16px 36px",
                      borderRadius: 22,
                      backgroundColor: chip.bg,
                      border: `1.5px solid ${chip.border}`,
                    }}
                  >
                    <span
                      dir="rtl"
                      lang="ar"
                      style={{
                        fontFamily: FONTS.arabic,
                        fontSize: 50,
                        fontWeight: 700,
                        color: chip.color,
                        lineHeight: 1.5,
                      }}
                    >
                      {chip.ar}
                    </span>
                    <span
                      style={{
                        fontSize: 24,
                        fontWeight: 700,
                        color: COLORS.text,
                      }}
                    >
                      {chip.id}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};
