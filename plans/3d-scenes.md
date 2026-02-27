# NexusAI Investor Pitch — Remotion + React Three Fiber Script
### Scene-by-Scene Rendering Specification · R3F Edition

**Version:** 2.0 | **Format:** 1920×1080 · 30fps · 16:9  
**Total Runtime:** ~4 min 30 sec (8,100 frames @ 30fps)  
**Stack:** Remotion 4.x · React 18 · `@react-three/fiber` · `@react-three/drei` · `three.js`  
**Font:** `Sora` (display headings) + `IBM Plex Mono` (numbers/labels) + `Inter` (body)

---

## Install

```bash
npm create remotion@latest nexusai-video -- --template=empty
cd nexusai-video

npm install \
  @react-three/fiber \
  @react-three/drei \
  three \
  @types/three \
  @remotion/google-fonts
```

> **Remotion + R3F compatibility note:**  
> Use `useCurrentFrame()` to drive all Three.js animations — do **not** use `useFrame()` from R3F (which runs in real-time). Instead, set every 3D property directly from `frame` so Remotion can deterministically scrub, seek, and render each frame.

---

## Global Design Tokens

```ts
// src/tokens.ts
export const C = {
  bg:      "#08091A",
  bg2:     "#0F1123",
  navy:    "#151830",
  accent:  "#6366F1",
  accent2: "#8B5CF6",
  teal:    "#06B6D4",
  green:   "#10B981",
  red:     "#EF4444",
  gold:    "#F59E0B",
  white:   "#FFFFFF",
  off:     "#E2E8F0",
  muted:   "#94A3B8",
  dim:     "#475569",
};

// Hex → THREE.Color
export const tc = (hex: string) => new THREE.Color(hex);

export const FPS = 30;
export const f = (s: number) => Math.round(s * FPS);
```

---

## R3F Integration Pattern

Every scene that uses 3D has the same two-layer structure:

```tsx
// Two-layer scene structure


  {/* LAYER 1 — R3F Canvas (3D background, particle fields, geometry) */}
  
    
  

  {/* LAYER 2 — HTML/CSS (text, cards, labels — composited on top) */}
  
    
  


```

> Remotion renders both layers per-frame. The R3F canvas renders to WebGL; Remotion composites it with the HTML layer automatically.

---

## Shared 3D Utilities

```ts
// src/three/utils.ts
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

/** Drive a spring from frame offset, returning 0→1 */
export function useSpring(delayFrames: number, config = { stiffness: 120, damping: 20 }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: Math.max(0, frame - delayFrames), fps, config });
}

/** Map frame to 0→1 with clamp */
export function useProgress(startFrame: number, endFrame: number) {
  const frame = useCurrentFrame();
  return interpolate(frame, [startFrame, endFrame], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
}

/** Oscillate a value — use frame not time, so Remotion stays deterministic */
export function osc(frame: number, period: number, min = -1, max = 1) {
  return interpolate(Math.sin((frame / period) * Math.PI * 2), [-1, 1], [min, max]);
}
```

---

## Scene Registry

| # | Scene ID | Frames | 3D Role |
|---|----------|--------|---------|
| 01 | `SceneCover` | 0–240 | Particle nebula field + floating torus knot |
| 02 | `SceneTagline` | 240–360 | Full-screen 3D text geometry, depth-of-field |
| 03 | `SceneProblem` | 360–660 | Fragmented shard field, red fog |
| 04 | `SceneSolution` | 660–930 | Crystalline icosahedra orbit center |
| 05 | `SceneMarket` | 930–1230 | 3D bar chart extruded from plane, teal glow |
| 06 | `SceneTiers` | 1230–1590 | Floating card planes in 3D space |
| 07 | `SceneModelCatalog` | 1590–1860 | Two glowing spheres (prop vs OSS) with orbits |
| 08 | `SceneTechArch` | 1860–2160 | Layered horizontal planes, data flow particles |
| 09 | `SceneCompetitive` | 2160–2460 | Grid-space with competitive "nodes" in 3D |
| 10 | `SceneBusinessModel` | 2460–2730 | Donut / pie chart 3D extrusion |
| 11 | `SceneLegalStrategy` | 2730–3000 | 3-node timeline connected by glowing tubes |
| 12 | `SceneFutureRoadmap` | 3000–3300 | Three portal rings (Image / Audio / Video) |
| 13 | `SceneAsk` | 3300–3600 | Coin / crystal ascends, particle burst |
| 14 | `SceneOutro` | 3600–3810 | Full 3D nebula, logo reformation |

---

## Scene 01 — Cover (`SceneCover`) · 0–240 · 8s

### 3D Layer: Particle Nebula + Torus Knot

```tsx
// src/three/CoverBackground.tsx
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";
import { Canvas } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

/** 2000 particles drifting in a cloud formation */
const ParticleNebula: React.FC = ({ frame }) => {
  const count = 2000;

  // Deterministic positions (seeded, not random at render time)
  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#6366F1"),
      new THREE.Color("#8B5CF6"),
      new THREE.Color("#06B6D4"),
      new THREE.Color("#0F1123"),
    ];
    for (let i = 0; i < count; i++) {
      // Spherical distribution
      const theta = Math.acos(2 * ((i * 0.618033) % 1) - 1);
      const phi   = 2 * Math.PI * ((i * 0.381966) % 1);
      const r     = 3.5 + (i % 7) * 0.4;
      pos[i * 3]     = r * Math.sin(theta) * Math.cos(phi);
      pos[i * 3 + 1] = r * Math.sin(theta) * Math.sin(phi);
      pos[i * 3 + 2] = r * Math.cos(theta) - 2;
      const c = palette[i % palette.length];
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    return [pos, col];
  }, []);

  // Drift: slow rotation driven by frame (deterministic)
  const rotY = interpolate(frame, [0, 240], [0, 0.35]);
  const rotX = interpolate(frame, [0, 240], [0, 0.12]);
  const fadeIn = spring({ frame, fps: 30, config: { stiffness: 40, damping: 20 } });

  return (
    
      
        
        
      
      
    
  );
};

/** Slowly rotating torus knot — top-right background accent */
const TorusKnotAccent: React.FC = ({ frame }) => {
  const entry = spring({ frame: Math.max(0, frame - 30), fps: 30, config: { stiffness: 60, damping: 18 } });
  const rotX = frame * 0.008;
  const rotY = frame * 0.012;

  return (
    
      
      
    
  );
};

export const CoverBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    
      
      
      
      
      
    
  );
};
```

### HTML Layer (composited over 3D)

```tsx
// src/scenes/SceneCover.tsx
export const SceneCover: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stats = [
    { value: "$127B", label: "Market by 2032",   color: C.accent, delay: 100 },
    { value: "48%",   label: "CAGR",             color: C.teal,   delay: 115 },
    { value: "$200+", label: "Avg dev spend/mo", color: C.gold,   delay: 130 },
  ];

  return (
    
      

      {/* Vertical left bar */}
      

      {/* Chip */}
      

      {/* Title — character stagger */}
      
        {"NexusAI".split("").map((char, i) => (
          {char}
        ))}
      

      {/* Subtitle */}
      
        The Unified AI Model Subscriptionfor Modern Developers
      

      {/* Tagline pill */}
      
        
          One API key. Every top AI model. Zero surprise bills.
        
      

      {/* Stat cards */}
      {stats.map((s, i) => (
        
      ))}
    
  );
};
```

---

## Scene 02 — Tagline Bridge (`SceneTagline`) · 240–360 · 4s

### 3D Layer: 3D Text Geometry + Depth

```tsx
// src/three/TaglineBackground.tsx
import { Text3D, Center, Float } from "@react-three/drei";

/**
 * "better." rendered as extruded 3D geometry.
 * The word rises and rotates into camera.
 */
const BetterText3D: React.FC = ({ frame }) => {
  const entry = spring({ frame: Math.max(0, frame - 20), fps: 30, config: { stiffness: 50, damping: 15 } });
  const posY  = interpolate(entry, [0, 1], [-1.5, 0]);
  const rotX  = interpolate(entry, [0, 1], [Math.PI / 4, 0]);

  return (
    
      <Text3D
        font="/fonts/Sora_Bold.json"   // converted via facetype.js
        size={1.6}
        height={0.18}
        curveSegments={24}
        bevelEnabled
        bevelThickness={0.02}
        bevelSize={0.01}
      >
        better.
        <meshStandardMaterial
          color="#6366F1"
          emissive="#6366F1"
          emissiveIntensity={0.5 + 0.3 * Math.sin((frame / 20) * Math.PI)}
          metalness={0.6}
          roughness={0.2}
        />
      
    
  );
};

/** Subtle plane fog behind text */
const FogPlane: React.FC = ({ frame }) => {
  const opacity = interpolate(frame, [0, 20], [0, 0.6], { extrapolateRight: "clamp" });
  return (
    
      
      
    
  );
};

export const TaglineBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    
      
      
      
      
    
  );
};
```

### HTML Layer

```tsx
// src/scenes/SceneTagline.tsx
export const SceneTagline: React.FC = () => {
  const frame = useCurrentFrame();
  const words = [
    { text: "Developers", delay: 5,  color: C.white },
    { text: "deserve",    delay: 20, color: C.white },
    { text: "better.",    delay: 36, color: C.accent },  // matches 3D geo below
  ];
  const exitScale = interpolate(frame, [80, 115], [1, 1.1], { extrapolateRight: "clamp" });
  const exitOpacity = interpolate(frame, [80, 115], [1, 0], { extrapolateRight: "clamp" });

  return (
    
      
      
        
          {words.map((w, i) => (
            <span key={i} style={{
              color: w.color,
              opacity: interpolate(frame, [w.delay, w.delay + 18], [0, 1], { extrapolateRight: "clamp" }),
              transform: `translateY(${interpolate(frame, [w.delay, w.delay + 18], [20, 0], { extrapolateRight: "clamp" })}px)`,
              display: "inline-block",
              textShadow: w.color === C.accent && frame > 55 ? `0 0 80px ${C.accent}CC` : "none",
            }}>{w.text}
          ))}
        
      
    
  );
};
```

---

## Scene 03 — The Problem (`SceneProblem`) · 360–660 · 10s

### 3D Layer: Fragmented Shards + Red Atmospheric Fog

```tsx
// src/three/ProblemBackground.tsx
import { useMemo } from "react";
import * as THREE from "three";

/** N broken glass shards floating and slowly rotating — chaotic, uneasy */
const BrokenShards: React.FC = ({ frame }) => {
  const count = 18;
  const shards = useMemo(() => Array.from({ length: count }, (_, i) => ({
    x: (((i * 1.618) % 1) - 0.5) * 9,
    y: (((i * 0.381) % 1) - 0.5) * 5,
    z: -1 - (i % 4) * 0.7,
    rx: (i * 0.47) % (Math.PI * 2),
    ry: (i * 0.81) % (Math.PI * 2),
    scale: 0.15 + (i % 5) * 0.06,
    color: i % 3 === 0 ? "#EF4444" : i % 3 === 1 ? "#F59E0B" : "#8B5CF6",
    speed: 0.004 + (i % 3) * 0.002,
  })), []);

  const globalEntry = spring({ frame, fps: 30, config: { stiffness: 40, damping: 22 } });

  return (
    
      {shards.map((s, i) => {
        const rot = frame * s.speed;
        return (
          
            
            
          
        );
      })}
    
  );
};

/** Vignette-style red fog: a large sphere that darkens edges */
const RedFogSphere: React.FC = ({ frame }) => {
  const opacity = interpolate(frame, [0, 40], [0, 0.18], { extrapolateRight: "clamp" });
  return (
    
      
      
    
  );
};

export const ProblemBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    
      
      
      
      
      
    
  );
};
```

### HTML Layer

```tsx
// src/scenes/SceneProblem.tsx
const problems = [
  { title: "Subscription Hell",   color: C.gold,    delay: 60,
    body: "Devs juggle 4–7 subscriptions: Claude Pro, ChatGPT Plus (GPT-5), Gemini Advanced, Cursor, GitHub Copilot — paying $200+/month with zero unified workflow." },
  { title: "Unpredictable Bills", color: C.red,     delay: 105,
    body: "Pay-per-token pricing creates invoice shock. A single agentic coding session can burn $50 in API credits. No fixed cost = no budget control." },
  { title: "Vendor Lock-In",      color: C.accent2, delay: 150,
    body: "IDE-native tools like Cursor are deeply embedded. When a better model drops, switching is painful, disruptive, and requires new integrations from scratch." },
];

export const SceneProblem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    
      
      
      

      
        Developers are drowning in fragmentation
      

      
        {problems.map((p, i) => {
          const progress = spring({ frame: Math.max(0, frame - p.delay), fps, config: { stiffness: 100, damping: 20 } });
          const pulseGlow = 0.5 + 0.5 * Math.sin(((frame - 180) / 45) * Math.PI);
          return (
             200 ? `0 0 ${pulseGlow * 24}px ${p.color}55` : "none",
              borderRadius: 8, padding: "22px 32px 22px 52px",
              opacity: progress,
              transform: `translateY(${(1 - progress) * 55}px)`,
            }}>
              
              
                ⚠ {p.title}
              
              {p.body}
            
          );
        })}
      
    
  );
};
```

---

## Scene 04 — Our Solution (`SceneSolution`) · 660–930 · 9s

### 3D Layer: Orbiting Crystalline Icosahedra

```tsx
// src/three/SolutionBackground.tsx

/** 4 icosahedra orbiting a glowing center node */
const OrbitingCrystals: React.FC = ({ frame }) => {
  const orbitConfig = [
    { color: "#F59E0B", radius: 2.2, speed: 0.015, phase: 0,             scale: 0.28, delay: 20 },
    { color: "#6366F1", radius: 2.0, speed: 0.018, phase: Math.PI / 2,   scale: 0.24, delay: 40 },
    { color: "#8B5CF6", radius: 2.4, speed: 0.012, phase: Math.PI,       scale: 0.32, delay: 60 },
    { color: "#06B6D4", radius: 1.9, speed: 0.020, phase: Math.PI * 1.5, scale: 0.22, delay: 80 },
  ];

  return (
    
      {/* Central glow node */}
      
        
        
      

      {/* Orbiting crystals */}
      {orbitConfig.map((o, i) => {
        const angle = frame * o.speed + o.phase;
        const entry = spring({ frame: Math.max(0, frame - o.delay), fps: 30, config: { stiffness: 80, damping: 18 } });
        const x = Math.cos(angle) * o.radius;
        const y = Math.sin(angle) * o.radius * 0.4;
        const z = Math.sin(angle) * o.radius * 0.6;

        return (
          
            
            
          
        );
      })}
    
  );
};

/** Soft ambient ring */
const GlowRing: React.FC = ({ frame }) => {
  const scale = 1 + 0.04 * Math.sin((frame / 40) * Math.PI);
  return (
    <mesh position={[0, 0, -1]} rotation={[Math.PI / 2, 0, 0]} scale={scale}>
      
      
    
  );
};

export const SolutionBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    
      
      
      
      
      
    
  );
};
```

### HTML Layer: 4 Feature Cards 2×2

```tsx
// src/scenes/SceneSolution.tsx
const features = [
  { icon: "🔑", title: "Single API Key",       body: "Works with Claude Code, Cursor, Cline, Qwen Code, OpenClaw — any tool, instantly.",                                    color: C.gold,    delay: 80 },
  { icon: "⚡", title: "Fixed Monthly Billing", body: "Flat-rate tiers eliminate token shock. Budget with confidence every single month.",                                     color: C.accent,  delay: 100 },
  { icon: "📦", title: "Curated Model Catalog", body: "Top proprietary (GPT-5, Claude Opus 4.6, Gemini 3 Pro) + elite open-source (DeepSeek V3.2, Kimi K2.5) in one plan.", color: C.accent2, delay: 120 },
  { icon: "🚀", title: "Auto Model Upgrades",   body: "When a new top model drops, it's added to your tier automatically — no plan switching.",                               color: C.teal,    delay: 140 },
];

export const SceneSolution: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    
      
      
      

      
        One Platform. Every Top Model. Fixed Price.
      

      
        NexusAI aggregates the world's leading proprietary and open-source AI models under a single API key — with fixed monthly billing, plug-and-play tool compatibility, and automatic access to new models as they launch.
      

      {/* 2×2 card grid */}
      
        {features.map((f, i) => {
          const p = spring({ frame: Math.max(0, frame - f.delay), fps, config: { stiffness: 180, damping: 22 } });
          return (
            
              {f.icon}
              {f.title}
              {f.body}
            
          );
        })}
      
    
  );
};
```

---

## Scene 05 — Market Opportunity (`SceneMarket`) · 930–1230 · 10s

### 3D Layer: Extruded 3D Bar Chart

```tsx
// src/three/MarketBars3D.tsx

const chartData = [
  { label: "2025",  value: 4.7  },
  { label: "2026E", value: 7.2  },
  { label: "2027E", value: 12   },
  { label: "2028E", value: 18   },
  { label: "2029E", value: 28   },
  { label: "2030E", value: 45   },
  { label: "2032E", value: 127  },
];
const MAX_VAL = 127;
const MAX_H   = 3.2;

const Bar3D: React.FC = ({ value, index, frame }) => {
  const delay = 160 + index * 10;
  const progress = spring({ frame: Math.max(0, frame - delay), fps: 30, config: { stiffness: 80, damping: 18 } });
  const targetH = (value / MAX_VAL) * MAX_H;
  const h = targetH * progress;
  const x = (index - 3) * 1.05;

  return (
    <mesh position={[x, h / 2 - MAX_H / 2 - 0.3, 0]}>
      
      <meshStandardMaterial
        color="#6366F1"
        emissive="#6366F1"
        emissiveIntensity={0.3 + (value / MAX_VAL) * 0.5}
        roughness={0.2}
        metalness={0.5}
      />
    
  );
};

/** Glowing floor grid */
const FloorGrid: React.FC = () => (
  <gridHelper args={[12, 12, "#1E2340", "#1E2340"]} position={[0, -MAX_H / 2 - 0.3, 0]} />
);

export const MarketBars3D: React.FC = () => {
  const frame = useCurrentFrame();
  // Slowly orbit the chart
  const rotY = interpolate(frame, [160, 300], [0.3, -0.1], { extrapolateRight: "clamp" });

  return (
    
      
      
      
      
        {chartData.map((d, i) => (
          
        ))}
        
      
    
  );
};
```

### HTML Layer: Stat Cards + Chart Overlay

```tsx
// src/scenes/SceneMarket.tsx
const stats = [
  { value: "$127B", label: "Projected Market by 2032", color: C.teal,    numTarget: 127, prefix: "$", suffix: "B", delay: 40 },
  { value: "48%",   label: "Peak CAGR Estimate",        color: C.accent,  numTarget: 48,  prefix: "",  suffix: "%", delay: 55 },
  { value: "$200+", label: "Avg Monthly Dev AI Spend",  color: C.gold,    numTarget: 200, prefix: "$", suffix: "+", delay: 70 },
  { value: "4.7B",  label: "Market Size 2025 (USD)",    color: C.accent2, numTarget: 4.7, prefix: "",  suffix: "B", delay: 85 },
  { value: "86%",   label: "Devs Using Multiple Tools", color: C.green,   numTarget: 86,  prefix: "",  suffix: "%", delay: 100 },
  { value: "2026",  label: "Alibaba Validated This",    color: C.red,     numTarget: 2026,prefix: "",  suffix: "",  delay: 115 },
];

export const SceneMarket: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    
        {/* 3D bar chart in right half */}

      
      

      
        A Rapidly Expanding Global Market
      

      {/* 2×3 stat grid — left side */}
      
        {stats.map((s, i) => {
          const entry = spring({ frame: Math.max(0, frame - s.delay), fps, config: { stiffness: 120, damping: 20 } });
          const countProgress = interpolate(Math.max(0, frame - s.delay), [0, 60], [0, 1], { extrapolateRight: "clamp" });
          const num = s.numTarget < 10
            ? (s.numTarget * countProgress).toFixed(1)
            : Math.round(s.numTarget * countProgress).toString();

          return (
            
              
                {s.prefix}{num}{s.suffix}
              
              {s.label}
            
          );
        })}
      
    
  );
};
```

---

## Scene 06 — Product Tiers (`SceneTiers`) · 1230–1590 · 12s

### 3D Layer: Floating Plane Cards in Perspective

```tsx
// src/three/TiersBackground.tsx

/** 4 semi-transparent planes tilted slightly in 3D — one per plan */
const FloatingPlaneTier: React.FC = ({ index, color, frame }) => {
  const delay = 50 + index * 40;
  const entry = spring({ frame: Math.max(0, frame - delay), fps: 30, config: { stiffness: 70, damping: 16 } });
  const x = (index - 1.5) * 2.6;
  const tilt = interpolate(entry, [0, 1], [-Math.PI / 6, 0]);
  const posY = interpolate(entry, [0, 1], [-3, 0]);

  return (
    
      
      
    
  );
};

export const TiersBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const colors = [C.green, C.teal, C.accent, C.gold];
  return (
    
      
      
      {colors.map((c, i) => )}
    
  );
};
```

### HTML Layer: 4 Tier Cards

```tsx
// src/scenes/SceneTiers.tsx
const tiers = [
  { name: "Lite",  price: "$8",   credits: "15,000 credits/mo", target: "Students & Hobbyists",    color: C.green,
    models: ["Gemini 3 Flash", "Llama 4 8B / 70B", "Qwen3-4B / 8B", "Phi-4 Mini"],
    badge: null, highlight: false, delay: 60 },
  { name: "Plus",  price: "$19",  credits: "40,000 credits/mo",  target: "Indie Devs & Learners",   color: C.teal,
    models: ["All Lite models", "Qwen3-72B Coder", "Mistral Large 3", "Llama 4 Scout / Maverick"],
    badge: null, highlight: false, delay: 100 },
  { name: "Pro",   price: "$60",  credits: "140,000 credits/mo", target: "Professional Developers", color: C.accent,
    models: ["All Plus models (fastest inference)", "Claude 4.5 Sonnet", "GPT-5.2 / o4-mini", "Gemini 2.5 Pro", "DeepSeek V3.2"],
    badge: "MOST POPULAR", highlight: true, delay: 140 },
  { name: "Ultra", price: "$200", credits: "450K / 1.5M credits", target: "Teams & Power Users",   color: C.gold,
    models: ["All Pro models", "Claude Opus 4.6", "GPT-5 / GPT-5 High", "Gemini 3 Pro", "Grok 4 / 4.20 (xAI)"],
    badge: "ALWAYS FIRST SUPPORT", price2: "$600", highlight: false, delay: 180 },
];

export const SceneTiers: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    
      
      
      
      
        Four Plans. Every Level of AI Power.
      

      {/* 4 cards horizontal */}
      
        {tiers.map((t, i) => {
          const p = spring({ frame: Math.max(0, frame - t.delay), fps, config: { stiffness: 100, damping: 18 } });
          const badgeP = spring({ frame: Math.max(0, frame - t.delay - 25), fps, config: { stiffness: 200, damping: 22 } });
          const borderGlow = t.highlight ? 0.5 + 0.5 * Math.sin((frame / 28) * Math.PI) : 0;

          return (
            
              {/* Top strip */}
              

              {/* Badge */}
              {t.badge && (
                {t.badge}
              )}

              {t.name}
              
                {t.price}/mo
              
              {t.price2 && or {t.price2}/mo}
              {t.target}

              
                {t.credits}
              

              Included Models:
              {t.models.map((m, mi) => (
                
                  ✓
                  {m}
                
              ))}
            
          );
        })}
      

      {/* Footer note */}
      
        Ultra plan: $200/mo = 450K credits  •  $600/mo = 1.5M credits  •  Always First Support included on both
      
    
  );
};
```

---

## Scene 07 — Model Catalog (`SceneModelCatalog`) · 1590–1860 · 9s

### 3D Layer: Two Glowing Spheres with Orbiting Rings

```tsx
// src/three/ModelCatalogBackground.tsx

/** Left sphere = Proprietary (gold), Right sphere = OSS (teal) */
const ModelSphere: React.FC = ({ position, color, frame, delay }) => {
  const entry = spring({ frame: Math.max(0, frame - delay), fps: 30, config: { stiffness: 60, damping: 18 } });
  const pulse = 0.3 + 0.15 * Math.sin((frame / 35) * Math.PI);

  return (
    
      {/* Core */}
      
        
        
      
      {/* Orbit ring 1 */}
      <mesh rotation={[Math.PI / 4, frame * 0.014, 0]}>
        
        
      
      {/* Orbit ring 2 */}
      <mesh rotation={[-Math.PI / 4, frame * -0.010, Math.PI / 3]}>
        
        
      
    
  );
};

export const ModelCatalogBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    
      
      
      
      
      
    
  );
};
```

### HTML Layer: Split Columns

```tsx
// src/scenes/SceneModelCatalog.tsx
const propModels = [
  { name: "Claude Opus 4.6 / 4.5 Sonnet",  provider: "Anthropic", tier: "Pro · Ultra" },
  { name: "GPT-5 / GPT-5 High / o4-mini",   provider: "OpenAI",    tier: "Pro · Ultra" },
  { name: "Gemini 3 Pro / 2.5 Pro / Flash",  provider: "Google",    tier: "Pro · Ultra" },
  { name: "Grok 4 / Grok 4.20",              provider: "xAI",       tier: "Ultra" },
  { name: "Mistral Large 3",                  provider: "Mistral",   tier: "Pro" },
];
const ossModels = [
  { name: "GLM-5 (Zhipu AI)",              provider: "Zhipu AI",    tier: "Ultra" },
  { name: "Kimi K2.5 (Trillion MoE)",      provider: "Moonshot AI", tier: "Ultra" },
  { name: "DeepSeek V3.2",                 provider: "DeepSeek",    tier: "Pro · Ultra" },
  { name: "Llama 4 Scout / Maverick",      provider: "Meta",        tier: "Plus · Pro" },
  { name: "Qwen3-235B-A22B / 72B Coder",   provider: "Alibaba",     tier: "All Plans" },
];

const ModelColumn: React.FC = (p) => (
  
    
      {p.header}
    
    
      {p.models.map((m, i) => {
        const delay = p.startDelay + i * 18;
        const prog = spring({ frame: Math.max(0, p.frame - delay), fps: p.fps, config: { stiffness: 130, damping: 20 } });
        return (
          <div key={i} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "14px 20px", background: i % 2 === 0 ? C.navy : C.bg,
            borderBottom: `1px solid ${C.dim}`,
            opacity: prog, transform: `translateX(${(1 - prog) * p.slideDir * 40}px)`,
          }}>
            
              {m.name}
              {m.provider}
            
            
              {m.tier}
            
          
        );
      })}
    
  
);

export const SceneModelCatalog: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    
      
      
      
      
        Best-in-Class Models Across Both Worlds
      
      
        
        
      
      
        ★ BYOK Add-On: Users connect personal API keys for any model outside their tier — legally insulated, zero platform liability.
      
    
  );
};
```

---

## Scene 08 — Tech Architecture (`SceneTechArch`) · 1860–2160 · 10s

### 3D Layer: Data-Flow Particles Through Stack Layers

```tsx
// src/three/TechArchBackground.tsx

/** Particles stream downward through the stack layers */
const DataFlowParticles: React.FC = ({ frame }) => {
  const count = 60;
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = (((i * 1.618) % 1) - 0.5) * 6;
      arr[i * 3 + 1] = 2.5 - ((i * 0.381) % 1) * 6;
      arr[i * 3 + 2] = (((i * 0.618) % 1) - 0.5) * 1.5;
    }
    return arr;
  }, []);

  // Animate Y: each particle drifts downward, wraps
  const animated = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3]     = positions[i * 3];
      const baseY    = positions[i * 3 + 1];
      const speed    = 0.025 + (i % 5) * 0.005;
      arr[i * 3 + 1] = ((baseY - frame * speed + 5) % 6) - 3;
      arr[i * 3 + 2] = positions[i * 3 + 2];
    }
    return arr;
  }, [frame]);

  return (
    
      
        
      
      
    
  );
};

/** 4 horizontal plane slabs representing layers */
const StackLayer: React.FC = ({ y, color, frame, delay }) => {
  const entry = spring({ frame: Math.max(0, frame - delay), fps: 30, config: { stiffness: 90, damping: 18 } });
  return (
    
      
      
    
  );
};

export const TechArchBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const layers = [
    { y: 1.5,  color: C.green,   delay: 40 },
    { y: 0.5,  color: C.accent,  delay: 80 },
    { y: -0.5, color: C.teal,    delay: 120 },
    { y: -1.5, color: C.accent2, delay: 160 },
  ];
  return (
    
      
      
      {layers.map((l, i) => )}
      
    
  );
};
```

### HTML Layer: Cascade Stack Boxes

```tsx
// src/scenes/SceneTechArch.tsx
const layers = [
  { label: "DEVELOPER",      color: C.green,   sub: "Any IDE / Tool: Claude Code, Cursor, Cline, Qwen Code, OpenClaw, VS Code", delay: 40 },
  { label: "AI GATEWAY",     color: C.accent,  sub: "Auth & RBAC · Content Filtering · Intelligent Routing · Semantic Cache · Rate Limits · Cost Metering", delay: 80 },
  { label: "MODEL LAYER",    color: C.teal,    sub: "Proprietary APIs (OpenAI, Anthropic, Google)  ↔  Open-Source Hosting (LiteLLM / Hybrid GPU)", delay: 120 },
  { label: "INFRASTRUCTURE", color: C.accent2, sub: "GPU Instances ($1–$3/hr) · CDN · Observability (Helicone) · Semantic Cache → 95% cost reduction", delay: 160 },
];

const gatewayChips = [
  "8ms P95 Latency",
  "Zero Routing Fee",
  "Semantic Cache → 95% Cost Cut",
  "SOC2 Ready",
  "Token-Based Metering",
];

export const SceneTechArch: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    
      
      
      
      
        Production-Grade AI Gateway Architecture
      

      
        {layers.map((l, i) => {
          const p = spring({ frame: Math.max(0, frame - l.delay), fps, config: { stiffness: 120, damping: 22 } });
          return (
            
              
                
                  {l.label}
                
                {l.sub}
              
              {/* Connector dot */}
              {i < layers.length - 1 && (
                
              )}
            
          );
        })}
      

      {/* Feature chips row */}
      
        Gateway Highlights:
        {gatewayChips.map((c, i) => (
          {c}
        ))}
      
    
  );
};
```

---

## Scene 09 — Competitive Landscape (`SceneCompetitive`) · 2160–2460 · 10s

### 3D Layer: Node-Graph Network

```tsx
// src/three/CompetitiveBackground.tsx

/** Each competitor is a node sphere at a random position, connected to NexusAI */
const CompetitiveNodes: React.FC = ({ frame }) => {
  const nodes = useMemo(() => [
    { x: 0,   y: 0,   z: 0,    color: C.accent, scale: 0.3 },  // NexusAI (center)
    { x: 2.5, y: 1,   z: -1,   color: C.dim,    scale: 0.18 }, // OpenRouter
    { x: -2,  y: 1.5, z: -0.5, color: C.dim,    scale: 0.15 }, // AIMLAPI
    { x: 2,   y: -1,  z: -1,   color: C.dim,    scale: 0.14 }, // Alibaba
    { x: -2.5,y: -0.8,z: -0.5, color: C.dim,    scale: 0.16 }, // Cursor
    { x: 0.5, y: 2,   z: -1,   color: C.dim,    scale: 0.13 }, // Together AI
  ], []);

  const entry = spring({ frame, fps: 30, config: { stiffness: 50, damping: 20 } });

  return (
    
      {nodes.map((n, i) => (
        
          
          <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={i === 0 ? 0.8 : 0.15} />
        
      ))}
    
  );
};

export const CompetitiveBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    
      
      
      
    
  );
};
```

### HTML Layer: Comparison Table

```tsx
// src/scenes/SceneCompetitive.tsx
const headers = ["Platform", "Models", "Billing", "Fixed Price", "Multi-Vendor", "BYOK", "Latency"];
const colW = ["22%","14%","14%","12%","12%","10%","10%"];
const rows = [
  { cells: ["NexusAI ✦","Curated 20+","Flat Tier","✔","✔","✔","~8ms"],           isUs: true  },
  { cells: ["OpenRouter","300+","Pay-as-you-go","✘","✔","✔","25-40ms"],           isUs: false },
  { cells: ["AIMLAPI","400+","Prepaid Credits","✘","✔","✘","N/A"],               isUs: false },
  { cells: ["Alibaba Coding","8 OSS only","Flat Tier","✔","✘","✘","N/A"],        isUs: false },
  { cells: ["Cursor","Limited","Subscription","✔","✘","✘","Native"],             isUs: false },
  { cells: ["Together AI","OSS Hosted","Per-token","✘","✘","✘","~980ms"],        isUs: false },
];

export const SceneCompetitive: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sweepX = interpolate(frame, [50, 120], [-100, 1820], { extrapolateRight: "clamp" });

  return (
    
      
      
      
      
        We Win on Predictability + Breadth
      

      
        {/* Header */}
        
          {headers.map((h, i) => (
            {h}
          ))}
        

        {/* NexusAI sweep highlight */}
        
          
        

        {/* Rows */}
        {rows.map((row, ri) => {
          const delay = 50 + ri * 20;
          const prog = spring({ frame: Math.max(0, frame - delay), fps, config: { stiffness: 130, damping: 20 } });
          return (
            <div key={ri} style={{
              display: "flex",
              background: row.isUs ? C.navy : ri % 2 === 0 ? C.bg2 : C.bg,
              border: row.isUs ? `1.5px solid ${C.accent}` : `0.5px solid ${C.dim}`,
              opacity: prog, transform: `translateY(${(1 - prog) * 20}px)`,
            }}>
              {row.cells.map((cell, ci) => (
                <div key={ci} style={{
                  flex: colW[ci], padding: "13px 10px", textAlign: "center",
                  fontSize: cell === "✔" || cell === "✘" ? 22 : (ci === 0 ? 18 : 16),
                  fontWeight: ci === 0 || row.isUs ? 700 : 400,
                  color: cell === "✔" ? C.green : cell === "✘" ? C.red : (row.isUs ? C.accent : C.off),
                  fontFamily: ci === 0 ? "Sora, sans-serif" : "Inter, sans-serif",
                }}>{cell}
              ))}
            
          );
        })}
      

      
        ✦ NexusAI is the only platform combining curated proprietary + open-source models with flat-rate billing and true multi-tool portability.
      
    
  );
};
```

---

## Scene 10 — Business Model (`SceneBusinessModel`) · 2460–2730 · 9s

### 3D Layer: Extruded Donut Segments

```tsx
// src/three/BusinessDonut3D.tsx
import { useMemo } from "react";
import * as THREE from "three";

/** Four arc segments extruded to form a 3D donut chart */
const DonutSegment: React.FC = (p) => {
  const entry = spring({ frame: Math.max(0, frame - p.delay), fps: 30, config: { stiffness: 70, damping: 18 } });
  const animEnd = THREE.MathUtils.lerp(p.startAngle, p.endAngle, entry);

  const geo = useMemo(() => {
    const shape = new THREE.Shape();
    const outerR = 1.4, innerR = 0.75, gap = 0.04;
    shape.absarc(0, 0, outerR, p.startAngle + gap, animEnd - gap, false);
    shape.absarc(0, 0, innerR, animEnd - gap, p.startAngle + gap, true);
    return new THREE.ExtrudeGeometry(shape, { depth: 0.22, bevelEnabled: false });
  }, [entry, p.startAngle, p.endAngle]);

  return (
    
      
    
  );
};

export const BusinessDonut3D: React.FC = () => {
  const frame = useCurrentFrame();
  const segments = [
    { pct: 0.70, color: C.green,   delay: 50 },
    { pct: 0.15, color: C.gold,    delay: 70 },
    { pct: 0.10, color: C.accent,  delay: 90 },
    { pct: 0.05, color: C.teal,    delay: 110 },
  ];
  const rotY = interpolate(frame, [0, 270], [-0.3, 0.3]);
  let angle = -Math.PI / 2;

  return (
    
      
      
      
      
        {segments.map((seg, i) => {
          const startA = angle;
          const endA = angle + seg.pct * Math.PI * 2;
          angle = endA;
          return ;
        })}
      
    
  );
};
```

### HTML Layer: Revenue Streams

```tsx
// src/scenes/SceneBusinessModel.tsx
const streams = [
  { icon: "💰", title: "Tier Subscriptions",       body: "$8 / $19 / $60 / $200–$600 per seat. Core recurring MRR.", pct: 70, color: C.green,  delay: 40 },
  { icon: "🔑", title: "BYOK Premium Add-On",       body: "5–10% commission on traffic routed through user-supplied API keys.", pct: 15, color: C.gold,   delay: 80 },
  { icon: "👥", title: "Team & Enterprise Seats",   body: "Volume licensing, RBAC, SSO, SLA guarantees for orgs 5–500 devs.", pct: 10, color: C.accent, delay: 120 },
  { icon: "⚙️", title: "Priority & Support Tiers", body: "Dedicated routing, 99.99% SLA, priority model access, dev support.", pct: 5,  color: C.teal,   delay: 160 },
];

export const SceneBusinessModel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    
      
      
      
      
        Recurring Revenue with Built-In Margins
      
      
        {streams.map((st, i) => {
          const p = spring({ frame: Math.max(0, frame - st.delay), fps, config: { stiffness: 100, damping: 18 } });
          const countPct = Math.round(interpolate(Math.max(0, frame - st.delay), [0, 60], [0, st.pct], { extrapolateRight: "clamp" }));
          return (
            
              {st.icon}
              
                {st.title}
                {st.body}
              
              
                {countPct}%
              
            
          );
        })}
      
    
  );
};
```

---

## Scene 11 — Legal Strategy (`SceneLegalStrategy`) · 2730–3000 · 9s

### 3D Layer: Glowing Tube Timeline

```tsx
// src/three/LegalTimeline3D.tsx

/** Three sphere nodes connected by growing tubes */
const TimelineNode: React.FC = (p) => {
  const entry = spring({ frame: Math.max(0, p.frame - p.delay), fps: 30, config: { stiffness: 100, damping: 18 } });
  const pulse = 0.4 + 0.3 * Math.sin((p.frame / 30) * Math.PI);
  return (
    
      
      
    
  );
};

const ConnectingTube: React.FC = (p) => {
  const progress = spring({ frame: Math.max(0, p.frame - p.delay), fps: 30, config: { stiffness: 60, damping: 18 } });
  const midX = (p.from[0] + p.to[0]) / 2;
  const len  = Math.abs(p.to[0] - p.from[0]) * progress;
  return (
    <mesh position={[p.from[0] + (len / 2), p.from[1], p.from[2]]} rotation={[0, 0, Math.PI / 2]}>
      
      
    
  );
};

export const LegalTimeline3D: React.FC = () => {
  const frame = useCurrentFrame();
  const positions: [number,number,number][] = [[-2.5, 0, 0], [0, 0, 0], [2.5, 0, 0]];
  const colors = [C.green, C.gold, C.accent];
  const delays = [40, 110, 180];

  return (
    
      
      
      {positions.map((pos, i) => (
        
      ))}
      
      
    
  );
};
```

### HTML Layer: 3 Phase Cards

```tsx
// src/scenes/SceneLegalStrategy.tsx
const phases = [
  { num: "01", title: "Phase 1 — Open-Source First",           color: C.green,  tag: "Now → 6 months",   delay: 50,
    body: "Launch with 100% legally clear open-source models. Zero liability. Build user base + revenue. Validated by Alibaba's Feb 2026 Coding Plan." },
  { num: "02", title: "Phase 2 — BYOK for Proprietary",        color: C.gold,   tag: "6 → 18 months",   delay: 110,
    body: "Bring-Your-Own-Key add-on. User supplies API keys for GPT-5 / Claude Opus 4.6 — NexusAI routes, earns commission. Liability stays with user." },
  { num: "03", title: "Phase 3 — Official Reseller Agreements", color: C.accent, tag: "18 months+",       delay: 170,
    body: "With proven user base + revenue, negotiate official reseller agreements with OpenAI, Anthropic, Google. Co-marketing + preferential pricing." },
];

export const SceneLegalStrategy: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    
      
      
      
      
        Navigating Proprietary API Constraints
      
      
        {phases.map((p, i) => {
          const prog = spring({ frame: Math.max(0, frame - p.delay), fps, config: { stiffness: 110, damping: 20 } });
          const tagProg = spring({ frame: Math.max(0, frame - p.delay - 10), fps, config: { stiffness: 200, damping: 22 } });
          return (
            
              
                {p.num}
              
              
                
                  {p.title}
                  {p.tag}
                
                {p.body}
              
            
          );
        })}
      
    
  );
};
```

---

## Scene 12 — Future Roadmap (`SceneFutureRoadmap`) · 3000–3300 · 10s

### 3D Layer: Three Portal Rings

```tsx
// src/three/FuturePortals3D.tsx

/** Each modality gets a glowing ring portal */
const PortalRing: React.FC = ({ x, color, frame, delay }) => {
  const entry = spring({ frame: Math.max(0, frame - delay), fps: 30, config: { stiffness: 80, damping: 18 } });
  const rotZ = frame * 0.008 * (x < 0 ? -1 : 1);
  const rotY = frame * 0.005;
  const glow  = 0.4 + 0.3 * Math.sin((frame / 35) * Math.PI);

  return (
    
      {/* Main ring */}
      <mesh rotation={[Math.PI / 12, rotY, rotZ]}>
        
        
      
      {/* Inner ring */}
      <mesh rotation={[-Math.PI / 8, rotY * 1.3, -rotZ]}>
        
        
      
      {/* Core glow sphere */}
      
        
        
      
    
  );
};

export const FuturePortals3D: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    
      
      
      
      
      
      
      
    
  );
};
```

### HTML Layer: 3 Modality Cards

```tsx
// src/scenes/SceneFutureRoadmap.tsx
const modalities = [
  { icon: "🖼️", title: "Image Generation", color: "#EC4899", launch: "Q3 2026", revenue: "+$39/mo add-on", delay: 50,
    models: ["DALL-E 3.5 / GPT-4o Images", "Midjourney v7", "FLUX.2 Max (BFL)", "Imagen 4 (Google)", "Ideogram + Reve"] },
  { icon: "🎙️", title: "Audio & Speech",   color: C.gold,    launch: "Q4 2026", revenue: "+$29/mo add-on", delay: 100,
    models: ["ElevenLabs v3+ (SOTA TTS)", "OpenAI Advanced Voice", "Suno v5 (DAW + stems)", "Udio Allegro Engine", "Fish Speech 1.5 (OSS)"] },
  { icon: "🎬", title: "Video Generation", color: C.teal,    launch: "Q1 2027", revenue: "+$59/mo add-on", delay: 150,
    models: ["Google Veo 3.2 (audio+sync)", "OpenAI Sora 2", "Kling 3.0 / 2.6 (Kuaishou)", "Runway Gen-4.5", "Wan2.2 / LTX-2 (OSS)"] },
];

export const SceneFutureRoadmap: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    
      
      
      
      
        Beyond Code: The Full AI Modality Platform
      
      
        {modalities.map((m, i) => {
          const p = spring({ frame: Math.max(0, frame - m.delay), fps, config: { stiffness: 90, damping: 18 } });
          const pulsePill = 1 + 0.04 * Math.sin(((frame - 240) / 20) * Math.PI);
          return (
            
              
              {m.icon}
              {m.title}

              {m.launch}

              Key Models:
              {m.models.map((mod, mi) => {
                const modelDelay = m.delay + 50 + mi * 12;
                const modelP = spring({ frame: Math.max(0, frame - modelDelay), fps, config: { stiffness: 200, damping: 25 } });
                return (
                  
                    ✓
                    {mod}
                  
                );
              })}

              
               240 ? pulsePill : 1})` }}>
                {m.revenue}
              
            
          );
        })}
      
    
  );
};
```

---

## Scene 13 — The Ask (`SceneAsk`) · 3300–3600 · 10s

### 3D Layer: Ascending Crystal + Particle Burst

```tsx
// src/three/AskBackground.tsx

/** A dodecahedron rises and rotates as the seed amount counts up */
const AscendingCrystal: React.FC = ({ frame }) => {
  const rise = interpolate(frame, [20, 100], [-3, 0.8], { extrapolateRight: "clamp" });
  const rot  = frame * 0.022;
  const glow = 0.5 + 0.4 * Math.sin((frame / 25) * Math.PI);

  return (
    
      
      
    
  );
};

/** Particle burst at crystal peak */
const ParticleBurst: React.FC = ({ frame }) => {
  const count = 80;
  const burstFrame = 100;
  const age = Math.max(0, frame - burstFrame);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = (i / count) * Math.PI * 2;
      const phi   = Math.acos(1 - 2 * (i / count));
      arr[i * 3]     = Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = Math.cos(phi);
      arr[i * 3 + 2] = Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, []);

  if (age <= 0) return null;
  const radius = Math.min(age * 0.06, 2.5);
  const opacity = Math.max(0, 1 - age / 45);

  return (
    
      
        <bufferAttribute
          attach="attributes-position"
          array={positions.map((v, i) => v * radius)}
          count={count}
          itemSize={3}
        />
      
      
    
  );
};

export const AskBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    
      
      
      
      
      
    
  );
};
```

### HTML Layer: Seed Round + Funds + Milestones

```tsx
// src/scenes/SceneAsk.tsx
const funds = [
  { label: "Engineering & Gateway Infrastructure",  pct: 45, amt: "$1.575M", color: C.accent, delay: 80 },
  { label: "Compliance, Legal & Partner Agreements",pct: 20, amt: "$700K",   color: C.gold,   delay: 105 },
  { label: "Sales, Marketing & Community Growth",   pct: 20, amt: "$700K",   color: C.green,  delay: 130 },
  { label: "Operations & Runway (18 mo.)",           pct: 15, amt: "$525K",   color: C.teal,   delay: 155 },
];
const milestones = [
  { q: "Q2 '26", t: "Public beta, OSS models" },
  { q: "Q3 '26", t: "5K paying users" },
  { q: "Q4 '26", t: "BYOK + Image add-on" },
  { q: "Q1 '27", t: "Proprietary partnerships" },
  { q: "Q2 '27", t: "Video add-on, 25K users" },
];

export const SceneAsk: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const seedCount = interpolate(frame, [20, 80], [0, 3.5], { extrapolateRight: "clamp" });

  return (
    
      
      
      

      {/* Count-up headline */}
      
        Raising ${seedCount.toFixed(1)}M Seed Round
      
      
        To build the definitive multi-model AI subscription platform for the world's developers.
      

      {/* Funds */}
      
        Use of Funds
        {funds.map((f, i) => {
          const p = spring({ frame: Math.max(0, frame - f.delay), fps, config: { stiffness: 100, damping: 18 } });
          const barW = f.pct * 6.5 * p; // max bar = 6.5in = ~620px
          return (
            
              
                {f.label}
                {f.pct}% {f.amt}
              
              
                
              
            
          );
        })}
      

      {/* Milestones panel */}
      
        
          12-Month Milestones
        
        {milestones.map((m, i) => {
          const delay = 190 + i * 20;
          const mp = spring({ frame: Math.max(0, frame - delay), fps, config: { stiffness: 200, damping: 24 } });
          return (
            
              {m.q}
              {m.t}
            
          );
        })}
      

      
        hello@nexusai.dev  •  nexusai.dev
      
    
  );
};
```

---

## Scene 14 — Outro (`SceneOutro`) · 3600–3810 · 7s

### 3D Layer: Full Nebula with Particle Reformation

```tsx
// src/three/OutroBackground.tsx

/**
 * 3000 particles that begin scattered then reform into a sphere
 * (the "NexusAI" logo effect — converging from chaos to unity)
 */
const ReformingNebula: React.FC = ({ frame }) => {
  const count = 3000;
  const convergence = interpolate(frame, [0, 150], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const [scattered, sphere] = useMemo(() => {
    const s = new Float32Array(count * 3);
    const sp = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Scattered: random in wide volume
      const seed1 = (i * 1.618) % 1;
      const seed2 = (i * 0.381) % 1;
      const seed3 = (i * 0.927) % 1;
      s[i*3]   = (seed1 - 0.5) * 12;
      s[i*3+1] = (seed2 - 0.5) * 7;
      s[i*3+2] = (seed3 - 0.5) * 6 - 2;
      // Sphere target
      const theta = Math.acos(2 * seed1 - 1);
      const phi   = 2 * Math.PI * seed2;
      const r     = 2.2;
      sp[i*3]   = r * Math.sin(theta) * Math.cos(phi);
      sp[i*3+1] = r * Math.sin(theta) * Math.sin(phi);
      sp[i*3+2] = r * Math.cos(theta) - 1;
    }
    return [s, sp];
  }, []);

  const animated = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i*3]   = scattered[i*3]   + (sphere[i*3]   - scattered[i*3])   * convergence;
      arr[i*3+1] = scattered[i*3+1] + (sphere[i*3+1] - scattered[i*3+1]) * convergence;
      arr[i*3+2] = scattered[i*3+2] + (sphere[i*3+2] - scattered[i*3+2]) * convergence;
    }
    return arr;
  }, [convergence]);

  const rotY = frame * 0.01;

  return (
    
      
        
      
      
    
  );
};

export const OutroBackground: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    
      
      
      
      
    
  );
};
```

### HTML Layer: Logo + CTA

```tsx
// src/scenes/SceneOutro.tsx
export const SceneOutro: React.FC = () => {
  const frame = useCurrentFrame();
  const logoIn = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  const dividerW = interpolate(frame, [80, 110], [0, 600], { extrapolateRight: "clamp" });
  const globalFade = interpolate(frame, [175, 210], [1, 0], { extrapolateRight: "clamp" });

  return (
    
      
      
        {/* Logo */}
        
          {"NexusAI".split("").map((c, i) => (
            {c}
          ))}
        

        {/* Tagline */}
        
          One API key. Every top AI model.
        
        
          Zero surprise bills.
        

        {/* Divider */}
        

        {/* Contact */}
        
          hello@nexusai.dev  •  nexusai.dev
        
      
    
  );
};
```

---

## Root Composition

```tsx
// src/Root.tsx
import { Composition } from "remotion";
import { NexusAIPitch } from "./NexusAIPitch";

export const RemotionRoot: React.FC = () => (
  
);

// src/NexusAIPitch.tsx
import { AbsoluteFill, Series } from "remotion";
import * as Scenes from "./scenes";
import { TransitionOverlay } from "./components/TransitionOverlay";

export const NexusAIPitch: React.FC = () => (
  
    
      
      
      
      
      
      
      
      
      
      
      
      
      
      
    
  
);
```

---

## Shared Components

```tsx
// src/components/AccentBar.tsx
export const AccentBar: React.FC = ({ color, frame, fps }) => {
  const h = spring({ frame, fps, config: { stiffness: 80, damping: 18 } }) * 1080;
  return ;
};

// src/components/Chip.tsx
export const Chip: React.FC = ({ label, x, y, bg, frame, delay, fps }) => {
  const p = spring({ frame: Math.max(0, frame - delay), fps, config: { stiffness: 200, damping: 22 } });
  return (
    
      {label}
    
  );
};

// src/components/TransitionOverlay.tsx
export const TransitionOverlay: React.FC = ({ durationIn = 12, durationOut = 12 }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const fadeIn  = interpolate(frame, [0, durationIn], [1, 0], { extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [durationInFrames - durationOut, durationInFrames], [0, 1], { extrapolateRight: "clamp" });
  return (
    
  );
};
```

---

## Rendering Commands

```bash
# Dev preview
npx remotion preview

# Render full video (H.264, 1080p, high quality)
npx remotion render NexusAIPitch out/NexusAI_Investor_Pitch.mp4 \
  --codec=h264 \
  --crf=16 \
  --gl=swiftshader \
  --concurrency=4

# Render single scene for QA (frame range)
npx remotion render NexusAIPitch out/qa_tiers.mp4 --frames=1230-1590
npx remotion render NexusAIPitch out/qa_cover.mp4 --frames=0-240

# 4K render
npx remotion render NexusAIPitch out/NexusAI_4K.mp4 \
  --codec=h264 \
  --crf=14 \
  --scale=2

# Still frame export (for thumbnail)
npx remotion still NexusAIPitch out/thumbnail.png --frame=60
```

---

## Key R3F Rules for Remotion

> Always follow these to keep rendering deterministic:

```ts
// ✅ CORRECT — driven by frame, deterministic
const rotY = frame * 0.012;
mesh.rotation.y = rotY;

// ❌ WRONG — driven by real clock, non-deterministic
useFrame(({ clock }) => { mesh.rotation.y = clock.elapsedTime; });

// ✅ CORRECT — spring from frame
const p = spring({ frame, fps, config: {...} });

// ✅ CORRECT — interpolate from frame
const val = interpolate(frame, [0, 60], [0, 1], { extrapolateRight: "clamp" });

// ✅ CORRECT — useMemo for geometry (stable across frames)
const geo = useMemo(() => new THREE.TorusGeometry(...), []);

// ❌ WRONG — Math.random() in render (different each frame)
const x = Math.random() * 10;  // use seeded deterministic pattern instead
```

---

*End of NexusAI Remotion + React Three Fiber Script v2.0*  
*Generated: February 2026 · Stack: Remotion
