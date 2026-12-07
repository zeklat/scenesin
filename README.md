# 🎬 scenesin v2.0

> **Create cinematic motion graphic explainer videos from code, scripts, live websites, brand logos & real photos.**  
> **100% in code on your computer. \$0 cost. No API keys. 0 dropped frames.**  
> **Created by Anouar Zeklat** • Instagram: [@anouar.co](https://instagram.com/anouar.co) • YouTube: [@anouarzeklat](https://www.youtube.com/@anouarzeklat) • X: [@anouarzeklat](https://x.com/anouarzeklat)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node: >=18](https://img.shields.io/badge/Node-%3E%3D18-green.svg)](https://nodejs.org/)
[![Python: 3.10+](https://img.shields.io/badge/Python-3.10%2B-blue.svg)](https://python.org)
[![Instagram](https://img.shields.io/badge/Instagram-@anouar.co-E4405F?logo=instagram&logoColor=white)](https://instagram.com/anouar.co)
[![YouTube](https://img.shields.io/badge/YouTube-@anouarzeklat-FF0000?logo=youtube&logoColor=white)](https://www.youtube.com/@anouarzeklat)
[![X](https://img.shields.io/badge/X-@anouarzeklat-000000?logo=x&logoColor=white)](https://x.com/anouarzeklat)

---

## 🌟 Why scenesin v2.0?

Most AI video tools cost \$30–\$100/month, hallucinate blurry text, and output robotic 24fps videos.  
**`scenesin`** turns your script into **cinematic motion graphics, live auto-scrolling website laptop demos, real company vector logos, Ken Burns photos of famous people & topics, expressive stickman animations, human-sounding AI voiceover, word-synced captions, and procedural SFX** — rendered locally at `0` dropped frames.

Works universally with **Antigravity**, **Claude Code**, **Cursor**, or standalone from any **Terminal (Windows, macOS, Linux)**!

---

## ✨ What's New in v2.0 (Cinematic & Online Media Engine)

- **🌐 Live Website Laptop Snapshots (`scenesin snap <url>`)**: Automatically captures any website in retina quality and animates it inside a sleek **MacBook / Browser screen** with smooth auto-scroll, glass glare sweep, and animated mouse cursor!
- **🏷️ Instant Company Vector Logos (`scenesin logo <brand>`)**: Mention GitHub, Apple, OpenAI, Tesla, YouTube, or any brand — pulls crisp SVG logos automatically with zero API keys.
- **🖼️ Real Photos of Famous People & Topics (`scenesin photo "<query>"`)**: Pulls high-res real photos via Wikimedia Commons and animates them with **Ken Burns zoom**, Polaroid/editorial cards, and **Vox / Johnny Harris highlighter sweeps**.
- **🎥 Cinematic Post-FX (`/vendor/cinema.js`)**: Subtle organic film grain, soft vignette, whip-pan transitions, animated Bezier mouse cursor + click ripples, and `Rough.js` hand-drawn underlines & callouts — **cinematic, never robotic**.
- **🎙️ 7 Curated Human-Sounding Voices (+ 300+ Languages)**: Choose from *Confident YouTube* (`Andrew`), *Enthusiastic Shorts* (`Steffan`), *"What If" Narrator* (`Brian`), *Deep Cinema* (`Christopher`), *Expressive Female* (`Ava`), *British Tech* (`Ryan`), and *Arabic Neural* (`Jamal`) — plus 300+ Edge-TTS & offline Kokoro-82M voices.

---

## 🛠️ Built-In Free Motion & Rendering Stack

Every project rendered with `scenesin` has instant access to studio-grade libraries served directly by the engine:

| Library | Role in `scenesin` | Access |
|---|---|---|
| **Cinema Kit** | Laptop website viewer, Vox highlighter, mouse cursor, Ken Burns photo cards, film grain & whip-pans | `/vendor/cinema.js` |
| **GSAP** | Studio timelines, `SplitText`, `MorphSVG`, `DrawSVG`, `ScrambleText`, elastic springs | `/node_modules/gsap/index.js` |
| **Rough.js** | Hand-drawn sketchy highlights, circles, slashes & editorial whiteboard lines | `/vendor/rough.js` |
| **Anime.js** | Smooth spring physics, staggered kinetic reveals, SVG path morphing | `/vendor/anime.js` |
| **Mo.js** | Explosive bursts, shape swirls, kinetic particle pops on cuts | `/vendor/mojs.js` |
| **Three.js** | Full 3D WebGL environments, glowing anatomical/scientific meshes, camera sweeps | `/vendor/three.js` |
| **FFmpeg** | Bundled H.264 MP4 + AAC audio encoding (zero manual PATH setup) | Built-in (`@ffmpeg-installer/ffmpeg`) |
| **Manim** *(optional)* | 3Blue1Brown-style math & scientific animations (`pip install manim`) | `python scripts/manim_bridge.py` |
| **Edge-TTS / Kokoro / WhisperX** | Free neural voiceover + millisecond word-boundary sync | `scripts/voice.py` & `requirements-optional.txt` |

---

## 📐 2 Adaptive Formats

| Format | Dimensions | Best For |
|---|---|---|
| **9:16 Vertical** | `1080 × 1920` | YouTube Shorts, Instagram Reels, TikTok |
| **16:9 Landscape** | `1920 × 1080` | YouTube Long-Form, Pitch Decks, Product Demos, Web Embeds |

---

## 🎨 Visual Style Gallery (Real Rendered Previews)

Every style below is rendered 100% locally in code with `scenesin` at `0` dropped frames.

### ⭐ Recommended Styles from the Developer

> My personal top picks for highest retention on Reels, Shorts, and YouTube:
> - **🎞️ Motion Graphic** (`motion-graphic`) — Luxury monochrome satin paper, dappled sunlit leaves, 5-tier serif/sans typography & studio SFX
> - **🔵 Canvas Minimal** (`canvas-minimal`) — Cool paper, obsidian dark & electric ultramarine worlds with nested editorial typography
> - **📜 True Paper-Cut Collage** (`paper-cutout`) — Warm kraft parchment, jagged hand-torn cutouts, halftone photos, scotch tape & paper-rip SFX
> - **✏️ Rough.js Sketchbook** (`rough-sketchbook`) — Architect blueprint paper, live hand-drawn ink boil, hachure fills & taped paper scraps
> - **🔀 Cinematic Mix — Light Mode & Dark Mode** (`auto-mix`) — Dynamic blend of light editorial & dark cyber motion graphics, live website snaps, logos & real photos

---

### 9:16 Vertical Styles (Reels / Shorts / TikTok)

| 🎞️ Motion Graphic *(Recommended)* | 🔵 Canvas Minimal *(Recommended)* | 🧊 Sculta 3D *(NEW)* |
| :---: | :---: | :---: |
| <img src="docs/styles/motion-graphic.jpg" width="240" alt="Motion Graphic Style"/> | <img src="docs/styles/canvas-minimal.jpg" width="240" alt="Canvas Minimal Style"/> | <img src="docs/styles/sculta-3d.jpg" width="240" alt="Sculta 3D Style"/> |
| Monochrome satin paper, sunlit leaf shadows, 5-tier serif/sans & studio SFX | Electric ultramarine, obsidian & cool paper worlds with nested editorial type | Procedural PBR 3D CAD studio meshes, Sculta-Pipe telemetry & WebGL orbit |

| 📜 True Paper-Cut Collage *(Recommended)* | ✏️ Rough.js Sketchbook *(Recommended)* | 🎮 Retro PS1 2D Game *(2D)* |
| :---: | :---: | :---: |
| <img src="docs/styles/paper-cutout.jpg" width="240" alt="Paper-Cutout Style"/> | <img src="docs/styles/rough-sketchbook.jpg" width="240" alt="Rough.js Sketchbook Style"/> | <img src="docs/styles/retro-ps1.jpg" width="240" alt="Retro PS1 2D Style"/> |
| Kraft parchment, torn cutouts, halftone photos, scotch tape & paper-rip SFX | Architect blueprint paper, 6fps hand-drawn ink boil, hachure fills & taped scraps | 1998 PlayStation 2D CRT viewport, pixel RPG dialogue box & phosphor scanlines |

| ⚡ Kinetic Monochrome | 💻 Tech / Software Explainer | 🔴 Dark Cyber Thriller |
| :---: | :---: | :---: |
| <img src="docs/styles/kinetic-typography.jpg" width="240" alt="Kinetic Typography Style"/> | <img src="docs/styles/tech-explainer.jpg" width="240" alt="Tech Explainer Style"/> | <img src="docs/styles/dark-cyber.jpg" width="240" alt="Dark Cyber Thriller Style"/> |
| Bold kinetic reveals, parallel agent grids & high-contrast word-synced karaoke | Custom chip diagrams, MoE matrices, live coding terminals & hardware telemetry | Obsidian intelligence HUD, glowing locks, CRT scanlines & glitch transitions |

| 📊 Infographics & Data Viz | 🌐 3D WebGL Explainer (Three.js) | 🕹️ Stick Story (Stickman) |
| :---: | :---: | :---: |
| <img src="docs/styles/infographics.jpg" width="240" alt="Infographics Style"/> | <img src="docs/styles/3d-explainer.jpg" width="240" alt="3D Explainer Style"/> | <img src="docs/styles/stick-story.jpg" width="240" alt="Stick Story Style"/> |
| Animated benchmark leaderboards, KPI counters & neon comparison bars | Real Three.js 3D meshes, volumetric lighting & orbiting cameras | Expressive animated stickman characters & rapid visual storytelling |

| 🎨 2D Illustrated / Sci-Fi | 🗺️ Maps & Global Networks | 🔀 Cinematic Mix *(Light & Dark)* |
| :---: | :---: | :---: |
| <img src="docs/styles/cartoon-2d.jpg" width="240" alt="2D Cartoon Style"/> | <img src="docs/styles/maps-geo.jpg" width="240" alt="Maps & Geo Style"/> | <img src="docs/styles/cinema-automix.jpg" width="240" alt="Cinematic Mix Style"/> |
| Illustrated characters, live audio waveforms & dramatic sci-fi frames | Spinning wireframe globes, orbital data arcs & geopolitical callouts | Blends light & dark motion graphics, live website snaps, logos & real photos |

### 16:9 Widescreen YouTube (`1920 × 1080` — Motion Graphic Editorial)

<p align="center">
  <img src="docs/styles/youtube-16x9-doc.jpg" width="760" alt="16:9 Motion Graphic YouTube Style"/>
</p>

> Full 5–10 minute `16:9` YouTube essays & documentaries in Motion Graphic, Paper-Cut, or Dark Cyber styles — with chapter HUDs, real portraits, brand logos, studio SFX, and frame-accurate `.srt` YouTube CC export.

---

## 🚀 Quickstart (30 Seconds)

### 1. Clone the repository
```bash
git clone https://github.com/zeklat/scenesin.git
cd scenesin
npm install
```
*(Starts clean and lightweight — zero 1 GB model weights in Git, and `output/` starts empty!)*

### 2. Launch the Interactive Director Wizard
```bash
node bin/scenesin.mjs create
# or via Python:
python scenesin.py create
```

The interactive wizard directs your video across **8 creative choices**:
1. **Format**: `9:16 Vertical` or `16:9 Landscape`
2. **Visual Style**: Pick from 10 styles (including *Stickman* & *Smart Auto-Mix*)
3. **Color Theme**: *Neon Cyber*, *Editorial Documentary*, *Apple Minimal*, *Warm Paper*, or *Matrix Terminal*
4. **Online Media Assets**: Auto-include live website laptop snaps, company logos & famous person photos (`Yes / No`)
5. **Characters**: *None*, *Stickman Actor*, or *2D Cartoon Host*
6. **Cinematic FX**: Film grain, vignette, whip-pan transitions & animated mouse cursor (`Yes / No`)
7. **Voiceover**: `Yes / No` + 7 curated cinematic voices (*Andrew YouTube*, *Steffan Shorts*, *Brian "What If"*, *Christopher Cinema*, *Ava Female*, *Ryan UK*, *Jamal Arabic*) or any custom ID
8. **Sound Effects & Background Music**: Synchronized procedural SFX + optional auto-ducked music

---

## 🎮 CLI Commands

```bash
# Snap any live website for laptop/browser scenes
node bin/scenesin.mjs snap https://github.com/zeklat/scenesin output/my-video/assets/snaps/site.png

# Fetch a crisp SVG company logo (GitHub, Apple, OpenAI, Tesla, YouTube...)
node bin/scenesin.mjs logo github output/my-video/assets/logos/github.svg

# Fetch a real photo of a famous person or topic
node bin/scenesin.mjs photo "Steve Jobs" output/my-video/assets/media/person.jpg

# Preview live in browser at 60 FPS
node bin/scenesin.mjs preview output/my-video

# Check frame integrity & word-synced captions
node bin/scenesin.mjs check output/my-video

# Generate a visual QA contact sheet
node bin/scenesin.mjs sheet output/my-video review/all.jpg

# Render final 1080p MP4
node bin/scenesin.mjs render output/my-video
```

---

## 🤖 Use with Any AI Coding Agent

`scenesin` ships with native skill & rule files so **any AI agent** can direct, fetch real websites/logos/photos, animate, QA, and render full videos for you:
- **Antigravity**: [SKILL.md](SKILL.md) & `.agents/skills/scenesin/SKILL.md`
- **Claude Code**: [CLAUDE.md](CLAUDE.md) & `.claude/skills/scenesin/SKILL.md`
- **Cursor**: [.cursorrules](.cursorrules) & `.cursor/rules/scenesin.mdc`

---

## 👤 Author & Community

Built with ❤️ by **Anouar Zeklat**  
Instagram: [@anouar.co](https://instagram.com/anouar.co)  
YouTube: [@anouarzeklat](https://www.youtube.com/@anouarzeklat)  
X: [@anouarzeklat](https://x.com/anouarzeklat)  
Feel free to star ⭐ the repo, open an issue, or tag **@anouar.co** in videos you create!
