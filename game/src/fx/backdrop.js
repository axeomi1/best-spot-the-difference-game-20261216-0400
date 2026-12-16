// Scene backdrop: sky gradient, far silhouettes, ground band and a
// vignette. Drawn identically on both panels from the scene def, so
// only the details ever differ.
import { PANEL_W, PANEL_H } from '../sim/build.js';

export function drawBackdrop(ctx, scene) {
  const sky = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  sky.addColorStop(0, scene.sky[0]);
  sky.addColorStop(1, scene.sky[1]);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);

  // Far silhouette ridge, seeded per scene so it is stable.
  ctx.fillStyle = scene.far;
  ctx.beginPath();
  ctx.moveTo(0, scene.groundY);
  const pts = scene.ridge;
  for (let i = 0; i < pts.length; i++) {
    ctx.lineTo((i / (pts.length - 1)) * PANEL_W, scene.groundY - pts[i]);
  }
  ctx.lineTo(PANEL_W, scene.groundY);
  ctx.closePath();
  ctx.fill();

  // Ground with a soft horizon and mow stripes for texture.
  const g = ctx.createLinearGradient(0, scene.groundY, 0, PANEL_H);
  g.addColorStop(0, scene.ground[0]);
  g.addColorStop(1, scene.ground[1]);
  ctx.fillStyle = g;
  ctx.fillRect(0, scene.groundY, PANEL_W, PANEL_H - scene.groundY);
  ctx.save();
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 8; i += 2) {
    ctx.beginPath();
    ctx.moveTo(i * 90 - 60, PANEL_H);
    ctx.lineTo(i * 90 + 30, scene.groundY);
    ctx.lineTo(i * 90 + 90, scene.groundY);
    ctx.lineTo(i * 90 + 40, PANEL_H);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();

  // Path / plaza ellipse some scenes ask for.
  if (scene.plaza) {
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = scene.plaza;
    ctx.beginPath();
    ctx.ellipse(PANEL_W / 2, PANEL_H - 58, 250, 52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Vignette to make the painting feel framed.
  const v = ctx.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42,
    PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.95);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(16,12,36,0.28)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}
