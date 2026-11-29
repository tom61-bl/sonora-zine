---
name: sonora-zine-author
description: Author and deploy new issues or audio labs for the SONORA ZINE interactive HTML music magazine (D:\sonora-zine) with anti-AI-slop editorial aesthetics, authentic audio rules, mobile-first responsiveness, and minimal token usage.
---

# SONORA ZINE Authoring Skill

Use this skill whenever editing, polishing, or creating a new issue (`src/pages/issue-XX.mdx`) in `D:\sonora-zine`.

## 1. Architecture & Fixed Stack (Do NOT re-architect)
- **Framework**: Astro 5 + MDX (`src/pages/*.mdx`) + React 19 + Tailwind CSS v4 + Nano Stores.
- **Audio Bus**: Reuse `src/lib/audioEngine.ts` (single active voice bus + `FloatingAudioHUD.tsx`). Never introduce competing global players or `Tone.js`.
- **Preview & Deploy**:
  - Do NOT run `astro dev` if memory-constrained; run `npm run build` and `npm run serve` (`serve.mjs`).
  - Push to `main` on `tom61-bl/sonora-zine` — `.github/workflows/deploy.yml` auto-deploys to `https://tom61-bl.github.io/sonora-zine/`.

## 2. Anti-AI-Slop Visual & Editorial Rules
- **NO Swiss 1px grids or boxy SaaS cards.** Use full-bleed layered gradients (pop-art brights or deep classical mineral gradients depending on issue theme) with translucent `bg-black/30 backdrop-blur-md` floating stages.
- **Collage & Playful Typography**: Oversized bleeding background words, hand-drawn SVG line ornaments/stickers, tilted Polaroids, and high-contrast serif display headings (`font-editorial` + `font-display`).
- **Chief Editor Prose (No AI-Slop Writing)**: Keep rich, substantive information density—do NOT dumb down into empty slogans. Write like a seasoned print magazine chief editor: eliminate excessive quotation marks (`“...”`), parenthetical clutter (`（...）`), em-dash stuffing (`——`), and repetitive `"不是A，而是B"` AI patterns. Use concrete musical details, crisp pacing, and natural literary flow.
- **No Fake Electronic Soundtracks**: Never use synthesized electronic audio or mechanical MIDI loops to represent real soundtracks, orchestral pieces, jazz bands, rock bands, or traditional folk instruments. Use curated canonical real recordings (with exact listening timestamps and Bilibili/YouTube links, or real CC0 audio files in `public/audio/`).
- **Mobile-First Mandatory**:
  - Zero horizontal overflow at `390px` viewport (`scrollWidth <= innerWidth`).
  - Use `onPointerDown` + `touch-none` / `touch-manipulation` on playable keys/pads.
  - Provide vertical mobile layouts for wide diagrams (e.g., `hidden md:block` SVG + `block md:hidden` vertical flow).

## 3. Audio Realism Rules (How to Avoid "键盘味")
1. **Reserve MIDI/SoundFont (`smplr`) for Interactive Toys Only**:
   - Great for: Piano (`SplendidGrandPiano`), Harpsichord, Celesta, Harp, Marimba, Vibraphone, playable mini-keyboards, and chord/interval experiments.
2. **Never Fake Acoustic Phrasing or Ethnic Percussion with Mechanical Loops**:
   - Strings, woodwinds, brass, and hand drums (e.g., Djembe) played via fixed-interval `setTimeout` sound mechanical ("键盘味") because they lack legato, bow/breath expression, and micro-timing.
   - **Preferred Fix for Future Issues**:
     - For real instrument appreciation & ethnic drums (Djembe, Guqin, Violin, Oboe, Cello), drop real 5–12s CC0/public-domain `.mp3`/`.ogg` clips into `public/audio/` and play via HTML5 Audio / `wavesurfer.js` waveform player!
     - When synthesizing or sequencing MIDI notes, ALWAYS humanize: overlap note `duration` by `1.15x–1.3x` (legato), vary `velocity` subtly per beat (`0.72–0.98`), and add slight micro-timing swing/rubato (`±12ms`).

## 4. Low-Token Execution Protocol
1. Always start a **fresh conversation** per new issue (never carry 20+ turns of old history).
2. Agree on a 1-page visual & content spec (plus 2–3 moodboard images) BEFORE writing any code.
3. Reuse existing components (`FamilyRelayStage`, `MelodyTimbrePlayer`, `ChemistryLab`, `MagazineLayout`) — only build 1–2 genuinely new interactive widgets per issue.
4. Batch all file writes in parallel, run ONE `npm run build`, verify once, then `git push` to auto-deploy.
