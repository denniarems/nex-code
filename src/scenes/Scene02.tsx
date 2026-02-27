import React from "react";
import { useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Scene02Background } from "./Scene02Background";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene02Props {
  startFrame: number;
  duration?: number;
}

// Scene 2: Tagline - Emphasize depth through 3D text
export const Scene02: React.FC<Scene02Props> = ({
  startFrame = 0,
  duration = 450, // 15 seconds at 30fps
}) => {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  // Spring animations for UI elements - staggered entry
  const subtitleScale = useSpringScale(30);
  const bodyScale = useSpringScale(60);
  const ctaScale = useSpringScale(90);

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
          <Scene02Background />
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
          justifyContent: "flex-end",
          alignItems: "center",
          paddingBottom: 120,
        }}
      >
        {/* Tagline text */}
        <h2
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 64,
            fontWeight: 600,
            color: "#ffffff",
            letterSpacing: "-0.01em",
            margin: 0,
            transform: `scale(${subtitleScale})`,
            opacity: subtitleScale > 0.1 ? 1 : 0,
            textAlign: "center",
            maxWidth: 1200,
          }}
        >
          Pioneering the Future of{" "}
          <span style={{ color: "#00d4ff" }}>Artificial Intelligence</span>
        </h2>

        {/* Body text */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 28,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.8)",
            marginTop: 32,
            transform: `scale(${bodyScale})`,
            opacity: bodyScale > 0.1 ? 1 : 0,
            textAlign: "center",
            maxWidth: 900,
            lineHeight: 1.6,
          }}
        >
          We build intelligent systems that learn, adapt, and evolve—
          <br />
          transforming complex challenges into elegant solutions.
        </p>

        {/* CTA / decorative element */}
        <div
          style={{
            marginTop: 48,
            transform: `scale(${ctaScale})`,
            opacity: ctaScale > 0.1 ? 1 : 0,
            display: "flex",
            gap: 24,
          }}
        >
          <div
            style={{
              width: 80,
              height: 4,
              backgroundColor: "#00d4ff",
              borderRadius: 2,
            }}
          />
        </div>
      </div>

      {/* Transition to next scene */}
      <TransitionOverlay
        startFrame={transitionStartFrame}
        endFrame={sceneEndFrame}
        type="fade-out"
        color="#0a1628"
      />
    </div>
  );
};
