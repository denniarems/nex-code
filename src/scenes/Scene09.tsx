import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene09Props {
  startFrame: number;
  duration?: number;
}

// Scene 9: Competitive Landscape — comparison table
export const Scene09: React.FC<Scene09Props> = ({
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
  const tableScale = useSpringScale(50);

  const headers = ["Platform", "Models", "Billing", "Fixed Price", "Multi-Vendor", "BYOK", "Latency"];

  const rows = [
    { cells: ["NexusAI ✦", "Curated 20+", "Flat Tier", "✔", "✔", "✔", "~8ms"], isUs: true },
    { cells: ["OpenRouter", "300+", "Pay-as-you-go", "✘", "✔", "✔", "25-40ms"], isUs: false },
    { cells: ["AIMLAPI", "400+", "Prepaid Credits", "✘", "✔", "✘", "N/A"], isUs: false },
    { cells: ["Alibaba", "8 OSS", "Flat Tier", "✔", "✘", "✘", "N/A"], isUs: false },
    { cells: ["Cursor", "Limited", "Subscription", "✔", "✘", "✘", "Native"], isUs: false },
    { cells: ["Together AI", "OSS", "Per-token", "✘", "✘", "✘", "~980ms"], isUs: false },
  ];

  return (
    <div style={{ width: 1920, height: 1080, position: "relative", backgroundColor: "transparent" }}>
      <div style={{ position: "absolute", inset: 0, zIndex: 0 }} />
      <div style={{
        position: "absolute", inset: 0, zIndex: 10, pointerEvents: "none",
        display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "0 80px",
      }}>
        <div style={{
          fontFamily: "IBM Plex Mono, monospace", fontSize: 18, fontWeight: 500,
          color: "#8B5CF6", letterSpacing: "0.15em", textTransform: "uppercase",
          marginBottom: 12, transform: `scale(${titleScale})`, opacity: titleScale > 0.1 ? 1 : 0,
        }}>Competitive Landscape</div>

        <h2 style={{
          fontFamily: "Inter, -apple-system, sans-serif", fontSize: 64, fontWeight: 700,
          color: "#ffffff", margin: "0 0 40px", textAlign: "center",
          transform: `scale(${titleScale})`, opacity: titleScale > 0.1 ? 1 : 0,
        }}>
          How We <span style={{ color: "#8B5CF6" }}>Compare</span>
        </h2>

        <div style={{
          transform: `scale(${tableScale})`, opacity: tableScale > 0.1 ? 1 : 0,
          width: "100%", maxWidth: 1600,
        }}>
          {/* Header */}
          <div style={{ display: "grid", gridTemplateColumns: `repeat(${headers.length}, 1fr)`, gap: 2, marginBottom: 4 }}>
            {headers.map((h) => (
              <div key={h} style={{
                padding: "14px 12px", backgroundColor: "rgba(139,92,246,0.15)",
                border: "1px solid rgba(139,92,246,0.3)", textAlign: "center",
                fontFamily: "IBM Plex Mono, monospace", fontSize: 14, fontWeight: 600, color: "#8B5CF6",
              }}>{h}</div>
            ))}
          </div>

          {/* Rows */}
          {rows.map((row, rowIdx) => {
            const rowOpacity = interpolate(relativeFrame, [50 + rowIdx * 25, 80 + rowIdx * 25], [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={rowIdx} style={{
                display: "grid", gridTemplateColumns: `repeat(${headers.length}, 1fr)`,
                gap: 2, marginBottom: 2, opacity: rowOpacity,
              }}>
                {row.cells.map((cell, colIdx) => {
                  const isCheck = cell === "✔";
                  const isCross = cell === "✘";
                  return (
                    <div key={colIdx} style={{
                      padding: "14px 12px",
                      backgroundColor: row.isUs ? "rgba(99,102,241,0.1)" : "rgba(255,255,255,0.03)",
                      border: row.isUs ? "1px solid rgba(99,102,241,0.25)" : "1px solid transparent",
                      textAlign: "center",
                      fontFamily: "Inter, -apple-system, sans-serif", fontSize: 15, fontWeight: row.isUs ? 600 : 400,
                      color: isCheck ? "#4ade80" : isCross ? "#f87171" : row.isUs ? "#ffffff" : "rgba(255,255,255,0.7)",
                    }}>{cell}</div>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      <TransitionOverlay startFrame={transitionStartFrame} endFrame={sceneEndFrame} type="fade-out" color="#000000" />
    </div>
  );
};

