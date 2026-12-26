# Contributing to SONORA ZINE 《声色志》

Thank you for helping make interactive music education more tactile, visual, and joyful!

## Quick Local Setup

```bash
git clone https://github.com/tom61-bl/sonora-zine.git
cd sonora-zine
npm install
npm run verify   # runs astro sync + tsc --noEmit + astro build + vitest guardrails
npm run serve    # preview built site at http://localhost:4321/sonora-zine/
```

## Adding a New Issue (Issue 21+)

1. Register your issue metadata, color tokens, and chapter anchors in [`src/data/issues.ts`](src/data/issues.ts).
2. Create `src/pages/issue-XX.mdx` using `layout: ../layouts/MagazineLayout.astro`.
3. Reuse `src/lib/audioEngine.ts` (single-voice Nano Stores bus + `smplr` real acoustic samples) — never add `Tone.js` or competing global players.
4. Keep mobile-first responsiveness (`390px` zero horizontal overflow) and follow [`DESIGN.md`](DESIGN.md).
5. Run `npm run verify` — CI enforces TypeScript checks, full static build, Open Graph metadata, and chapter anchor integrity automatically.
