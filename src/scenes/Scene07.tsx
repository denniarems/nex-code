import React from "react";
import { useCurrentFrame } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene07Props {
  startFrame: number;
  duration?: number;
}

// Scene 7: Implementation Roadmap — 3-phase timeline
export const Scene07: React.FC<Scene07Props> = ({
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

  const phases = [
    {
      phase: "Phase 1",
      title: "Open-Source Launch",
      description:
        "Core open-source subscription targeting developers. Mid-tier pricing at $20–$50/month with LiteLLM gateway.",
      color: "#00d4ff",
      icon: "🚀",
    },
    {
      phase: "Phase 2",
      title: "BYOK Integration",
      description:
        "\"Bring Your Own Key\" for proprietary models like GPT-4 and Claude. Monetized via small admin fee, legally insulated.",
      color: "#4ade80",
      icon: "🔑",
    },
    {
      phase: "Phase 3",
      title: "Official Partnerships",
      description:
        "Leverage loyal user base to negotiate official reseller agreements with proprietary providers from strength.",
      color: "#f59e0b",
      icon: "🤝",
    },
  ];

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
          Implementation <span style={{ color: "#00d4ff" }}>Roadmap</span>
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 22,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.7)",
            margin: 0,
            marginBottom: 56,
            textAlign: "center",
            transform: `scale(${subtitleScale})`,
            opacity: subtitleScale > 0.1 ? 1 : 0,
          }}
        >
          Foundation: AI Gateway powered by LiteLLM — fast, cost-effective
        </p>

        {/* Timeline Cards */}
        <div
          style={{
            display: "flex",
            gap: 32,
            justifyContent: "center",
            alignItems: "stretch",
          }}
        >
          {phases.map((phase, index) => {
            const cardScale = useSpringScale(70 + index * 50);
            return (
              <div
                key={phase.phase}
                style={{
                  width: 380,
                  padding: "32px 28px",
                  backgroundColor: `rgba(0, 20, 40, 0.7)`,
                  borderRadius: 16,
                  border: `1px solid ${phase.color}35`,
                  backdropFilter: "blur(10px)",
                  transform: `scale(${cardScale})`,
                  opacity: cardScale > 0.1 ? 1 : 0,
                  boxShadow: `0 20px 60px rgba(0, 0, 0, 0.3), 0 0 40px ${phase.color}10`,
                  display: "flex",
                  flexDirection: "column",
                  position: "relative",
                }}
              >
                {/* Phase Badge */}
                <div
                  style={{
                    fontFamily: "IBM Plex Mono, monospace",
                    fontSize: 13,
                    fontWeight: 600,
                    color: phase.color,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 12,
                  }}
                >
                  {phase.phase}
                </div>

                {/* Icon */}
                <div style={{ fontSize: 32, marginBottom: 12 }}>
                  {phase.icon}
                </div>

                {/* Card Title */}
                <h3
                  style={{
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 24,
                    fontWeight: 600,
                    color: "#ffffff",
                    margin: "0 0 12px 0",
                  }}
                >
                  {phase.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 15,
                    fontWeight: 400,
                    color: "rgba(255, 255, 255, 0.7)",
                    margin: 0,
                    lineHeight: 1.6,
                    flex: 1,
                  }}
                >
                  {phase.description}
                </p>

                {/* Accent bottom bar */}
                <div
                  style={{
                    marginTop: 20,
                    height: 3,
                    width: 50,
                    backgroundColor: phase.color,
                    borderRadius: 2,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Connecting arrows between cards */}
        <div
          style={{
            display: "flex",
            gap: 0,
            justifyContent: "center",
            marginTop: -260,
            pointerEvents: "none",
            position: "relative",
            width: "100%",
          }}
        >
          {[0, 1].map((i) => {
            const arrowScale = useSpringScale(150 + i * 40);
            return (
              <div
                key={i}
                style={{
                  width: 380 + 32,
                  display: "flex",
                  justifyContent: "flex-end",
                  alignItems: "center",
                  opacity: arrowScale > 0.1 ? arrowScale * 0.5 : 0,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 2,
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      right: -6,
                      top: -4,
                      width: 0,
                      height: 0,
                      borderTop: "5px solid transparent",
                      borderBottom: "5px solid transparent",
                      borderLeft: "8px solid rgba(255, 255, 255, 0.3)",
                    }}
                  />
                </div>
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
