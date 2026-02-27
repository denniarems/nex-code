import React from "react";
import { useCurrentFrame, useVideoConfig, spring, interpolate } from "remotion";

interface TierCarouselProps {
  startFrame: number;
  duration: number;
}

interface Tier {
  name: string;
  price: string;
  period: string;
  features: string[];
  accentColor: string;
  highlight?: boolean;
}

const TIERS: Tier[] = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    features: ["5 Projects", "Basic Analytics", "Email Support", "API Access"],
    accentColor: "#00d4ff",
  },
  {
    name: "Pro",
    price: "$99",
    period: "/month",
    features: [
      "Unlimited Projects",
      "Advanced Analytics",
      "Priority Support",
      "API Access",
      "Custom Integrations",
    ],
    accentColor: "#ff6b35",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "$299",
    period: "/month",
    features: [
      "Dedicated Infrastructure",
      "Custom SLA",
      "24/7 Phone Support",
      "On-premise Option",
      "White-label",
    ],
    accentColor: "#a855f7",
  },
];

const TIER_CARD_WIDTH = 380;
const TIER_CARD_HEIGHT = 520;
const CAROUSEL_GAP = 40;

export const TierCarousel: React.FC<TierCarouselProps> = ({
  startFrame,
  duration,
}) => {
  const frame = useCurrentFrame();
  const { fps, width } = useVideoConfig();
  const relativeFrame = frame - startFrame;

  // Auto-advance timing: 5 seconds per tier (150 frames at 30fps)
  const framesPerTier = Math.floor(duration / TIERS.length);

  // Calculate which tier should be visible based on time
  const targetTierIndex = Math.min(
    Math.floor(relativeFrame / framesPerTier),
    TIERS.length - 1,
  );

  // Use spring for smooth sliding
  const slidePosition = spring({
    frame: relativeFrame,
    fps,
    config: {
      damping: 15,
      stiffness: 100,
      mass: 0.8,
    },
  });

  const centerOffset = (width - TIER_CARD_WIDTH) / 2;

  return (
    <div
      style={{
        position: "relative",
        width:
          TIERS.length * TIER_CARD_WIDTH +
          (TIERS.length - 1) * CAROUSEL_GAP +
          200,
        height: TIER_CARD_HEIGHT + 100,
        overflow: "visible",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {TIERS.map((tier, index) => {
        // Interpolate position based on frame
        const currentX = interpolate(
          slidePosition,
          [index - 1, index, index + 1],
          [
            centerOffset - (index - 1) * (TIER_CARD_WIDTH + CAROUSEL_GAP),
            centerOffset - index * (TIER_CARD_WIDTH + CAROUSEL_GAP),
            centerOffset - (index + 1) * (TIER_CARD_WIDTH + CAROUSEL_GAP),
          ],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          },
        );

        // Calculate scale and opacity for non-active tiers
        const distanceFromActive = Math.abs(index - targetTierIndex);
        const isActive = index === targetTierIndex;
        const isNearActive = distanceFromActive <= 1;

        const scale = isActive ? 1 : isNearActive ? 0.9 : 0.8;
        const opacity = isActive ? 1 : isNearActive ? 0.6 : 0.3;

        return (
          <div
            key={tier.name}
            style={{
              position: "absolute",
              left: 0,
              width: TIER_CARD_WIDTH,
              height: TIER_CARD_HEIGHT,
              transform: `translateX(${currentX}px) scale(${scale})`,
              opacity,
              transition: "opacity 0.3s ease",
            }}
          >
            <TierCard tier={tier} isActive={isActive} />
          </div>
        );
      })}
    </div>
  );
};

interface TierCardProps {
  tier: Tier;
  isActive: boolean;
}

const TierCard: React.FC<TierCardProps> = ({ tier, isActive }) => {
  const frame = useCurrentFrame();

  // Entrance animation
  const entranceProgress = spring({
    frame: frame % 150, // Reset per tier change
    fps: 30,
    config: { damping: 12, stiffness: 100 },
  });

  return (
    <div
      style={{
        width: TIER_CARD_WIDTH,
        height: TIER_CARD_HEIGHT,
        borderRadius: 24,
        padding: 32,
        display: "flex",
        flexDirection: "column",
        // Glassmorphism styling
        background: tier.highlight
          ? `linear-gradient(135deg, ${tier.accentColor}22, ${tier.accentColor}11)`
          : "rgba(255, 255, 255, 0.08)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: `1px solid ${tier.highlight ? tier.accentColor : "rgba(255, 255, 255, 0.15)"}`,
        boxShadow: tier.highlight
          ? `0 0 60px ${tier.accentColor}44, 0 20px 40px rgba(0, 0, 0, 0.3)`
          : "0 20px 40px rgba(0, 0, 0, 0.2)",
        transform: isActive
          ? "translateY(0)"
          : `translateY(${(1 - entranceProgress) * 20}px)`,
        opacity: entranceProgress,
      }}
    >
      {/* Tier Name */}
      <h3
        style={{
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: 28,
          fontWeight: 600,
          color: tier.accentColor,
          margin: 0,
          marginBottom: 8,
          textAlign: "center",
        }}
      >
        {tier.name}
      </h3>

      {/* Price */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "center",
          marginBottom: 24,
        }}
      >
        <span
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 56,
            fontWeight: 700,
            color: "#ffffff",
            textShadow: `0 0 30px ${tier.accentColor}66`,
          }}
        >
          {tier.price}
        </span>
        <span
          style={{
            fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 18,
            color: "rgba(255, 255, 255, 0.6)",
            marginLeft: 4,
          }}
        >
          {tier.period}
        </span>
      </div>

      {/* Features */}
      <div style={{ flex: 1 }}>
        {tier.features.map((feature, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: 12,
            }}
          >
            {/* Checkmark */}
            <div
              style={{
                width: 20,
                height: 20,
                borderRadius: "50%",
                backgroundColor: `${tier.accentColor}33`,
                border: `1px solid ${tier.accentColor}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2 6L5 9L10 3"
                  stroke={tier.accentColor}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span
              style={{
                fontFamily:
                  "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
                fontSize: 16,
                color: "rgba(255, 255, 255, 0.9)",
              }}
            >
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <button
        style={{
          width: "100%",
          padding: "16px 24px",
          borderRadius: 12,
          border: "none",
          background: tier.highlight
            ? `linear-gradient(135deg, ${tier.accentColor}, ${tier.accentColor}cc)`
            : "rgba(255, 255, 255, 0.1)",
          color: "#ffffff",
          fontFamily: "Inter, -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: 16,
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.2s ease",
          boxShadow: tier.highlight
            ? `0 4px 20px ${tier.accentColor}66`
            : "none",
        }}
      >
        {tier.highlight ? "Get Started" : "Choose Plan"}
      </button>
    </div>
  );
};
