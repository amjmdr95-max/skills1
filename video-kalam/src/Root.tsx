import React from "react";
import {Composition} from "remotion";
import {KalamVideo} from "./KalamVideo";
export const RemotionRoot: React.FC = () => (
  <Composition id="KalamVideo" component={KalamVideo} width={1080} height={1920} fps={30} durationInFrames={3569}/>
);
