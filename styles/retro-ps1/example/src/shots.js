// scenesin - Retro PS1 Starter Shots (CRT Viewport + Classic RPG Dialogue Box + Stat HUD)
import { ctx, W, H, clamp, eo } from './core/lib.js';
import { T } from './core/timing.js';

function drawRPGBox(x, y, w, h) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, '#13245C');
  g.addColorStop(1, '#060D28');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 6;
  ctx.strokeRect(x + 4, y + 4, w - 8, h - 8);
  ctx.strokeStyle = '#60A5FA';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 14, y + 14, w - 28, h - 28);
}

export function buildShots() {
  const dur = Math.max(6, T.dur || 8);
  const shots = [
    {
      id: 'S01', s: 0, e: dur,
      desc: 'PS1 Low-Poly Character Viewport + Retro HUD + RPG Dialogue Box',
      draw(lt, d, t, assets) {
        // Top Retro HUD bar
        ctx.fillStyle = '#00FFA3';
        ctx.font = `900 32px 'JetBrains Mono'`;
        ctx.textAlign = 'left';
        ctx.fillText('● REC  1998 // STAGE 01', 74, 130);
        ctx.textAlign = 'right';
        ctx.fillStyle = '#FACC15';
        ctx.fillText('LVL 99', W - 74, 130);

        // Low-poly character CRT frame
        const fx = 90, fy = 210, fw = W - 180, fh = 900;
        ctx.save();
        ctx.beginPath(); ctx.rect(fx, fy, fw, fh); ctx.clip();
        if (assets.hero && assets.hero.width) {
          // Crop left close-up panel of the 3-panel PS1 sheet
          const sw = assets.hero.width * 0.36;
          const sc = Math.max(fw / sw, fh / assets.hero.height);
          ctx.drawImage(assets.hero, 0, 0, sw, assets.hero.height, fx, fy, sw * sc, assets.hero.height * sc);
        }
        ctx.restore();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.strokeRect(fx, fy, fw, fh);

        // Classic RPG Dialogue Box below
        drawRPGBox(74, 1180, W - 148, 430);
        ctx.textAlign = 'left';
        ctx.fillStyle = '#FACC15';
        ctx.font = `900 34px 'JetBrains Mono'`;
        ctx.fillText('▶ PLAYER_01', 124, 1255);

        const line1 = '"WHAT IF REALITY IS JUST A';
        const line2 = ' 1998 PLAYSTATION SIMULATION?"';
        const chars = Math.floor(lt * 32);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 44px 'JetBrains Mono'`;
        ctx.fillText(line1.slice(0, chars), 124, 1355);
        if (chars > line1.length) {
          ctx.fillStyle = '#38BDF8';
          ctx.fillText(line2.slice(0, chars - line1.length), 124, 1430);
        }

        // Blinking RPG continue triangle
        if (Math.floor(t * 3) % 2 === 0) {
          ctx.fillStyle = '#FACC15';
          ctx.font = `900 38px 'Inter'`;
          ctx.textAlign = 'right';
          ctx.fillText('▼', W - 125, 1555);
        }
      }
    }
  ];
  return { shots, cues: [{ at: 0.05, kind: 'pop', gain: 0.7 }] };
}
