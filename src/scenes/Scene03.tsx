import React from "react";
import { useCurrentFrame } from "remotion";
import { Scene03Background } from "./Scene03Background";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene03Props {
  startFrame: number;
  duration?: number;
}

// Scene 3: The Problem - Display pain points with fragmented shards
export const Scene03: React.FC<Scene03Props> = ({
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

  // Pain points - displayed sequentially
  const painPoints = [
    {
      title: "Data Silos",
      description: "Information trapped in disconnected systems",
    },
    {
      title: "Slow Decisions",
      description: "Weeks of analysis for critical choices",
    },
    {
      title: "Scaling Challenges",
      description: "Systems that crumble under growth",
    },
  ];

  // Animate each pain point entry at different times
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
        <Scene03Background />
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
            marginBottom: 64,
            textAlign: "center",
          }}
        >
          The <span style={{ color: "#ff6b6b" }}>Problem</span>
        </h2>

        {/* Pain Points Cards */}
        <div
          style={{
            display: "flex",
            gap: 32,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {painPoints.map((point, index) => {
            const cardScale = useSpringScale(30 + index * 40);

            return (
              <div
                key={index}
                style={{
                  width: 400,
                  padding: "40px 32px",
                  backgroundColor: "rgba(20, 30, 50, 0.9)",
                  borderRadius: 16,
                  border: "1px solid rgba(255, 107, 107, 0.3)",
                  transform: `scale(${cardScale})`,
                  opacity: cardScale > 0.1 ? 1 : 0,
                  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)",
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    backgroundColor: "rgba(255, 107, 107, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 24,
                    fontSize: 24,
                    color: "#ff6b6b",
                  }}
                >
                  {index + 1}
                </div>
                <h3
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 28,
                    fontWeight: 600,
                    color: "#ffffff",
                    margin: "0 0 12px 0",
                  }}
                >
                  {point.title}
                </h3>
                <p
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 18,
                    fontWeight: 400,
                    color: "rgba(255, 255, 255, 0.7)",
                    margin: 0,
                    lineHeight: 1.5,
                  }}
                >
                  {point.description}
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
        color="#0a1628"
      />
    </div>
  );
};
