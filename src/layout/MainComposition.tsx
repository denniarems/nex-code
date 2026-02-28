import React from "react";
import { staticFile, interpolate, CalculateMetadataFunction, Sequence } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Audio } from "@remotion/media";
import { whoosh, uiSwitch, mouseClick } from "@remotion/sfx";
import { ThreeCanvas } from "@remotion/three";
import { BackgroundDirector } from "../BackgroundDirector";
import { Scene01 } from "../scenes/Scene01";
import { Scene02 } from "../scenes/Scene02";
import { Scene03 } from "../scenes/Scene03";
import { Scene04 } from "../scenes/Scene04";
import { Scene09 } from "../scenes/Scene09";
import { Scene10 } from "../scenes/Scene10";
import { Scene11 } from "../scenes/Scene11";
import { Scene12 } from "../scenes/Scene12";
import { Scene13 } from "../scenes/Scene13";
import { Scene14 } from "../scenes/Scene14";
import { getAudioDuration } from "../helpers/get-audio-duration";

// Default scene durations (fallback when no voiceover props)
const DEFAULT_SCENE_DURATION = 300;
const TRANSITION_DURATION = 20;
const FPS = 30;
// Minimum padding frames after voiceover ends
const PADDING_FRAMES = 30; // 1 second buffer

// Voiceover audio files for all 10 scenes
export const SCENE_AUDIO_FILES = [
  "voiceover/NexusAIPitch/scene-01.mp3",
  "voiceover/NexusAIPitch/scene-02.mp3",
  "voiceover/NexusAIPitch/scene-03.mp3",
  "voiceover/NexusAIPitch/scene-04.mp3",
  "voiceover/NexusAIPitch/scene-05.mp3",
  "voiceover/NexusAIPitch/scene-06.mp3",
  "voiceover/NexusAIPitch/scene-07.mp3",
  "voiceover/NexusAIPitch/scene-08.mp3",
  "voiceover/NexusAIPitch/scene-09.mp3",
  "voiceover/NexusAIPitch/scene-10.mp3",
];

export type MainCompositionProps = {
  sceneDurations: number[];
};

export const mainCalculateMetadata: CalculateMetadataFunction<MainCompositionProps> = async ({ props }) => {
  const durations = await Promise.all(
    SCENE_AUDIO_FILES.map((file) => getAudioDuration(staticFile(file))),
  );

  const sceneDurations = durations.map((durationInSeconds) => {
    const audioFrames = Math.ceil(durationInSeconds * FPS);
    return Math.max(audioFrames + PADDING_FRAMES, DEFAULT_SCENE_DURATION);
  });

  // Total = sum of scene durations minus transition overlaps
  const totalFrames = sceneDurations.reduce((sum, d) => sum + d, 0) - (TRANSITION_DURATION * (sceneDurations.length - 1));

  return {
    durationInFrames: totalFrames,
    props: {
      ...props,
      sceneDurations,
    },
  };
};

export const MainComposition: React.FC<MainCompositionProps> = ({ sceneDurations }) => {
  const durations = sceneDurations && sceneDurations.length === 10
    ? sceneDurations
    : Array(10).fill(DEFAULT_SCENE_DURATION);

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        position: "relative",
        backgroundColor: "#000000",
      }}
    >
      {/* Global 3D Renderer (Z-Index 0) */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <ThreeCanvas
          linear
          width={1920}
          height={1080}
          style={{ background: "transparent" }}
        >
          <BackgroundDirector />
        </ThreeCanvas>
      </div>

      {/* 2D DOM Overlay Sequence (Z-Index 10) */}
      <div style={{ position: "absolute", inset: 0, zIndex: 10 }}>
        <TransitionSeries>
          {/* Scene 01: Market Opportunity & The Hook */}
          <TransitionSeries.Sequence durationInFrames={durations[0]}>
            <Scene01 startFrame={0} duration={durations[0]} />
            <Sequence from={30}>
              <Audio src={staticFile(SCENE_AUDIO_FILES[0])} volume={(f) => interpolate(f, [durations[0] - 60, durations[0] - 30], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
            </Sequence>
            <Audio src={whoosh} volume={0.5} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
          />

          {/* Scene 02: The Core Problem */}
          <TransitionSeries.Sequence durationInFrames={durations[1]}>
            <Scene02 startFrame={0} duration={durations[1]} />
            <Sequence from={30}>
              <Audio src={staticFile(SCENE_AUDIO_FILES[1])} volume={(f) => interpolate(f, [durations[1] - 60, durations[1] - 30], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
            </Sequence>
            <Audio src={uiSwitch} volume={0.5} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
          />

          {/* Scene 03: Our Solution */}
          <TransitionSeries.Sequence durationInFrames={durations[2]}>
            <Scene03 startFrame={0} duration={durations[2]} />
            <Sequence from={30}>
              <Audio src={staticFile(SCENE_AUDIO_FILES[2])} volume={(f) => interpolate(f, [durations[2] - 60, durations[2] - 30], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
            </Sequence>
            <Audio src={whoosh} volume={0.4} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
          />

          {/* Scene 04: Market Validation */}
          <TransitionSeries.Sequence durationInFrames={durations[3]}>
            <Scene04 startFrame={0} duration={durations[3]} />
            <Sequence from={30}>
              <Audio src={staticFile(SCENE_AUDIO_FILES[3])} volume={(f) => interpolate(f, [durations[3] - 60, durations[3] - 30], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
            </Sequence>
            <Audio src={uiSwitch} volume={0.5} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
          />

          {/* Scene 05: Competitive Landscape */}
          <TransitionSeries.Sequence durationInFrames={durations[4]}>
            <Scene09 startFrame={0} duration={durations[4]} />
            <Sequence from={30}>
              <Audio src={staticFile(SCENE_AUDIO_FILES[4])} volume={(f) => interpolate(f, [durations[4] - 60, durations[4] - 30], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
            </Sequence>
            <Audio src={uiSwitch} volume={0.4} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
          />

          {/* Scene 06: Business Model */}
          <TransitionSeries.Sequence durationInFrames={durations[5]}>
            <Scene10 startFrame={0} duration={durations[5]} />
            <Sequence from={30}>
              <Audio src={staticFile(SCENE_AUDIO_FILES[5])} volume={(f) => interpolate(f, [durations[5] - 60, durations[5] - 30], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
            </Sequence>
            <Audio src={mouseClick} volume={0.5} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
          />

          {/* Scene 07: Legal Strategy */}
          <TransitionSeries.Sequence durationInFrames={durations[6]}>
            <Scene11 startFrame={0} duration={durations[6]} />
            <Sequence from={30}>
              <Audio src={staticFile(SCENE_AUDIO_FILES[6])} volume={(f) => interpolate(f, [durations[6] - 60, durations[6] - 30], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
            </Sequence>
            <Audio src={uiSwitch} volume={0.4} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
          />

          {/* Scene 08: Future Roadmap */}
          <TransitionSeries.Sequence durationInFrames={durations[7]}>
            <Scene12 startFrame={0} duration={durations[7]} />
            <Sequence from={30}>
              <Audio src={staticFile(SCENE_AUDIO_FILES[7])} volume={(f) => interpolate(f, [durations[7] - 60, durations[7] - 30], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
            </Sequence>
            <Audio src={whoosh} volume={0.4} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
          />

          {/* Scene 09: The Ask */}
          <TransitionSeries.Sequence durationInFrames={durations[8]}>
            <Scene13 startFrame={0} duration={durations[8]} />
            <Sequence from={30}>
              <Audio src={staticFile(SCENE_AUDIO_FILES[8])} volume={(f) => interpolate(f, [durations[8] - 60, durations[8] - 30], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
            </Sequence>
            <Audio src={mouseClick} volume={0.5} />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
          />

          {/* Scene 10: Outro — no fade-out */}
          <TransitionSeries.Sequence durationInFrames={durations[9]}>
            <Scene14 startFrame={0} duration={durations[9]} />
            <Sequence from={30}>
              <Audio src={staticFile(SCENE_AUDIO_FILES[9])} volume={0.9} />
            </Sequence>
            <Audio src={whoosh} volume={0.4} />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </div>

      {/* Background Music — looped, low volume underneath voiceover */}
      <Audio
        src={staticFile("audio/bg-music.mp3")}
        loop
        volume={(f) =>
          interpolate(f, [0, 60], [0, 0.03], {
            extrapolateRight: "clamp",
          })
        }
      />
    </div>
  );
};

// Export total duration for the video config (fallback)
export const VIDEO_DURATION = DEFAULT_SCENE_DURATION * 10 + TRANSITION_DURATION * 9;
