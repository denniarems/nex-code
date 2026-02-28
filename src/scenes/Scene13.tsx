import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene13Props {
  startFrame: number;
  duration?: number;
}

// Scene 13: The Ask — $3.5M seed round
export const Scene13: React.FC<Scene13Props> = ({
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

  const chipScale = useSpringScale(10);
  const titleScale = useSpringScale(20);

  const countUp = interpolate(relativeFrame, [20, 80], [0, 3.5],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const funds = [
    { label: "Engineering & Gateway Infrastructure", pct: 45, amt: "$1.575M", color: "#6366F1", delay: 80 },
    { label: "Compliance, Legal & Partner Agreements", pct: 20, amt: "$700K", color: "#F59E0B", delay: 105 },
    { label: "Sales, Marketing & Community Growth", pct: 20, amt: "$700K", color: "#10B981", delay: 130 },
    { label: "Operations & Runway (18 mo.)", pct: 15, amt: "$525K", color: "#06B6D4", delay: 155 },
  ];

  const milestones = [
    { q: "Q2 '26", t: "Public beta, OSS models" },
    { q: "Q3 '26", t: "5K paying users" },
    { q: "Q4 '26", t: "BYOK + Image add-on" },
    { q: "Q1 '27", t: "Proprietary partnerships" },
    { q: "Q2 '27", t: "Video add-on, 25K users" },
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
          color: "#6366F1", letterSpacing: "0.15em", textTransform: "uppercase",
          marginBottom: 12, transform: `scale(${chipScale})`, opacity: chipScale > 0.1 ? 1 : 0,
        }}>The Ask</div>

        <h2 style={{
          fontFamily: "Inter, -apple-system, sans-serif", fontSize: 80, fontWeight: 800,
          color: "#ffffff", margin: "0 0 8px", textAlign: "center",
          transform: `scale(${titleScale})`, opacity: titleScale > 0.1 ? 1 : 0,
          textShadow: "0 0 60px rgba(99,102,241,0.4)",
        }}>${countUp.toFixed(1)}M Seed Round</h2>

        <p style={{
          fontFamily: "Inter, -apple-system, sans-serif", fontSize: 22, fontWeight: 300,
          color: "rgba(255,255,255,0.7)", marginTop: 0, marginBottom: 40,
          opacity: interpolate(relativeFrame, [55, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}>Building the universal AI gateway</p>

        <div style={{ display: "flex", gap: 48, width: "100%", maxWidth: 1400 }}>
          {/* Use of Funds */}
          <div style={{ flex: 1 }}>
            <div style={{
              fontFamily: "IBM Plex Mono, monospace", fontSize: 14, fontWeight: 500,
              color: "rgba(255,255,255,0.5)", marginBottom: 16, letterSpacing: "0.1em", textTransform: "uppercase",
              opacity: interpolate(relativeFrame, [65, 80], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}>Use of Funds</div>
            {funds.map((fund) => {
              const barWidth = interpolate(relativeFrame, [fund.delay, fund.delay + 40], [0, fund.pct],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const pctCount = interpolate(relativeFrame, [fund.delay, fund.delay + 40], [0, fund.pct],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <div key={fund.label} style={{ marginBottom: 14 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontFamily: "Inter, -apple-system, sans-serif", fontSize: 14, color: "rgba(255,255,255,0.7)" }}>{fund.label}</span>
                    <span style={{ fontFamily: "IBM Plex Mono, monospace", fontSize: 14, color: fund.color, fontWeight: 600 }}>{Math.round(pctCount)}% · {fund.amt}</span>
                  </div>
                  <div style={{ height: 8, backgroundColor: "rgba(255,255,255,0.08)", borderRadius: 4 }}>
                    <div style={{ height: 8, width: `${barWidth}%`, backgroundColor: fund.color, borderRadius: 4, transition: "none" }} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Milestones */}
          <div style={{ width: 360 }}>
            <div style={{
              fontFamily: "IBM Plex Mono, monospace", fontSize: 14, fontWeight: 500,
              color: "rgba(255,255,255,0.5)", marginBottom: 16, letterSpacing: "0.1em", textTransform: "uppercase",
              opacity: interpolate(relativeFrame, [160, 180], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}>Milestones</div>
            {milestones.map((ms, idx) => {
              const msOpacity = interpolate(relativeFrame, [190 + idx * 20, 210 + idx * 20], [0, 1],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <div key={ms.q} style={{
                  display: "flex", gap: 12, alignItems: "center", marginBottom: 12, opacity: msOpacity,
                }}>
                  <div style={{
                    padding: "4px 10px", backgroundColor: "rgba(99,102,241,0.15)", borderRadius: 8,
                    fontFamily: "IBM Plex Mono, monospace", fontSize: 12, fontWeight: 600, color: "#6366F1",
                    flexShrink: 0,
                  }}>{ms.q}</div>
                  <div style={{ fontFamily: "Inter, -apple-system, sans-serif", fontSize: 14, color: "rgba(255,255,255,0.7)" }}>{ms.t}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <TransitionOverlay startFrame={transitionStartFrame} endFrame={sceneEndFrame} type="fade-out" color="#000000" />
    </div>
  );
};

