import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene14Props {
  startFrame: number;
  duration?: number;
}

// Scene 14: Outro — brand recall + contact
export const Scene14: React.FC<Scene14Props> = ({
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

  const logoScale = useSpringScale(10);
  const tagline1Scale = useSpringScale(50);
  const tagline2Scale = useSpringScale(70);
  const contactScale = useSpringScale(110);

  // Divider line grows from center
  const dividerWidth = interpolate(relativeFrame, [80, 110], [0, 200],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // Fade out at end
  const fadeOut = interpolate(relativeFrame, [duration - 35, duration], [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <div style={{ width: 1920, height: 1080, position: "relative", backgroundColor: "transparent" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }} />
      <div style={{
        position: "absolute", inset: 0, zIndex: 10, pointerEvents: "none",
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
        opacity: fadeOut,
      }}>
        {/* Brand Name */}
        <h1 style={{
          fontFamily: "Inter, -apple-system, sans-serif", fontSize: 96, fontWeight: 800,
          color: "#ffffff", letterSpacing: "-0.03em", margin: 0,
          transform: `scale(${logoScale})`, opacity: logoScale > 0.1 ? 1 : 0,
          textShadow: "0 0 80px rgba(0, 212, 255, 0.4)",
        }}>NexusAI</h1>

        {/* Tagline */}
        <p style={{
          fontFamily: "Inter, -apple-system, sans-serif", fontSize: 28, fontWeight: 300,
          fontStyle: "italic", color: "#06B6D4", margin: "20px 0 4px",
          transform: `scale(${tagline1Scale})`, opacity: tagline1Scale > 0.1 ? 1 : 0,
          textAlign: "center",
        }}>One API key. Every top AI model.</p>

        <p style={{
          fontFamily: "Inter, -apple-system, sans-serif", fontSize: 28, fontWeight: 300,
          fontStyle: "italic", color: "#06B6D4", margin: 0,
          transform: `scale(${tagline2Scale})`, opacity: tagline2Scale > 0.1 ? 1 : 0,
          textAlign: "center",
        }}>Zero surprise bills.</p>

        {/* Divider */}
        <div style={{
          width: dividerWidth, height: 2, backgroundColor: "rgba(255,255,255,0.2)",
          borderRadius: 1, marginTop: 40, marginBottom: 40,
        }} />

        {/* Contact */}
        <div style={{
          transform: `scale(${contactScale})`, opacity: contactScale > 0.1 ? 1 : 0,
          textAlign: "center",
        }}>
          <p style={{
            fontFamily: "IBM Plex Mono, monospace", fontSize: 22, fontWeight: 400,
            color: "rgba(255,255,255,0.4)", margin: 0,
          }}>hello@nexusai.dev &nbsp;•&nbsp; nexusai.dev</p>
        </div>
      </div>

      <TransitionOverlay startFrame={transitionStartFrame} endFrame={sceneEndFrame} type="fade-out" color="#000000" />
    </div>
  );
};

