import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS } from "../theme";

interface WordItem {
  ar: string;
  latin: string;
  type: "FI'IL" | "ISIM" | "HARF";
  role: string;
  color: string;
  bg: string;
  border: string;
  revealFrame: number; // local frame within Scene 4 (74.0s = 0)
}

const WORDS: WordItem[] = [
  {
    ar: "ذَهَبَ",
    latin: "Dzahaba",
    type: "FI'IL",
    role: "Peristiwanya (telah pergi)",
    color: COLORS.fiil,
    bg: COLORS.fiilBg,
    border: COLORS.fiilBorder,
    revealFrame: 150, // 79.0s
  },
  {
    ar: "الطَّالِبُ",
    latin: "Ath-Thalibu",
    type: "ISIM",
    role: "Pelakunya (murid itu)",
    color: COLORS.isim,
    bg: COLORS.isimBg,
    border: COLORS.isimBorder,
    revealFrame: 240, // 82.0s
  },
  {
    ar: "إِلَى",
    latin: "Ila",
    type: "HARF",
    role: "Penghubung arah (ke)",
    color: COLORS.harf,
    bg: COLORS.harfBg,
    border: COLORS.harfBorder,
    revealFrame: 315, // 84.5s
  },
  {
    ar: "المَسْجِدِ",
    latin: "Al-Masjidi",
    type: "ISIM",
    role: "Tujuannya (dijarkan oleh إِلَى)",
    color: COLORS.isim,
    bg: COLORS.isimBg,
    border: COLORS.isimBorder,
    revealFrame: 396, // 87.2s
  },
];

export const ParseSentenceScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [500, 525], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Determine which word is currently highlighted
  let activeIdx = -1;
  WORDS.forEach((w, i) => {
    if (frame >= w.revealFrame) activeIdx = i;
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "160px 68px 300px",
        opacity: enter * exit,
        fontFamily: FONTS.sans,
        gap: 32,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 10,
        }}
      >
        <div
          style={{
            padding: "8px 24px",
            borderRadius: 999,
            backgroundColor: "rgba(229, 185, 92, 0.14)",
            border: `1px solid ${COLORS.border}`,
            color: COLORS.gold,
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: 1.6,
          }}
        >
          PRAKTIK BEDAH KALIMAT
        </div>
      </div>

      {/* Main RTL sentence card */}
      <div
        style={{
          width: "100%",
          padding: "40px 28px",
          borderRadius: 32,
          backgroundColor: "rgba(10, 27, 34, 0.94)",
          border: `1.5px solid ${COLORS.border}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
        }}
      >
        <div
          dir="rtl"
          lang="ar"
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          {WORDS.map((w, i) => {
            const revealed = frame >= w.revealFrame;
            const isCurrent = i === activeIdx;
            return (
              <div
                key={w.latin}
                style={{
                  fontFamily: FONTS.arabic,
                  fontSize: 70,
                  fontWeight: 700,
                  color: revealed ? w.color : COLORS.text,
                  backgroundColor: revealed ? w.bg : "transparent",
                  border: revealed
                    ? `2px solid ${isCurrent ? w.color : w.border}`
                    : "2px solid transparent",
                  borderRadius: 20,
                  padding: "6px 20px",
                  lineHeight: 1.5,
                  transform: `scale(${isCurrent ? 1.07 : 1})`,
                  boxShadow: isCurrent ? `0 0 24px ${w.color}40` : "none",
                }}
              >
                {w.ar}
              </div>
            );
          })}
        </div>

        <div
          style={{
            fontSize: 26,
            color: COLORS.textMuted,
            fontWeight: 500,
            textAlign: "center",
          }}
        >
          &ldquo;Murid itu telah pergi ke masjid.&rdquo;
        </div>
      </div>

      {/* Word-by-word analysis list */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 18,
          width: "100%",
        }}
      >
        {WORDS.map((w, i) => {
          const pop = spring({
            frame: Math.max(0, frame - w.revealFrame),
            fps,
            config: { damping: 14 },
          });
          const visible = frame >= w.revealFrame - 4;
          const isCurrent = i === activeIdx;

          return (
            <div
              key={w.latin}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "20px 30px",
                borderRadius: 22,
                backgroundColor: isCurrent ? w.bg : COLORS.bgCard,
                border: `1.5px solid ${visible ? (isCurrent ? w.color : w.border) : COLORS.borderSubtle}`,
                opacity: visible ? Math.max(0.25, pop) : 0.12,
                transform: `translateY(${visible ? interpolate(pop, [0, 1], [18, 0]) : 18}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <div
                  style={{
                    padding: "8px 18px",
                    borderRadius: 12,
                    backgroundColor: w.bg,
                    border: `1px solid ${w.border}`,
                    color: w.color,
                    fontSize: 21,
                    fontWeight: 800,
                    letterSpacing: 1.2,
                    minWidth: 96,
                    textAlign: "center",
                  }}
                >
                  {w.type}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                  <span style={{ fontSize: 28, fontWeight: 700, color: COLORS.text }}>
                    {w.latin}
                  </span>
                  <span style={{ fontSize: 23, color: COLORS.textMuted, fontWeight: 500 }}>
                    {w.role.split(/(إِلَى)/u).map((part, index) =>
                      part === "إِلَى" ? (
                        <bdi key={index} dir="rtl" lang="ar" style={{ fontFamily: FONTS.arabic, letterSpacing: "normal", lineHeight: 1.5 }}>{part}</bdi>
                      ) : part
                    )}
                  </span>
                </div>
              </div>

              <div
                dir="rtl"
                lang="ar"
                style={{
                  fontFamily: FONTS.arabic,
                  fontSize: 52,
                  fontWeight: 700,
                  color: w.color,
                  lineHeight: 1.5,
                }}
              >
                {w.ar}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
