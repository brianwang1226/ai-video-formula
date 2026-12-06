import { writeFileSync, mkdirSync } from "node:fs";
// Best AI Video Formula for Animation — a compact, repeatable formula that locks character, sound and quality. Gate 1-1000 chars (competition.yaml).
const entry = "LOCK (verbatim, every scene prompt): Milo, a small orange tabby cat with big green eyes and a blue knitted scarf. Seed 4177. Ref Milo-sheet.png. Pixar-style 3D, soft warm light, 9:16, 24fps.\nSTEPS: 1) Midjourney Milo sheet: front, side, scarf. 2) Storyboard 3 scenes. 3) Kling 2.1: LOCK + one motion line, camera still. 4) CapCut: 2s holds.\nSOUND: ElevenLabs voice Milo-warm per meow; rain loop -18dB; piano motif 72bpm, all scenes.\nSCENES: 1) Milo walks in rain, lantern unlit. 2) Lantern lights gold, rain turns to sparkles. 3) Milo shares the light under one umbrella.\nCHECK: frame 1 of each scene vs the sheet; drift, re-roll once, same seed.";
if (entry.length < 1 || entry.length > 1000) throw new Error(`entry is ${entry.length} chars, must be 1-1000`);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry);
