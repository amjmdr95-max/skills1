import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { CAPTIONS } from "../captions";
import { COLORS, FONTS, SCENES, VIDEO } from "../theme";

const getChapter = (frame: number): { num: string; label: string } => {
  if (frame < SCENES.types.from) return { num: "01", label: "PEMBUKA" };
  if (frame < SCENES.signs.from) return { num: "02", label: "3 JENIS KATA" };
  if (frame < SCENES.parse.from) return { num: "03", label: "CIRI ISIM" };
  if (frame < SCENES.outro.from) return { num: "04", label: "BEDAH KALIMAT" };
  return { num: "05", label: "TANTANGAN" };
};

export const Chrome: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;
  const chapter = getChapter(frame);

  const progress = Math.min(1, Math.max(0, frame / VIDEO.durationInFrames));
  const activeCaption = CAPTIONS.find((c) => sec >= c.startSec && sec < c.endSec);

  const renderHighlighted = (text: string, highlight?: string) => {
    if (!highlight) return text;
    const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
    if (idx === -1) return text;
    const before = text.slice(0, idx);
    const match = text.slice(idx, idx + highlight.length);
    const after = text.slice(idx + highlight.length);
    return (
      <>
        {before}
        <span style={{ color: COLORS.gold, fontWeight: 700 }}>{match}</span>
        {after}
      </>
    );
  };

  let captionOpacity = 0;
  let captionY = 8;
  if (activeCaption) {
    const localStart = (sec - activeCaption.startSec) * fps;
    const localEnd = (activeCaption.endSec - sec) * fps;
    captionOpacity = Math.min(
      interpolate(localStart, [0, 8], [0, 1], { extrapolateRight: "clamp" }),
      interpolate(localEnd, [0, 8], [0, 1], { extrapolateRight: "clamp" })
    );
    captionY = interpolate(localStart, [0, 10], [10, 0], {
      extrapolateRight: "clamp",
    });
  }

  return (
    <>
      {/* Top header */}
      <div
        style={{
          position: "absolute",
          top: 68,
          left: 68,
          right: 68,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: FONTS.sans,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: "rgba(12, 31, 38, 0.78)",
            border: `1px solid ${COLORS.border}`,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              backgroundColor: COLORS.gold,
            }}
          />
          <span
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 1.8,
              color: COLORS.text,
            }}
          >
            ILMU NAHWU
          </span>
        </div>

        <div
          style={{
            padding: "10px 22px",
            borderRadius: 999,
            backgroundColor: "rgba(229, 185, 92, 0.12)",
            border: `1px solid ${COLORS.border}`,
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: COLORS.gold,
            }}
          >
            {chapter.num}
          </span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: 1.4,
              color: COLORS.textMuted,
            }}
          >
            {chapter.label}
          </span>
        </div>
      </div>

      {/* Bottom subtitle box */}
      {activeCaption && (
        <div
          style={{
            position: "absolute",
            left: 68,
            right: 68,
            bottom: 112,
            display: "flex",
            justifyContent: "center",
            opacity: captionOpacity,
            transform: `translateY(${captionY}px)`,
          }}
        >
          <div
            style={{
              maxWidth: 944,
              padding: "24px 34px",
              borderRadius: 24,
              backgroundColor: "rgba(6, 19, 24, 0.88)",
              border: `1px solid ${COLORS.border}`,
              boxShadow: "0 16px 40px rgba(0, 0, 0, 0.45)",
              textAlign: "center",
              fontFamily: FONTS.sans,
              fontSize: 33,
              lineHeight: 1.4,
              fontWeight: 500,
              color: COLORS.text,
            }}
          >
            {renderHighlighted(activeCaption.text, activeCaption.highlight)}
          </div>
        </div>
      )}

      {/* Progress bar at bottom */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 68,
          bottom: 66,
          height: 6,
          borderRadius: 999,
          backgroundColor: "rgba(255, 255, 255, 0.12)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            borderRadius: 999,
            background: `linear-gradient(90deg, ${COLORS.isim}, ${COLORS.gold}, ${COLORS.harf})`,
          }}
        />
      </div>
    </>
  );
};
