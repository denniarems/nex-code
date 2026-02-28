import React from "react";
import { useCurrentFrame } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene03Props {
  startFrame: number;
  duration?: number;
}

// Scene 3: Our Solution — unified tiered multi-model subscription
export const Scene03: React.FC<Scene03Props> = ({
  startFrame = 0,
  duration = 450,
}) => {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  if (relativeFrame < 0 || relativeFrame > duration + 30) {
    return null;
  }

  const sceneEndFrame = startFrame + duration;
  const transitionStartFrame = sceneEndFrame - 30;

  const titleScale = useSpringScale(20);
  const subtitleScale = useSpringScale(50);

  const features = [
    {
      title: "Single API Endpoint",
      description:
        "One key to access all top-tier open-source models. No juggling multiple accounts or credentials.",
      icon: "🔑",
    },
    {
      title: "Predictable Billing",
      description:
        "Fixed monthly tiers with defined usage caps — hours or requests. No surprise charges ever.",
      icon: "📊",
    },
    {
      title: "Zero Vendor Lock-In",
      description:
        "\"Bring your own tool\" flexibility. Works with any IDE or development environment seamlessly.",
      icon: "🔓",
    },
  ];

  const tools = ["Qwen Code", "Claude Code", "Cline", "OpenClaw"];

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
          padding: "0 100px",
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
            marginBottom: 12,
            textAlign: "center",
            transform: `scale(${titleScale})`,
            opacity: titleScale > 0.1 ? 1 : 0,
          }}
        >
          Our <span style={{ color: "#00d4ff" }}>Solution</span>
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 28,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.85)",
            margin: 0,
            marginBottom: 56,
            textAlign: "center",
            transform: `scale(${subtitleScale})`,
            opacity: subtitleScale > 0.1 ? 1 : 0,
          }}
        >
          A unified, tiered multi-model subscription
        </p>

        {/* Feature Cards */}
        <div
          style={{
            display: "flex",
            gap: 32,
            justifyContent: "center",
            marginBottom: 40,
          }}
        >
          {features.map((feature, index) => {
            const cardScale = useSpringScale(70 + index * 40);
            return (
              <div
                key={feature.title}
                style={{
                  width: 380,
                  padding: "32px 28px",
                  backgroundColor: "rgba(0, 40, 60, 0.7)",
                  borderRadius: 16,
                  border: "1px solid rgba(0, 212, 255, 0.25)",
                  backdropFilter: "blur(10px)",
                  transform: `scale(${cardScale})`,
                  opacity: cardScale > 0.1 ? 1 : 0,
                  boxShadow: "0 20px 60px rgba(0, 0, 0, 0.3)",
                }}
              >
                <div style={{ fontSize: 32, marginBottom: 16 }}>
                  {feature.icon}
                </div>
                <h3
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 24,
                    fontWeight: 600,
                    color: "#00d4ff",
                    margin: "0 0 10px 0",
                  }}
                >
                  {feature.title}
                </h3>
                <p
                  style={{
                    fontFamily:
                      "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 16,
                    fontWeight: 400,
                    color: "rgba(255, 255, 255, 0.75)",
                    margin: 0,
                    lineHeight: 1.6,
                  }}
                >
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Integrations Row */}
        <div
          style={{
            display: "flex",
            gap: 20,
            justifyContent: "center",
          }}
        >
          {tools.map((tool, index) => {
            const toolScale = useSpringScale(190 + index * 25);
            return (
              <div
                key={tool}
                style={{
                  padding: "10px 22px",
                  backgroundColor: "rgba(0, 212, 255, 0.1)",
                  borderRadius: 24,
                  border: "1px solid rgba(0, 212, 255, 0.3)",
                  fontFamily: "IBM Plex Mono, monospace",
                  fontSize: 14,
                  fontWeight: 500,
                  color: "#00d4ff",
                  transform: `scale(${toolScale})`,
                  opacity: toolScale > 0.1 ? 1 : 0,
                }}
              >
                {tool}
              </div>
            );
          })}
        </div>
      </div>

      <TransitionOverlay
        startFrame={transitionStartFrame}
        endFrame={sceneEndFrame}
        type="fade-out"
        color="#000000"
      />
    </div>
  );
};
