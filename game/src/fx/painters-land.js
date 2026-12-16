// Land painters: terrain, trees and growing things.
import { circle, ellipse, line, poly, rect, shadow, tri } from './paint.js';

export const landPainters = {
  mountain(ctx, d) {
    const s = d.s;
    poly(ctx, [-s * 1.5, s * 0.8, 0, -s * 1.1, s * 1.5, s * 0.8], d.c);
    poly(ctx, [-s * 0.42, -s * 0.58, 0, -s * 1.1, s * 0.42, -s * 0.58, s * 0.16, -s * 0.44, 0, -s * 0.62, -s * 0.18, -s * 0.42], '#ffffff');
    poly(ctx, [0, -s * 1.1, s * 1.5, s * 0.8, s * 0.2, s * 0.8], 'rgba(20,16,40,0.16)');
  },
  hill(ctx, d) {
    ellipse(ctx, 0, d.s * 0.55, d.s * 1.6, d.s * 0.75, d.c);
    ellipse(ctx, -d.s * 0.5, d.s * 0.3, d.s * 0.8, d.s * 0.4, 'rgba(255,255,255,0.14)');
  },
  pine(ctx, d) {
    const s = d.s; shadow(ctx, s);
    rect(ctx, -s * 0.09, s * 0.25, s * 0.18, s * 0.42, '#6e4525');
    tri(ctx, -s * 0.62, s * 0.38, s * 0.62, s * 0.38, 0, -s * 0.25, d.c);
    tri(ctx, -s * 0.5, -s * 0.02, s * 0.5, -s * 0.02, 0, -s * 0.62, d.c);
    tri(ctx, -s * 0.36, -s * 0.4, s * 0.36, -s * 0.4, 0, -s * 1.0, d.c);
    if (d.c2) { circle(ctx, -s * 0.25, s * 0.1, s * 0.09, d.c2); circle(ctx, s * 0.22, -s * 0.3, s * 0.09, d.c2); circle(ctx, 0, -s * 0.62, s * 0.09, d.c2); }
  },
  oak(ctx, d) {
    const s = d.s; shadow(ctx, s);
    poly(ctx, [-s * 0.14, s * 0.6, s * 0.14, s * 0.6, s * 0.07, -s * 0.1, -s * 0.07, -s * 0.1], '#6e4525');
    line(ctx, 0, -s * 0.05, -s * 0.45, -s * 0.4, s * 0.11, '#6e4525');
    line(ctx, 0, -s * 0.05, s * 0.45, -s * 0.38, s * 0.11, '#6e4525');
    circle(ctx, -s * 0.48, -s * 0.48, s * 0.42, d.c);
    circle(ctx, s * 0.48, -s * 0.45, s * 0.44, d.c);
    circle(ctx, 0, -s * 0.78, s * 0.52, d.c);
    circle(ctx, -s * 0.2, -s * 0.6, s * 0.16, 'rgba(255,255,255,0.18)');
    if (d.c2) for (const [x, y] of [[-0.5, -0.4], [0.3, -0.85], [0.55, -0.35], [-0.1, -0.5]])
      circle(ctx, x * s, y * s, s * 0.09, d.c2);
  },
  palm(ctx, d) {
    const s = d.s; shadow(ctx, s);
    ctx.strokeStyle = '#8a5a33'; ctx.lineWidth = s * 0.16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, s * 0.65); ctx.quadraticCurveTo(s * 0.28, 0, s * 0.42, -s * 0.62); ctx.stroke();
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.08 + i * 0.17);
      ctx.strokeStyle = d.c; ctx.lineWidth = s * 0.11;
      ctx.beginPath(); ctx.moveTo(s * 0.42, -s * 0.62);
      ctx.quadraticCurveTo(s * 0.42 + Math.cos(a) * s * 0.7, -s * 0.62 - Math.sin(a) * s * 0.55,
        s * 0.42 + Math.cos(a) * s * 1.05, -s * 0.62 - Math.sin(a) * s * 0.3 + s * 0.3);
      ctx.stroke();
    }
    circle(ctx, s * 0.34, -s * 0.52, s * 0.11, '#6e4525');
    circle(ctx, s * 0.52, -s * 0.5, s * 0.11, '#6e4525');
  },
  bush(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.12);
    circle(ctx, -s * 0.4, s * 0.12, s * 0.42, d.c);
    circle(ctx, s * 0.4, s * 0.12, s * 0.42, d.c);
    circle(ctx, 0, -s * 0.14, s * 0.5, d.c);
    if (d.c2) for (const [x, y] of [[-0.4, 0], [0.15, -0.3], [0.45, 0.15], [-0.05, 0.15]])
      circle(ctx, x * s, y * s, s * 0.1, d.c2);
  },
  flower(ctx, d) {
    const s = d.s;
    line(ctx, 0, s * 0.6, 0, -s * 0.1, s * 0.1, '#2e7d4f');
    ellipse(ctx, -s * 0.22, s * 0.3, s * 0.24, s * 0.11, '#3fa35f');
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
      circle(ctx, Math.cos(a) * s * 0.3, -s * 0.32 + Math.sin(a) * s * 0.3, s * 0.26, d.c);
    }
    circle(ctx, 0, -s * 0.32, s * 0.2, d.c2 || '#f2c94c');
  },
  grass(ctx, d) {
    const s = d.s;
    for (let i = -2; i <= 2; i++)
      poly(ctx, [i * s * 0.22 - s * 0.09, s * 0.4, i * s * 0.22 + s * 0.09, s * 0.4, i * s * 0.3, -s * (0.35 + (i % 2 ? 0.22 : 0))], d.c);
  },
  mushroom(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.12);
    rect(ctx, -s * 0.2, -s * 0.05, s * 0.4, s * 0.55, '#f6ecd7');
    ctx.fillStyle = d.c;
    ctx.beginPath(); ctx.arc(0, -s * 0.02, s * 0.62, Math.PI, 0); ctx.closePath(); ctx.fill();
    circle(ctx, -s * 0.3, -s * 0.34, s * 0.11, '#fff');
    circle(ctx, s * 0.22, -s * 0.44, s * 0.09, '#fff');
    circle(ctx, s * 0.02, -s * 0.18, s * 0.08, '#fff');
  },
  rock(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.14);
    poly(ctx, [-s * 0.75, s * 0.45, -s * 0.5, -s * 0.25, -s * 0.05, -s * 0.55, s * 0.5, -s * 0.3, s * 0.78, s * 0.45], d.c);
    poly(ctx, [-s * 0.05, -s * 0.55, s * 0.5, -s * 0.3, s * 0.78, s * 0.45, s * 0.1, s * 0.45], 'rgba(20,16,40,0.18)');
    line(ctx, -s * 0.3, -s * 0.1, -s * 0.05, s * 0.2, s * 0.06, 'rgba(20,16,40,0.3)');
  },
  cactus(ctx, d) {
    const s = d.s; shadow(ctx, s);
    ctx.fillStyle = d.c;
    ctx.beginPath(); ctx.roundRect(-s * 0.22, -s * 0.85, s * 0.44, s * 1.5, s * 0.22); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-s * 0.62, -s * 0.45, s * 0.3, s * 0.62, s * 0.15); ctx.fill();
    ctx.beginPath(); ctx.roundRect(s * 0.34, -s * 0.65, s * 0.3, s * 0.72, s * 0.15); ctx.fill();
    rect(ctx, -s * 0.62, -s * 0.02, s * 0.42, s * 0.26, d.c);
    rect(ctx, s * 0.2, -s * 0.22, s * 0.44, s * 0.26, d.c);
    if (d.c2) circle(ctx, 0, -s * 0.92, s * 0.14, d.c2);
  },
  snowman(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.14);
    circle(ctx, 0, s * 0.32, s * 0.52, '#ffffff');
    circle(ctx, 0, -s * 0.38, s * 0.36, '#ffffff');
    circle(ctx, -s * 0.13, -s * 0.46, s * 0.05, '#2b2b3a');
    circle(ctx, s * 0.13, -s * 0.46, s * 0.05, '#2b2b3a');
    tri(ctx, 0, -s * 0.36, s * 0.42, -s * 0.3, 0, -s * 0.24, '#f2994a');
    rect(ctx, -s * 0.3, -s * 0.86, s * 0.6, s * 0.1, d.c);
    rect(ctx, -s * 0.21, -s * 1.18, s * 0.42, s * 0.34, d.c);
    line(ctx, -s * 0.42, s * 0.1, -s * 0.85, -s * 0.25, s * 0.09, '#6e4525');
    line(ctx, s * 0.42, s * 0.1, s * 0.85, -s * 0.3, s * 0.09, '#6e4525');
    circle(ctx, 0, s * 0.18, s * 0.06, '#2b2b3a');
    circle(ctx, 0, s * 0.42, s * 0.06, '#2b2b3a');
  },
};
