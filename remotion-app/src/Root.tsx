import React from "react";
import { Composition } from "remotion";
import { Film, FILM_DUR, FPS } from "./Film";

export const Root: React.FC = () => {
  return (
    <>
      <Composition id="AgentStudioFilmV2" component={Film} durationInFrames={FILM_DUR} fps={FPS} width={1920} height={1080} />
    </>
  );
};
