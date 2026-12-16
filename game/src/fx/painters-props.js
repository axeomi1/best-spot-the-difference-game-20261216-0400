// Prop painters: boats, market clutter and the small stuff Pip
// rearranges when nobody is looking.
import { circle, ellipse, label, line, poly, rect, rrect, shadow, tri } from './paint.js';

export const propPainters = {
  boat(ctx, d) {
    const s = d.s;
    ellipse(ctx, 0, s * 0.62, s * 1.15, s * 0.13, 'rgba(255,255,255,0.3)');
    poly(ctx, [-s * 1.05, s * 0.05, s * 1.05, s * 0.05, s * 0.72, s * 0.58, -s * 0.72, s * 0.58], d.c);
    rect(ctx, -s * 1.05, -s * 0.06, s * 2.1, s * 0.14, d.c2 || '#6e4525');
    if (d.label) label(ctx, d.label, 0, s * 0.32, s * 0.3, '#f6ecd7');
    line(ctx, 0, 0, 0, -s * 0.95, s * 0.08, '#6e4525');
    tri(ctx, 0, -s * 0.95, s * 0.55, -s * 0.8, 0, -s * 0.62, '#e0453a');
  },
  sailboat(ctx, d) {
    const s = d.s;
    ellipse(ctx, 0, s * 0.72, s * 1.05, s * 0.12, 'rgba(255,255,255,0.3)');
    poly(ctx, [-s * 0.95, s * 0.2, s * 0.95, s * 0.2, s * 0.62, s * 0.68, -s * 0.62, s * 0.68], d.c);
    line(ctx, 0, s * 0.2, 0, -s * 1.25, s * 0.08, '#6e4525');
    poly(ctx, [s * 0.06, -s * 1.2, s * 0.06, s * 0.12, s * 0.78, s * 0.12], '#f6ecd7');
    poly(ctx, [-s * 0.06, -s * 1.05, -s * 0.06, s * 0.12, -s * 0.62, s * 0.12], d.c2 || '#f2c94c');
    tri(ctx, 0, -s * 1.25, s * 0.42, -s * 1.14, 0, -s * 1.02, '#e0453a');
    if (d.label) label(ctx, d.label, 0, s * 0.44, s * 0.26, '#f6ecd7');
  },
  wave(ctx, d) {
    const s = d.s;
    ctx.strokeStyle = d.c; ctx.lineWidth = s * 0.14; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-s, 0);
    ctx.quadraticCurveTo(-s * 0.5, -s * 0.42, 0, 0);
    ctx.quadraticCurveTo(s * 0.5, s * 0.42, s, 0);
    ctx.stroke();
  },
  buoy(ctx, d) {
    const s = d.s;
    ellipse(ctx, 0, s * 0.5, s * 0.7, s * 0.13, 'rgba(255,255,255,0.35)');
    poly(ctx, [-s * 0.42, s * 0.45, -s * 0.2, -s * 0.3, s * 0.2, -s * 0.3, s * 0.42, s * 0.45], d.c);
    rect(ctx, -s * 0.31, -s * 0.02, s * 0.62, s * 0.2, '#f6ecd7');
    line(ctx, 0, -s * 0.3, 0, -s * 0.62, s * 0.09, '#2c3550');
    circle(ctx, 0, -s * 0.72, s * 0.14, '#f2c94c');
  },
  barrel(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.13);
    ctx.fillStyle = d.c;
    ctx.beginPath();
    ctx.moveTo(-s * 0.42, -s * 0.55); ctx.quadraticCurveTo(-s * 0.58, 0, -s * 0.42, s * 0.55);
    ctx.lineTo(s * 0.42, s * 0.55); ctx.quadraticCurveTo(s * 0.58, 0, s * 0.42, -s * 0.55);
    ctx.closePath(); ctx.fill();
    ellipse(ctx, 0, -s * 0.55, s * 0.42, s * 0.13, '#c08a4e');
    rect(ctx, -s * 0.53, -s * 0.3, s * 1.06, s * 0.11, '#4a4038');
    rect(ctx, -s * 0.53, s * 0.24, s * 1.06, s * 0.11, '#4a4038');
  },
  crate(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.13);
    rect(ctx, -s * 0.55, -s * 0.55, s * 1.1, s * 1.1, d.c);
    rect(ctx, -s * 0.55, -s * 0.55, s * 1.1, s * 0.16, 'rgba(20,16,40,0.2)');
    rect(ctx, -s * 0.55, s * 0.39, s * 1.1, s * 0.16, 'rgba(20,16,40,0.2)');
    line(ctx, -s * 0.55, -s * 0.39, s * 0.55, s * 0.39, s * 0.1, 'rgba(20,16,40,0.22)');
    line(ctx, s * 0.55, -s * 0.39, -s * 0.55, s * 0.39, s * 0.1, 'rgba(20,16,40,0.22)');
    if (d.c2) { circle(ctx, -s * 0.2, -s * 0.68, s * 0.17, d.c2); circle(ctx, s * 0.18, -s * 0.7, s * 0.17, d.c2); circle(ctx, 0, -s * 0.86, s * 0.17, d.c2); }
  },
  pumpkin(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.13);
    ellipse(ctx, 0, s * 0.08, s * 0.72, s * 0.58, d.c);
    ctx.strokeStyle = 'rgba(122,58,12,0.45)'; ctx.lineWidth = s * 0.06;
    for (const x of [-0.42, -0.18, 0.18, 0.42]) {
      ctx.beginPath(); ctx.ellipse(x * s, s * 0.08, s * 0.2, s * 0.56, 0, 0, Math.PI * 2); ctx.stroke();
    }
    rect(ctx, -s * 0.08, -s * 0.72, s * 0.16, s * 0.3, '#2e7d4f');
    if (d.c2) {
      tri(ctx, -s * 0.38, -s * 0.12, -s * 0.14, -s * 0.12, -s * 0.26, s * 0.08, '#2c1a08');
      tri(ctx, s * 0.14, -s * 0.12, s * 0.38, -s * 0.12, s * 0.26, s * 0.08, '#2c1a08');
      poly(ctx, [-s * 0.4, s * 0.3, -s * 0.18, s * 0.44, 0, s * 0.32, s * 0.18, s * 0.46, s * 0.4, s * 0.3, s * 0.3, s * 0.52, -s * 0.3, s * 0.52], '#2c1a08');
    }
  },
  umbrella(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.12);
    line(ctx, 0, s * 0.75, 0, -s * 0.35, s * 0.09, '#5c4a3a');
    for (let i = 0; i < 6; i++) {
      const a0 = Math.PI + (i * Math.PI) / 6, a1 = Math.PI + ((i + 1) * Math.PI) / 6;
      ctx.fillStyle = i % 2 ? d.c : (d.c2 || '#f6ecd7');
      ctx.beginPath(); ctx.moveTo(0, -s * 0.35);
      ctx.arc(0, -s * 0.35, s * 1.05, a0, a1); ctx.closePath(); ctx.fill();
    }
    circle(ctx, 0, -s * 1.42, s * 0.09, '#f2c94c');
  },
  lantern(ctx, d) {
    const s = d.s;
    line(ctx, 0, -s * 1.1, 0, -s * 0.62, 2, '#3a3555');
    ctx.save(); ctx.globalAlpha = 0.35; circle(ctx, 0, 0, s * 0.95, d.c); ctx.restore();
    ellipse(ctx, 0, 0, s * 0.58, s * 0.68, d.c);
    ctx.strokeStyle = 'rgba(122,58,12,0.4)'; ctx.lineWidth = s * 0.05;
    for (const x of [-0.34, 0, 0.34]) {
      ctx.beginPath(); ctx.ellipse(x * s, 0, s * 0.2, s * 0.66, 0, 0, Math.PI * 2); ctx.stroke();
    }
    rect(ctx, -s * 0.26, -s * 0.78, s * 0.52, s * 0.16, '#8a5a12');
    rect(ctx, -s * 0.26, s * 0.62, s * 0.52, s * 0.16, '#8a5a12');
    line(ctx, 0, s * 0.78, 0, s * 1.05, s * 0.07, '#e0453a');
  },
  cart(ctx, d) {
    const s = d.s; shadow(ctx, s);
    poly(ctx, [-s * 0.95, -s * 0.25, s * 0.95, -s * 0.25, s * 0.78, s * 0.3, -s * 0.78, s * 0.3], d.c);
    rect(ctx, -s * 0.95, -s * 0.38, s * 1.9, s * 0.15, d.c2 || '#6e4525');
    for (const x of [-0.55, 0.55]) {
      circle(ctx, x * s, s * 0.55, s * 0.3, '#4a3421');
      circle(ctx, x * s, s * 0.55, s * 0.12, '#c08a4e');
      for (let i = 0; i < 4; i++) {
        const a = (i * Math.PI) / 4;
        line(ctx, x * s - Math.cos(a) * s * 0.27, s * 0.55 - Math.sin(a) * s * 0.27,
          x * s + Math.cos(a) * s * 0.27, s * 0.55 + Math.sin(a) * s * 0.27, s * 0.05, '#c08a4e');
      }
    }
    line(ctx, s * 0.9, -s * 0.1, s * 1.35, s * 0.25, s * 0.09, '#6e4525');
  },
  book(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.12);
    rrect(ctx, -s * 0.5, -s * 0.7, s * 1.0, s * 1.4, s * 0.08, d.c);
    rect(ctx, -s * 0.5, -s * 0.7, s * 0.16, s * 1.4, 'rgba(20,16,40,0.3)');
    rrect(ctx, -s * 0.2, -s * 0.48, s * 0.58, s * 0.62, s * 0.05, '#f6ecd7');
    if (d.label) label(ctx, d.label, s * 0.09, -s * 0.17, Math.min(s * 0.3, 110 / Math.max(4, d.label.length)), '#2c2440');
    rect(ctx, -s * 0.2, s * 0.32, s * 0.58, s * 0.09, '#f2c94c');
    rect(ctx, -s * 0.2, s * 0.5, s * 0.44, s * 0.09, '#f2c94c');
  },
  teapot(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.12);
    ellipse(ctx, 0, s * 0.15, s * 0.72, s * 0.55, d.c);
    poly(ctx, [s * 0.55, -s * 0.05, s * 1.05, -s * 0.42, s * 0.72, s * 0.28], d.c);
    ctx.strokeStyle = d.c; ctx.lineWidth = s * 0.14;
    ctx.beginPath(); ctx.arc(-s * 0.72, s * 0.08, s * 0.34, Math.PI * 0.6, Math.PI * 1.55); ctx.stroke();
    ellipse(ctx, 0, -s * 0.38, s * 0.34, s * 0.14, d.c2 || '#2c3550');
    circle(ctx, 0, -s * 0.52, s * 0.11, d.c2 || '#2c3550');
    if (d.c2) { circle(ctx, -s * 0.25, s * 0.1, s * 0.1, '#f6ecd7'); circle(ctx, s * 0.22, s * 0.32, s * 0.1, '#f6ecd7'); }
  },
  clock(ctx, d) {
    const s = d.s;
    circle(ctx, 0, 0, s * 0.78, d.c);
    circle(ctx, 0, 0, s * 0.64, '#f6ecd7');
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      circle(ctx, Math.cos(a) * s * 0.52, Math.sin(a) * s * 0.52, s * 0.045, '#2c2440');
    }
    line(ctx, 0, 0, s * 0.3, -s * 0.34, s * 0.09, '#2c2440');
    line(ctx, 0, 0, -s * 0.44, s * 0.12, s * 0.07, '#2c2440');
    circle(ctx, 0, 0, s * 0.08, '#e0453a');
  },
  gift(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.12);
    rect(ctx, -s * 0.55, -s * 0.3, s * 1.1, s * 0.85, d.c);
    rect(ctx, -s * 0.62, -s * 0.52, s * 1.24, s * 0.26, d.c2 || '#f2c94c');
    rect(ctx, -s * 0.11, -s * 0.52, s * 0.22, s * 1.07, d.c2 || '#f2c94c');
    ellipse(ctx, -s * 0.24, -s * 0.68, s * 0.24, s * 0.13, d.c2 || '#f2c94c');
    ellipse(ctx, s * 0.24, -s * 0.68, s * 0.24, s * 0.13, d.c2 || '#f2c94c');
  },
};
