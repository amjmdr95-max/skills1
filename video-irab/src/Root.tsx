import React from "react";
import {Composition} from "remotion";
import {IrabVideo} from "./IrabVideo";
import {VIDEO} from "./theme";
export const RemotionRoot: React.FC = () => <Composition id="IrabVideo" component={IrabVideo} durationInFrames={VIDEO.durationInFrames} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height}/>;
