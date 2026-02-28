#!/usr/bin/env node
// Usage: ELEVENLABS_API_KEY=xxx node scripts/generate-tts.js "text" [output.mp3]
const fs = require("fs");
const path = require("path");

const apiKey = process.env.ELEVENLABS_API_KEY;
if (!apiKey) { console.error("Set ELEVENLABS_API_KEY"); process.exit(1); }

const text = process.argv[2] || "Two hundred repos. Sixteen cores. One vision. This is the command center for a thousand AI agents.";
const outputPath = process.argv[3] || path.join(__dirname, "..", "public", "audio.mp3");
const voiceId = "21m00Tcm4TlvDq8ikWAM"; // Rachel

async function main() {
  console.log(`Generating TTS for: "${text.slice(0, 60)}..."`);
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: { "xi-api-key": apiKey, "Content-Type": "application/json" },
    body: JSON.stringify({
      text,
      model_id: "eleven_monolingual_v1",
      voice_settings: { stability: 0.5, similarity_boost: 0.75 }
    })
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error(`ElevenLabs ${res.status}: ${err}`);
  }
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outputPath, buffer);
  console.log(`Audio saved: ${outputPath} (${(buffer.length / 1024).toFixed(1)} KB)`);
}
main().catch(e => { console.error(e.message); process.exit(1); });
