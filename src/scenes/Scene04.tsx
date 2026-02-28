import React from "react";
import { useCurrentFrame } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene04Props {
  startFrame: number;
  duration?: number;
}

// Scene 4: Market Validation — Alibaba Cloud proof-of-concept
export const Scene04: React.FC<Scene04Props> = ({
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
  const card1Scale = useSpringScale(90);
  const card2Scale = useSpringScale(120);
  const bodyScale = useSpringScale(160);

  const plans = [
    {
      name: "Lite",
      price: "$10",
      features: ["Basic coding models", "Standard rate limits", "Community support"],
      color: "#f59e0b",
    },
    {
      name: "Pro",
      price: "$50",
      features: ["Top-tier open-source models", "Higher rate limits", "Priority support", "Advanced tools"],
      color: "#f97316",
      highlight: true,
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
          padding: "0 120px",
        }}
      >
        {/* Section Label */}
        <div
          style={{
            fontFamily: "IBM Plex Mono, monospace",
            fontSize: 16,
            fontWeight: 500,
            color: "#f59e0b",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 12,
            transform: `scale(${titleScale})`,
            opacity: titleScale > 0.1 ? 1 : 0,
          }}
        >
          Alibaba Cloud — Feb 2026
        </div>

        {/* Title */}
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
            transform: `scale(${titleScale})`,
            opacity: titleScale > 0.1 ? 1 : 0,
          }}
        >
          Market <span style={{ color: "#f59e0b" }}>Validation</span>
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 26,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.8)",
            margin: 0,
            marginBottom: 48,
            textAlign: "center",
            maxWidth: 900,
            transform: `scale(${subtitleScale})`,
            opacity: subtitleScale > 0.1 ? 1 : 0,
          }}
        >
          The "Ultimate Coding Plan" proves developers actively want structured,
          multi-model subscriptions
        </p>

        {/* Pricing Cards */}
        <div
          style={{
            display: "flex",
            gap: 48,
            justifyContent: "center",
            marginBottom: 40,
          }}
        >
          {plans.map((plan, index) => {
            const scale = index === 0 ? card1Scale : card2Scale;
            return (
              <div
                key={plan.name}
                style={{
                  width: 360,
                  padding: "36px 32px",
                  backgroundColor: plan.highlight
                    ? `rgba(245, 158, 11, 0.08)`
                    : "rgba(20, 15, 10, 0.7)",
                  borderRadius: 20,
                  border: `1px solid ${plan.color}${plan.highlight ? "60" : "30"}`,
                  backdropFilter: "blur(10px)",
                  transform: `scale(${scale})`,
                  opacity: scale > 0.1 ? 1 : 0,
                  boxShadow: plan.highlight
                    ? `0 0 50px ${plan.color}30, 0 20px 60px rgba(0, 0, 0, 0.4)`
                    : "0 20px 60px rgba(0, 0, 0, 0.3)",
                  textAlign: "center",
                }}
              >
                {/* Plan Name */}
                <div
                  style={{
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 22,
                    fontWeight: 600,
                    color: plan.color,
                    marginBottom: 8,
                  }}
                >
                  {plan.name}
                </div>

                {/* Price */}
                <div
                  style={{
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 56,
                    fontWeight: 800,
                    color: "#ffffff",
                    textShadow: `0 0 30px ${plan.color}50`,
                    marginBottom: 4,
                  }}
                >
                  {plan.price}
                </div>
                <div
                  style={{
                    fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                    fontSize: 16,
                    color: "rgba(255, 255, 255, 0.5)",
                    marginBottom: 24,
                  }}
                >
                  /month
                </div>

                {/* Features */}
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    style={{
                      fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                      fontSize: 15,
                      color: "rgba(255, 255, 255, 0.75)",
                      marginBottom: 8,
                      lineHeight: 1.5,
                    }}
                  >
                    ✓ {feature}
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        {/* Proof Text */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 20,
            fontWeight: 400,
            color: "rgba(255, 255, 255, 0.65)",
            textAlign: "center",
            maxWidth: 700,
            lineHeight: 1.5,
            transform: `scale(${bodyScale})`,
            opacity: bodyScale > 0.1 ? 1 : 0,
          }}
        >
          Successful execution serving as a powerful proof-of-concept with a clear value ladder
        </p>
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
