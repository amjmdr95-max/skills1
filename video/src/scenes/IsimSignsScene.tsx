import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS } from "../theme";

export const IsimSignsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene local frames: 0..735 (49.5s..74.0s)
  // 0..135   (49.5s..54.0s): "Gimana cara membedakannya..."
  // 135..309 (54.0s..59.8s): Rule: Menerima Jar
  // 309..735 (59.8s..74.0s): Verse example + min / ila nuance
  const enter = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [710, 735], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const showRule = frame >= 120;
  const showVerse = frame >= 300;
  const showNuance = frame >= 595; // ~69.3s

  const rulePop = spring({
    frame: Math.max(0, frame - 120),
    fps,
    config: { damping: 14 },
  });
  const versePop = spring({
    frame: Math.max(0, frame - 300),
    fps,
    config: { damping: 14 },
  });
  const nuancePop = spring({
    frame: Math.max(0, frame - 595),
    fps,
    config: { damping: 14 },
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
      {/* Question Header */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          textAlign: "center",
        }}
      >
        <div
          style={{
            padding: "8px 24px",
            borderRadius: 999,
            backgroundColor: COLORS.isimBg,
            border: `1px solid ${COLORS.isimBorder}`,
            color: COLORS.isim,
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: 1.6,
          }}
        >
          TRIK CEPAT MENGENALI ISIM
        </div>
        <div
          style={{
            fontSize: 50,
            fontWeight: 800,
            color: COLORS.text,
            lineHeight: 1.2,
          }}
        >
          Lihat tandanya!
        </div>
      </div>

      {/* Rule Card */}
      {showRule && (
        <div
          style={{
            width: "100%",
            padding: "32px 38px",
            borderRadius: 28,
            backgroundColor: COLORS.bgCard,
            border: `1.5px solid ${COLORS.isimBorder}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 12,
            opacity: rulePop,
            transform: `translateY(${interpolate(rulePop, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 34, fontWeight: 800, color: COLORS.isim }}>
            Menerima Jar (Khafdh)
          </div>
          <div
            style={{
              fontSize: 27,
              color: COLORS.textMuted,
              textAlign: "center",
              lineHeight: 1.4,
            }}
          >
            Baik karena didahului <strong style={{ color: COLORS.harf }}>Huruf Jar</strong>{" "}
            maupun <strong style={{ color: COLORS.gold }}>Idhafah</strong>
          </div>
        </div>
      )}

      {/* Quran Verse Card */}
      {showVerse && (
        <div
          style={{
            width: "100%",
            padding: "40px 30px",
            borderRadius: 32,
            backgroundColor: "rgba(10, 27, 34, 0.92)",
            border: `1.5px solid ${COLORS.border}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            opacity: versePop,
            transform: `scale(${interpolate(versePop, [0, 1], [0.94, 1])})`,
          }}
        >
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: COLORS.gold,
              letterSpacing: 1.5,
            }}
          >
            QS. AL-ISRA : 1
          </div>

          {/* RTL Word pills */}
          <div
            dir="rtl"
            lang="ar"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 14,
              lineHeight: 1.5,
            }}
          >
            {[
              { ar: "مِنَ", type: "harf" },
              { ar: "المَسْجِدِ", type: "isim" },
              { ar: "الحَرَامِ", type: "plain" },
              { ar: "إِلَى", type: "harf" },
              { ar: "المَسْجِدِ", type: "isim" },
              { ar: "الأَقْصَى", type: "plain" },
            ].map((tok, i) => {
              const color =
                tok.type === "harf"
                  ? COLORS.harf
                  : tok.type === "isim"
                    ? COLORS.isim
                    : COLORS.text;
              const bg =
                tok.type === "harf"
                  ? COLORS.harfBg
                  : tok.type === "isim"
                    ? COLORS.isimBg
                    : "transparent";
              const border =
                tok.type === "harf"
                  ? `1.5px solid ${COLORS.harfBorder}`
                  : tok.type === "isim"
                    ? `1.5px solid ${COLORS.isimBorder}`
                    : "1.5px solid transparent";

              return (
                <div
                  key={`${tok.ar}-${i}`}
                  style={{
                    fontFamily: FONTS.arabic,
                    fontSize: 64,
                    fontWeight: 700,
                    color,
                    backgroundColor: bg,
                    border,
                    borderRadius: 18,
                    padding: "4px 18px",
                  }}
                >
                  {tok.ar}
                </div>
              );
            })}
          </div>

          {/* Legend */}
          <div
            style={{
              display: "flex",
              gap: 28,
              fontSize: 24,
              fontWeight: 600,
            }}
          >
            <span style={{ color: COLORS.harf }}>● Huruf Jar</span>
            <span style={{ color: COLORS.isim }}>● Isim (Majrur)</span>
          </div>
        </div>
      )}

      {/* Min / Ila Nuance Cards */}
      {showNuance && (
        <div
          style={{
            display: "flex",
            gap: 22,
            width: "100%",
            opacity: nuancePop,
            transform: `translateY(${interpolate(nuancePop, [0, 1], [22, 0])}px)`,
          }}
        >
          <div
            style={{
              flex: 1,
              padding: "24px 20px",
              borderRadius: 24,
              backgroundColor: COLORS.harfBg,
              border: `1.5px solid ${COLORS.harfBorder}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span
              dir="rtl"
              lang="ar"
              style={{
                fontFamily: FONTS.arabic,
                fontSize: 60,
                fontWeight: 700,
                color: COLORS.harf,
                lineHeight: 1.5,
              }}
            >
              مِنْ
            </span>
            <span style={{ fontSize: 26, fontWeight: 700, color: COLORS.text }}>
              Nuansa Awal
            </span>
            <span style={{ fontSize: 21, color: COLORS.textMuted }}>
              Titik berangkat
            </span>
          </div>

          <div
            style={{
              flex: 1,
              padding: "24px 20px",
              borderRadius: 24,
              backgroundColor: COLORS.harfBg,
              border: `1.5px solid ${COLORS.harfBorder}`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span
              dir="rtl"
              lang="ar"
              style={{
                fontFamily: FONTS.arabic,
                fontSize: 60,
                fontWeight: 700,
                color: COLORS.harf,
                lineHeight: 1.5,
              }}
            >
              إِلَى
            </span>
            <span style={{ fontSize: 26, fontWeight: 700, color: COLORS.text }}>
              Nuansa Akhir
            </span>
            <span style={{ fontSize: 21, color: COLORS.textMuted }}>
              Tujuan akhir
            </span>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
