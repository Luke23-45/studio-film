import React from "react";
import { Composition } from "remotion";
import { Film, FILM_DUR, FPS } from "./Film";
import { Film3, DUR3, FPS3 } from "./Film3";

export const Root: React.FC = () => {
  return (
    <>
      <Composition id="AgentStudioFilmV2" component={Film} durationInFrames={FILM_DUR} fps={FPS} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV3" component={Film3} durationInFrames={DUR3} fps={FPS3} width={1920} height={1080} />
    </>
  );
};
