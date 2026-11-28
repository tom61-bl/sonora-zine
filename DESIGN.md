# SONORA ZINE《声色志》— Visual & Interaction Design Constitution (`DESIGN.md`)

> Distilled from the 3 youth-colorful editorial moodboard references provided by the creator.

## 1. Core Aesthetic Philosophy: Youthful Chromatic Editorial × Tactile Audio
- **Vibe**: Playful yet razor-sharp independent youth art magazine meets tactile Teenage Engineering micro-instruments.
- **Emotion = Color (情绪即色彩)**: Every musical emotion owns a distinct, vivid color chapter rather than a monotonous single-theme page:
  1. **Cover / Opening Aura (声色序幕)**: Soft risograph paper (`#F5F1E8`) layered with diffused iridescent mesh auras (coral pink `#FF7A90`, warm peach `#FFB870`, sky mist `#8CB8E8`, mint `#A6E3C5`), framed by crisp `1px solid #18181B` hairline grids.
  2. **Chapter 01 · Joy & Dopamine (阳光欢快 / 多巴胺)**: Warm coral-peach & sunlit amber (`#FF6B4A`, `#FFD166`, soft blush gradient). Represents major scales, pop hooks, and instant joy.
  3. **Chapter 02 · Groove & Vitality (律动生机 / 青年绿)**: Saturated moss/avocado green (`#4F7F26`) with electric lime accents (`#D9F99D`) and crisp cream ink (`#FAF8F2`). Represents rhythm, Swing, Funk, and pulse.
  4. **Chapter 03 · Epic & Tension (张力史诗 / 赤陶朱红 & 浓缩棕)**: Bold terracotta vermilion (`#C83E22`) transitioning into deep warm espresso (`#3B2314`) with warm cream typography (`#FDF6EC`). Represents Beethoven motifs, sonata conflict, and orchestral power.
  5. **Chapter 04 · Dreamy & Oriental Space (微醺留白 / 水彩天蓝 & 涂鸦纸)**: Airy pastel watercolor sky blue (`#CBE0F5`) + soft rose blush (`#F6D0CE`) on grainy sketch paper with hand-drawn red/cobalt crayon annotations (`#D93829`, `#1E56A0`) and circled numbers `① ② ③`. Represents pentatonic space, blues bends, and jazz seventh chords.
  6. **Chapter 05 · Scrapbook Collage (手账拼贴 / 延展听单)**: Tactile crumpled-paper aesthetic with slightly tilted Polaroid listening cards, hand-drawn curved arrows, masking-tape accents, and 200-day check-in badges.

## 2. Typography System
- **Display / Marquee Titles**: `Syne` (bold wide geometric) + hollow outlined repeat typography (`-webkit-text-stroke: 1.5px`), paired with expressive serif (`Instrument Serif` / `Noto Serif SC`) for poetic Chinese headlines.
- **Editorial Body**: `Noto Sans SC` / `Plus Jakarta Sans`, `16px–17px`, generous line-height `1.85`, comfortable reading measure.
- **Musical Metadata & Technical Tags**: `JetBrains Mono` for `BPM`, `KEY`, `TIME SIGNATURE`, `CHORD SYMBOLS`, and timestamps (`00:14`).
- **Handwritten Doodle Notes**: Expressive script/handwriting feel for margin callouts and Polaroid captions.

## 3. Signature Graphic Devices
- **1px Charcoal Editorial Grid**: Visible structural hairlines (`1px solid #18181B`) separating masthead cells, chapter indexes, and interactive lab panels.
- **Risograph Film Grain Overlay**: Subtle fixed SVG fractalNoise texture (`opacity: 0.045`, `pointer-events: none`) giving digital colors tactile print warmth.
- **Geometric Sparkles & Stickers**: Four-point stars (`✦`), bold asterisks (`*`), diagonal arrows (`↗`), and playful hand-drawn SVG circles/arrows.

## 4. Audio UX Guardrails
- **Explicit Sound Unlock**: Never autoplay unmuted. Feature a prominent, tactile cover button to unlock `Tone.start()`.
- **Global Single-Voice Audio Bus**: Powered by Nano Stores. Triggering any inline chip, drum grid, chord lab, timeline, or A/B comparator gracefully stops the previous voice so sounds never clash.
- **Persistent Bottom Audio HUD**: Minimal floating bar showing currently playing module, emotion color dot, live animated equalizer bars, master volume, and Stop All control.
