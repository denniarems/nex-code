import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene12Props {
  startFrame: number;
  duration?: number;
}

// Scene 12: Future Roadmap — 3 modality cards
export const Scene12: React.FC<Scene12Props> = ({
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

  const modalities = [
    { icon: "🖼️", title: "Image Generation", models: ["DALL-E 3.5", "Midjourney v7", "FLUX.2 Max", "Imagen 4", "Ideogram + Reve"], revenue: "+$39/mo", launch: "Q3 2026", color: "#EC4899", delay: 50 },
    { icon: "🎙️", title: "Audio & Speech", models: ["ElevenLabs v3+", "OpenAI Voice", "Suno v5", "Udio Allegro", "Fish Speech 1.5"], revenue: "+$29/mo", launch: "Q4 2026", color: "#F59E0B", delay: 100 },
    { icon: "🎬", title: "Video Generation", models: ["Google Veo 3.2", "OpenAI Sora 2", "Kling 3.0", "Runway Gen-4.5", "Wan2.2 / LTX-2"], revenue: "+$59/mo", launch: "Q1 2027", color: "#06B6D4", delay: 150 },
  ];

  return (
    <div style={{ width: 1920, height: 1080, position: "relative", backgroundColor: "transparent" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }} />
      <div style={{
        position: "absolute", inset: 0, zIndex: 10, pointerEvents: "none",
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 100px",
      }}>
        <div style={{
          fontFamily: "IBM Plex Mono, monospace", fontSize: 18, fontWeight: 500,
          color: "#EC4899", letterSpacing: "0.15em", textTransform: "uppercase",
          marginBottom: 12, transform: `scale(${titleScale})`, opacity: titleScale > 0.1 ? 1 : 0,
        }}>Beyond Code</div>

        <h2 style={{
          fontFamily: "Inter, -apple-system, sans-serif", fontSize: 64, fontWeight: 700,
          color: "#ffffff", margin: "0 0 48px", textAlign: "center",
          transform: `scale(${titleScale})`, opacity: titleScale > 0.1 ? 1 : 0,
        }}>
          Future <span style={{ color: "#EC4899" }}>Roadmap</span>
        </h2>

        <div style={{ display: "flex", gap: 32, justifyContent: "center" }}>
          {modalities.map((mod) => {
            const cardOpacity = interpolate(relativeFrame, [mod.delay, mod.delay + 30], [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const cardY = interpolate(relativeFrame, [mod.delay, mod.delay + 30], [100, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const cardScale = interpolate(relativeFrame, [mod.delay, mod.delay + 30], [0.9, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

            return (
              <div key={mod.title} style={{
                width: 420, padding: "28px 24px", backgroundColor: "rgba(0, 20, 40, 0.7)",
                borderRadius: 16, border: `1px solid ${mod.color}30`,
                opacity: cardOpacity, transform: `translateY(${cardY}px) scale(${cardScale})`,
              }}>
                <div style={{ fontSize: 40, marginBottom: 12 }}>{mod.icon}</div>
                <div style={{
                  fontFamily: "Inter, -apple-system, sans-serif", fontSize: 24, fontWeight: 600,
                  color: mod.color, marginBottom: 16,
                }}>{mod.title}</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 16 }}>
                  {mod.models.map((model, mIdx) => {
                    const modelOpacity = interpolate(relativeFrame, [mod.delay + 40 + mIdx * 8, mod.delay + 48 + mIdx * 8], [0, 1],
                      { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                    return (
                      <div key={model} style={{
                        fontFamily: "Inter, -apple-system, sans-serif", fontSize: 14, fontWeight: 400,
                        color: "rgba(255,255,255,0.7)", opacity: modelOpacity,
                        paddingLeft: 12, borderLeft: `2px solid ${mod.color}30`,
                      }}>✓ {model}</div>
                    );
                  })}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{
                    padding: "6px 14px", backgroundColor: `${mod.color}20`, borderRadius: 16,
                    border: `1px solid ${mod.color}40`, fontFamily: "IBM Plex Mono, monospace",
                    fontSize: 14, fontWeight: 600, color: mod.color,
                  }}>{mod.revenue}</div>
                  <div style={{
                    fontFamily: "IBM Plex Mono, monospace", fontSize: 12, fontWeight: 500,
                    color: "rgba(255,255,255,0.5)",
                  }}>{mod.launch}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <TransitionOverlay startFrame={transitionStartFrame} endFrame={sceneEndFrame} type="fade-out" color="#000000" />
    </div>
  );
};

