import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene06Props {
  startFrame: number;
  duration?: number;
}

// Scene 6: Mitigating Legal Risks — open-source focus
export const Scene06: React.FC<Scene06Props> = ({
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
  const warningScale = useSpringScale(60);

  // Transition from warning to shield at mid-point
  const shieldProgress = interpolate(
    relativeFrame,
    [200, 260],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const warnings = [
    {
      provider: "OpenAI",
      restriction: "Explicitly prohibits resale or redistribution of API access",
      icon: "⚠️",
    },
    {
      provider: "Anthropic",
      restriction: "Actively blocks unauthorized third-party clients",
      icon: "🚫",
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
        {/* Title */}
        <h2
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 72,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            margin: 0,
            marginBottom: 48,
            textAlign: "center",
            transform: `scale(${titleScale})`,
            opacity: titleScale > 0.1 ? 1 : 0,
          }}
        >
          Mitigating <span style={{ color: "#4ade80" }}>Legal Risks</span>
        </h2>

        {/* Phase 1: Warning Cards (fade out as shield appears) */}
        <div
          style={{
            display: "flex",
            gap: 40,
            justifyContent: "center",
            marginBottom: 40,
            opacity: 1 - shieldProgress * 0.7,
            transform: `scale(${warningScale}) translateY(${shieldProgress * -30}px)`,
          }}
        >
          {warnings.map((warning) => (
            <div
              key={warning.provider}
              style={{
                width: 440,
                padding: "32px 28px",
                backgroundColor: "rgba(40, 15, 15, 0.8)",
                borderRadius: 16,
                border: "1px solid rgba(239, 68, 68, 0.35)",
                boxShadow: "0 20px 60px rgba(0, 0, 0, 0.4)",
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 12 }}>
                {warning.icon}
              </div>
              <h3
                style={{
                  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                  fontSize: 24,
                  fontWeight: 600,
                  color: "#f87171",
                  margin: "0 0 10px 0",
                }}
              >
                {warning.provider}
              </h3>
              <p
                style={{
                  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                  fontSize: 16,
                  fontWeight: 400,
                  color: "rgba(255, 255, 255, 0.7)",
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {warning.restriction}
              </p>
            </div>
          ))}
        </div>

        {/* Phase 2: Open Source Shield (fades in) */}
        <div
          style={{
            opacity: shieldProgress,
            transform: `scale(${0.8 + shieldProgress * 0.2}) translateY(${(1 - shieldProgress) * 30}px)`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          {/* Shield Icon */}
          <div
            style={{
              width: 100,
              height: 100,
              borderRadius: "50%",
              background: "linear-gradient(135deg, rgba(74, 222, 128, 0.2), rgba(74, 222, 128, 0.05))",
              border: "2px solid #4ade80",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 50px rgba(74, 222, 128, 0.3)",
              fontSize: 48,
            }}
          >
            🛡️
          </div>

          <h3
            style={{
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: 36,
              fontWeight: 700,
              color: "#4ade80",
              margin: 0,
              textAlign: "center",
            }}
          >
            Open Source First
          </h3>

          <p
            style={{
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: 20,
              fontWeight: 400,
              color: "rgba(255, 255, 255, 0.8)",
              margin: 0,
              textAlign: "center",
              maxWidth: 700,
              lineHeight: 1.6,
            }}
          >
            Initial launch focuses exclusively on top-tier open-source models — ensuring
            infrastructure stability, legal compliance, and community trust.
          </p>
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
