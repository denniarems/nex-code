import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene11Props {
  startFrame: number;
  duration?: number;
}

// Scene 11: Legal Strategy — 3 phases
export const Scene11: React.FC<Scene11Props> = ({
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

  const phases = [
    { num: "01", title: "Phase 1 — Open-Source First", body: "Launch with 100% legally clear open-source models. Zero liability. Build user base, revenue, and infrastructure.", color: "#10B981", tag: "Now → 6 months", delay: 50 },
    { num: "02", title: "Phase 2 — BYOK for Proprietary", body: "Introduce Bring-Your-Own-Key. User supplies API keys — NexusAI routes, earns commission. Legal liability stays with user.", color: "#F59E0B", tag: "6 → 18 months", delay: 110 },
    { num: "03", title: "Phase 3 — Official Reseller Agreements", body: "With proven user base + revenue, negotiate official reseller/partner agreements with OpenAI, Anthropic, Google.", color: "#6366F1", tag: "18 months+", delay: 170 },
  ];

  return (
    <div style={{ width: 1920, height: 1080, position: "relative", backgroundColor: "transparent" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }} />
      <div style={{
        position: "absolute", inset: 0, zIndex: 10, pointerEvents: "none",
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 120px",
      }}>
        <div style={{
          fontFamily: "IBM Plex Mono, monospace", fontSize: 18, fontWeight: 500,
          color: "#F59E0B", letterSpacing: "0.15em", textTransform: "uppercase",
          marginBottom: 12, transform: `scale(${titleScale})`, opacity: titleScale > 0.1 ? 1 : 0,
        }}>Compliance & IP</div>

        <h2 style={{
          fontFamily: "Inter, -apple-system, sans-serif", fontSize: 64, fontWeight: 700,
          color: "#ffffff", margin: "0 0 48px", textAlign: "center",
          transform: `scale(${titleScale})`, opacity: titleScale > 0.1 ? 1 : 0,
        }}>
          Legal <span style={{ color: "#F59E0B" }}>Strategy</span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 24, width: "100%", maxWidth: 1100 }}>
          {phases.map((phase, idx) => {
            const phaseOpacity = interpolate(relativeFrame, [phase.delay, phase.delay + 30], [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const phaseX = interpolate(relativeFrame, [phase.delay, phase.delay + 30], [-80, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            // Connector line between phases
            const connectorHeight = idx < phases.length - 1
              ? interpolate(relativeFrame, [phase.delay + 30, phase.delay + 60], [0, 24],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
              : 0;

            return (
              <React.Fragment key={phase.num}>
                <div style={{
                  display: "flex", alignItems: "flex-start", gap: 24,
                  padding: "24px 28px", backgroundColor: "rgba(0, 20, 40, 0.7)",
                  borderRadius: 14, borderLeft: `4px solid ${phase.color}`,
                  opacity: phaseOpacity, transform: `translateX(${phaseX}px)`,
                }}>
                  <div style={{
                    fontFamily: "IBM Plex Mono, monospace", fontSize: 36, fontWeight: 800,
                    color: phase.color, opacity: 0.3, flexShrink: 0, lineHeight: 1,
                  }}>{phase.num}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontFamily: "Inter, -apple-system, sans-serif", fontSize: 22, fontWeight: 600,
                      color: "#ffffff", marginBottom: 8,
                    }}>{phase.title}</div>
                    <div style={{
                      fontFamily: "Inter, -apple-system, sans-serif", fontSize: 15, fontWeight: 400,
                      color: "rgba(255,255,255,0.7)", lineHeight: 1.6,
                    }}>{phase.body}</div>
                  </div>
                  <div style={{
                    padding: "6px 14px", backgroundColor: `${phase.color}20`,
                    borderRadius: 16, border: `1px solid ${phase.color}40`,
                    fontFamily: "IBM Plex Mono, monospace", fontSize: 12, fontWeight: 500,
                    color: phase.color, whiteSpace: "nowrap", flexShrink: 0,
                  }}>{phase.tag}</div>
                </div>
                {idx < phases.length - 1 && (
                  <div style={{
                    width: 2, height: connectorHeight, backgroundColor: "rgba(255,255,255,0.15)",
                    marginLeft: 48, borderRadius: 1,
                  }} />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <TransitionOverlay startFrame={transitionStartFrame} endFrame={sceneEndFrame} type="fade-out" color="#000000" />
    </div>
  );
};

