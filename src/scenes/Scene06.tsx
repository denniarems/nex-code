import React from "react";
import { useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Scene06Background } from "./Scene06Background";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { TierCarousel } from "../components/TierCarousel";

interface Scene06Props {
  startFrame: number;
  duration?: number;
}

// Scene 06: Product Tiers - Carousel of pricing cards
export const Scene06: React.FC<Scene06Props> = ({
  startFrame = 0,
  duration = 450, // 15 seconds at 30fps
}) => {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  // Early return if not in scene timeframe
  if (relativeFrame < 0 || relativeFrame > duration + 30) {
    return null;
  }

  const sceneEndFrame = startFrame + duration;
  const transitionStartFrame = sceneEndFrame - 30; // 1 second transition

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        position: "relative",
        backgroundColor: "#0a0a0f",
      }}
    >
      {/* Layer 1: 3D Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <ThreeCanvas width={1920} height={1080} linear>
          <Scene06Background />
        </ThreeCanvas>
      </div>

      {/* Layer 2: DOM Overlay - Tier Carousel */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 10,
          pointerEvents: "none",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Title */}
        <h1
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 64,
            fontWeight: 600,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            margin: 0,
            marginBottom: 60,
            textShadow: "0 0 40px rgba(100, 200, 255, 0.3)",
          }}
        >
          Choose Your Plan
        </h1>

        {/* Tier Carousel */}
        <TierCarousel startFrame={startFrame} duration={duration} />
      </div>

      {/* Transition to next scene */}
      <TransitionOverlay
        startFrame={transitionStartFrame}
        endFrame={sceneEndFrame}
        type="fade-out"
        color="#000000"
      />
    </div>
  );
};
