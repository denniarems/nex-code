# NexusAI Investor Pitch — Remotion Video Script
### Programmatic Scene-by-Scene Rendering Specification

**Version:** 1.0 | **Format:** 1920×1080 · 30fps · 16:9  
**Total Runtime:** ~4 min 30 sec (8,100 frames @ 30fps)  
**Stack:** Remotion 4.x · React 18 · Framer Motion · Tailwind CSS  
**Font:** `Sora` (display headings) + `IBM Plex Mono` (code/labels) + `Inter` (body)

---

## Global Design Tokens

```ts
// src/tokens.ts
export const C = {
  bg:      "#08091A",   // deep space background
  bg2:     "#0F1123",   // card surface
  navy:    "#151830",   // subtle section fills
  accent:  "#6366F1",   // indigo electric — primary brand
  accent2: "#8B5CF6",   // violet — secondary brand
  teal:    "#06B6D4",   // cyan — market / tech
  green:   "#10B981",   // emerald — solution / lite plan
  red:     "#EF4444",   // danger — problem highlights
  gold:    "#F59E0B",   // amber — ultra plan / highlights
  white:   "#FFFFFF",
  off:     "#E2E8F0",   // body text
  muted:   "#94A3B8",   // captions / secondary
  dim:     "#475569",   // borders / dividers
};

export const FPS = 30;
export const f = (seconds: number) => Math.round(seconds * FPS);
```

---

## Scene Registry

| # | Scene ID | Duration | Frames | Content |
|---|----------|----------|--------|---------|
| 01 | `SceneCover` | 8s | 0–240 | Title · NexusAI brand · 3 market stats |
| 02 | `SceneTagline` | 4s | 240–360 | Cinematic tagline transition |
| 03 | `SceneProblem` | 10s | 360–660 | 3 pain-point cards stagger in |
| 04 | `SceneSolution` | 9s | 660–930 | 4 feature cards grid reveal |
| 05 | `SceneMarket` | 10s | 930–1230 | 6 stats + animated bar chart |
| 06 | `SceneTiers` | 12s | 1230–1590 | 4 plan cards sequential slide-up |
| 07 | `SceneModelCatalog` | 9s | 1590–1860 | Prop vs OSS split columns |
| 08 | `SceneTechArch` | 10s | 1860–2160 | 4 stack layers cascade down |
| 09 | `SceneCompetitive` | 10s | 2160–2460 | Comparison table row-by-row |
| 10 | `SceneBusinessModel` | 9s | 2460–2730 | 4 revenue streams animate |
| 11 | `SceneLegalStrategy` | 9s | 2730–3000 | 3-phase roadmap timeline |
| 12 | `SceneFutureRoadmap` | 10s | 3000–3300 | Image / Audio / Video 3 columns |
| 13 | `SceneAsk` | 10s | 3300–3600 | Seed round · funds · milestones |
| 14 | `SceneOutro` | 7s | 3600–3810 | Logo loop · CTA |

---

## Scene Specifications

---

### Scene 01 — Cover (`SceneCover`) · 0–240 · 8s

**Concept:** Deep space. The NexusAI wordmark materializes from particles, then stat cards slide up from below.

#### Composition

```
src/scenes/SceneCover.tsx
```

#### Layout

```
┌─────────────────────────────────────────────────────────────────────┐
│  [6px left accent bar — #6366F1, full height]                       │
│                                                                     │
│  [CHIP: "INVESTOR DECK • 2026"]           [rocket icon — 90px]     │
│                                                                     │
│  NexusAI                                  [tinted rect top-right]  │
│  (64px · Sora · bold · #FFFFFF)                                    │
│                                                                     │
│  "The Unified AI Model Subscription                                │
│   for Modern Developers"                                           │
│  (20px · Inter · #E2E8F0)                                          │
│                                                                     │
│  ┌─────────────────────────────────────────────┐                   │
│  │  One API key. Every top AI model.           │  (italic · teal) │
│  │  Zero surprise bills.                       │                   │
│  └─────────────────────────────────────────────┘                   │
│                                                                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                         │
│  │  $127B   │  │   48%    │  │  $200+   │                         │
│  │ by 2032  │  │   CAGR   │  │ dev/mo   │                         │
│  └──────────┘  └──────────┘  └──────────┘                         │
└─────────────────────────────────────────────────────────────────────┘
```

#### Animation Timeline

| Frame | Event | Easing |
|-------|-------|--------|
| 0–10 | Black fade-in (opacity 0→1) | linear |
| 0–20 | Left accent bar height 0→100vh | `spring({ stiffness:80, damping:18 })` |
| 15–40 | "INVESTOR DECK" chip fade+translateY(20→0) | `spring` |
| 20–60 | "NexusAI" text: letter-by-letter reveal (staggered per char, 3fr each) | `interpolate` |
| 40–80 | Subtitle fade+translateY(30→0) | `spring({ mass:0.8 })` |
| 60–100 | Top-right tinted geometry scale(0.6→1) + opacity | `spring` |
| 80–120 | Tagline bar: width 0→full, then text fade in | `interpolate` |
| 100–150 | Stat card 1 slide-up + opacity | `spring({ stiffness:120 })` |
| 115–165 | Stat card 2 slide-up + opacity | same, 15fr delay |
| 130–180 | Stat card 3 slide-up + opacity | same, 30fr delay |
| 150–240 | Idle — subtle ambient shimmer on "NexusAI" (CSS hue-rotate keyframe) | CSS |

#### Code Skeleton

```tsx
import { AbsoluteFill, useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { Chip, StatCard, AccentBar } from "../components";

export const SceneCover: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleReveal = spring({ frame: frame - 20, fps, config: { stiffness: 60, damping: 15 } });
  const subtitleY = interpolate(spring({ frame: frame - 40, fps }), [0, 1], [30, 0]);
  const taglineW = interpolate(frame, [80, 120], [0, 1], { extrapolateRight: "clamp" });

  const stats = [
    { value: "$127B", label: "Market by 2032", delay: 100 },
    { value: "48%",   label: "CAGR",           delay: 115 },
    { value: "$200+", label: "Avg dev spend/mo",delay: 130 },
  ];

  return (
    <AbsoluteFill style={{ background: "#08091A", fontFamily: "Sora, sans-serif" }}>
      {/* Left accent bar */}
      <AccentBar color="#6366F1" animateFrom={0} />

      {/* Investor chip */}
      <Chip label="INVESTOR DECK  •  2026" x={64} y={72} bg="#6366F1" delay={15} />

      {/* Hero title — character stagger */}
      <div style={{ position: "absolute", left: 64, top: 152, fontSize: 128, fontWeight: 800, color: "#fff" }}>
        {"NexusAI".split("").map((char, i) => (
          <span key={i} style={{
            opacity: interpolate(frame, [20 + i*3, 35 + i*3], [0, 1], { extrapolateRight: "clamp" }),
            display: "inline-block",
          }}>{char}</span>
        ))}
      </div>

      {/* Subtitle */}
      <div style={{
        position: "absolute", left: 64, top: 360,
        fontSize: 40, color: "#E2E8F0", lineHeight: 1.4,
        opacity: interpolate(frame, [40, 70], [0, 1], { extrapolateRight: "clamp" }),
        transform: `translateY(${subtitleY}px)`,
      }}>
        The Unified AI Model Subscription<br />for Modern Developers
      </div>

      {/* Tagline bar */}
      <div style={{
        position: "absolute", left: 64, top: 608,
        width: `${taglineW * 1104}px`, overflow: "hidden",
        background: "#151830", border: "1px solid #475569",
        height: 80, display: "flex", alignItems: "center", justifyContent: "center",
      }}>
        <span style={{ color: "#06B6D4", fontStyle: "italic", fontSize: 26, whiteSpace: "nowrap" }}>
          One API key. Every top AI model. Zero surprise bills.
        </span>
      </div>

      {/* Stat cards */}
      {stats.map((s, i) => (
        <StatCard key={i} {...s} x={64 + i * 376} y={780} frame={frame} fps={fps} accentColor="#6366F1" />
      ))}

      {/* Top-right decoration */}
      <div style={{
        position: "absolute", right: -40, top: -80,
        width: 580, height: 450,
        background: "rgba(99,102,241,0.12)",
        transform: `scale(${interpolate(frame, [60, 100], [0.6, 1], { extrapolateRight: "clamp" })})`,
      }} />
    </AbsoluteFill>
  );
};
```

---

### Scene 02 — Cinematic Tagline Bridge (`SceneTagline`) · 240–360 · 4s

**Concept:** Full-screen dark background. A single line of text assembles word by word from left to right, then the camera pushes in and fades to black. Used as a breath between Cover and Problem.

#### Animation

```
frame 0–20:   Background: #08091A, opacity 0→1
frame 5–40:   "Developers deserve" — word-by-word fade+Y
frame 30–60:  "better." — appears in #6366F1, bold, large
frame 60–80:  Full line glows (box-shadow pulse on "better.")
frame 80–100: Scale entire text 1→1.08, opacity 1→0 (zoom+fade out)
frame 90–120: Black hold → transition to Scene 03
```

#### Code Skeleton

```tsx
export const SceneTagline: React.FC = () => {
  const frame = useCurrentFrame();
  const words = ["Developers", "deserve", "better."];
  const wordDelays = [5, 20, 35];
  const isBetter = (w: string) => w === "better.";

  return (
    <AbsoluteFill style={{ background: "#08091A", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{
        fontSize: 96, fontWeight: 800, color: "#fff",
        display: "flex", gap: 24,
        transform: `scale(${interpolate(frame, [80, 110], [1, 1.08], { extrapolateRight: "clamp" })})`,
        opacity: interpolate(frame, [80, 110], [1, 0], { extrapolateRight: "clamp" }),
      }}>
        {words.map((word, i) => (
          <span key={i} style={{
            color: isBetter(word) ? "#6366F1" : "#FFFFFF",
            opacity: interpolate(frame, [wordDelays[i], wordDelays[i] + 18], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(frame, [wordDelays[i], wordDelays[i] + 18], [20, 0], { extrapolateRight: "clamp" })}px)`,
            display: "inline-block",
            textShadow: isBetter(word) && frame > 60 ? "0 0 60px rgba(99,102,241,0.8)" : "none",
          }}>{word}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
```

---

### Scene 03 — The Problem (`SceneProblem`) · 360–660 · 10s

**Concept:** Red accent bar slams in from left. Headline fades in. Three problem cards stagger up from y+60, each with a pulsing left border glow.

#### Data

```ts
const problems = [
  {
    title: "Subscription Hell",
    body: "Devs juggle 4–7 subscriptions: Claude Pro, ChatGPT Plus (GPT-5), Gemini Advanced, Cursor, GitHub Copilot — paying $200+/month across siloed platforms with zero unified workflow.",
    color: "#F59E0B",  // gold
    icon: "⚠️",
    delay: 60,
  },
  {
    title: "Unpredictable Bills",
    body: "Pay-per-token pricing creates invoice shock. A single agentic coding session can burn through $50 in API credits. No fixed cost = no budget control.",
    color: "#EF4444",  // red
    icon: "⚠️",
    delay: 100,
  },
  {
    title: "Vendor Lock-In",
    body: "IDE-native tools like Cursor are deeply embedded. When a better model drops, switching is painful, disruptive, and requires new integrations from scratch.",
    color: "#8B5CF6",  // violet
    icon: "⚠️",
    delay: 140,
  },
];
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–12 | Red left bar height 0→100% (`spring`) |
| 10–30 | Chip "THE PROBLEM" fade in |
| 20–55 | Headline fade+translateY(30→0) |
| 60–120 | Problem card 1: translateY(60→0) + opacity 0→1 |
| 100–160 | Problem card 2: translateY(60→0) + opacity (40fr delay) |
| 140–200 | Problem card 3: translateY(60→0) + opacity (80fr delay) |
| 180–300 | All cards idle — left border pulses (opacity 0.6→1→0.6, 60fr cycle) |

#### Card Component Spec

```tsx
// Each ProblemCard:
// - background: #0F1123
// - border: 1px solid {color}
// - left accent strip: 6px wide, full card height, color
// - icon: 48×48, translateY animated on entry
// - title: 28px · Sora · bold · {color}
// - body: 22px · Inter · #E2E8F0 · line-height 1.6
// - card height: ~160px, width: 100%-128px margin

const ProblemCard: React.FC<{ title, body, color, icon, frame, delay, fps }> = (props) => {
  const progress = spring({ frame: props.frame - props.delay, fps: props.fps, config: { stiffness: 100, damping: 20 } });
  const pulseOpacity = Math.sin(((props.frame - 180) / 60) * Math.PI) * 0.3 + 0.7;

  return (
    <div style={{
      position: "relative", marginBottom: 24,
      background: "#0F1123",
      border: `1px solid ${props.color}`,
      boxShadow: `0 0 ${pulseOpacity * 20}px ${props.color}40`,
      borderRadius: 8, padding: "24px 32px 24px 48px",
      opacity: progress, transform: `translateY(${(1 - progress) * 60}px)`,
    }}>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 6, background: props.color, borderRadius: "8px 0 0 8px" }} />
      <div style={{ fontSize: 56, marginBottom: 8 }}>{props.icon}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color: props.color, marginBottom: 10 }}>{props.title}</div>
      <div style={{ fontSize: 22, color: "#E2E8F0", lineHeight: 1.6 }}>{props.body}</div>
    </div>
  );
};
```

---

### Scene 04 — Our Solution (`SceneSolution`) · 660–930 · 9s

**Concept:** Green accent bar. "One Platform. Every Top Model. Fixed Price." types in one word at a time. Subtitle fades. 4 feature cards pop in as a 2×2 grid with staggered scale(0.8→1) + opacity.

#### Data

```ts
const features = [
  { icon: "🔑", title: "Single API Key",        body: "Works with Claude Code, Cursor, Cline, Qwen Code, OpenClaw — any tool, instantly.", color: "#F59E0B" },
  { icon: "⚡", title: "Fixed Monthly Billing",  body: "Flat-rate tiers eliminate token shock. Budget with confidence every single month.", color: "#6366F1" },
  { icon: "📦", title: "Curated Model Catalog",  body: "Top proprietary (GPT-5, Claude Opus 4.6, Gemini 3 Pro) + elite open-source (DeepSeek V3.2, Kimi K2.5).", color: "#8B5CF6" },
  { icon: "🚀", title: "Auto Model Upgrades",    body: "When a new top model drops, it's added to your tier automatically — no plan switching.", color: "#06B6D4" },
];
// Grid positions: [top-left, top-right, bottom-left, bottom-right]
// Stagger delays: [80, 100, 120, 140] frames
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–12 | Green left bar in |
| 10–30 | Chip "OUR SOLUTION" |
| 25–70 | Headline word-by-word (4 words × 10fr each) |
| 55–90 | Subtitle paragraph fade |
| 80–130 | Feature card TL: scale(0.85→1) + opacity |
| 100–150 | Feature card TR: scale(0.85→1) + opacity |
| 120–170 | Feature card BL: scale(0.85→1) + opacity |
| 140–190 | Feature card BR: scale(0.85→1) + opacity |
| 190–270 | Idle — cards shimmer (subtle border glow cycle) |

#### Feature Card Spec

```tsx
const FeatureCard: React.FC<{ icon, title, body, color, frame, delay, fps }> = (props) => {
  const p = spring({ frame: props.frame - props.delay, fps: props.fps, config: { stiffness: 180, damping: 22 } });
  return (
    <div style={{
      background: "#0F1123", border: `1px solid ${props.color}`,
      borderTop: `3px solid ${props.color}`,
      borderRadius: 8, padding: "28px 28px 24px",
      opacity: p, transform: `scale(${0.85 + p * 0.15})`,
    }}>
      <div style={{ fontSize: 52, marginBottom: 14 }}>{props.icon}</div>
      <div style={{ fontSize: 26, fontWeight: 700, color: props.color, marginBottom: 12 }}>{props.title}</div>
      <div style={{ fontSize: 20, color: "#E2E8F0", lineHeight: 1.6 }}>{props.body}</div>
    </div>
  );
};
```

---

### Scene 05 — Market Opportunity (`SceneMarket`) · 930–1230 · 10s

**Concept:** 6 stat cards count up (number roll animation), then a bar chart animates bar by bar left-to-right.

#### Data

```ts
const stats = [
  { value: "$127B",  label: "Projected Market by 2032",     color: "#06B6D4", prefix: "$", suffix: "B", numericTarget: 127, delay: 40 },
  { value: "48%",    label: "Peak CAGR Estimate",             color: "#6366F1", prefix: "",  suffix: "%", numericTarget: 48,  delay: 55 },
  { value: "$200+",  label: "Avg Monthly Dev AI Spend",       color: "#F59E0B", prefix: "$", suffix: "+", numericTarget: 200, delay: 70 },
  { value: "4.7B",   label: "Market Size 2025 (USD)",         color: "#8B5CF6", prefix: "",  suffix: "B", numericTarget: 4.7, delay: 85 },
  { value: "86%",    label: "Devs Using Multiple AI Tools",   color: "#10B981", prefix: "",  suffix: "%", numericTarget: 86,  delay: 100 },
  { value: "2026",   label: "Alibaba Validated This Model",   color: "#EF4444", prefix: "",  suffix: "",  numericTarget: 2026,delay: 115 },
];

const chartBars = [
  { label: "2025",  value: 4.7  },
  { label: "2026E", value: 7.2  },
  { label: "2027E", value: 12   },
  { label: "2028E", value: 18   },
  { label: "2029E", value: 28   },
  { label: "2030E", value: 45   },
  { label: "2032E", value: 127  },
];
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–15 | Teal left bar |
| 15–40 | Chip + headline |
| 40–160 | Stat cards stagger in (20fr each, with count-up animation over 60fr) |
| 160–220 | Chart area fade in (background + axes) |
| 175–300 | Bars grow height 0→target, staggered 10fr each |
| 240–300 | Data labels fade in above each bar |

#### StatCard Count-Up Spec

```tsx
const StatCard: React.FC<{ numericTarget, prefix, suffix, label, color, frame, delay, fps }> = (p) => {
  const localFrame = Math.max(0, p.frame - p.delay);
  const entryProgress = spring({ frame: localFrame, fps: p.fps, config: { stiffness: 120, damping: 20 } });
  // Count-up: animate numeric value over 60 frames after entry
  const countProgress = interpolate(localFrame, [0, 60], [0, 1], { extrapolateRight: "clamp" });
  const displayNum = p.numericTarget <= 200
    ? Math.round(p.numericTarget * countProgress)
    : Math.round(p.numericTarget * countProgress);

  return (
    <div style={{
      background: "#0F1123", border: `1.5px solid ${p.color}`,
      borderLeft: `5px solid ${p.color}`, borderRadius: 8, padding: "20px 24px",
      opacity: entryProgress, transform: `translateY(${(1 - entryProgress) * 30}px)`,
    }}>
      <div style={{ fontSize: 56, fontWeight: 800, color: p.color, fontFamily: "IBM Plex Mono" }}>
        {p.prefix}{displayNum}{p.suffix}
      </div>
      <div style={{ fontSize: 18, color: "#94A3B8", marginTop: 6 }}>{p.label}</div>
    </div>
  );
};
```

#### AnimatedBar Spec

```tsx
const AnimatedBar: React.FC<{ value, maxValue, label, frame, delay, fps }> = (p) => {
  const heightPct = spring({ frame: Math.max(0, p.frame - p.delay), fps: p.fps, config: { stiffness: 80, damping: 18 } });
  const barH = (p.value / p.maxValue) * 320 * heightPct;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
      <div style={{ fontSize: 20, color: "#E2E8F0", opacity: heightPct }}>{p.value}B</div>
      <div style={{ width: 80, height: barH, background: "#6366F1", borderRadius: "4px 4px 0 0" }} />
      <div style={{ fontSize: 18, color: "#475569" }}>{p.label}</div>
    </div>
  );
};
```

---

### Scene 06 — Product Tiers (`SceneTiers`) · 1230–1590 · 12s

**Concept:** 4 plan cards appear sequentially — each slides up from y+80, then a shimmer runs across its top border. The Pro card has a pulsing "MOST POPULAR" badge that bounces in from above.

#### Data

```ts
const tiers = [
  {
    name: "Lite",   price: "$8",   credits: "15,000 credits/mo",
    target: "Students & Hobbyists",  color: "#10B981",
    models: ["Gemini 3 Flash", "Llama 4 8B / 70B", "Qwen3-4B / 8B", "Phi-4 Mini"],
    badge: null, highlight: false, delay: 60,
  },
  {
    name: "Plus",   price: "$19",  credits: "40,000 credits/mo",
    target: "Indie Devs & Learners", color: "#06B6D4",
    models: ["All Lite models", "Qwen3-72B Coder", "Mistral Large 3", "Llama 4 Scout / Maverick"],
    badge: null, highlight: false, delay: 100,
  },
  {
    name: "Pro",    price: "$60",  credits: "140,000 credits/mo",
    target: "Professional Developers", color: "#6366F1",
    models: ["All Plus models (fastest inference)", "Claude 4.5 Sonnet", "GPT-5.2 / o4-mini", "Gemini 2.5 Pro", "DeepSeek V3.2"],
    badge: "MOST POPULAR", highlight: true, delay: 140,
  },
  {
    name: "Ultra",  price: "$200", price2: "$600", credits: "450K / 1.5M credits",
    target: "Teams & Power Users",   color: "#F59E0B",
    models: ["All Pro models", "Claude Opus 4.6", "GPT-5 / GPT-5 High", "Gemini 3 Pro", "Grok 4 / 4.20 (xAI)"],
    badge: "ALWAYS FIRST SUPPORT", highlight: false, delay: 180,
  },
];
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–15 | Accent left bar (indigo) |
| 10–35 | Chip + headline |
| 60–120 | Lite card: translateY(80→0) + opacity `spring` |
| 100–160 | Plus card: same, 40fr after |
| 140–200 | Pro card: same; badge bounces in from y-30 at frame 165 |
| 180–240 | Ultra card: same; price "$200 / $600" reveals with split animation |
| 200–360 | All cards idle; Pro card border pulses (0.5s cycle) |
| 320–360 | Credits pill on each card shimmer sweep (left→right) |

#### TierCard Spec

```tsx
const TierCard: React.FC<TierData & { frame, fps }> = (p) => {
  const progress = spring({ frame: Math.max(0, p.frame - p.delay), fps: p.fps, config: { stiffness: 100, damping: 18 } });
  const badgeProgress = spring({ frame: Math.max(0, p.frame - p.delay - 25), fps: p.fps, config: { stiffness: 200, damping: 22 } });
  const borderGlow = p.highlight ? 0.5 + 0.5 * Math.sin((p.frame / 30) * Math.PI) : 0;

  return (
    <div style={{
      background: "#0F1123",
      border: `${p.highlight ? 2.5 : 1}px solid ${p.color}`,
      boxShadow: p.highlight ? `0 0 ${borderGlow * 30}px ${p.color}60` : "none",
      borderRadius: 10, padding: 24, flex: 1,
      opacity: progress, transform: `translateY(${(1 - progress) * 80}px)`,
      position: "relative",
    }}>
      {/* Top accent strip */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 4, background: p.color, borderRadius: "10px 10px 0 0" }} />

      {/* Badge */}
      {p.badge && (
        <div style={{
          position: "absolute", top: -28, left: "50%", transform: `translateX(-50%) translateY(${(1 - badgeProgress) * -30}px)`,
          background: p.color, color: "#08091A", fontSize: 14, fontWeight: 800,
          padding: "4px 16px", borderRadius: 4, opacity: badgeProgress, whiteSpace: "nowrap",
        }}>{p.badge}</div>
      )}

      <div style={{ fontSize: 32, fontWeight: 800, color: p.color, marginBottom: 6, marginTop: 12 }}>{p.name}</div>
      <div style={{ fontSize: 56, fontWeight: 800, color: "#fff" }}>{p.price}<span style={{ fontSize: 24, color: "#94A3B8" }}>/mo</span></div>
      {p.price2 && <div style={{ fontSize: 20, color: "#94A3B8" }}>or {p.price2}/mo</div>}
      <div style={{ fontSize: 18, color: "#94A3B8", fontStyle: "italic", marginBottom: 16 }}>{p.target}</div>

      {/* Credits pill */}
      <div style={{ background: "#151830", border: `1px solid ${p.color}`, borderRadius: 6, padding: "6px 12px", marginBottom: 16, textAlign: "center", fontSize: 17, fontWeight: 700, color: p.color, fontFamily: "IBM Plex Mono" }}>
        {p.credits}
      </div>

      <div style={{ fontSize: 16, fontWeight: 700, color: "#94A3B8", marginBottom: 10 }}>Included Models:</div>
      {p.models.map((m, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span style={{ color: "#10B981", fontSize: 18 }}>✓</span>
          <span style={{ fontSize: 18, color: "#E2E8F0" }}>{m}</span>
        </div>
      ))}
    </div>
  );
};
```

---

### Scene 07 — Model Catalog (`SceneModelCatalog`) · 1590–1860 · 9s

**Concept:** Split screen — left column (Proprietary, gold header) and right column (Open-Source, teal header). Each model row slides in from its respective side (left from x-40, right from x+40).

#### Data

```ts
const propModels = [
  { name: "Claude Opus 4.6 / 4.5 Sonnet", provider: "Anthropic", tier: "Pro · Ultra" },
  { name: "GPT-5 / GPT-5 High / o4-mini", provider: "OpenAI",    tier: "Pro · Ultra" },
  { name: "Gemini 3 Pro / 2.5 Pro / Flash",provider: "Google",    tier: "Pro · Ultra" },
  { name: "Grok 4 / Grok 4.20",            provider: "xAI",       tier: "Ultra" },
  { name: "Mistral Large 3",               provider: "Mistral",   tier: "Pro" },
];

const ossModels = [
  { name: "GLM-5 (Zhipu AI)",            provider: "Zhipu AI",    tier: "Ultra" },
  { name: "Kimi K2.5 (Trillion MoE)",    provider: "Moonshot AI", tier: "Ultra" },
  { name: "DeepSeek V3.2",               provider: "DeepSeek",    tier: "Pro · Ultra" },
  { name: "Llama 4 Scout / Maverick",    provider: "Meta",        tier: "Plus · Pro" },
  { name: "Qwen3-235B-A22B / 72B Coder", provider: "Alibaba",     tier: "All Plans" },
];
// Row animation delays: prop [60,80,100,120,140], oss [70,90,110,130,150]
// BYOK footnote fades at frame 200
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–15 | Violet left bar |
| 10–35 | Chip "MODEL CATALOG" + headline |
| 40–60 | Column header boxes scale in |
| 60–180 | Model rows stagger (translateX ± 40px → 0, opacity) |
| 180–270 | Tier pills do a color-pulse (brightness 1→1.3→1, 30fr) |
| 240–270 | BYOK footnote bar slides up from bottom |

---

### Scene 08 — Tech Architecture (`SceneTechArch`) · 1860–2160 · 10s

**Concept:** 4 stack layer cards cascade down one by one, connected by animated connector lines. After all layers appear, feature chips fly in from right.

#### Data

```ts
const layers = [
  { label: "DEVELOPER",      color: "#10B981", sub: "Any IDE / Tool: Claude Code, Cursor, Cline, Qwen Code, OpenClaw, VS Code", delay: 40 },
  { label: "AI GATEWAY",     color: "#6366F1", sub: "Auth & RBAC · Content Filtering · Intelligent Routing · Semantic Cache · Rate Limits · Cost Metering", delay: 80 },
  { label: "MODEL LAYER",    color: "#06B6D4", sub: "Proprietary APIs (OpenAI, Anthropic, Google)  ↔  Open-Source Hosting (LiteLLM / Hybrid GPU)", delay: 120 },
  { label: "INFRASTRUCTURE", color: "#8B5CF6", sub: "GPU Instances ($1–$3/hr self-hosted) · CDN · Observability (Helicone) · Semantic Cache (95% cost reduction)", delay: 160 },
];

const gatewayChips = [
  "8ms P95 Latency (LiteLLM)",
  "Zero Routing Fee",
  "Semantic Cache → 95% Cost Cut",
  "SOC2 Ready (Helicone)",
  "Token-Based Metering",
];
// Chip delays: [210, 225, 240, 255, 270]
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–15 | Teal left bar |
| 10–35 | Chip + headline |
| 40–90 | Layer 1 (DEVELOPER): slide from x-80, opacity |
| 70–80 | Connector line 1→2 draws (height 0→24px) |
| 80–130 | Layer 2 (AI GATEWAY): slide from x-80 |
| 110–120 | Connector line 2→3 draws |
| 120–170 | Layer 3 (MODEL LAYER) |
| 150–160 | Connector line 3→4 draws |
| 160–210 | Layer 4 (INFRASTRUCTURE) |
| 210–300 | Gateway chips fly in from right (x+120→0, stagger 15fr) |

#### LayerBox Spec

```tsx
const LayerBox: React.FC<{ label, color, sub, frame, delay, fps, isLast }> = (p) => {
  const progress = spring({ frame: Math.max(0, p.frame - p.delay), fps: p.fps, config: { stiffness: 120, damping: 22 } });
  return (
    <div style={{
      display: "flex", alignItems: "stretch",
      background: "#0F1123", border: `1.5px solid ${p.color}`,
      borderRadius: 8, overflow: "hidden", marginBottom: 0,
      opacity: progress, transform: `translateX(${(1 - progress) * -80}px)`,
    }}>
      {/* Label block */}
      <div style={{ background: p.color, minWidth: 200, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px 12px" }}>
        <span style={{ color: "#08091A", fontSize: 20, fontWeight: 800, fontFamily: "IBM Plex Mono", letterSpacing: 2 }}>{p.label}</span>
      </div>
      {/* Sub text */}
      <div style={{ padding: "20px 28px", fontSize: 20, color: "#E2E8F0", display: "flex", alignItems: "center" }}>{p.sub}</div>
    </div>
  );
};
```

---

### Scene 09 — Competitive Landscape (`SceneCompetitive`) · 2160–2460 · 10s

**Concept:** Table header snaps in. Rows animate in from bottom, one by one. NexusAI row highlights with a sweep-light animation. ✔/✘ cells pulse on entry.

#### Data

```ts
const headers = ["Platform", "Models", "Billing", "Fixed Price", "Multi-Vendor", "BYOK", "Latency"];

const rows = [
  { cells: ["NexusAI ✦", "Curated 20+", "Flat Tier", "✔", "✔", "✔", "~8ms"], isUs: true },
  { cells: ["OpenRouter",    "300+",    "Pay-as-you-go", "✘","✔","✔","25-40ms"],isUs:false },
  { cells: ["AIMLAPI",       "400+",    "Prepaid Credits","✘","✔","✘","N/A"],    isUs:false },
  { cells: ["Alibaba Coding","8 OSS",   "Flat Tier",    "✔","✘","✘","N/A"],     isUs:false },
  { cells: ["Cursor",        "Limited", "Subscription", "✔","✘","✘","Native"],  isUs:false },
  { cells: ["Together AI",   "OSS",     "Per-token",    "✘","✘","✘","~980ms"],  isUs:false },
];
// Row delays: NexusAI=50, then 70,90,110,130,150
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–15 | Violet left bar |
| 15–40 | Chip + headline |
| 35–55 | Table header row: scaleY(0→1) from top |
| 50–90 | NexusAI row: sweeping highlight left→right (200fr sweep), +glow |
| 70–270 | Competitor rows stagger in (translateY 20→0) |
| 120–200 | ✔ cells: green flash (opacity 0.3→1 quickly) |
| 200–270 | ✘ cells: red flash |
| 240–270 | Footer note fades in |

---

### Scene 10 — Business Model (`SceneBusinessModel`) · 2460–2730 · 9s

**Concept:** 4 revenue stream cards with colored left borders slide up. Percentage pills animate counter-clockwise as progress arcs.

#### Data

```ts
const streams = [
  { icon: "💰", title: "Tier Subscriptions",        body: "$8 / $19 / $60 / $200-$600 per seat. Core recurring MRR.", pct: 70, color: "#10B981", delay: 40 },
  { icon: "🔑", title: "BYOK Premium Add-On",        body: "5–10% commission on traffic via user-supplied API keys.", pct: 15, color: "#F59E0B", delay: 80 },
  { icon: "👥", title: "Team & Enterprise Seats",    body: "Volume licensing, RBAC, SSO, SLA guarantees for orgs 5–500.", pct: 10, color: "#6366F1", delay: 120 },
  { icon: "⚙️", title: "Priority & Support Tiers",  body: "Dedicated routing, 99.99% SLA, priority model access.", pct: 5,  color: "#06B6D4", delay: 160 },
];
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–15 | Green left bar |
| 15–40 | Chip + headline |
| 40–200 | Revenue cards stagger up (translateY 50→0) |
| 80–200 | Pct pill: counts up from 0→{pct}% as card enters |
| 200–270 | Unit economics footnote slides in from bottom |

---

### Scene 11 — Legal Strategy (`SceneLegalStrategy`) · 2730–3000 · 9s

**Concept:** 3 phase blocks animate sequentially. A vertical timeline connector grows between them. Phase numbers morph in with a flip animation.

#### Data

```ts
const phases = [
  {
    num: "01",
    title: "Phase 1 — Open-Source First",
    body: "Launch with 100% legally clear open-source models. Zero liability. Build user base, revenue, and infrastructure. Validated by Alibaba's Feb 2026 Coding Plan.",
    color: "#10B981",
    tag: "Now → 6 months",
    delay: 50,
  },
  {
    num: "02",
    title: "Phase 2 — BYOK for Proprietary",
    body: "Introduce Bring-Your-Own-Key. User supplies API keys for GPT-5 / Claude Opus 4.6 — NexusAI routes, earns commission. Legal liability stays with user.",
    color: "#F59E0B",
    tag: "6 → 18 months",
    delay: 110,
  },
  {
    num: "03",
    title: "Phase 3 — Official Reseller Agreements",
    body: "With proven user base + revenue, negotiate official reseller/partner agreements with OpenAI, Anthropic, Google. Co-marketing + preferential pricing.",
    color: "#6366F1",
    tag: "18 months+",
    delay: 170,
  },
];
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–15 | Gold left bar |
| 15–40 | Chip + headline |
| 50–110 | Phase 01: slide from x-80, phase number flips (rotateY 90→0) |
| 80–100 | Connector line 01→02 grows height |
| 110–170 | Phase 02: same |
| 140–160 | Connector line 02→03 grows |
| 170–230 | Phase 03: same |
| 230–270 | Shield icon spins in top-right |

---

### Scene 12 — Future Roadmap (`SceneFutureRoadmap`) · 3000–3300 · 10s

**Concept:** 3 vertical modality cards (Image, Audio, Video) fan in from center with slight rotation, then model lists check in one by one.

#### Data

```ts
const modalities = [
  {
    icon: "🖼️",
    title: "Image Generation",
    models: ["DALL-E 3.5 / GPT-4o Images", "Midjourney v7", "FLUX.2 Max (BFL)", "Imagen 4 (Google)", "Ideogram + Reve"],
    revenue: "+$39/mo add-on",
    launch: "Q3 2026",
    color: "#EC4899",  // pink
    delay: 50,
  },
  {
    icon: "🎙️",
    title: "Audio & Speech",
    models: ["ElevenLabs v3+ (SOTA TTS)", "OpenAI Advanced Voice", "Suno v5 (DAW + stems)", "Udio Allegro Engine", "Fish Speech 1.5 (OSS)"],
    revenue: "+$29/mo add-on",
    launch: "Q4 2026",
    color: "#F59E0B",
    delay: 100,
  },
  {
    icon: "🎬",
    title: "Video Generation",
    models: ["Google Veo 3.2 (audio+sync)", "OpenAI Sora 2", "Kling 3.0 / 2.6 (Kuaishou)", "Runway Gen-4.5", "Wan2.2 / LTX-2 (OSS)"],
    revenue: "+$59/mo add-on",
    launch: "Q1 2027",
    color: "#06B6D4",
    delay: 150,
  },
];
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–15 | Violet left bar |
| 15–40 | Chip + headline |
| 40–65 | Subtitle fade |
| 50–120 | Image card: translateY(100→0) + scale(0.9→1) + opacity |
| 100–170 | Audio card: same |
| 150–220 | Video card: same |
| 180–300 | Model list items check in staggered (opacity, 8fr each) |
| 260–300 | Revenue pills pulse 3× (scale 1→1.05→1) |

---

### Scene 13 — The Ask (`SceneAsk`) · 3300–3600 · 10s

**Concept:** "$3.5M" count-up from $0. Fund bars grow left-to-right. Milestone items reveal top-to-bottom in the right panel.

#### Data

```ts
const seedAmount = 3.5; // million
const funds = [
  { label: "Engineering & Gateway Infrastructure", pct: 45, amt: "$1.575M", color: "#6366F1", delay: 80 },
  { label: "Compliance, Legal & Partner Agreements", pct: 20, amt: "$700K",  color: "#F59E0B", delay: 105 },
  { label: "Sales, Marketing & Community Growth",   pct: 20, amt: "$700K",  color: "#10B981", delay: 130 },
  { label: "Operations & Runway (18 mo.)",           pct: 15, amt: "$525K",  color: "#06B6D4", delay: 155 },
];

const milestones = [
  { q: "Q2 '26", t: "Public beta, OSS models" },
  { q: "Q3 '26", t: "5K paying users" },
  { q: "Q4 '26", t: "BYOK + Image add-on" },
  { q: "Q1 '27", t: "Proprietary partnerships" },
  { q: "Q2 '27", t: "Video add-on, 25K users" },
];
// Milestone delays: [190, 210, 230, 250, 270]
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–15 | Indigo left bar |
| 10–35 | Chip "THE ASK" |
| 20–80 | "$3.5M Seed Round" count-up: $0→$3.5M (60fr), then title settles |
| 55–80 | Subtitle fade |
| 65–80 | "Use of Funds" label |
| 80–200 | Fund bars: width 0→pct% (stagger, `spring` each) |
| 80–200 | Pct numbers count up alongside bars |
| 160–180 | Milestone panel slides in from right |
| 190–300 | Milestone rows appear top-to-bottom |
| 280–300 | Contact line fades in |

#### Seed Count-Up Spec

```tsx
// "Raising $X Seed Round" — X counts up
const countUp = interpolate(frame, [20, 80], [0, 3.5], { extrapolateRight: "clamp" });
const displayAmount = countUp.toFixed(1);
// Renders as: "Raising $3.5M Seed Round"
```

---

### Scene 14 — Outro (`SceneOutro`) · 3600–3810 · 7s

**Concept:** Full-screen dark. NexusAI logo fades back in (same character stagger as cover). Tagline. Contact info. Subtle particle loop background (CSS or canvas).

#### Layout

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│                                                     │
│              NexusAI                                │
│              (96px · Sora · #FFFFFF)                │
│                                                     │
│   One API key. Every top AI model.                  │
│   Zero surprise bills.                              │
│   (28px · Inter · italic · #06B6D4)                 │
│                                                     │
│   ─────────────────────────────────────             │
│                                                     │
│   hello@nexusai.dev  •  nexusai.dev                 │
│   (22px · IBM Plex Mono · #475569)                  │
│                                                     │
│   [Subtle animated dot grid background]             │
└─────────────────────────────────────────────────────┘
```

#### Animation Timeline

| Frame (local) | Event |
|---------------|-------|
| 0–20 | Fade from black |
| 10–60 | "NexusAI" character stagger (same as cover) |
| 50–90 | Tagline lines fade in (2 lines, 20fr apart) |
| 80–110 | Divider line draws from center outward |
| 110–140 | Contact info fade |
| 0–210 | Particle / dot grid: subtle opacity pulse, slow drift |
| 175–210 | All elements fade out gently |

#### Particle Background Spec

```tsx
// 80 dots, randomized positions, opacity 0.03–0.12, slow drift
// Canvas-based or SVG circle array with CSS animation
// Color: #6366F1 at 8% opacity
// No interaction needed — purely atmospheric

const dots = Array.from({ length: 80 }, () => ({
  x: Math.random() * 1920,
  y: Math.random() * 1080,
  r: Math.random() * 3 + 1,
  speed: Math.random() * 0.3 + 0.1,
  opacity: Math.random() * 0.09 + 0.03,
}));
```

---

## Shared Components

```
src/
├── components/
│   ├── AccentBar.tsx         # Animated left vertical color bar
│   ├── Chip.tsx              # Small label pill with bg color
│   ├── StatCard.tsx          # Stat number + label card
│   ├── ProblemCard.tsx       # Full-width problem row card
│   ├── FeatureCard.tsx       # 2×2 grid feature card
│   ├── TierCard.tsx          # Pricing plan card
│   ├── ModelRow.tsx          # Model name + provider + tier badge
│   ├── LayerBox.tsx          # Tech stack layer row
│   ├── AnimatedBar.tsx       # Chart bar with count-up label
│   ├── FundBar.tsx           # Use of funds progress bar row
│   └── ParticleBg.tsx        # Dot particle atmosphere
├── scenes/
│   ├── SceneCover.tsx
│   ├── SceneTagline.tsx
│   ├── SceneProblem.tsx
│   ├── SceneSolution.tsx
│   ├── SceneMarket.tsx
│   ├── SceneTiers.tsx
│   ├── SceneModelCatalog.tsx
│   ├── SceneTechArch.tsx
│   ├── SceneCompetitive.tsx
│   ├── SceneBusinessModel.tsx
│   ├── SceneLegalStrategy.tsx
│   ├── SceneFutureRoadmap.tsx
│   ├── SceneAsk.tsx
│   └── SceneOutro.tsx
├── tokens.ts
└── Root.tsx
```

---

## Root Composition

```tsx
// src/Root.tsx
import { Composition } from "remotion";
import { NexusAIPitch } from "./NexusAIPitch";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="NexusAIPitch"
    component={NexusAIPitch}
    durationInFrames={3810}
    fps={30}
    width={1920}
    height={1080}
  />
);

// src/NexusAIPitch.tsx
import { AbsoluteFill, Series } from "remotion";
import * as Scenes from "./scenes";

export const NexusAIPitch: React.FC = () => (
  <AbsoluteFill style={{ background: "#08091A" }}>
    <Series>
      <Series.Sequence durationInFrames={240}><Scenes.SceneCover /></Series.Sequence>
      <Series.Sequence durationInFrames={120}><Scenes.SceneTagline /></Series.Sequence>
      <Series.Sequence durationInFrames={300}><Scenes.SceneProblem /></Series.Sequence>
      <Series.Sequence durationInFrames={270}><Scenes.SceneSolution /></Series.Sequence>
      <Series.Sequence durationInFrames={300}><Scenes.SceneMarket /></Series.Sequence>
      <Series.Sequence durationInFrames={360}><Scenes.SceneTiers /></Series.Sequence>
      <Series.Sequence durationInFrames={270}><Scenes.SceneModelCatalog /></Series.Sequence>
      <Series.Sequence durationInFrames={300}><Scenes.SceneTechArch /></Series.Sequence>
      <Series.Sequence durationInFrames={300}><Scenes.SceneCompetitive /></Series.Sequence>
      <Series.Sequence durationInFrames={270}><Scenes.SceneBusinessModel /></Series.Sequence>
      <Series.Sequence durationInFrames={270}><Scenes.SceneLegalStrategy /></Series.Sequence>
      <Series.Sequence durationInFrames={300}><Scenes.SceneFutureRoadmap /></Series.Sequence>
      <Series.Sequence durationInFrames={300}><Scenes.SceneAsk /></Series.Sequence>
      <Series.Sequence durationInFrames={210}><Scenes.SceneOutro /></Series.Sequence>
    </Series>
  </AbsoluteFill>
);
```

---

## Scene Transition Strategy

All scene transitions are handled by a global `<TransitionOverlay>` component that wraps each `Series.Sequence`. The default transition is a **0.4s cross-dissolve via opacity**, with scene-specific variants:

| From → To | Transition Style |
|-----------|-----------------|
| Cover → Tagline | Zoom-out + fade |
| Tagline → Problem | Cut (no transition — intentional hard cut for impact) |
| Problem → Solution | Slide wipe left→right (optimistic shift) |
| All others | 12-frame (0.4s) opacity cross-dissolve |

```tsx
// TransitionOverlay.tsx
const TransitionOverlay: React.FC<{ durationIn?: number; durationOut?: number }> = ({
  durationIn = 12, durationOut = 12
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, durationIn], [1, 0], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - durationOut, durationInFrames], [0, 1], { extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: "#08091A", opacity: Math.max(fadeIn, fadeOut), pointerEvents: "none" }} />
  );
};
```

---

## Rendering Commands

```bash
# Install
npm create remotion@latest nexusai-video
cd nexusai-video
npm install

# Preview
npx remotion preview

# Render full video (H.264, 1080p)
npx remotion render NexusAIPitch out/NexusAI_Investor_Pitch.mp4 \
  --codec=h264 \
  --crf=18 \
  --gl=swiftshader

# Render specific scene for QA
npx remotion render NexusAIPitch out/scene_tiers.mp4 \
  --frames=1230-1590

# Export transparent WebM (for overlay use)
npx remotion render NexusAIPitch out/NexusAI_Pitch.webm \
  --codec=vp8 \
  --props='{}' \
  --quality=95
```

---

## Font Loading

```tsx
// src/fonts.ts
import { loadFont } from "@remotion/google-fonts/Sora";
import { loadFont as loadMono } from "@remotion/google-fonts/IBMPlexMono";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

export const { fontFamily: soraFont } = loadFont();
export const { fontFamily: monoFont } = loadMono();
export const { fontFamily: bodyFont } = loadInter();
```

---

*End of NexusAI Remotion Video Script v1.0*  
*Generated: February 2026 · For internal dev use*
