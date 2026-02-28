import React from "react";
import { useCurrentFrame } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene08Props {
  startFrame: number;
  duration?: number;
}

// Scene 8: The Ask / Outro
export const Scene08: React.FC<Scene08Props> = ({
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

  const logoScale = useSpringScale(30);
  const taglineScale = useSpringScale(70);
  const pillarsScale = useSpringScale(110);
  const ctaScale = useSpringScale(160);

  const pillars = [
    "Predictable Costs",
    "User Flexibility",
    "Legal Compliance",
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
        }}
      >
        {/* Brand Name */}
        <h1
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 120,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "-0.03em",
            margin: 0,
            transform: `scale(${logoScale})`,
            opacity: logoScale > 0.1 ? 1 : 0,
            textShadow: "0 0 80px rgba(0, 212, 255, 0.4)",
          }}
        >
          NexusAI
        </h1>

        {/* Tagline */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 32,
            fontWeight: 300,
            color: "#00d4ff",
            letterSpacing: "0.05em",
            marginTop: 16,
            marginBottom: 48,
            transform: `scale(${taglineScale})`,
            opacity: taglineScale > 0.1 ? 1 : 0,
            textAlign: "center",
          }}
        >
          The Future of Predictable AI Coding
        </p>

        {/* Value Pillars */}
        <div
          style={{
            display: "flex",
            gap: 32,
            justifyContent: "center",
            marginBottom: 56,
            transform: `scale(${pillarsScale})`,
            opacity: pillarsScale > 0.1 ? 1 : 0,
          }}
        >
          {pillars.map((pillar, index) => (
            <React.Fragment key={pillar}>
              <span
                style={{
                  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                  fontSize: 20,
                  fontWeight: 400,
                  color: "rgba(255, 255, 255, 0.7)",
                }}
              >
                {pillar}
              </span>
              {index < pillars.length - 1 && (
                <span
                  style={{
                    fontSize: 20,
                    color: "rgba(255, 255, 255, 0.2)",
                  }}
                >
                  •
                </span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{
            transform: `scale(${ctaScale})`,
            opacity: ctaScale > 0.1 ? 1 : 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div
            style={{
              padding: "16px 48px",
              backgroundColor: "rgba(0, 212, 255, 0.15)",
              borderRadius: 32,
              border: "1px solid rgba(0, 212, 255, 0.4)",
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: 20,
              fontWeight: 600,
              color: "#00d4ff",
              boxShadow: "0 0 40px rgba(0, 212, 255, 0.15)",
            }}
          >
            Join Us
          </div>

          <p
            style={{
              fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
              fontSize: 18,
              fontWeight: 300,
              color: "rgba(255, 255, 255, 0.5)",
              margin: 0,
              marginTop: 8,
            }}
          >
            Thank you
          </p>
        </div>

        {/* Decorative accent bar */}
        <div
          style={{
            marginTop: 40,
            width: 80,
            height: 3,
            backgroundColor: "#00d4ff",
            borderRadius: 2,
            opacity: ctaScale > 0.1 ? 0.5 : 0,
          }}
        />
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
