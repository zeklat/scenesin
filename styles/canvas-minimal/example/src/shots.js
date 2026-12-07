// scenesin - Canvas Minimal Starter Shots (Ultramarine Orbit + Nested Gap-Fitted Editorial Type)
import { ctx, W, H, clamp, eo } from './core/lib.js';
import { T } from './core/timing.js';

export function buildShots() {
  const dur = Math.max(8, T.dur || 10);
  const shots = [
    {
      id: 'S01', s: 0, e: dur * 0.5, ground: 'blue',
      desc: 'Electric ultramarine world with luminous orbital ring + nested Playfair/Inter editorial quote',
      draw(lt, d, t) {
        const p = eo(clamp(lt / 0.5));
        const cx = W / 2, cy = 790;

        // Luminous orbital circle + travelling light dot
        ctx.save();
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(cx, cy, 340, 0, Math.PI * 2); ctx.stroke();

        const ang = -Math.PI * 0.7 + t * 0.75;
        const dx = cx + Math.cos(ang) * 340, dy = cy + Math.sin(ang) * 340;
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowColor = '#FFFFFF'; ctx.shadowBlur = 24;
        ctx.beginPath(); ctx.arc(dx, dy, 13, 0, Math.PI * 2); ctx.fill();
        ctx.shadowBlur = 0;

        // Nested editorial typography (small words tucked cleanly around big hero word!)
        ctx.globalAlpha = p;
        ctx.textAlign = 'left';
        ctx.fillStyle = 'rgba(255,255,255,0.78)';
        ctx.font = `500 42px 'Inter'`;
        ctx.fillText("what it means to build", cx - 295, cy - 110);

        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `italic 800 144px 'Playfair'`;
        ctx.fillText('timeless', cx, cy + 12);

        ctx.textAlign = 'right';
        ctx.fillStyle = 'rgba(255,255,255,0.82)';
        ctx.font = `500 42px 'Inter'`;
        ctx.fillText('digital craft.', cx + 295, cy + 125);
        ctx.restore();
      }
    },
    {
      id: 'S02', s: dur * 0.5, e: dur, ground: 'paper',
      desc: 'Cool cloudy paper world with thick electric-blue rising trajectory curve',
      draw(lt) {
        const p = eo(clamp(lt / 1.1));
        ctx.save();
        ctx.strokeStyle = '#1466E0';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(140, 1280);
        ctx.bezierCurveTo(380, 1240, 560, 740, 140 + 780 * p, 1280 - 660 * p);
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.fillStyle = '#121212';
        ctx.font = `900 124px 'Inter'`;
        ctx.fillText('COMPOUND', W / 2, 480);
        ctx.fillStyle = '#1466E0';
        ctx.font = `italic 700 96px 'Playfair'`;
        ctx.fillText('every single day.', W / 2, 600);
        ctx.restore();
      }
    }
  ];

  const cues = [
    { at: 0.05, kind: 'subboom', gain: 0.7 },
    { at: dur * 0.5, kind: 'swish', gain: 0.75 }
  ];
  return { shots, cues };
}
