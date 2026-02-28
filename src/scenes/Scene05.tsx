import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { TransitionOverlay } from "../components/TransitionOverlay";
import { useSpringScale } from "../hooks/useDeterministic";

interface Scene05Props {
  startFrame: number;
  duration?: number;
}

// Scene 5: Competitive Advantage — comparison matrix
export const Scene05: React.FC<Scene05Props> = ({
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
  const tableScale = useSpringScale(60);

  const columns = [
    { name: "Our Service", color: "#00d4ff", highlight: true },
    { name: "OpenRouter", color: "#ff6b35" },
    { name: "Cursor / IDEs", color: "#a855f7" },
  ];

  const rows = [
    {
      label: "Pricing Model",
      values: ["Fixed Monthly Tiers", "Pay-as-you-go / Credits", "Bundled IDE Subscription"],
    },
    {
      label: "Cost Predictability",
      values: ["✓ Guaranteed", "✗ Variable", "~ Partial"],
    },
    {
      label: "Vendor Lock-In",
      values: ["✓ None", "~ Low", "✗ High (Walled Garden)"],
    },
    {
      label: "Tool Flexibility",
      values: ["✓ Any IDE / Tool", "✓ Any IDE / Tool", "✗ Proprietary Only"],
    },
    {
      label: "Usage Quotas",
      values: ["✓ Generous & Fixed", "✗ Pay-per-token", "~ Limited Credits"],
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
          padding: "0 100px",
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
          Competitive <span style={{ color: "#00d4ff" }}>Advantage</span>
        </h2>

        {/* Matrix Table */}
        <div
          style={{
            transform: `scale(${tableScale})`,
            opacity: tableScale > 0.1 ? 1 : 0,
            width: "100%",
            maxWidth: 1400,
          }}
        >
          {/* Header Row */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "200px 1fr 1fr 1fr",
              gap: 2,
              marginBottom: 4,
            }}
          >
            <div /> {/* Empty corner */}
            {columns.map((col) => (
              <div
                key={col.name}
                style={{
                  padding: "16px 20px",
                  backgroundColor: col.highlight
                    ? `${col.color}20`
                    : "rgba(255, 255, 255, 0.05)",
                  borderRadius: "12px 12px 0 0",
                  border: col.highlight
                    ? `1px solid ${col.color}50`
                    : "1px solid rgba(255, 255, 255, 0.1)",
                  borderBottom: "none",
                  textAlign: "center",
                  fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                  fontSize: 20,
                  fontWeight: 600,
                  color: col.color,
                }}
              >
                {col.name}
              </div>
            ))}
          </div>

          {/* Data Rows */}
          {rows.map((row, rowIdx) => {
            const rowOpacity = interpolate(
              relativeFrame,
              [60 + rowIdx * 30, 90 + rowIdx * 30],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
            );

            return (
              <div
                key={row.label}
                style={{
                  display: "grid",
                  gridTemplateColumns: "200px 1fr 1fr 1fr",
                  gap: 2,
                  marginBottom: 2,
                  opacity: rowOpacity,
                }}
              >
                {/* Row Label */}
                <div
                  style={{
                    padding: "14px 16px",
                    backgroundColor: "rgba(255, 255, 255, 0.03)",
                    fontFamily: "IBM Plex Mono, monospace",
                    fontSize: 14,
                    fontWeight: 500,
                    color: "rgba(255, 255, 255, 0.7)",
                    display: "flex",
                    alignItems: "center",
                    borderRadius: rowIdx === rows.length - 1 ? "0 0 0 12px" : 0,
                  }}
                >
                  {row.label}
                </div>

                {/* Row Values */}
                {row.values.map((value, colIdx) => {
                  const col = columns[colIdx];
                  const isPositive = value.startsWith("✓");
                  const isNegative = value.startsWith("✗");

                  return (
                    <div
                      key={`${row.label}-${colIdx}`}
                      style={{
                        padding: "14px 16px",
                        backgroundColor: col.highlight
                          ? `${col.color}08`
                          : "rgba(255, 255, 255, 0.02)",
                        borderLeft: col.highlight
                          ? `1px solid ${col.color}20`
                          : "none",
                        borderRight: col.highlight
                          ? `1px solid ${col.color}20`
                          : "none",
                        fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                        fontSize: 15,
                        fontWeight: 400,
                        color: isPositive
                          ? "#4ade80"
                          : isNegative
                            ? "#f87171"
                            : "rgba(255, 255, 255, 0.6)",
                        textAlign: "center",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius:
                          rowIdx === rows.length - 1 && colIdx === columns.length - 1
                            ? "0 0 12px 0"
                            : 0,
                      }}
                    >
                      {value}
                    </div>
                  );
                })}
              </div>
            );
          })}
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
