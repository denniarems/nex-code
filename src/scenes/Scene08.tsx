import React from "react";
import { useCurrentFrame } from "remotion";
import { Scene08Background } from "./Scene08Background";
import { TransitionOverlay } from "../components/TransitionOverlay";

interface Scene08Props {
  startFrame: number;
  duration?: number;
}

// Scene 8: Technical Architecture - 3D Node Graph
export const Scene08: React.FC<Scene08Props> = ({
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
  const transitionStartFrame = sceneEndFrame - 30;

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        position: "relative",
        backgroundColor: "#0d1117",
      }}
    >
      {/* Layer 1: 3D Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Scene08Background />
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
          padding: "0 120px",
        }}
      >
        {/* Section Title */}
        <h2
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 64,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            margin: 0,
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          Technical <span style={{ color: "#58a6ff" }}>Architecture</span>
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 28,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.7)",
            margin: 0,
            marginBottom: 48,
            textAlign: "center",
          }}
        >
          A layered approach to intelligent data processing
        </p>

        {/* Layer Labels */}
        <div
          style={{
            display: "flex",
            gap: 24,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {[
            { layer: "Input", color: "#7ee787" },
            { layer: "Processing", color: "#58a6ff" },
            { layer: "Storage", color: "#d2a8ff" },
            { layer: "Output", color: "#ffa657" },
          ].map((item, index) => (
            <div
              key={index}
              style={{
                padding: "8px 20px",
                backgroundColor: "rgba(30, 30, 30, 0.7)",
                borderRadius: 20,
                border: `1px solid ${item.color}40`,
                fontFamily:
                  "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                fontSize: 14,
                fontWeight: 500,
                color: item.color,
              }}
            >
              {item.layer} Layer
            </div>
          ))}
        </div>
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
