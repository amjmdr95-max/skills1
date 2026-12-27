import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { COLORS } from "../theme";

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const driftX = interpolate(frame, [0, 3160], [0, -80]);
  const driftY = interpolate(frame, [0, 3160], [0, -120]);
  const pulse = Math.sin(frame / 75) * 0.06;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(165deg, ${COLORS.bgDeep} 0%, ${COLORS.bgMid} 52%, #051116 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Ambient radial emerald & gold glows */}
      <div
        style={{
          position: "absolute",
          top: -220,
          right: -180,
          width: 780,
          height: 780,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(52,211,153,${0.16 + pulse}) 0%, rgba(52,211,153,0) 68%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 120,
          left: -240,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(229,185,92,${0.14 - pulse * 0.5}) 0%, rgba(229,185,92,0) 68%)`,
        }}
      />

      {/* Subtle geometric Islamic 8-point star pattern */}
      <svg
        width="1400"
        height="2200"
        style={{
          position: "absolute",
          top: driftY,
          left: driftX,
          opacity: 0.055,
        }}
      >
        <defs>
          <pattern
            id="islamicGrid"
            width="160"
            height="160"
            patternUnits="userSpaceOnUse"
          >
            <g
              fill="none"
              stroke={COLORS.gold}
              strokeWidth="1.2"
              transform="translate(80,80)"
            >
              <rect x="-38" y="-38" width="76" height="76" />
              <rect
                x="-38"
                y="-38"
                width="76"
                height="76"
                transform="rotate(45)"
              />
              <circle r="18" />
            </g>
          </pattern>
        </defs>
        <rect width="1400" height="2200" fill="url(#islamicGrid)" />
      </svg>

      {/* Delicate outer manuscript border frame */}
      <div
        style={{
          position: "absolute",
          inset: 34,
          border: "1px solid rgba(229, 185, 92, 0.16)",
          borderRadius: 36,
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
