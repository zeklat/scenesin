// scenesin - Retro PS1 / RPG Game Storytelling Engine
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

export function draw(t) {
  t = clamp(t, 0, Math.max(0.01, T.dur - 1e-4));
  ctx.setTransform(1, 0, 0, 1, 0, 0);

  // Retro CRT dark navy cabinet background
  ctx.fillStyle = '#070A16';
  ctx.fillRect(0, 0, W, H);

  const shotIdx = SHOTS.findIndex((s) => t >= s.s && t < s.e);
  const idx = shotIdx >= 0 ? shotIdx : SHOTS.length - 1;
  const shot = SHOTS[idx];

  if (shot) {
    const lt = Math.max(0, t - shot.s);
    const dur = Math.max(0.1, shot.e - shot.s);
    shot.draw(lt, dur, t, ASSETS);
  }

  // CRT phosphor scanlines
  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
  for (let y = 0; y < H; y += 5) ctx.fillRect(0, y, W, 2);
  ctx.restore();

  try { Cinema.drawCinemaPostFX(ctx, W, H, t, { vignette: 0.42, grain: 0.04 }); } catch (_) {}
}

(async () => {
  try {
    await document.fonts.load("900 100px 'Inter'");
    await loadTiming();
    const safeLoad = async (src) => { try { return await Cinema.loadImage(src); } catch { return null; } };
    ASSETS = { hero: await safeLoad('assets/hero.jpg') };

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
    console.error('Retro PS1 boot error:', err);
  }
})();
