import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene10Props {
  startFrame: number;
  duration?: number;
}

// Scene 10: Business Model — 4 revenue streams
export const Scene10: React.FC<Scene10Props> = ({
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
  const subtitleScale = useSpringScale(40);

  const streams = [
    { icon: "💰", title: "Tier Subscriptions", body: "$8 / $19 / $60 / $200-$600 per seat. Core recurring MRR.", pct: 70, color: "#10B981", delay: 40 },
    { icon: "🔑", title: "BYOK Premium Add-On", body: "5–10% commission on traffic via user-supplied API keys.", pct: 15, color: "#F59E0B", delay: 80 },
    { icon: "👥", title: "Team & Enterprise Seats", body: "Volume licensing, RBAC, SSO, SLA guarantees for orgs 5–500.", pct: 10, color: "#6366F1", delay: 120 },
    { icon: "⚙️", title: "Priority & Support Tiers", body: "Dedicated routing, 99.99% SLA, priority model access.", pct: 5, color: "#06B6D4", delay: 160 },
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
          color: "#10B981", letterSpacing: "0.15em", textTransform: "uppercase",
          marginBottom: 12, transform: `scale(${titleScale})`, opacity: titleScale > 0.1 ? 1 : 0,
        }}>Revenue Engine</div>

        <h2 style={{
          fontFamily: "Inter, -apple-system, sans-serif", fontSize: 64, fontWeight: 700,
          color: "#ffffff", margin: "0 0 48px", textAlign: "center",
          transform: `scale(${subtitleScale})`, opacity: subtitleScale > 0.1 ? 1 : 0,
        }}>
          Business <span style={{ color: "#10B981" }}>Model</span>
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, width: "100%", maxWidth: 1200 }}>
          {streams.map((stream) => {
            const cardOpacity = interpolate(relativeFrame, [stream.delay, stream.delay + 30], [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const cardY = interpolate(relativeFrame, [stream.delay, stream.delay + 30], [50, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const pctValue = interpolate(relativeFrame, [stream.delay + 10, stream.delay + 50], [0, stream.pct],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

            return (
              <div key={stream.title} style={{
                display: "flex", alignItems: "center", gap: 20,
                padding: "20px 24px", backgroundColor: "rgba(0, 20, 40, 0.7)",
                borderRadius: 14, borderLeft: `4px solid ${stream.color}`,
                opacity: cardOpacity, transform: `translateY(${cardY}px)`,
              }}>
                <div style={{ fontSize: 32, flexShrink: 0 }}>{stream.icon}</div>
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontFamily: "Inter, -apple-system, sans-serif", fontSize: 20, fontWeight: 600,
                    color: "#ffffff", marginBottom: 4,
                  }}>{stream.title}</div>
                  <div style={{
                    fontFamily: "Inter, -apple-system, sans-serif", fontSize: 14, fontWeight: 400,
                    color: "rgba(255,255,255,0.65)", lineHeight: 1.5,
                  }}>{stream.body}</div>
                </div>
                <div style={{
                  padding: "8px 18px", backgroundColor: `${stream.color}20`,
                  borderRadius: 20, border: `1px solid ${stream.color}50`,
                  fontFamily: "IBM Plex Mono, monospace", fontSize: 22, fontWeight: 700,
                  color: stream.color, flexShrink: 0,
                }}>{Math.round(pctValue)}%</div>
              </div>
            );
          })}
        </div>
      </div>

      <TransitionOverlay startFrame={transitionStartFrame} endFrame={sceneEndFrame} type="fade-out" color="#000000" />
    </div>
  );
};

