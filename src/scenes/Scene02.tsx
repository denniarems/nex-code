import React from "react";
import { useCurrentFrame } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene02Props {
  startFrame: number;
  duration?: number;
}

// Scene 2: The Core Problem — subscription fragmentation & unpredictable costs
export const Scene02: React.FC<Scene02Props> = ({
  startFrame = 0,
  duration = 450,
}) => {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  const titleScale = useSpringScale(20);
  const card1Scale = useSpringScale(60);
  const card2Scale = useSpringScale(100);
  const logosScale = useSpringScale(140);

  if (relativeFrame < 0 || relativeFrame > duration + 30) {
    return null;
  }

  const sceneEndFrame = startFrame + duration;
  const transitionStartFrame = sceneEndFrame - 30;

  const painPoints = [
    {
      title: "Subscription Fragmentation",
      description:
        "Developers spend $20–$200+/month across disparate services just to access the right models for different tasks.",
      icon: "💸",
    },
    {
      title: "Unpredictable Costs",
      description:
        "Every time a superior model is released, developers are forced into yet another disruptive subscription switch.",
      icon: "🔄",
    },
  ];

  const providers = ["Claude", "GPT", "Cursor", "Copilot"];

  return (
    <div
      style={{
        width: 1920,
        height: 1080,
        position: "relative",
        backgroundColor: "transparent",
      }}
    >
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }} />

      {/* DOM Overlay */}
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
        {/* Title */}
        <h2
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            margin: 0,
            marginBottom: 56,
            textAlign: "center",
            transform: `scale(${titleScale})`,
            opacity: titleScale > 0.1 ? 1 : 0,
          }}
        >
          The Core <span style={{ color: "#ff6b6b" }}>Problem</span>
        </h2>

        {/* Pain Point Cards */}
        <div
          style={{
            display: "flex",
            gap: 40,
            justifyContent: "center",
            marginBottom: 48,
          }}
        >
          {painPoints.map((point, index) => {
            const scale = index === 0 ? card1Scale : card2Scale;
            return (
              <div
                key={point.title}
                style={{
                  width: 520,
                  padding: "36px 32px",
                  backgroundColor: "rgba(30, 15, 15, 0.85)",
                  borderRadius: 16,
                  border: "1px solid rgba(255, 107, 107, 0.3)",
                  transform: `scale(${scale})`,
                  opacity: scale > 0.1 ? 1 : 0,
                  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)",
                }}
              >
                <div
                  style={{
                    fontSize: 36,
                    marginBottom: 16,
                  }}
                >
                  {point.icon}
                </div>
                <h3
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 26,
                    fontWeight: 600,
                    color: "#ff6b6b",
                    margin: "0 0 12px 0",
                  }}
                >
                  {point.title}
                </h3>
                <p
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 17,
                    fontWeight: 400,
                    color: "rgba(255, 255, 255, 0.75)",
                    margin: 0,
                    lineHeight: 1.6,
                  }}
                >
                  {point.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Provider Logos Row */}
        <div
          style={{
            display: "flex",
            gap: 24,
            justifyContent: "center",
            transform: `scale(${logosScale})`,
            opacity: logosScale > 0.1 ? 1 : 0,
          }}
        >
          {providers.map((provider) => (
            <div
              key={provider}
              style={{
                padding: "10px 24px",
                backgroundColor: "rgba(255, 107, 107, 0.12)",
                borderRadius: 24,
                border: "1px solid rgba(255, 107, 107, 0.25)",
                fontFamily:
                  "IBM Plex Mono, monospace",
                fontSize: 15,
                fontWeight: 500,
                color: "rgba(255, 255, 255, 0.7)",
              }}
            >
              {provider}
            </div>
          ))}
        </div>
      </div>

      <TransitionOverlay
        startFrame={transitionStartFrame}
        endFrame={sceneEndFrame}
        type="fade-out"
        color="#0a1628"
      />
    </div>
  );
};
