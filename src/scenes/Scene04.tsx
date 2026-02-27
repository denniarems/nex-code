import React from "react";
import { useCurrentFrame } from "remotion";
import { Scene04Background } from "./Scene04Background";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene04Props {
  startFrame: number;
  duration?: number;
}

// Scene 4: Our Solution - Focus on NexusAI brand with crystalline icosahedra
export const Scene04: React.FC<Scene04Props> = ({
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

  // Solution highlights
  const highlights = [
    {
      title: "Unified Intelligence",
      description: "Single source of truth for all your data",
    },
    {
      title: "Real-time Insights",
      description: "Instant analysis when you need it",
    },
    {
      title: "Infinite Scale",
      description: "Built to grow with your ambitions",
    },
  ];

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        position: "relative",
        backgroundColor: "#0a1628",
      }}
    >
      {/* Layer 1: 3D Background */}
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Scene04Background />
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
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            margin: 0,
            marginBottom: 24,
            textAlign: "center",
          }}
        >
          Our <span style={{ color: "#00d4ff" }}>Solution</span>
        </h2>

        {/* NexusAI Brand emphasis */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 36,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.9)",
            margin: 0,
            marginBottom: 64,
            textAlign: "center",
          }}
        >
          Introducing <strong style={{ color: "#00d4ff" }}>NexusAI</strong> —
          Your intelligent partner in growth
        </p>

        {/* Solution Highlights */}
        <div
          style={{
            display: "flex",
            gap: 32,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {highlights.map((highlight, index) => {
            const cardScale = useSpringScale(30 + index * 40);

            return (
              <div
                key={index}
                style={{
                  width: 380,
                  padding: "36px 28px",
                  backgroundColor: "rgba(0, 50, 80, 0.6)",
                  borderRadius: 16,
                  border: "1px solid rgba(0, 212, 255, 0.3)",
                  backdropFilter: "blur(10px)",
                  transform: `scale(${cardScale})`,
                  opacity: cardScale > 0.1 ? 1 : 0,
                  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
                }}
              >
                <div
                  style={{
                    width: 56,
                    height: 56,
                    borderRadius: 12,
                    backgroundColor: "rgba(0, 212, 255, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 24,
                    fontSize: 28,
                    color: "#00d4ff",
                  }}
                >
                  ✦
                </div>
                <h3
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 26,
                    fontWeight: 600,
                    color: "#ffffff",
                    margin: "0 0 12px 0",
                  }}
                >
                  {highlight.title}
                </h3>
                <p
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 17,
                    fontWeight: 400,
                    color: "rgba(255, 255, 255, 0.75)",
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {highlight.description}
                </p>
              </div>
            );
          })}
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
