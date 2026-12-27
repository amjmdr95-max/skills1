import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Background } from "./components/Background";
import { Chrome } from "./components/Chrome";
import { HookScene } from "./scenes/HookScene";
import { ThreeTypesScene } from "./scenes/ThreeTypesScene";
import { IsimSignsScene } from "./scenes/IsimSignsScene";
import { ParseSentenceScene } from "./scenes/ParseSentenceScene";
import { OutroChallengeScene } from "./scenes/OutroChallengeScene";
import { SCENES } from "./theme";

export const NahwuVideo: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Background visual layer */}
      <Background />

      {/* Main synced audio narration */}
      <Audio src={staticFile("narration.wav")} />

      {/* Scene sequences synced to narration.wav (105.33s / 3160 frames @ 30fps) */}
      <Sequence from={SCENES.hook.from} durationInFrames={SCENES.hook.duration} name="01 Hook & Intro">
        <HookScene />
      </Sequence>

      <Sequence from={SCENES.types.from} durationInFrames={SCENES.types.duration} name="02 Tiga Jenis Kata">
        <ThreeTypesScene />
      </Sequence>

      <Sequence from={SCENES.signs.from} durationInFrames={SCENES.signs.duration} name="03 Ciri Isim">
        <IsimSignsScene />
      </Sequence>

      <Sequence from={SCENES.parse.from} durationInFrames={SCENES.parse.duration} name="04 Bedah Kalimat">
        <ParseSentenceScene />
      </Sequence>

      <Sequence from={SCENES.outro.from} durationInFrames={SCENES.outro.duration} name="05 Ringkasan & Tantangan">
        <OutroChallengeScene />
      </Sequence>

      {/* Persistent header, captions, and progress bar */}
      <Chrome />
    </AbsoluteFill>
  );
};
