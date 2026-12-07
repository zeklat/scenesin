// scenesin - Motion Graphic Starter Shots (5-Tier Mixed Editorial Typography + Monochrome Worlds)
import { ctx, W, H, IS_LANDSCAPE, clamp, eo } from './core/lib.js';
import { T } from './core/timing.js';

const INK = '#1C1B1E';
const ACCENT = '#D97757'; // Signature single editorial accent (terracotta clay)

// Blur-pop word reveal (signature 5-frame blur -> sharp landing!)
function drawEditorialWord(text, x, y, font, color, lt, delay = 0, align = 'center') {
  const p = eo(clamp((lt - delay) / 0.22));
  if (p <= 0.01) return;
  ctx.save();
  ctx.translate(x, y + (1 - p) * 26);
  const sc = 1 + (1 - p) * 0.08;
  ctx.scale(sc, sc);
  ctx.globalAlpha = p;
  if (p < 0.92) ctx.filter = `blur(${((1 - p) * 14).toFixed(1)}px)`;
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 0, 0);
  ctx.filter = 'none';
  ctx.restore();
}

export function buildShots() {
  const dur = Math.max(8, T.dur || 10);
  const shots = [
    {
      id: 'S01', s: 0, e: dur * 0.5, dark: false,
      desc: 'Luxury monochrome editorial mixed-serif hero + geometric cube emblem',
      draw(lt, d, t) {
        if (IS_LANDSCAPE) {
          // Widescreen 16:9 YouTube Editorial Composition (Left Typography + Right Orbital Monolith!)
          drawEditorialWord('YOUTUBE', 160, 260, `700 28px 'Inter'`, '#6F6E6A', lt, 0.02, 'left');
          drawEditorialWord('CRAFT', 160, 400, `900 132px 'Inter'`, INK, lt, 0.05, 'left');
          drawEditorialWord('demands', 630, 412, `300 58px 'Inter'`, '#6F6E6A', lt, 0.18, 'left');
          drawEditorialWord('precision.', 160, 560, `italic 700 162px 'Playfair'`, ACCENT, lt, 0.32, 'left');
          drawEditorialWord('16:9 WIDESCREEN DOCUMENTARY  •  0 DROPPED FRAMES', 160, 715, `700 24px 'Inter'`, '#6F6E6A', lt, 0.48, 'left');

          const cp = eo(clamp((lt - 0.4) / 0.45));
          ctx.save();
          ctx.translate(1420, 515);
          ctx.scale(cp, cp);
          ctx.setLineDash([7, 9]);
          ctx.strokeStyle = 'rgba(28, 27, 30, 0.42)';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(0, 0, 270, 0, Math.PI * 2); ctx.stroke();
          ctx.setLineDash([]);

          ctx.rotate(-0.16 + Math.sin(t * 1.4) * 0.04);
          ctx.shadowColor = 'rgba(15, 14, 19, 0.26)';
          ctx.shadowBlur = 36; ctx.shadowOffsetY = 24;
          ctx.fillStyle = INK;
          ctx.fillRect(-140, -140, 280, 280);
          ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

          ctx.fillStyle = '#E9E7E1';
          ctx.font = `900 76px 'Inter'`;
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('16:9', 0, -28);
          ctx.fillStyle = ACCENT;
          ctx.font = `italic 700 44px 'Playfair'`;
          ctx.fillText('editorial', 0, 48);
          ctx.restore();
          return;
        }

        // 9:16 Vertical Composition
        drawEditorialWord('CRAFT', W / 2 - 210, 440, `900 112px 'Inter'`, INK, lt, 0.05, 'center');
        drawEditorialWord('demands', W / 2 + 125, 442, `300 54px 'Inter'`, '#6F6E6A', lt, 0.22, 'center');
        drawEditorialWord('precision.', W / 2 + 20, 565, `italic 700 132px 'Playfair'`, ACCENT, lt, 0.42, 'center');

        const cp = eo(clamp((lt - 0.55) / 0.45));
        ctx.save();
        ctx.translate(W / 2, 1020);
        ctx.scale(cp, cp);

        ctx.setLineDash([7, 9]);
        ctx.strokeStyle = 'rgba(28, 27, 30, 0.45)';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 260, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);

        ctx.rotate(-0.18 + Math.sin(t * 1.4) * 0.04);
        ctx.shadowColor = 'rgba(15, 14, 19, 0.26)';
        ctx.shadowBlur = 32; ctx.shadowOffsetY = 22;
        ctx.fillStyle = INK;
        ctx.fillRect(-135, -135, 270, 270);
        ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;

        ctx.fillStyle = '#E9E7E1';
        ctx.font = `900 72px 'Inter'`;
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('01', 0, -28);
        ctx.fillStyle = ACCENT;
        ctx.font = `italic 700 44px 'Playfair'`;
        ctx.fillText('editorial', 0, 46);
        ctx.restore();
      }
    },
    {
      id: 'S02', s: dur * 0.5, e: dur, dark: true,
      desc: 'Dark monochrome Anton thesis stat world',
      draw(lt) {
        drawEditorialWord('99%', W / 2, 740, `400 320px 'Anton'`, '#EDEBE6', lt, 0.05);
        drawEditorialWord('of design is', W / 2 - 120, 960, `300 54px 'Inter'`, '#9C9A95', lt, 0.28);
        drawEditorialWord('restraint.', W / 2 + 165, 960, `italic 700 84px 'Playfair'`, ACCENT, lt, 0.45);
      }
    }
  ];

  const cues = [
    { at: 0.05, kind: 'subboom', gain: 0.85 },
    { at: 0.42, kind: 'swish', gain: 0.7 },
    { at: dur * 0.5, kind: 'impact', gain: 0.85 }
  ];
  return { shots, cues };
}
