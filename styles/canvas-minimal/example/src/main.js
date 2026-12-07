// scenesin - Canvas Minimal Style Engine (Cool Paper + Obsidian Dark + Electric Ultramarine Blue)
import { ctx, setCtx, W, H, clamp } from './core/lib.js';
import { T, loadTiming } from './core/timing.js';
import { buildShots } from './shots.js';
import * as Cinema from '/vendor/cinema.js';

const cv = document.getElementById('cv');
cv.width = W;
cv.height = H;
setCtx(cv.getContext('2d'));

const OP = (window.OP = { ready: false });
let SHOTS = [];
let CUES = [];
let ASSETS = {};

function renderCanvasGround(mode) {
  if (mode === 'blue') {
    const g = ctx.createRadialGradient(W / 2, H * 0.45, 80, W / 2, H * 0.5, 1150);
    g.addColorStop(0, '#2E4FBA');
    g.addColorStop(0.55, '#2148E0');
    g.addColorStop(1, '#0A1643');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  } else if (mode === 'dark') {
    ctx.fillStyle = '#161818';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = 'rgba(255,255,255,0.045)';
    ctx.lineWidth = 1;
    for (let y = 0; y < H; y += 64) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
  } else {
    // Cool cloudy off-white paper (#EEECF0) with faint 28px dot grid
    ctx.fillStyle = '#EEECF0';
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = 'rgba(18, 18, 18, 0.09)';
    for (let x = 20; x < W; x += 28) {
      for (let y = 20; y < H; y += 28) ctx.fillRect(x, y, 2, 2);
    }
  }
}

export function draw(t) {
  t = clamp(t, 0, Math.max(0.01, T.dur - 1e-4));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;

  const shotIdx = SHOTS.findIndex((s) => t >= s.s && t < s.e);
  const idx = shotIdx >= 0 ? shotIdx : SHOTS.length - 1;
  const shot = SHOTS[idx];

  renderCanvasGround(shot?.ground || 'blue');

  if (shot) {
    const lt = Math.max(0, t - shot.s);
    const dur = Math.max(0.1, shot.e - shot.s);
    shot.draw(lt, dur, t, ASSETS);
  }

  if (ASSETS.grain && ASSETS.grain.width) {
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.drawImage(ASSETS.grain, 0, 0, W, H);
    ctx.restore();
  }
}

(async () => {
  try {
    await Promise.allSettled([
      document.fonts.load("900 100px 'Inter'"),
      document.fonts.load("italic 700 100px 'Playfair'")
    ]);
    await loadTiming();
    const safeLoad = async (src) => { try { return await Cinema.loadImage(src); } catch { return null; } };
    ASSETS = {
      grain: await safeLoad('/vendor/overlays/grain.png'),
      sparkles: await safeLoad('/vendor/icons/sparkles.svg')
    };

    const built = buildShots();
    SHOTS = built.shots;
    CUES = built.cues;

    OP.duration = () => T.dur;
    OP.shots = () => SHOTS.map((s) => ({ id: s.id, at: s.s, end: s.e, note: s.desc }));
    OP.captions = () => [];
    OP.cues = () => CUES;
    OP.draw = draw;
    OP.frame = (time, q = 0.92) => { draw(time); return cv.toDataURL('image/jpeg', q); };

    draw(0);
    OP.ready = true;
  } catch (err) {
    console.error('Canvas Minimal boot error:', err);
  }
})();
