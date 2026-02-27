import React from "react";
import { Series } from "remotion";
import { Scene01 } from "../scenes/Scene01";
import { Scene02 } from "../scenes/Scene02";
import { Scene03 } from "../scenes/Scene03";
import { Scene04 } from "../scenes/Scene04";
import { Scene05 } from "../scenes/Scene05";

// Scene durations in frames (at 30fps)
const SCENE_DURATION = 450; // 15 seconds per scene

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
      {/* Use Series to sequence scenes */}
      <Series>
        {/* Scene 01: Cover */}
        <Series.Sequence durationInFrames={SCENE_DURATION}>
          <Scene01 startFrame={0} duration={SCENE_DURATION} />
        </Series.Sequence>

        {/* Scene 02: Tagline */}
        <Series.Sequence durationInFrames={SCENE_DURATION}>
          <Scene02 startFrame={0} duration={SCENE_DURATION} />
        </Series.Sequence>

        {/* Scene 03: The Problem */}
        <Series.Sequence durationInFrames={SCENE_DURATION}>
          <Scene03 startFrame={0} duration={SCENE_DURATION} />
        </Series.Sequence>

        {/* Scene 04: Our Solution */}
        <Series.Sequence durationInFrames={SCENE_DURATION}>
          <Scene04 startFrame={0} duration={SCENE_DURATION} />
        </Series.Sequence>

        {/* Scene 05: Market Opportunity */}
        <Series.Sequence durationInFrames={SCENE_DURATION}>
          <Scene05 startFrame={0} duration={SCENE_DURATION} />
        </Series.Sequence>
      </Series>
    </div>
  );
};

// Export total duration for the video config
export const VIDEO_DURATION = SCENE_DURATION * 5;
