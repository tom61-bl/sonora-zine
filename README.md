<div align="center">

# ✦ SONORA ZINE 《声色志》

**Read music with your ears & fingertips — an open-source, 20-issue interactive Web Audio music magazine.**  
**用耳朵与手指一起翻阅的开源互动音乐杂志：20 期独立色彩宇宙 · 33 件真实原声乐器采样 · 浏览器即开即玩。**

[![Live Demo](https://img.shields.io/badge/▶_Live_Demo-Explore_20_Issues-F5D82B?style=for-the-badge&logoColor=171717)](https://tom61-bl.github.io/sonora-zine/)
[![Newsstand](https://img.shields.io/badge/✦_Newsstand-Browse_Archive-171717?style=for-the-badge)](https://tom61-bl.github.io/sonora-zine/archive/)
[![CI & Deploy](https://github.com/tom61-bl/sonora-zine/actions/workflows/deploy.yml/badge.svg)](https://github.com/tom61-bl/sonora-zine/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-528725.svg)](LICENSE)
[![Astro 5](https://img.shields.io/badge/Astro_5-React_19_+_Web_Audio-EB4946.svg)](https://astro.build/)

</div>

---

<p align="center">
  <img src="docs/assets/preview-issue01.png" alt="SONORA ZINE Issue 01 — Interactive Pop-Art Music Editorial" width="49%" />
  <img src="docs/assets/preview-newsstand.png" alt="SONORA ZINE 20-Issue Visual Newsstand Archive" width="49%" />
</p>

## Why SONORA ZINE?

Traditional music education splits seeing from hearing — books are silent, videos are passive, and DAWs overwhelm beginners. **SONORA ZINE** fuses independent print-zine aesthetics with tactile Web Audio micro-instruments so every paragraph is playable directly in the browser.

| Experience | Traditional Books / Blogs | Video Essays | Full DAWs | **SONORA ZINE 《声色志》** |
|---|:---:|:---:|:---:|:---:|
| Instant interactive sound inside prose | ❌ | ❌ | ✅ | **✅ 1-click inline & labs** |
| Real acoustic samples (zero install) | ❌ | ✅ | Heavy | **✅ 33 `smplr` instruments + real clips** |
| Zero-bloat editorial reading flow | ✅ | ❌ | ❌ | **✅ Astro 5 Islands + MDX** |
| Mobile-first & open source (MIT) | Partial | ✅ | ❌ | **✅ Full 20 issues, free & MIT** |

---

## ✦ Complete 20-Issue Interactive Catalog

👉 **[Open the Visual 20-Issue Newsstand →](https://tom61-bl.github.io/sonora-zine/archive/)**

| Volume | Issues | Highlights & Interactive Labs |
|---|---|---|
| **Vol. 1 · Foundations & Sound**<br>声音与版图 | [01 情绪](https://tom61-bl.github.io/sonora-zine/) · [02 乐器](https://tom61-bl.github.io/sonora-zine/issue-02/) · [03 题材](https://tom61-bl.github.io/sonora-zine/issue-03/) · [20 人声](https://tom61-bl.github.io/sonora-zine/issue-20/) | Emotion chord wave lab, 16-step groove clock, 6-family 29-instrument relay stage, genre radar, C2–C7 vocal register explorer |
| **Vol. 2 · Classical Masters**<br>古典巨匠 | [04 老柴](https://tom61-bl.github.io/sonora-zine/issue-04/) · [05 体裁](https://tom61-bl.github.io/sonora-zine/issue-05/) · [06 巴赫](https://tom61-bl.github.io/sonora-zine/issue-06/) · [07 莫扎特](https://tom61-bl.github.io/sonora-zine/issue-07/) · [08 贝多芬](https://tom61-bl.github.io/sonora-zine/issue-08/) · [15 肖邦](https://tom61-bl.github.io/sonora-zine/issue-15/) | Tchaikovsky orchestral anatomy, fugue voice builder, Mozart opera shadow lab, Beethoven 3-period arc, Chopin rubato breath slider |
| **Vol. 3 · Modern Genres**<br>现代流派 | [09 爵士](https://tom61-bl.github.io/sonora-zine/issue-09/) · [13 摇滚](https://tom61-bl.github.io/sonora-zine/issue-13/) · [14 嘻哈](https://tom61-bl.github.io/sonora-zine/issue-14/) · [16 游戏乐](https://tom61-bl.github.io/sonora-zine/issue-16/) · [19 电子](https://tom61-bl.github.io/sonora-zine/issue-19/) | Jazz swing & rhythm-section mixer, rock pedalboard, hip-hop sample detective, dynamic game-state soundtrack switcher, synth filter oscilloscope & BPM sorter |
| **Vol. 4 · Stage & World**<br>舞台与世界 | [10 音乐剧](https://tom61-bl.github.io/sonora-zine/issue-10/) · [11 影乐](https://tom61-bl.github.io/sonora-zine/issue-11/) · [12 中国乐](https://tom61-bl.github.io/sonora-zine/issue-12/) · [17 日乐](https://tom61-bl.github.io/sonora-zine/issue-17/) · [18 律动](https://tom61-bl.github.io/sonora-zine/issue-18/) | Broadway/West End engines, leitmotif film-score toolkit, Chinese Bayin instruments, Japanese City Pop & pentatonic scales, Afro-Latin polyrhythm ring |

---

## 🛠️ Architecture & Engineering Guardrails

- **Islands Architecture**: [Astro 5](https://astro.build/) + MDX — zero unnecessary client JS for editorial prose; React 19 islands hydrate only where interactive instruments live.
- **Single-Voice Acoustic Bus**: Pure Web Audio API + [`smplr`](https://github.com/danigb/smplr) (`CacheStorage` cached) + Nano Stores mutex bus so sounds never clash, controlled by a persistent `FloatingAudioHUD` (`Esc` to stop anytime).
- **Typed Issue Registry (`src/data/issues.ts`)**: Single source of truth driving the 20-issue Newsstand, dropdown switcher, Prev/Next editorial footers, and chapter anchor navigation.
- **Automated Verification (`npm run verify`)**: CI enforces `astro sync && tsc --noEmit`, full static build (21 routes), and Vitest guardrails (`tests/zine-guardrails.test.ts`) checking Open Graph tags, zero broken chapter anchors across all 20 built pages, and audio-bus invariants.

```text
sonora-zine/
├── .github/workflows/deploy.yml   # CI gate (typecheck + build + vitest) & Pages deploy
├── DESIGN.md                      # Concise visual & audio interaction tokens
├── CONTRIBUTING.md                # How to author Issue 21+
├── tests/zine-guardrails.test.ts  # Automated route, anchor, SEO & audio-bus guardrails
└── src/
    ├── data/issues.ts             # Typed 20-issue registry (metadata, palettes, anchors)
    ├── layouts/MagazineLayout.astro
    ├── lib/audioEngine.ts         # Single-voice Web Audio + smplr acoustic engine
    ├── pages/
    │   ├── archive.astro          # 20-Issue Visual Newsstand (/archive/)
    │   ├── index.mdx              # Issue 01
    │   └── issue-02..20.mdx       # Issues 02–20
    └── components/                # FloatingAudioHUD, IssueNewsstand & per-issue labs
```

---

## 🚀 Quick Start (3 Commands)

```bash
git clone https://github.com/tom61-bl/sonora-zine.git
cd sonora-zine
npm install && npm run verify && npm run serve
```

Open `http://localhost:4321/sonora-zine/` (or `/sonora-zine/archive/` for the full 20-issue newsstand).

Want to contribute **Issue 21+**? See [`CONTRIBUTING.md`](CONTRIBUTING.md).

---

## 🌐 Part of the Visual & Interactive Zine Universe

Explore more interactive open-source zines by [@tom61-bl](https://github.com/tom61-bl):
- **[Visual Atlas](https://github.com/tom61-bl/visual-atlas)** — Interactive zines on Typography, Color, Light & Brand Anatomy
- **[Type Atlas 《字研室》](https://github.com/tom61-bl/font-magazine-v1)** — Interactive Chinese & Latin typography field guide

## 📄 License

[MIT](LICENSE) © 2026 TON BOKLEI (`tom61-bl`)
