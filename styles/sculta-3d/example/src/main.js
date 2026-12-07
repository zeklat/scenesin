// scenesin - Sculta 3D Style Engine (Real Three.js WebGL PBR CAD Studio + Sculta Telemetry HUD)
import * as THREE from '/vendor/three.js';
import { ctx, setCtx, W, H, clamp, rr } from './core/lib.js';
import { T, loadTiming } from './core/timing.js';

const cv = document.getElementById('cv');
cv.width = W;
cv.height = H;
setCtx(cv.getContext('2d'));

const OP = (window.OP = { ready: false });

// Offscreen WebGL Three.js Studio Renderer for crisp PBR 3D CAD geometry
const glW = W - 120, glH = 900;
const glCanvas = document.createElement('canvas');
glCanvas.width = glW;
glCanvas.height = glH;
const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(glW, glH, false);
renderer.setPixelRatio(1);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(36, glW / glH, 0.1, 100);
camera.position.set(4.8, 3.6, 5.4);
camera.lookAt(0, 0.1, 0);

// Studio 3-point lighting
scene.add(new THREE.AmbientLight(0xcbd5e1, 0.75));
const key = new THREE.DirectionalLight(0xffffff, 1.8); key.position.set(6, 9, 6); scene.add(key);
const rim = new THREE.DirectionalLight(0x7ae08c, 1.15); rim.position.set(-6, 4, -5); scene.add(rim);
const fill = new THREE.DirectionalLight(0x67d5fa, 0.85); fill.position.set(-4, -3, 5); scene.add(fill);

// CAD Perspective Floor Grid
const grid = new THREE.GridHelper(12, 16, 0x334155, 0x1e293b);
grid.position.y = -1.25;
scene.add(grid);

// Hero Procedural Sculta-Style CAD Assembly (Beveled Steel Flange + Helical Bolt + Ring)
const assembly = new THREE.Group();

const steelMat = new THREE.MeshStandardMaterial({ color: 0x7b98b8, metalness: 0.65, roughness: 0.28 });
const mintMat = new THREE.MeshStandardMaterial({ color: 0x7ae08c, metalness: 0.45, roughness: 0.32 });
const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97757, metalness: 0.55, roughness: 0.30 });

// Base beveled flange plate
const plate = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.45, 2.2), steelMat);
plate.position.y = -0.35;
assembly.add(plate);

// Central precision machined bore collar
const collar = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.18, 20, 48), mintMat);
collar.rotation.x = Math.PI / 2;
collar.position.y = -0.05;
assembly.add(collar);

// Helical-look titanium bolt shaft rising from center
for (let i = 0; i < 6; i++) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.085, 14, 36), steelMat);
  ring.rotation.x = Math.PI / 2 + 0.08;
  ring.position.y = 0.25 + i * 0.19;
  assembly.add(ring);
}
const hexHead = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.38, 6), copperMat);
hexHead.position.y = 1.48;
assembly.add(hexHead);

// 4 corner bolt bosses
[[-1.25, -0.68], [1.25, -0.68], [-1.25, 0.68], [1.25, 0.68]].forEach(([bx, bz]) => {
  const boss = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.52, 24), mintMat);
  boss.position.set(bx, -0.32, bz);
  assembly.add(boss);
});

scene.add(assembly);

function drawPill(x, y, text, bg, fg = '#0B0E17') {
  ctx.save();
  ctx.font = `900 24px 'JetBrains Mono'`;
  const w = ctx.measureText(text).width + 36;
  ctx.fillStyle = bg;
  rr(x, y, w, 44, 10); ctx.fill();
  ctx.fillStyle = fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x + w / 2, y + 23);
  ctx.restore();
  return w + 14;
}

export function draw(t) {
  t = clamp(t, 0, Math.max(0.01, T.dur - 1e-4));
  ctx.setTransform(1, 0, 0, 1, 0, 0);

  // Dark carbon CAD studio backdrop
  ctx.fillStyle = '#0B0E17';
  ctx.fillRect(0, 0, W, H);

  // Top Sculta-style Header & Segmented Telemetry Strip
  ctx.fillStyle = '#FFFFFF';
  ctx.font = `900 72px 'Inter'`;
  ctx.textAlign = 'left';
  ctx.fillText('SCULTA 3D', 64, 148);
  ctx.fillStyle = '#7AE08C';
  ctx.fillRect(468, 96, 14, 58);
  ctx.fillStyle = '#94A3B8';
  ctx.font = `700 24px 'JetBrains Mono'`;
  ctx.fillText('PROCEDURAL 3D CAD STUDIO', 504, 122);
  ctx.fillText('ZERO-GPU • WEBGL PBR MESHES', 504, 152);

  let px = 64;
  px += drawPill(px, 196, 'PBR 3D MESH', '#7AE08C');
  px += drawPill(px, 196, 'WT=OK', '#67D5FA');
  px += drawPill(px, 196, 'NM=0', '#A78BFA');
  drawPill(px, 196, 'SCULTA-PIPE', '#1E293B', '#E2E8F0');

  // Render live orbiting 3D WebGL CAD assembly
  assembly.rotation.y = 0.55 + t * 0.55;
  assembly.rotation.x = Math.sin(t * 0.6) * 0.12;
  renderer.render(scene, camera);

  // Framed 3D Viewport
  ctx.fillStyle = '#0F1524';
  rr(60, 280, glW, glH, 24); ctx.fill();
  ctx.strokeStyle = '#7AE08C'; ctx.lineWidth = 3; ctx.stroke();
  ctx.drawImage(glCanvas, 60, 280);

  ctx.fillStyle = '#7AE08C'; ctx.font = `800 24px 'JetBrains Mono'`;
  ctx.fillText('● STEEL FLANGE + TITANIUM BOLT', 96, 326);
  ctx.textAlign = 'right'; ctx.fillStyle = '#94A3B8';
  ctx.fillText('MANIFOLD CSG • 60FPS', W - 96, 326);

  // Declarative Sculta-Pipe Code Card below viewport
  ctx.textAlign = 'left';
  ctx.fillStyle = '#0F1524';
  rr(60, 1230, W - 120, 440, 24); ctx.fill();
  ctx.strokeStyle = 'rgba(103, 213, 250, 0.55)'; ctx.lineWidth = 3; ctx.stroke();

  const code = [
    { n: '01', txt: 'flange = box(3.4, 2.2, 0.45)', col: '#FFFFFF' },
    { n: '02', txt: '  | bevel(vertical, 0.25)', col: '#67D5FA' },
    { n: '03', txt: '  | cut(cyl(0.68, 1.0))', col: '#7AE08C' },
    { n: '04', txt: '  | thread(pitch: 0.19, turns: 6)', col: '#A78BFA' },
    { n: '05', txt: '  | mat("brushed_steel", metallic=0.85)', col: '#F59E0B' }
  ];
  ctx.font = `700 32px 'JetBrains Mono'`;
  code.forEach((ln, i) => {
    const y = 1320 + i * 70;
    ctx.fillStyle = '#475569'; ctx.fillText(ln.n, 100, y);
    ctx.fillStyle = ln.col; ctx.fillText(ln.txt, 165, y);
  });
}

(async () => {
  try {
    await document.fonts.load("900 80px 'Inter'");
    await loadTiming();
    OP.duration = () => Math.max(6, T.dur || 8);
    OP.shots = () => [{ id: 'S01', at: 0, end: OP.duration(), note: 'Sculta 3D WebGL CAD Studio' }];
    OP.captions = () => [];
    OP.cues = () => [{ at: 0.05, kind: 'subboom', gain: 0.7 }];
    OP.draw = draw;
    OP.frame = (time, q = 0.92) => { draw(time); return cv.toDataURL('image/jpeg', q); };
    draw(1.2);
    OP.ready = true;
  } catch (err) {
    console.error('Sculta 3D boot error:', err);
  }
})();
