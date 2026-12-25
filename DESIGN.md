# SONORA ZINE《声色志》— Design Tokens & Editorial Principles

> Concise visual constitution. Mechanically enforceable rules live in `tests/zine-guardrails.test.ts` and `npm run verify`.

## 1. Visual Direction: Chromatic Print Zine × Tactile Micro-Instruments
- **Emotion = Color**: Each issue owns a distinct full-bleed color world (pop-art brights or deep mineral palettes) rather than neutral white/gray SaaS boxes.
- **Tactile Print Surfaces**: Subtle SVG paper grain (`.grain-overlay`), translucent dark glass stages (`bg-black/30 backdrop-blur-md`), tilted Polaroids (`.polaroid-card`), and die-cut stickers (`.sticker`).
- **Avoid**: Generic boxy card grids, Swiss 1px SaaS wireframes, and monotonous single-accent templates.

## 2. Typography Tokens
- **Display**: `Syne` + `Noto Sans SC` (oversized bleeding background words & issue numbers).
- **Editorial Headlines**: `Instrument Serif` + `Noto Serif SC` (high-contrast literary titles).
- **Body**: `Plus Jakarta Sans` + `Noto Sans SC` (`16px–17px`, line-height `1.85`, comfortable reading measure).
- **Musical Metadata**: `JetBrains Mono` (`BPM`, `KEY`, chords, timestamps).
- **Margin Notes**: `Caveat` (sparingly for annotations).

## 3. Audio Interaction Contract
- **Explicit Sound Unlock**: Never autoplay unmuted; require an intentional user gesture to unlock `AudioContext` via `ensureAudioUnlocked()`.
- **Single-Voice Bus**: All playback routes through `src/lib/audioEngine.ts` (Nano Stores + `smplr` real acoustic samples) and surfaces in `FloatingAudioHUD.tsx` (with `Esc` quick-stop).
