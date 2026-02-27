import React from "react";
import { useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Scene01Background } from "./Scene01Background";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene01Props {
  startFrame: number;
  duration?: number;
}

// Scene 1: Cover - Discovery with Torus Knot emerging from nebula
export const Scene01: React.FC<Scene01Props> = ({
  startFrame = 0,
  duration = 450, // 15 seconds at 30fps
}) => {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  // Spring animations for UI elements
  const titleScale = useSpringScale(30);
  const subtitleScale = useSpringScale(60);
  const taglineScale = useSpringScale(90);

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
        backgroundColor: "#000000",
      }}
    >
      {/* Layer 1: 3D Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <ThreeCanvas width={1920} height={1080} linear>
          <Scene01Background />
        </ThreeCanvas>
      </div>

      {/* Layer 2: DOM Overlay */}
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
        {/* Main Title */}
        <h1
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 120,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            margin: 0,
            transform: `scale(${titleScale})`,
            opacity: titleScale > 0.1 ? 1 : 0,
            textShadow: "0 0 60px rgba(0, 212, 255, 0.5)",
          }}
        >
          NexusAI
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 36,
            fontWeight: 400,
            color: "#00d4ff",
            letterSpacing: "0.1em",
            marginTop: 24,
            transform: `scale(${subtitleScale})`,
            opacity: subtitleScale > 0.1 ? 1 : 0,
            textTransform: "uppercase",
          }}
        >
          Intelligent Solutions for Tomorrow
        </p>

        {/* Tagline */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 24,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.7)",
            marginTop: 48,
            transform: `scale(${taglineScale})`,
            opacity: taglineScale > 0.1 ? 1 : 0,
          }}
        >
          Redefining the boundaries of artificial intelligence
        </p>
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
