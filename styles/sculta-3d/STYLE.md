# Sculta 3D Style (`sculta-3d`)

Headless 3D CAD & AI polyhedral video style inspired by [Sculta](https://github.com/wrong-nebula/sculta) (`npx sculta-3d`) + real-time Three.js WebGL PBR studio rendering.

## Visual DNA
- **Dark Carbon CAD Studio (`#0B0E17`):** Perspective CAD floor grid, soft 3-point studio rim lighting, crisp beveled 3D metallic & ceramic PBR meshes orbiting smoothly in WebGL (`/vendor/three.js`).
- **Sculta Telemetry HUD:** Mint (`#7AE08C`), Sky Cyan (`#67D5FA`), and Violet (`#A78BFA`) segmented badges (`WT=OK`, `NM=0`, `PBR STUDIO`), plus declarative `Sculta-Pipe` code blocks (`box | bevel | shell | cut`).
- **Optional Live Sculta WASM/CLI Mesh Pipeline:** Generate custom watertight `.glb` / `.png` / `.svg` CAD meshes via `npx -y sculta-3d eval --out model.glb` and load or display them directly inside `scenesin`.
