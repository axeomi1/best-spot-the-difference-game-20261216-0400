// Sky painters: sun, moon, clouds, stars, birds and things that fly.
import { circle, ellipse, line, poly, tri, arc } from './paint.js';

export const skyPainters = {
  sun(ctx, d) {
    const s = d.s;
    ctx.save(); ctx.globalAlpha = 0.35; circle(ctx, 0, 0, s * 1.05, d.c); ctx.restore();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      line(ctx, Math.cos(a) * s * 0.72, Math.sin(a) * s * 0.72,
        Math.cos(a) * s * 0.98, Math.sin(a) * s * 0.98, s * 0.13, d.c);
    }
    circle(ctx, 0, 0, s * 0.62, d.c);
    circle(ctx, -s * 0.2, -s * 0.08, s * 0.07, '#7a4a12');
    circle(ctx, s * 0.2, -s * 0.08, s * 0.07, '#7a4a12');
    arc(ctx, 0, s * 0.08, s * 0.3, 0.25, Math.PI - 0.25, s * 0.07, '#7a4a12');
  },
  moon(ctx, d) {
    const s = d.s;
    ctx.save(); ctx.globalAlpha = 0.3; circle(ctx, 0, 0, s * 0.95, '#f6ecd7'); ctx.restore();
    circle(ctx, 0, 0, s * 0.62, '#f6ecd7');
    circle(ctx, s * 0.34, -s * 0.18, s * 0.52, d.c2 || '#232a52');
    circle(ctx, -s * 0.3, s * 0.22, s * 0.09, '#e3d3ac');
    circle(ctx, -s * 0.12, -s * 0.34, s * 0.06, '#e3d3ac');
  },
  cloud(ctx, d) {
    const s = d.s, c = d.c;
    ellipse(ctx, 0, s * 0.12, s * 0.95, s * 0.34, c);
    circle(ctx, -s * 0.45, -s * 0.05, s * 0.38, c);
    circle(ctx, 0, -s * 0.22, s * 0.5, c);
    circle(ctx, s * 0.48, -s * 0.02, s * 0.36, c);
    ellipse(ctx, 0, s * 0.3, s * 0.8, s * 0.16, 'rgba(90,100,140,0.18)');
  },
  star(ctx, d) {
    const s = d.s, pts = [];
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? s * 0.42 : s * 0.9;
      pts.push(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.save(); ctx.globalAlpha = 0.35; circle(ctx, 0, 0, s * 0.8, d.c); ctx.restore();
    poly(ctx, pts, d.c);
  },
  bird(ctx, d) {
    const s = d.s;
    arc(ctx, -s * 0.42, 0, s * 0.45, Math.PI * 1.08, Math.PI * 1.92, s * 0.13, d.c);
    arc(ctx, s * 0.42, 0, s * 0.45, Math.PI * 1.08, Math.PI * 1.92, s * 0.13, d.c);
  },
  kite(ctx, d) {
    const s = d.s;
    poly(ctx, [0, -s, s * 0.62, 0, 0, s * 0.9, -s * 0.62, 0], d.c);
    poly(ctx, [0, -s, s * 0.62, 0, 0, 0], d.c2 || '#f6ecd7');
    line(ctx, 0, s * 0.9, -s * 0.4, s * 1.9, 2, '#3a3555');
    for (let i = 1; i <= 3; i++) {
      const t = i / 4, x = -s * 0.4 * t, y = s * (0.9 + t);
      tri(ctx, x - s * 0.16, y, x + s * 0.16, y, x, y + s * 0.2, i % 2 ? d.c : (d.c2 || '#f6ecd7'));
    }
  },
  balloon(ctx, d) {
    const s = d.s;
    for (let i = -2; i <= 2; i++) {
      ctx.save();
      ctx.beginPath(); ctx.ellipse(0, -s * 0.25, s * 0.78, s * 0.85, 0, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = i % 2 ? d.c : (d.c2 || '#f6ecd7');
      ctx.fillRect(i * s * 0.34 - s * 0.17, -s * 1.2, s * 0.34, s * 2);
      ctx.restore();
    }
    line(ctx, -s * 0.4, s * 0.45, -s * 0.22, s * 0.85, 2, '#5c4a3a');
    line(ctx, s * 0.4, s * 0.45, s * 0.22, s * 0.85, 2, '#5c4a3a');
    ctx.fillStyle = '#8a5a33'; ctx.fillRect(-s * 0.26, s * 0.85, s * 0.52, s * 0.36);
  },
  plane(ctx, d) {
    const s = d.s;
    ellipse(ctx, 0, 0, s * 1.15, s * 0.3, d.c);
    poly(ctx, [-s * 0.1, -s * 0.1, s * 0.45, -s * 0.75, s * 0.75, -s * 0.72, s * 0.4, -s * 0.05], d.c2 || '#dfe9f2');
    poly(ctx, [-s * 1.05, 0, -s * 1.3, -s * 0.55, -s * 0.95, -s * 0.5, -s * 0.8, -s * 0.05], d.c);
    for (let i = 0; i < 5; i++) circle(ctx, -s * 0.55 + i * s * 0.3, -s * 0.06, s * 0.09, '#2c3a6e');
    circle(ctx, s * 1.02, -s * 0.05, s * 0.1, '#2c3a6e');
  },
  rainbow(ctx, d) {
    const cols = ['#e0453a', '#f2994a', '#f2c94c', '#37c978', '#2d9cdb', '#9b51e0'];
    cols.forEach((c, i) => arc(ctx, 0, d.s * 0.6, d.s * (1.5 - i * 0.17), Math.PI, Math.PI * 2, d.s * 0.16, c));
  },
};
