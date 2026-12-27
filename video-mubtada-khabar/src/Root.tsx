import React from "react";
import {Composition} from "remotion";
import {MubtadaVideo} from "./MubtadaVideo";
export const RemotionRoot: React.FC = () => (
  <Composition id="MubtadaVideo" component={MubtadaVideo} width={1080} height={1920} fps={30} durationInFrames={3130}/>
);
