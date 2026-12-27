import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS } from "../theme";

type WordType = "overview" | "isim" | "fiil" | "harf";

export const ThreeTypesScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene local frames: 0..1005 (16.0s..49.5s)
  // 0..340   (16.0s..27.3s): Overview + Al-Ajurumiyah
  // 340..573 (27.3s..35.1s): Isim spotlight
  // 573..873 (35.1s..45.1s): Fi'il spotlight
  // 873..1005(45.1s..49.5s): Harf spotlight
  const stage: WordType =
    frame < 340 ? "overview" : frame < 573 ? "isim" : frame < 873 ? "fiil" : "harf";

  const enter = spring({ frame, fps, config: { damping: 14 } });
  const exit = interpolate(frame, [980, 1005], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const stageFrame =
    stage === "overview"
      ? frame
      : stage === "isim"
        ? frame - 340
        : stage === "fiil"
          ? frame - 573
          : frame - 873;

  const spotlightPop = spring({
    frame: Math.max(0, stageFrame),
    fps,
    config: { damping: 14 },
  });

  const renderExamples = (
    items: { ar: string; latin: string; meaning: string }[],
    color: string,
    bg: string,
    border: string,
    baseDelay: number
  ) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 22, width: "100%" }}>
      {items.map((ex, i) => {
        const pop = spring({
          frame: Math.max(0, stageFrame - baseDelay - i * 28),
          fps,
          config: { damping: 14 },
        });
        return (
          <div
            key={ex.latin}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "24px 36px",
              borderRadius: 24,
              backgroundColor: bg,
              border: `1.5px solid ${border}`,
              opacity: pop,
              transform: `translateX(${interpolate(pop, [0, 1], [-30, 0])}px)`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: 32, fontWeight: 700, color: COLORS.text }}>
                {ex.latin}
              </span>
              <span style={{ fontSize: 25, fontWeight: 500, color: COLORS.textMuted }}>
                {ex.meaning}
              </span>
            </div>
            <div
              dir="rtl"
              lang="ar"
              style={{
                fontFamily: FONTS.arabic,
                fontSize: 72,
                fontWeight: 700,
                color,
                lineHeight: 1.5,
              }}
            >
              {ex.ar}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "160px 72px 300px",
        opacity: enter * exit,
        fontFamily: FONTS.sans,
      }}
    >
      {/* Top 3-tab indicator (always visible in Scene 2) */}
      <div
        style={{
          display: "flex",
          gap: 16,
          width: "100%",
          marginBottom: 44,
        }}
      >
        {[
          { key: "isim", label: "ISIM", ar: "اِسْمٌ", color: COLORS.isim, bg: COLORS.isimBg },
          { key: "fiil", label: "FI'IL", ar: "فِعْلٌ", color: COLORS.fiil, bg: COLORS.fiilBg },
          { key: "harf", label: "HARF", ar: "حَرْفٌ", color: COLORS.harf, bg: COLORS.harfBg },
        ].map((tab) => {
          const isCurrent = stage === tab.key || stage === "overview";
          const isFocused = stage === tab.key;
          return (
            <div
              key={tab.key}
              style={{
                flex: 1,
                padding: "18px 16px",
                borderRadius: 22,
                backgroundColor: isFocused ? tab.bg : "rgba(12,31,38,0.65)",
                border: `2px solid ${isFocused ? tab.color : isCurrent ? COLORS.border : COLORS.borderSubtle}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                opacity: isCurrent ? 1 : 0.45,
                transform: `scale(${isFocused ? 1.05 : 1})`,
              }}
            >
              <span
                dir="rtl"
                lang="ar"
                style={{
                  fontFamily: FONTS.arabic,
                  fontSize: 46,
                  fontWeight: 700,
                  color: tab.color,
                  lineHeight: 1.5,
                }}
              >
                {tab.ar}
              </span>
              <span
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  letterSpacing: 1.5,
                  color: COLORS.text,
                }}
              >
                {tab.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Stage 0: Overview */}
      {stage === "overview" && (
        <div
          style={{
            width: "100%",
            padding: "56px 48px",
            borderRadius: 34,
            backgroundColor: COLORS.bgCard,
            border: `1.5px solid ${COLORS.border}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            textAlign: "center",
          }}
        >
          <div
            style={{
              padding: "8px 24px",
              borderRadius: 999,
              backgroundColor: "rgba(229, 185, 92, 0.14)",
              color: COLORS.gold,
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: 1.4,
            }}
          >
            KITAB AL-AJURUMIYAH
          </div>
          <div
            dir="rtl"
            lang="ar"
            style={{
              fontFamily: FONTS.arabic,
              fontSize: 80,
              fontWeight: 700,
              color: COLORS.gold,
              lineHeight: 1.5,
            }}
          >
            أَقْسَامُ الكَلَامِ ثَلَاثَةٌ
          </div>
          <div
            style={{
              fontSize: 42,
              fontWeight: 700,
              color: COLORS.text,
              lineHeight: 1.35,
            }}
          >
            Setiap kata dalam bahasa Arab terbagi menjadi 3 kategori utama
          </div>
          <div
            style={{
              fontSize: 28,
              color: COLORS.textMuted,
              fontWeight: 500,
            }}
          >
            Kata benda (Isim) • Kata kerja (Fi'il) • Kata penghubung (Harf)
          </div>
        </div>
      )}

      {/* Stage 1: ISIM */}
      {stage === "isim" && (
        <div
          style={{
            width: "100%",
            padding: "46px 42px",
            borderRadius: 34,
            backgroundColor: COLORS.bgCard,
            border: `2px solid ${COLORS.isimBorder}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
            opacity: spotlightPop,
            transform: `translateY(${interpolate(spotlightPop, [0, 1], [30, 0])}px)`,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: COLORS.isim,
                letterSpacing: 2,
                marginBottom: 8,
              }}
            >
              01 • ISIM (<bdi dir="rtl" lang="ar" style={{ fontFamily: FONTS.arabic, fontWeight: 700, letterSpacing: "normal", lineHeight: 1.5 }}>اِسْمٌ</bdi>)
            </div>
            <div
              style={{
                fontSize: 42,
                fontWeight: 800,
                color: COLORS.text,
                lineHeight: 1.25,
              }}
            >
              Makna mandiri,
              <br />
              tanpa terikat waktu
            </div>
          </div>

          {renderExamples(
            [
              { ar: "مُحَمَّدٌ", latin: "Muhammad", meaning: "Nama orang" },
              { ar: "المَسْجِدُ", latin: "Al-Masjid", meaning: "Tempat / bangunan" },
              { ar: "الجَبَلُ", latin: "Al-Jabal", meaning: "Gunung / benda alam" },
            ],
            COLORS.isim,
            COLORS.isimBg,
            COLORS.isimBorder,
            55
          )}
        </div>
      )}

      {/* Stage 2: FI'IL */}
      {stage === "fiil" && (
        <div
          style={{
            width: "100%",
            padding: "46px 42px",
            borderRadius: 34,
            backgroundColor: COLORS.bgCard,
            border: `2px solid ${COLORS.fiilBorder}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 30,
            opacity: spotlightPop,
            transform: `translateY(${interpolate(spotlightPop, [0, 1], [30, 0])}px)`,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: COLORS.fiil,
                letterSpacing: 2,
                marginBottom: 8,
              }}
            >
              02 • FI'IL (<bdi dir="rtl" lang="ar" style={{ fontFamily: FONTS.arabic, fontWeight: 700, letterSpacing: "normal", lineHeight: 1.5 }}>فِعْلٌ</bdi>)
            </div>
            <div
              style={{
                fontSize: 42,
                fontWeight: 800,
                color: COLORS.text,
                lineHeight: 1.25,
              }}
            >
              Peristiwa + Waktu
              <br />
              (lampau, sekarang, perintah)
            </div>
          </div>

          {renderExamples(
            [
              { ar: "ذَهَبَ", latin: "Dzahaba", meaning: "Madhi • telah pergi (lampau)" },
              { ar: "يَذْهَبُ", latin: "Yadzhabu", meaning: "Mudhari' • sedang pergi (sekarang)" },
              { ar: "اِذْهَبْ", latin: "Idzhab", meaning: "Amr • pergilah! (perintah)" },
            ],
            COLORS.fiil,
            COLORS.fiilBg,
            COLORS.fiilBorder,
            75
          )}
        </div>
      )}

      {/* Stage 3: HARF */}
      {stage === "harf" && (
        <div
          style={{
            width: "100%",
            padding: "52px 44px",
            borderRadius: 34,
            backgroundColor: COLORS.bgCard,
            border: `2px solid ${COLORS.harfBorder}`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 34,
            opacity: spotlightPop,
            transform: `translateY(${interpolate(spotlightPop, [0, 1], [30, 0])}px)`,
          }}
        >
          <div style={{ textAlign: "center" }}>
            <div
              style={{
                fontSize: 26,
                fontWeight: 800,
                color: COLORS.harf,
                letterSpacing: 2,
                marginBottom: 8,
              }}
            >
              03 • HARF (<bdi dir="rtl" lang="ar" style={{ fontFamily: FONTS.arabic, fontWeight: 700, letterSpacing: "normal", lineHeight: 1.5 }}>حَرْفٌ</bdi>)
            </div>
            <div
              style={{
                fontSize: 44,
                fontWeight: 800,
                color: COLORS.text,
                lineHeight: 1.3,
              }}
            >
              Maknanya baru jelas saat bersanding dengan kata lain
            </div>
          </div>

          <div
            dir="rtl"
            lang="ar"
            style={{
              display: "flex",
              gap: 24,
              justifyContent: "center",
              width: "100%",
            }}
          >
            {[
              { ar: "مِنْ", id: "dari" },
              { ar: "إِلَى", id: "ke" },
              { ar: "فِي", id: "di / dalam" },
            ].map((h, i) => {
              const p = spring({
                frame: Math.max(0, stageFrame - 18 - i * 16),
                fps,
                config: { damping: 12 },
              });
              return (
                <div
                  key={h.id}
                  style={{
                    flex: 1,
                    padding: "28px 18px",
                    borderRadius: 24,
                    backgroundColor: COLORS.harfBg,
                    border: `1.5px solid ${COLORS.harfBorder}`,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                    opacity: p,
                    transform: `scale(${interpolate(p, [0, 1], [0.85, 1])})`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.arabic,
                      fontSize: 78,
                      fontWeight: 700,
                      color: COLORS.harf,
                      lineHeight: 1.5,
                    }}
                  >
                    {h.ar}
                  </span>
                  <span
                    dir="ltr"
                    style={{
                      fontFamily: FONTS.sans,
                      fontSize: 28,
                      fontWeight: 600,
                      color: COLORS.text,
                    }}
                  >
                    {h.id}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
