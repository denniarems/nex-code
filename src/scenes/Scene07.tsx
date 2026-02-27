import React from "react";
import { useCurrentFrame } from "remotion";
import { Scene07Background } from "./Scene07Background";
import { TransitionOverlay } from "../components/TransitionOverlay";

interface Scene07Props {
  startFrame: number;
  duration?: number;
}

// Scene 7: Model Catalog - Two glowing spheres representing different models
export const Scene07: React.FC<Scene07Props> = ({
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

  // Model catalog items
  const models = [
    {
      name: "GPT-4o",
      description: "Flagship multimodal model",
      accent: "#00d4ff", // Cyan
    },
    {
      name: "Claude 3.5",
      description: "Advanced reasoning & analysis",
      accent: "#ff6b35", // Orange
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
        <Scene07Background />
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
          Model <span style={{ color: "#00d4ff" }}>Catalog</span>
        </h2>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 36,
            fontWeight: 300,
            color: "rgba(255, 255, 255, 0.9)",
            margin: 0,
            marginBottom: 80,
            textAlign: "center",
          }}
        >
          Industry-leading AI models,{" "}
          <strong style={{ color: "#00d4ff" }}>unified</strong> in one platform
        </p>

        {/* Model Cards */}
        <div
          style={{
            display: "flex",
            gap: 64,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {models.map((model, index) => (
            <div
              key={index}
              style={{
                width: 420,
                padding: "40px 32px",
                backgroundColor: "rgba(0, 20, 40, 0.7)",
                borderRadius: 20,
                border: `1px solid ${model.accent}40`,
                backdropFilter: "blur(20px)",
                boxShadow: `0 0 60px ${model.accent}20, 0 20px 60px rgba(0, 0, 0, 0.4)`,
                textAlign: "center",
              }}
            >
              {/* Model Icon/Indicator */}
              <div
                style={{
                  width: 80,
                  height: 80,
                  borderRadius: "50%",
                  background: `linear-gradient(135deg, ${model.accent}40, ${model.accent}10)`,
                  border: `2px solid ${model.accent}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 28px auto",
                  boxShadow: `0 0 30px ${model.accent}40`,
                }}
              >
                <span style={{ fontSize: 32, color: model.accent }}>⚡</span>
              </div>

              {/* Model Name */}
              <h3
                style={{
                  fontFamily:
                    "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                  fontSize: 32,
                  fontWeight: 600,
                  color: "#ffffff",
                  margin: "0 0 12px 0",
                }}
              >
                {model.name}
              </h3>

              {/* Model Description */}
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
                {model.description}
              </p>

              {/* Accent indicator */}
              <div
                style={{
                  marginTop: 24,
                  height: 3,
                  width: 60,
                  backgroundColor: model.accent,
                  borderRadius: 2,
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              />
            </div>
          ))}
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
