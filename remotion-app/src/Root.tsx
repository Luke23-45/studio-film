import React from "react";
import { Composition } from "remotion";
import { Film, FILM_DUR, FPS } from "./Film";
import { Film3, DUR3, FPS3 } from "./Film3";
import { Film4, DUR4, FPS4, Film4Web, DUR4W } from "./Film4";
import { Film5, DUR5, FPS5, Film5Web, DUR5W } from "./Film5";
import { Film6Proof, DUR6P, FPS6 } from "./Film6";
import { Film7Proof, DUR7P, FPS7 } from "./Film7";
import { Film7Full, DUR7F, FPS7F } from "./Film7Full";
import { Film22, DUR22, FPS22 } from "./Film22";
import { FlexCoreFilm, FlexCoreFilmWeb, DURFC } from "./FlexFilm";
import { RobotNetFilm, DURRN } from "./RobotFilm";
import { PhaseForgeFilm, PhaseForgeFilmWeb, PhaseForgeFilm916, PhaseForgeFilm11, PhaseForgeFilm45, DURPF } from "./PhaseFilm";

const Film22Textless: React.FC = () => <Film22 textless />;

export const Root: React.FC = () => {
  return (
    <>
      <Composition id="AgentStudioFilmV2" component={Film} durationInFrames={FILM_DUR} fps={FPS} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV3" component={Film3} durationInFrames={DUR3} fps={FPS3} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV4" component={Film4} durationInFrames={DUR4} fps={FPS4} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV4Web" component={Film4Web} durationInFrames={DUR4W} fps={FPS4} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV5" component={Film5} durationInFrames={DUR5} fps={FPS5} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV5Web" component={Film5Web} durationInFrames={DUR5W} fps={FPS5} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV6Proof" component={Film6Proof} durationInFrames={DUR6P} fps={FPS6} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV7Proof" component={Film7Proof} durationInFrames={DUR7P} fps={FPS7} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV7" component={Film7Full} durationInFrames={DUR7F} fps={FPS7F} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV22" component={Film22} durationInFrames={DUR22} fps={FPS22} width={1920} height={1080} />
      <Composition id="AgentStudioFilmV22Textless" component={Film22Textless} durationInFrames={DUR22} fps={FPS22} width={1920} height={1080} />
      <Composition id="FlexCoreFilm" component={FlexCoreFilm} durationInFrames={DURFC} fps={30} width={1920} height={1080} />
      <Composition id="FlexCoreFilmWeb" component={FlexCoreFilmWeb} durationInFrames={720} fps={30} width={1920} height={1080} />
      <Composition id="RobotNetFilm" component={RobotNetFilm} durationInFrames={DURRN} fps={30} width={1920} height={1080} />
      <Composition id="PhaseForgeFilm" component={PhaseForgeFilm} durationInFrames={DURPF} fps={30} width={1920} height={1080} />
      <Composition id="PhaseForgeFilmWeb" component={PhaseForgeFilmWeb} durationInFrames={720} fps={30} width={1920} height={1080} />
      <Composition id="PhaseForgeFilm916" component={PhaseForgeFilm916} durationInFrames={DURPF} fps={30} width={1080} height={1920} />
      <Composition id="PhaseForgeFilm11" component={PhaseForgeFilm11} durationInFrames={DURPF} fps={30} width={1080} height={1080} />
      <Composition id="PhaseForgeFilm45" component={PhaseForgeFilm45} durationInFrames={DURPF} fps={30} width={1080} height={1350} />
    </>
  );
};
