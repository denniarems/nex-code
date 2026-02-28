import { writeFileSync, mkdirSync, existsSync } from "fs";
import { join } from "path";

const API_KEY = process.env.ELEVENLABS_API_KEY;
if (!API_KEY) {
  console.error("ERROR: ELEVENLABS_API_KEY environment variable is not set.");
  process.exit(1);
}

// Professional, authoritative male voice — "Adam" from ElevenLabs
const VOICE_ID = "hpp4J3VqNfWAUOO0d1Us";
const MODEL_ID = "eleven_multilingual_v2";
const OUTPUT_DIR = join("public", "voiceover", "NexusAIPitch");

const scenes: { id: string; text: string }[] = [
  {
    id: "scene-01",
    text: `The AI coding assistant market is exploding. Conservative estimates put it at 14.6 billion dollars. High-end projections reach 127 billion by 2032. That's a compound annual growth rate of up to 48 percent. This is the market opportunity.`,
  },
  {
    id: "scene-02",
    text: `The core problem. Subscription fragmentation. Developers spend 20 to over 200 dollars a month across disparate AI services just to access the right models. And every time a superior model drops, they're forced into yet another disruptive, costly subscription switch. Claude, GPT, Cursor, Copilot — the tools keep multiplying, and so do the bills.`,
  },
  {
    id: "scene-03",
    text: `Our solution: a unified, tiered multi-model subscription. One single API endpoint — one key to access all top-tier models. Predictable billing with fixed monthly tiers and defined usage caps. No surprise charges, ever. And zero vendor lock-in — bring your own tool. It works with Qwen Code, Claude Code, Cline, and OpenClaw seamlessly.`,
  },
  {
    id: "scene-04",
    text: `Market validation. In February 2026, Alibaba Cloud launched their Ultimate Coding Plan — proving developers actively want structured, multi-model subscriptions. Their Lite tier at 10 dollars and Pro tier at 50 dollars per month served as a powerful proof-of-concept with a clear value ladder.`,
  },
  {
    id: "scene-05",
    text: `The full competitive landscape. We benchmarked NexusAI against five platforms across seven criteria. OpenRouter has 300-plus models but no fixed pricing. AIMLAPI uses prepaid credits with no budget control. Alibaba offers flat tiers but only 8 open-source models with no BYOK. Cursor locks you into a limited subscription. Together AI charges per-token with nearly one-second latency. Only NexusAI delivers curated models, flat-tier billing, fixed pricing, multi-vendor support, bring-your-own-key, and 8-millisecond latency.`,
  },
  {
    id: "scene-06",
    text: `Four revenue streams power our business model. Tier subscriptions at 8, 19, 60, and up to 600 dollars per seat make up 70 percent — our core recurring MRR. BYOK premium adds 15 percent through commission on user-supplied API keys. Team and enterprise seats contribute 10 percent. And priority support tiers complete the picture at 5 percent.`,
  },
  {
    id: "scene-07",
    text: `Legal strategy timeline. Phase one, now through six months: zero liability — 100 percent open-source models only. Phase two, months six through eighteen: bring-your-own-key — users supply their own API keys, so legal liability stays entirely with them. Phase three, eighteen months onward: with proven revenue and user base, we negotiate official reseller agreements with OpenAI, Anthropic, and Google. Each phase de-risks the next.`,
  },
  {
    id: "scene-08",
    text: `Beyond code, our future roadmap. Image generation with DALL-E, Midjourney, and FLUX as a 39-dollar add-on launching Q3 2026. Audio and speech with ElevenLabs and Suno at 29 dollars, Q4 2026. And video generation with Google Veo, Sora, and Runway at 59 dollars, launching Q1 2027.`,
  },
  {
    id: "scene-09",
    text: `The ask. We're raising a 3.5 million dollar seed round. 45 percent to engineering and gateway infrastructure. 20 percent to compliance and legal. 20 percent to sales and community growth. 15 percent for operations and 18 months of runway. Milestones: public beta Q2, 5,000 paying users by Q3, BYOK and image add-on Q4, proprietary partnerships Q1 2027, and 25,000 users by Q2 2027.`,
  },
  {
    id: "scene-10",
    text: `NexusAI. One API key. Every top AI model. Zero surprise bills. Let's build the future of AI development together. hello at nexusai dot dev.`,
  },
];

async function generateVoiceover(scene: { id: string; text: string }) {
  console.log(`Generating voiceover for ${scene.id}...`);

  const response = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: "POST",
      headers: {
        "xi-api-key": API_KEY!,
        "Content-Type": "application/json",
        Accept: "audio/mpeg",
      },
      body: JSON.stringify({
        text: scene.text,
        model_id: MODEL_ID,
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75,
          style: 0.3,
        },
      }),
    },
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`ElevenLabs API error for ${scene.id}: ${response.status} ${errorText}`);
  }

  const audioBuffer = Buffer.from(await response.arrayBuffer());
  const outputPath = join(OUTPUT_DIR, `${scene.id}.mp3`);
  writeFileSync(outputPath, audioBuffer);
  console.log(`  ✓ Saved ${outputPath} (${(audioBuffer.length / 1024).toFixed(1)} KB)`);
}

async function main() {
  if (!existsSync(OUTPUT_DIR)) {
    mkdirSync(OUTPUT_DIR, { recursive: true });
    console.log(`Created output directory: ${OUTPUT_DIR}`);
  }

  console.log(`\nGenerating voiceover for ${scenes.length} scenes...\n`);

  for (const scene of scenes) {
    await generateVoiceover(scene);
    // Small delay to respect rate limits
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  console.log(`\n✅ All ${scenes.length} voiceover files generated successfully!`);
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});

