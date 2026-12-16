// Creature painters: pets, farm animals and wild neighbours. Ears,
// tails and markings give Pip plenty to fiddle with.
import { circle, ellipse, line, poly, rect, shadow, tri } from './paint.js';

function legs(ctx, s, c, spread = 0.42, len = 0.42) {
  for (const x of [-spread, -spread * 0.45, spread * 0.45, spread])
    line(ctx, x * s, s * 0.28, x * s, s * (0.28 + len), s * 0.13, c);
}

export const creaturePainters = {
  cat(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.14);
    ctx.strokeStyle = d.c; ctx.lineWidth = s * 0.16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-s * 0.55, s * 0.25);
    ctx.quadraticCurveTo(-s * 1.0, s * 0.1, -s * 0.92, -s * 0.5); ctx.stroke();
    ellipse(ctx, 0, s * 0.22, s * 0.62, s * 0.42, d.c);
    legs(ctx, s, d.c, 0.4, 0.34);
    circle(ctx, s * 0.62, -s * 0.18, s * 0.38, d.c);
    tri(ctx, s * 0.34, -s * 0.42, s * 0.44, -s * 0.78, s * 0.62, -s * 0.5, d.c);
    tri(ctx, s * 0.68, -s * 0.52, s * 0.88, -s * 0.8, s * 0.94, -s * 0.4, d.c);
    circle(ctx, s * 0.72, -s * 0.22, s * 0.06, '#2b2b3a');
    tri(ctx, s * 0.92, -s * 0.1, s * 1.02, -s * 0.04, s * 0.9, s * 0.02, '#eb5fa2');
    if (d.c2) for (const x of [-0.3, -0.05, 0.2])
      line(ctx, x * s, -s * 0.12, x * s + s * 0.06, s * 0.3, s * 0.1, d.c2);
  },
  dog(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.14);
    line(ctx, -s * 0.62, s * 0.05, -s * 0.98, -s * 0.35, s * 0.15, d.c);
    ellipse(ctx, 0, s * 0.18, s * 0.68, s * 0.44, d.c);
    legs(ctx, s, d.c, 0.46, 0.4);
    circle(ctx, s * 0.66, -s * 0.22, s * 0.4, d.c);
    ellipse(ctx, s * 0.98, -s * 0.1, s * 0.24, s * 0.17, d.c);
    circle(ctx, s * 1.16, -s * 0.14, s * 0.09, '#2b2b3a');
    ellipse(ctx, s * 0.5, -s * 0.42, s * 0.16, s * 0.34, d.c2 || '#5c4a3a');
    circle(ctx, s * 0.76, -s * 0.3, s * 0.06, '#2b2b3a');
    rect(ctx, s * 0.38, -s * 0.02, s * 0.3, s * 0.13, '#e0453a');
  },
  rabbit(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.12);
    ellipse(ctx, -s * 0.55, s * 0.3, s * 0.2, s * 0.18, '#ffffff');
    ellipse(ctx, 0, s * 0.28, s * 0.55, s * 0.42, d.c);
    ellipse(ctx, s * 0.1, s * 0.62, s * 0.42, s * 0.14, d.c);
    circle(ctx, s * 0.52, -s * 0.12, s * 0.34, d.c);
    ellipse(ctx, s * 0.4, -s * 0.72, s * 0.13, s * 0.42, d.c);
    ellipse(ctx, s * 0.62, -s * 0.7, s * 0.13, s * 0.4, d.c);
    ellipse(ctx, s * 0.4, -s * 0.72, s * 0.06, s * 0.3, '#f2b8c6');
    ellipse(ctx, s * 0.62, -s * 0.7, s * 0.06, s * 0.28, '#f2b8c6');
    circle(ctx, s * 0.62, -s * 0.18, s * 0.06, '#2b2b3a');
    tri(ctx, s * 0.8, -s * 0.06, s * 0.9, 0, s * 0.78, s * 0.04, '#eb5fa2');
  },
  owl(ctx, d) {
    const s = d.s;
    ellipse(ctx, 0, s * 0.1, s * 0.52, s * 0.66, d.c);
    ellipse(ctx, 0, s * 0.34, s * 0.34, s * 0.4, d.c2 || '#f6ecd7');
    tri(ctx, -s * 0.42, -s * 0.42, -s * 0.3, -s * 0.78, -s * 0.08, -s * 0.5, d.c);
    tri(ctx, s * 0.42, -s * 0.42, s * 0.3, -s * 0.78, s * 0.08, -s * 0.5, d.c);
    circle(ctx, -s * 0.2, -s * 0.28, s * 0.19, '#ffffff');
    circle(ctx, s * 0.2, -s * 0.28, s * 0.19, '#ffffff');
    circle(ctx, -s * 0.2, -s * 0.28, s * 0.09, '#2b2b3a');
    circle(ctx, s * 0.2, -s * 0.28, s * 0.09, '#2b2b3a');
    tri(ctx, -s * 0.09, -s * 0.08, s * 0.09, -s * 0.08, 0, s * 0.06, '#f2994a');
    ellipse(ctx, -s * 0.52, s * 0.15, s * 0.16, s * 0.42, d.c);
    ellipse(ctx, s * 0.52, s * 0.15, s * 0.16, s * 0.42, d.c);
  },
  fox(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.14);
    ctx.fillStyle = d.c;
    ctx.beginPath(); ctx.ellipse(-s * 0.85, s * 0.18, s * 0.42, s * 0.24, -0.5, 0, Math.PI * 2); ctx.fill();
    ellipse(ctx, -s * 1.12, s * 0.36, s * 0.18, s * 0.13, '#ffffff');
    ellipse(ctx, 0, s * 0.2, s * 0.66, s * 0.42, d.c);
    legs(ctx, s, '#5c4a3a', 0.44, 0.38);
    poly(ctx, [s * 0.35, -s * 0.45, s * 0.95, -s * 0.18, s * 1.18, s * 0.02, s * 0.55, s * 0.28, s * 0.3, s * 0.05], d.c);
    tri(ctx, s * 0.4, -s * 0.42, s * 0.46, -s * 0.85, s * 0.66, -s * 0.5, d.c);
    tri(ctx, s * 0.66, -s * 0.48, s * 0.82, -s * 0.82, s * 0.9, -s * 0.38, d.c);
    ellipse(ctx, s * 0.95, s * 0.05, s * 0.26, s * 0.15, '#ffffff');
    circle(ctx, s * 1.16, 0, s * 0.08, '#2b2b3a');
    circle(ctx, s * 0.72, -s * 0.28, s * 0.06, '#2b2b3a');
  },
  deer(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.14);
    ellipse(ctx, 0, s * 0.05, s * 0.72, s * 0.46, d.c);
    legs(ctx, s, d.c, 0.5, 0.55);
    poly(ctx, [s * 0.5, -s * 0.25, s * 0.78, -s * 0.85, s * 1.0, -s * 0.8, s * 0.72, -s * 0.1], d.c);
    ellipse(ctx, s * 0.95, -s * 0.82, s * 0.3, s * 0.2, d.c);
    circle(ctx, s * 1.2, -s * 0.78, s * 0.08, '#2b2b3a');
    circle(ctx, s * 0.92, -s * 0.9, s * 0.06, '#2b2b3a');
    for (const dir of [-1, 1]) {
      line(ctx, s * 0.82, -s * 1.0, s * (0.82 + dir * 0.22), -s * 1.45, s * 0.07, '#8a6a45');
      line(ctx, s * (0.82 + dir * 0.12), -s * 1.24, s * (0.82 + dir * 0.34), -s * 1.34, s * 0.06, '#8a6a45');
      line(ctx, s * (0.82 + dir * 0.2), -s * 1.4, s * (0.82 + dir * 0.2), -s * 1.62, s * 0.06, '#8a6a45');
    }
    if (d.c2) for (const [x, y] of [[-0.4, -0.1], [-0.05, 0.05], [0.3, -0.18]])
      circle(ctx, x * s, y * s, s * 0.09, d.c2);
    tri(ctx, -s * 0.7, -s * 0.15, -s * 0.92, s * 0.12, -s * 0.62, s * 0.2, '#ffffff');
  },
  sheep(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.13);
    legs(ctx, s, '#4a4038', 0.42, 0.36);
    for (const [x, y, r] of [[-0.45, 0, 0.4], [0, -0.22, 0.48], [0.45, 0, 0.4], [-0.2, 0.18, 0.42], [0.25, 0.18, 0.42]])
      circle(ctx, x * s, y * s, r * s, d.c);
    ellipse(ctx, s * 0.78, -s * 0.05, s * 0.26, s * 0.32, '#4a4038');
    ellipse(ctx, s * 0.6, -s * 0.28, s * 0.18, s * 0.1, '#4a4038');
    circle(ctx, s * 0.84, -s * 0.12, s * 0.06, '#ffffff');
    circle(ctx, s * 0.55, -s * 0.38, s * 0.2, d.c);
  },
  cow(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.14);
    line(ctx, -s * 0.72, -s * 0.1, -s * 0.82, s * 0.55, s * 0.1, d.c);
    circle(ctx, -s * 0.82, s * 0.62, s * 0.11, '#4a4038');
    ellipse(ctx, 0, s * 0.05, s * 0.78, s * 0.5, d.c);
    legs(ctx, s, d.c, 0.52, 0.42);
    if (d.c2) {
      ellipse(ctx, -s * 0.35, -s * 0.08, s * 0.3, s * 0.24, d.c2);
      ellipse(ctx, s * 0.28, s * 0.18, s * 0.26, s * 0.2, d.c2);
      ellipse(ctx, s * 0.05, -s * 0.3, s * 0.2, s * 0.15, d.c2);
    }
    ellipse(ctx, s * 0.85, -s * 0.18, s * 0.34, s * 0.4, d.c);
    ellipse(ctx, s * 0.92, s * 0.08, s * 0.26, s * 0.2, '#f2b8c6');
    circle(ctx, s * 0.84, s * 0.08, s * 0.05, '#8a5a6e');
    circle(ctx, s * 1.0, s * 0.08, s * 0.05, '#8a5a6e');
    circle(ctx, s * 0.8, -s * 0.3, s * 0.06, '#2b2b3a');
    ellipse(ctx, s * 0.55, -s * 0.42, s * 0.2, s * 0.1, d.c);
    ellipse(ctx, s * 1.12, -s * 0.42, s * 0.2, s * 0.1, d.c);
  },
  chicken(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.1);
    line(ctx, -s * 0.1, s * 0.42, -s * 0.1, s * 0.72, s * 0.08, '#f2994a');
    line(ctx, s * 0.18, s * 0.42, s * 0.18, s * 0.72, s * 0.08, '#f2994a');
    ellipse(ctx, 0, s * 0.12, s * 0.58, s * 0.46, d.c);
    poly(ctx, [-s * 0.5, -s * 0.05, -s * 0.95, -s * 0.55, -s * 0.75, s * 0.05, -s * 0.98, -s * 0.2, -s * 0.55, s * 0.3], d.c);
    ellipse(ctx, -s * 0.05, s * 0.16, s * 0.34, s * 0.26, 'rgba(20,16,40,0.12)');
    circle(ctx, s * 0.52, -s * 0.32, s * 0.3, d.c);
    circle(ctx, s * 0.42, -s * 0.62, s * 0.13, '#e0453a');
    circle(ctx, s * 0.58, -s * 0.66, s * 0.14, '#e0453a');
    circle(ctx, s * 0.72, -s * 0.58, s * 0.11, '#e0453a');
    tri(ctx, s * 0.76, -s * 0.36, s * 1.05, -s * 0.26, s * 0.74, -s * 0.16, '#f2994a');
    circle(ctx, s * 0.6, -s * 0.38, s * 0.06, '#2b2b3a');
  },
  duck(ctx, d) {
    const s = d.s;
    ellipse(ctx, 0, s * 0.45, s * 0.85, s * 0.14, 'rgba(255,255,255,0.35)');
    ellipse(ctx, 0, s * 0.15, s * 0.66, s * 0.42, d.c);
    poly(ctx, [-s * 0.58, s * 0.05, -s * 0.95, -s * 0.3, -s * 0.5, s * 0.32], d.c);
    ellipse(ctx, -s * 0.05, s * 0.18, s * 0.38, s * 0.24, 'rgba(20,16,40,0.14)');
    circle(ctx, s * 0.58, -s * 0.3, s * 0.34, d.c2 || d.c);
    ellipse(ctx, s * 0.92, -s * 0.22, s * 0.24, s * 0.12, '#f2994a');
    circle(ctx, s * 0.66, -s * 0.38, s * 0.06, '#2b2b3a');
    rect(ctx, s * 0.36, -s * 0.08, s * 0.34, s * 0.12, '#ffffff');
  },
  fish(ctx, d) {
    const s = d.s;
    poly(ctx, [-s * 0.55, 0, -s * 1.0, -s * 0.42, -s * 1.0, s * 0.42], d.c2 || d.c);
    ellipse(ctx, 0, 0, s * 0.72, s * 0.42, d.c);
    tri(ctx, -s * 0.1, -s * 0.34, s * 0.25, -s * 0.34, s * 0.05, -s * 0.62, d.c2 || d.c);
    circle(ctx, s * 0.42, -s * 0.1, s * 0.09, '#ffffff');
    circle(ctx, s * 0.44, -s * 0.1, s * 0.05, '#2b2b3a');
    ctx.strokeStyle = 'rgba(20,16,40,0.25)'; ctx.lineWidth = s * 0.06;
    ctx.beginPath(); ctx.arc(s * 0.18, 0, s * 0.3, -1.1, 1.1); ctx.stroke();
    if (d.c2) for (const x of [-0.3, -0.05]) rect(ctx, x * s, -s * 0.36, s * 0.13, s * 0.72, d.c2);
  },
  person(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.14);
    line(ctx, -s * 0.14, s * 0.25, -s * 0.2, s * 0.85, s * 0.17, '#3a4266');
    line(ctx, s * 0.14, s * 0.25, s * 0.24, s * 0.85, s * 0.17, '#3a4266');
    poly(ctx, [-s * 0.34, s * 0.32, -s * 0.26, -s * 0.42, s * 0.26, -s * 0.42, s * 0.34, s * 0.32], d.c);
    line(ctx, -s * 0.28, -s * 0.3, -s * 0.58, s * 0.18, s * 0.14, d.c);
    line(ctx, s * 0.28, -s * 0.3, s * 0.6, -s * 0.05, s * 0.14, d.c);
    circle(ctx, 0, -s * 0.68, s * 0.27, '#f2c49b');
    ctx.fillStyle = d.c2 || '#5c4a3a';
    ctx.beginPath(); ctx.arc(0, -s * 0.72, s * 0.28, Math.PI, 0); ctx.closePath(); ctx.fill();
    circle(ctx, -s * 0.09, -s * 0.66, s * 0.035, '#2b2b3a');
    circle(ctx, s * 0.09, -s * 0.66, s * 0.035, '#2b2b3a');
  },
};
