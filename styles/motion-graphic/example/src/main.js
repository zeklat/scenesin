// scenesin - Motion Graphic Style Engine (Luxury Monochrome Editorial + Dappled Sunlight + 5-Tier Type)
import { ctx, setCtx, W, H, clamp, eo } from './core/lib.js';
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

function renderEditorialWorld(t, dark = false) {
  ctx.fillStyle = dark ? '#0F0E13' : '#E9E7E1';
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural editorial grid
  ctx.save();
  ctx.strokeStyle = dark ? 'rgba(237, 235, 230, 0.05)' : 'rgba(28, 27, 30, 0.065)';
  ctx.lineWidth = 1.2;
  const g = 56;
  const ox = (W - Math.floor(W / g) * g) / 2;
  for (let x = ox; x < W; x += g) { ctx.beginPath(); ctx.moveTo(x, 120); ctx.lineTo(x, H - 220); ctx.stroke(); }
  for (let y = 120; y < H - 220; y += g) { ctx.beginPath(); ctx.moveTo(ox, y); ctx.lineTo(W - ox, y); ctx.stroke(); }
  ctx.restore();

  // Dappled sunlit leaf shadow overlay (signature Motion Graphic look!)
  if (!dark && ASSETS.leaves && ASSETS.leaves.width) {
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.globalCompositeOperation = 'multiply';
    const swayX = Math.sin(t * 0.45) * 18;
    const swayY = Math.cos(t * 0.35) * 12;
    ctx.drawImage(ASSETS.leaves, -40 + swayX, -40 + swayY, W + 80, H * 0.65);
    ctx.restore();
  }

  // Minimal editorial magazine footer + barcode
  ctx.save();
  const fy = H - 110;
  ctx.fillStyle = dark ? 'rgba(237,235,230,0.45)' : 'rgba(28,27,30,0.48)';
  ctx.font = `700 20px 'Inter'`;
  ctx.textAlign = 'left';
  ctx.fillText('SCENESIN // EDITORIAL EDITION', 84, fy);
  ctx.fillText('MONOGRAPH SERIES  •  01', 84, fy + 28);

  // Crisp vector barcode on bottom-right
  const bx = W - 260;
  const widths = [4, 2, 7, 3, 2, 6, 4, 2, 8, 3, 2, 5, 3, 7, 2, 4, 6, 2, 3, 5];
  let cx = bx;
  ctx.fillStyle = dark ? 'rgba(237,235,230,0.60)' : 'rgba(28,27,30,0.72)';
  widths.forEach((bw, idx) => {
    if (idx % 2 === 0) ctx.fillRect(cx, fy - 24, bw * 1.8, 56);
    cx += bw * 2.2;
  });
  ctx.restore();
}

export function draw(t) {
  t = clamp(t, 0, Math.max(0.01, T.dur - 1e-4));
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;

  const shotIdx = SHOTS.findIndex((s) => t >= s.s && t < s.e);
  const idx = shotIdx >= 0 ? shotIdx : SHOTS.length - 1;
  const shot = SHOTS[idx];

  renderEditorialWorld(t, Boolean(shot?.dark));

  if (shot) {
    const lt = Math.max(0, t - shot.s);
    const dur = Math.max(0.1, shot.e - shot.s);
    const drift = 1 + 0.04 * (lt / dur);

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.scale(drift, drift);
    ctx.translate(-W / 2, -H / 2);
    shot.draw(lt, dur, t, ASSETS);
    ctx.restore();
  }

  // Organic film grain overlay
  if (ASSETS.grain && ASSETS.grain.width) {
    ctx.save();
    ctx.globalAlpha = 0.07;
    ctx.drawImage(ASSETS.grain, 0, 0, W, H);
    ctx.restore();
  }
}

(async () => {
  try {
    await Promise.allSettled([
      document.fonts.load("900 100px 'Inter'"),
      document.fonts.load("italic 700 100px 'Playfair'"),
      document.fonts.load("400 120px 'Anton'")
    ]);
    await loadTiming();
    const safeLoad = async (src) => { try { return await Cinema.loadImage(src); } catch { return null; } };
    const [leaves, grain] = await Promise.all([
      safeLoad('/vendor/overlays/leaves.png'),
      safeLoad('/vendor/overlays/grain.png')
    ]);
    ASSETS = { leaves, grain };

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
    console.error('Motion Graphic boot error:', err);
  }
})();
