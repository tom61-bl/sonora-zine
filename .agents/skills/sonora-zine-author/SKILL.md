---
name: sonora-zine-author
description: Editorial judgment and audio-realism guidelines for authoring new issues or interactive music labs in SONORA ZINE.
---

# SONORA ZINE Authoring Guide

> Machine-enforced rules (issue registry, anchor integrity, no Tone.js, Astro/TS types) are verified automatically via `npm run verify`. This file keeps only irreducible creative judgment calls.

## 1. Editorial Voice & Visual Craft
- **Full-Bleed Color Worlds**: Give each issue its own expressive gradient/mineral palette and translucent interactive stages; never fall back to boxy SaaS cards.
- **Chief Editor Prose**: Maintain high musical information density without AI-slop tics (avoid excessive quotes `“...”`, parenthetical clutter `（...）`, em-dash stuffing `——`, and repetitive `"不是A，而是B"` templates).
- **Mobile-First Playability**: Keep zero horizontal overflow at `390px`, use `onPointerDown` + `touch-manipulation` on playable keys/pads, and provide vertical fallbacks for wide SVG diagrams.

## 2. Audio Realism (Avoiding "键盘味")
- **Interactive Toys (`smplr`)**: Best for Piano, Harpsichord, Celesta, Harp, Marimba, Vibraphone, playable keyboards, and chord/interval labs. Humanize sequenced phrases with legato overlap (`1.15x–1.3x`), subtle velocity variance (`0.72–0.98`), and micro-timing rubato (`±12ms`).
- **Real Performances**: Never fake orchestral phrasing, jazz bands, rock riffs, or ethnic percussion with rigid MIDI loops. Use curated real studio highlight clips or CC0 recordings via `RealHighlightPlayer`.

## 3. Adding Issue 21+
1. Register the new issue once in `src/data/issues.ts` (metadata, palette, and chapter nav anchors).
2. Create `src/pages/issue-XX.mdx` using `layout: ../layouts/MagazineLayout.astro`.
3. Reuse existing audio/lab components before creating new ones, then run `npm run verify` before pushing.
