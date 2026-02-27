import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { Scene05Background } from "./Scene05Background";
import { TransitionOverlay } from "../components/TransitionOverlay";

interface Scene05Props {
  startFrame: number;
  duration?: number;
}

// Scene 5: Market Opportunity - TAM, SAM, SOM with 3D bar chart
export const Scene05: React.FC<Scene05Props> = ({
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

  // Market metrics data
  const marketMetrics = [
    {
      label: "TAM",
      value: "$2.4T",
      description: "Total Addressable Market",
      color: "#00d4ff",
    },
    {
      label: "SAM",
      value: "$480B",
      description: "Serviceable Available Market",
      color: "#00ffff",
    },
    {
      label: "SOM",
      value: "$48B",
      description: "Serviceable Obtainable Market",
      color: "#0088ff",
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
        <Scene05Background />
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
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          Market <span style={{ color: "#00d4ff" }}>Opportunity</span>
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 32,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.8)",
            margin: 0,
            marginBottom: 64,
            textAlign: "center",
          }}
        >
          The global AI infrastructure market is poised for explosive growth
        </p>

        {/* Market Metrics Cards */}
        <div
          style={{
            display: "flex",
            gap: 48,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {marketMetrics.map((metric, index) => {
            const cardScale = interpolate(
              relativeFrame,
              [0, 60 + index * 50],
              [0, 1],
              { extrapolateRight: "clamp" },
            );

            return (
              <div
                key={metric.label}
                style={{
                  width: 320,
                  padding: "32px 24px",
                  backgroundColor: "rgba(0, 20, 40, 0.7)",
                  borderRadius: 16,
                  border: `1px solid ${metric.color}40`,
                  backdropFilter: "blur(10px)",
                  transform: `scale(${cardScale})`,
                  opacity: cardScale > 0.1 ? 1 : 0,
                  boxShadow: `0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px ${metric.color}15`,
                }}
              >
                {/* Label */}
                <div
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 18,
                    fontWeight: 600,
                    color: metric.color,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 8,
                  }}
                >
                  {metric.label}
                </div>

                {/* Value */}
                <div
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 56,
                    fontWeight: 700,
                    color: "#ffffff",
                    marginBottom: 8,
                    textShadow: `0 0 30px ${metric.color}50`,
                  }}
                >
                  {metric.value}
                </div>

                {/* Description */}
                <div
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 15,
                    fontWeight: 400,
                    color: "rgba(255, 255, 255, 0.6)",
                    lineHeight: 1.4,
                  }}
                >
                  {metric.description}
                </div>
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
