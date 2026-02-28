import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene01Props {
  startFrame: number;
  duration?: number;
}

// Scene 1: Market Opportunity & The Hook
export const Scene01: React.FC<Scene01Props> = ({
  startFrame = 0,
  duration = 450,
}) => {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  // Spring animations for staggered entry
  const titleScale = useSpringScale(20);
  const subtitleScale = useSpringScale(50);
  const stat1Scale = useSpringScale(80);
  const stat2Scale = useSpringScale(110);
  const stat3Scale = useSpringScale(140);

  if (relativeFrame < 0 || relativeFrame > duration + 30) {
    return null;
  }

  const sceneEndFrame = startFrame + duration;
  const transitionStartFrame = sceneEndFrame - 30;

  // Animate the dollar value counter
  const counterValue = interpolate(
    relativeFrame,
    [60, 160],
    [0, 127],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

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
            fontSize: 18,
            fontWeight: 500,
            color: "#00d4ff",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: 16,
            transform: `scale(${titleScale})`,
            opacity: titleScale > 0.1 ? 1 : 0,
          }}
        >
          Market Opportunity
        </div>

        {/* Hero Number */}
        <h1
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 140,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
            transform: `scale(${subtitleScale})`,
            opacity: subtitleScale > 0.1 ? 1 : 0,
            textShadow: "0 0 80px rgba(0, 212, 255, 0.4)",
            lineHeight: 1,
          }}
        >
          ${Math.round(counterValue)}B
        </h1>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 28,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.8)",
            marginTop: 16,
            marginBottom: 64,
            transform: `scale(${subtitleScale})`,
            opacity: subtitleScale > 0.1 ? 1 : 0,
            textAlign: "center",
          }}
        >
          AI Coding Assistant Market by 2030–2032
        </p>

        {/* Stat Cards */}
        <div
          style={{
            display: "flex",
            gap: 40,
            justifyContent: "center",
          }}
        >
          {[
            { label: "Low Estimate", value: "$14.62B", scale: stat1Scale, color: "#00d4ff" },
            { label: "High Estimate", value: "$127B", scale: stat2Scale, color: "#00ffcc" },
            { label: "CAGR", value: "Up to 48%", scale: stat3Scale, color: "#7c3aed" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                width: 300,
                padding: "28px 24px",
                backgroundColor: "rgba(0, 20, 40, 0.7)",
                borderRadius: 16,
                border: `1px solid ${stat.color}40`,
                backdropFilter: "blur(10px)",
                transform: `scale(${stat.scale})`,
                opacity: stat.scale > 0.1 ? 1 : 0,
                boxShadow: `0 20px 60px rgba(0, 0, 0, 0.4), 0 0 40px ${stat.color}15`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: "IBM Plex Mono, monospace",
                  fontSize: 14,
                  fontWeight: 500,
                  color: stat.color,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                {stat.label}
              </div>
              <div
                style={{
                  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                  fontSize: 44,
                  fontWeight: 700,
                  color: "#ffffff",
                  textShadow: `0 0 30px ${stat.color}50`,
                }}
              >
                {stat.value}
              </div>
            </div>
          ))}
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
