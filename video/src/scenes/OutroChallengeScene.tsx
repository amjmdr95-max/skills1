import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONTS } from "../theme";

export const OutroChallengeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scene local frames: 0..415 (91.5s..105.33s)
  // 0..153  (91.5s..96.6s): Summary 2-step formula
  // 153..415(96.6s..105.33s): Challenge card + CTA
  const isChallenge = frame >= 145;

  const sumPop = spring({ frame, fps, config: { damping: 14 } });
  const chalPop = spring({
    frame: Math.max(0, frame - 145),
    fps,
    config: { damping: 13 },
  });
  const ctaPulse = 1 + Math.sin(frame / 10) * 0.035;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        padding: "160px 68px 300px",
        fontFamily: FONTS.sans,
      }}
    >
      {!isChallenge && (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: sumPop,
            transform: `translateY(${interpolate(sumPop, [0, 1], [30, 0])}px)`,
          }}
        >
          <div
            style={{
              padding: "8px 24px",
              borderRadius: 999,
              backgroundColor: "rgba(229, 185, 92, 0.16)",
              border: `1px solid ${COLORS.border}`,
              color: COLORS.gold,
              fontSize: 24,
              fontWeight: 800,
              letterSpacing: 1.6,
            }}
          >
            RINGKASAN INTI
          </div>

          <div
            style={{
              width: "100%",
              padding: "46px 40px",
              borderRadius: 34,
              backgroundColor: COLORS.bgCard,
              border: `1.5px solid ${COLORS.border}`,
              display: "flex",
              flexDirection: "column",
              gap: 30,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  backgroundColor: COLORS.isimBg,
                  border: `2px solid ${COLORS.isim}`,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: 32,
                  fontWeight: 800,
                  color: COLORS.isim,
                  flexShrink: 0,
                }}
              >
                1
              </div>
              <div>
                <div style={{ fontSize: 36, fontWeight: 800, color: COLORS.text }}>
                  Kenali Jenis Katanya
                </div>
                <div style={{ fontSize: 26, color: COLORS.textMuted, marginTop: 4 }}>
                  Isim, Fi'il, atau Harf?
                </div>
              </div>
            </div>

            <div
              style={{
                width: "100%",
                height: 1.5,
                backgroundColor: COLORS.borderSubtle,
              }}
            />

            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  backgroundColor: COLORS.fiilBg,
                  border: `2px solid ${COLORS.fiil}`,
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  fontSize: 32,
                  fontWeight: 800,
                  color: COLORS.fiil,
                  flexShrink: 0,
                }}
              >
                2
              </div>
              <div>
                <div style={{ fontSize: 36, fontWeight: 800, color: COLORS.text }}>
                  Pahami Fungsinya di Kalimat
                </div>
                <div style={{ fontSize: 26, color: COLORS.textMuted, marginTop: 4 }}>
                  Peristiwa, pelaku, penghubung, atau tujuan
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {isChallenge && (
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 32,
            opacity: chalPop,
            transform: `scale(${interpolate(chalPop, [0, 1], [0.92, 1])})`,
          }}
        >
          <div
            style={{
              padding: "10px 28px",
              borderRadius: 999,
              backgroundColor: "rgba(251, 191, 36, 0.16)",
              border: `1.5px solid ${COLORS.fiilBorder}`,
              color: COLORS.goldBright,
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: 1.8,
            }}
          >
            TANTANGAN BUAT KAMU!
          </div>

          <div
            style={{
              width: "100%",
              padding: "46px 34px",
              borderRadius: 34,
              backgroundColor: "rgba(10, 27, 34, 0.94)",
              border: `2px solid ${COLORS.gold}`,
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 26,
            }}
          >
            {/* RTL Arabic challenge sentence */}
            <div
              dir="rtl"
              lang="ar"
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: 14,
              }}
            >
              <span
                style={{
                  fontFamily: FONTS.arabic,
                  fontSize: 66,
                  fontWeight: 700,
                  color: COLORS.text,
                  lineHeight: 1.5,
                }}
              >
                أَطِعْ
              </span>
              <span
                style={{
                  fontFamily: FONTS.arabic,
                  fontSize: 66,
                  fontWeight: 700,
                  color: COLORS.text,
                  lineHeight: 1.5,
                }}
              >
                وَالِدَيْكَ
              </span>
              <span
                style={{
                  fontFamily: FONTS.arabic,
                  fontSize: 70,
                  fontWeight: 700,
                  color: COLORS.goldBright,
                  backgroundColor: "rgba(251, 191, 36, 0.18)",
                  border: `2.5px solid ${COLORS.goldBright}`,
                  borderRadius: 18,
                  padding: "2px 22px",
                  lineHeight: 1.5,
                }}
              >
                حَتَّى
              </span>
              <span
                style={{
                  fontFamily: FONTS.arabic,
                  fontSize: 66,
                  fontWeight: 700,
                  color: COLORS.text,
                  lineHeight: 1.5,
                }}
              >
                تَفُوزَ
              </span>
            </div>

            <div
              style={{
                fontSize: 27,
                color: COLORS.textMuted,
                textAlign: "center",
                fontWeight: 500,
              }}
            >
              &ldquo;Taatilah kedua orang tuamu hingga engkau beruntung.&rdquo;
            </div>

            <div
              style={{
                fontSize: 38,
                fontWeight: 800,
                color: COLORS.text,
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              Kata <span style={{ color: COLORS.goldBright }}>hatta (<bdi dir="rtl" lang="ar" style={{ fontFamily: FONTS.arabic, fontWeight: 700, letterSpacing: "normal", lineHeight: 1.5 }}>حَتَّى</bdi>)</span> masuk
              kategori apa?
            </div>

            {/* Option chips */}
            <div style={{ display: "flex", gap: 18, width: "100%", marginTop: 6 }}>
              {[
                { label: "A. Isim", color: COLORS.isim, bg: COLORS.isimBg, border: COLORS.isimBorder },
                { label: "B. Fi'il", color: COLORS.fiil, bg: COLORS.fiilBg, border: COLORS.fiilBorder },
                { label: "C. Harf", color: COLORS.harf, bg: COLORS.harfBg, border: COLORS.harfBorder },
              ].map((opt) => (
                <div
                  key={opt.label}
                  style={{
                    flex: 1,
                    padding: "22px 10px",
                    borderRadius: 20,
                    backgroundColor: opt.bg,
                    border: `2px solid ${opt.border}`,
                    textAlign: "center",
                    fontSize: 28,
                    fontWeight: 800,
                    color: opt.color,
                  }}
                >
                  {opt.label}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Pill */}
          <div
            style={{
              padding: "22px 48px",
              borderRadius: 999,
              background: `linear-gradient(90deg, ${COLORS.gold}, #D49B38)`,
              color: "#061318",
              fontSize: 32,
              fontWeight: 800,
              boxShadow: "0 14px 36px rgba(229, 185, 92, 0.35)",
              transform: `scale(${ctaPulse})`,
            }}
          >
            Tulis jawabanmu di komentar!
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
