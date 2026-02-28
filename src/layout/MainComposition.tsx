import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { ThreeCanvas } from "@remotion/three";
import { BackgroundDirector } from "../BackgroundDirector";
import { Scene01 } from "../scenes/Scene01";
import { Scene02 } from "../scenes/Scene02";
import { Scene03 } from "../scenes/Scene03";
import { Scene04 } from "../scenes/Scene04";
import { Scene05 } from "../scenes/Scene05";
import { Scene06 } from "../scenes/Scene06";
import { Scene07 } from "../scenes/Scene07";
import { Scene08 } from "../scenes/Scene08";

// Scene durations in frames (at 30fps)
const SCENE_DURATION = 450; // 15 seconds per scene
const TRANSITION_DURATION = 60; // 2 seconds for crossfade

export const MainComposition: React.FC = () => {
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
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene01 startFrame={0} duration={SCENE_DURATION} />
        </TransitionSeries.Sequence>

        {/* Transition to Scene 02 */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 02: The Core Problem */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene02 startFrame={0} duration={SCENE_DURATION} />
        </TransitionSeries.Sequence>

        {/* Transition to Scene 03 */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 03: Our Solution */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene03 startFrame={0} duration={SCENE_DURATION} />
        </TransitionSeries.Sequence>

        {/* Transition to Scene 04 */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 04: Market Validation */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene04 startFrame={0} duration={SCENE_DURATION} />
        </TransitionSeries.Sequence>

        {/* Transition to Scene 05 */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 05: Competitive Advantage */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene05 startFrame={0} duration={SCENE_DURATION} />
        </TransitionSeries.Sequence>

        {/* Transition to Scene 06 */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 06: Mitigating Legal Risks */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene06 startFrame={0} duration={SCENE_DURATION} />
        </TransitionSeries.Sequence>

        {/* Transition to Scene 07 */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 07: Implementation Roadmap */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene07 startFrame={0} duration={SCENE_DURATION} />
        </TransitionSeries.Sequence>

        {/* Transition to Scene 08 */}
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: TRANSITION_DURATION })}
        />

        {/* Scene 08: The Ask / Outro */}
        <TransitionSeries.Sequence durationInFrames={SCENE_DURATION}>
          <Scene08 startFrame={0} duration={SCENE_DURATION} />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      </div>
    </div>
  );
};

// Export total duration for the video config
// 8 scenes * 450 frames + 7 transitions * 60 frames = 3600 + 420 = 4020 frames
export const VIDEO_DURATION = SCENE_DURATION * 8 + TRANSITION_DURATION * 7;
