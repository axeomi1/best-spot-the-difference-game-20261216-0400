// Built painters: houses, towers and street furniture. Windows are
// part of the building, so a flipped or recoloured house reads at
// a glance; signs carry words Pip can rewrite.
import { circle, ellipse, label, line, poly, rect, rrect, shadow, tri } from './paint.js';

function windows(ctx, s, cols, rows, lit) {
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const x = -s * 0.55 + i * (s * 1.1 / Math.max(1, cols - 1 || 1)) - s * 0.13;
    const y = -s * 0.28 + j * s * 0.52;
    rect(ctx, cols === 1 ? -s * 0.13 : x, y, s * 0.26, s * 0.34, lit);
    line(ctx, (cols === 1 ? 0 : x + s * 0.13), y, (cols === 1 ? 0 : x + s * 0.13), y + s * 0.34, 2, '#00000033');
  }
}

export const buildPainters = {
  house(ctx, d) {
    const s = d.s; shadow(ctx, s);
    rect(ctx, -s * 0.78, -s * 0.55, s * 1.56, s * 1.25, d.c);
    poly(ctx, [-s * 0.95, -s * 0.5, 0, -s * 1.25, s * 0.95, -s * 0.5], d.c2 || '#b03a2e');
    rect(ctx, s * 0.42, -s * 1.18, s * 0.26, s * 0.5, '#9a8f8a');
    rrect(ctx, -s * 0.17, s * 0.02, s * 0.34, s * 0.68, s * 0.14, '#6e4525');
    circle(ctx, s * 0.09, s * 0.38, s * 0.045, '#f2c94c');
    rect(ctx, -s * 0.62, -s * 0.32, s * 0.3, s * 0.34, '#ffe9a8');
    rect(ctx, s * 0.34, -s * 0.32, s * 0.3, s * 0.34, '#ffe9a8');
    line(ctx, -s * 0.47, -s * 0.32, -s * 0.47, s * 0.02, 2, '#00000033');
    line(ctx, s * 0.49, -s * 0.32, s * 0.49, s * 0.02, 2, '#00000033');
    if (d.label) {
      rrect(ctx, -s * 0.72, -s * 0.52, s * 1.44, s * 0.3, s * 0.08, '#2c2440');
      label(ctx, d.label, 0, -s * 0.36, s * 0.24, '#f6ecd7');
    }
  },
  tower(ctx, d) {
    const s = d.s; shadow(ctx, s);
    poly(ctx, [-s * 0.55, s * 0.75, -s * 0.42, -s * 0.9, s * 0.42, -s * 0.9, s * 0.55, s * 0.75], d.c);
    for (let i = -1; i <= 1; i++) rect(ctx, i * s * 0.34 - s * 0.13, -s * 1.14, s * 0.26, s * 0.28, d.c);
    tri(ctx, -s * 0.55, -s * 1.1, s * 0.55, -s * 1.1, 0, -s * 1.75, d.c2 || '#7a4a8c');
    circle(ctx, 0, -s * 1.82, s * 0.09, '#f2c94c');
    windows(ctx, s * 0.8, 1, 3, '#ffe9a8');
    rrect(ctx, -s * 0.16, s * 0.28, s * 0.32, s * 0.47, s * 0.15, '#4a3421');
  },
  lighthouse(ctx, d) {
    const s = d.s; shadow(ctx, s);
    poly(ctx, [-s * 0.42, s * 0.8, -s * 0.28, -s * 0.95, s * 0.28, -s * 0.95, s * 0.42, s * 0.8], '#f6ecd7');
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-s * 0.42, s * 0.8); ctx.lineTo(-s * 0.28, -s * 0.95);
    ctx.lineTo(s * 0.28, -s * 0.95); ctx.lineTo(s * 0.42, s * 0.8); ctx.closePath(); ctx.clip();
    rect(ctx, -s * 0.5, -s * 0.62, s, s * 0.34, d.c);
    rect(ctx, -s * 0.5, -s * 0.02, s, s * 0.34, d.c);
    rect(ctx, -s * 0.5, s * 0.56, s, s * 0.3, d.c);
    ctx.restore();
    rect(ctx, -s * 0.34, -s * 1.22, s * 0.68, s * 0.3, '#2c3a6e');
    circle(ctx, 0, -s * 1.07, s * 0.13, '#ffe9a8');
    tri(ctx, -s * 0.44, -s * 1.2, s * 0.44, -s * 1.2, 0, -s * 1.62, '#2c3a6e');
    ctx.save(); ctx.globalAlpha = 0.22;
    poly(ctx, [s * 0.15, -s * 1.07, s * 2.1, -s * 1.45, s * 2.1, -s * 0.7], '#ffe9a8');
    ctx.restore();
  },
  windmill(ctx, d) {
    const s = d.s; shadow(ctx, s);
    poly(ctx, [-s * 0.5, s * 0.8, -s * 0.3, -s * 0.55, s * 0.3, -s * 0.55, s * 0.5, s * 0.8], d.c);
    tri(ctx, -s * 0.42, -s * 0.5, s * 0.42, -s * 0.5, 0, -s * 1.0, d.c2 || '#8a5a33');
    rrect(ctx, -s * 0.14, s * 0.3, s * 0.28, s * 0.5, s * 0.12, '#4a3421');
    rect(ctx, -s * 0.11, -s * 0.32, s * 0.22, s * 0.26, '#ffe9a8');
    ctx.save(); ctx.translate(0, -s * 0.72); ctx.rotate(0.5);
    for (let i = 0; i < 4; i++) {
      ctx.save(); ctx.rotate((i * Math.PI) / 2);
      poly(ctx, [0, 0, s * 0.16, -s * 0.95, -s * 0.1, -s * 0.95], '#f6ecd7');
      line(ctx, 0, 0, 0, -s * 0.95, s * 0.07, '#6e4525');
      ctx.restore();
    }
    circle(ctx, 0, 0, s * 0.11, '#6e4525');
    ctx.restore();
  },
  barn(ctx, d) {
    const s = d.s; shadow(ctx, s);
    rect(ctx, -s * 0.85, -s * 0.4, s * 1.7, s * 1.1, d.c);
    poly(ctx, [-s * 0.98, -s * 0.35, -s * 0.55, -s * 0.95, s * 0.55, -s * 0.95, s * 0.98, -s * 0.35], d.c2 || '#6e4525');
    rect(ctx, -s * 0.34, -s * 0.05, s * 0.68, s * 0.75, '#7a3b2e');
    line(ctx, -s * 0.34, -s * 0.05, s * 0.34, s * 0.7, s * 0.08, '#f6ecd7');
    line(ctx, s * 0.34, -s * 0.05, -s * 0.34, s * 0.7, s * 0.08, '#f6ecd7');
    rect(ctx, -s * 0.2, -s * 0.82, s * 0.4, s * 0.34, '#ffe9a8');
    line(ctx, 0, -s * 0.82, 0, -s * 0.48, 2, '#00000033');
  },
  tent(ctx, d) {
    const s = d.s; shadow(ctx, s);
    poly(ctx, [-s * 0.95, s * 0.55, 0, -s * 0.75, s * 0.95, s * 0.55], d.c);
    poly(ctx, [0, -s * 0.75, s * 0.95, s * 0.55, s * 0.25, s * 0.55], 'rgba(20,16,40,0.18)');
    poly(ctx, [-s * 0.3, s * 0.55, 0, -s * 0.28, s * 0.3, s * 0.55], '#2c2440');
    line(ctx, 0, -s * 0.75, 0, -s * 1.05, s * 0.06, '#6e4525');
    tri(ctx, 0, -s * 1.05, s * 0.42, -s * 0.93, 0, -s * 0.8, d.c2 || '#e0453a');
  },
  igloo(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.12);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(0, s * 0.5, s * 0.95, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#b8d4e8'; ctx.lineWidth = s * 0.05;
    for (const r of [0.68, 0.4]) { ctx.beginPath(); ctx.arc(0, s * 0.5, s * r, Math.PI, 0); ctx.stroke(); }
    for (let i = 0; i < 5; i++) {
      const a = Math.PI + (i + 0.5) * Math.PI / 5;
      line(ctx, Math.cos(a) * s * 0.4, s * 0.5 + Math.sin(a) * s * 0.4,
        Math.cos(a) * s * 0.68, s * 0.5 + Math.sin(a) * s * 0.68, s * 0.05, '#b8d4e8');
    }
    ctx.fillStyle = '#dceefb';
    ctx.beginPath(); ctx.arc(s * 0.55, s * 0.5, s * 0.34, Math.PI, 0); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2c3a6e';
    ctx.beginPath(); ctx.arc(s * 0.55, s * 0.5, s * 0.22, Math.PI, 0); ctx.closePath(); ctx.fill();
    if (d.c) { rect(ctx, -s * 0.04, -s * 0.78, s * 0.08, s * 0.36, '#6e4525'); tri(ctx, 0, -s * 0.78, s * 0.4, -s * 0.66, 0, -s * 0.54, d.c); }
  },
  lamp(ctx, d) {
    const s = d.s;
    line(ctx, 0, s * 0.75, 0, -s * 0.55, s * 0.11, '#2c3550');
    ellipse(ctx, 0, s * 0.78, s * 0.3, s * 0.09, '#2c3550');
    ctx.save(); ctx.globalAlpha = 0.3; circle(ctx, 0, -s * 0.72, s * 0.55, d.c); ctx.restore();
    circle(ctx, 0, -s * 0.72, s * 0.3, d.c);
    tri(ctx, -s * 0.4, -s * 0.92, s * 0.4, -s * 0.92, 0, -s * 1.25, '#2c3550');
  },
  sign(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.12);
    rect(ctx, -s * 0.07, -s * 0.1, s * 0.14, s * 0.85, '#6e4525');
    rrect(ctx, -s * 0.95, -s * 0.78, s * 1.9, s * 0.62, s * 0.12, d.c);
    rrect(ctx, -s * 0.86, -s * 0.7, s * 1.72, s * 0.46, s * 0.08, '#f6ecd7');
    if (d.label) label(ctx, d.label, 0, -s * 0.46, Math.min(s * 0.36, 150 / Math.max(4, d.label.length)), '#2c2440');
  },
  bench(ctx, d) {
    const s = d.s; shadow(ctx, s, 0.14);
    rect(ctx, -s * 0.85, -s * 0.42, s * 1.7, s * 0.16, d.c);
    rect(ctx, -s * 0.85, -s * 0.14, s * 1.7, s * 0.14, d.c);
    rect(ctx, -s * 0.9, s * 0.12, s * 1.8, s * 0.16, d.c);
    rect(ctx, -s * 0.78, s * 0.28, s * 0.13, s * 0.42, '#2c3550');
    rect(ctx, s * 0.65, s * 0.28, s * 0.13, s * 0.42, '#2c3550');
  },
  fence(ctx, d) {
    const s = d.s;
    rect(ctx, -s * 0.95, -s * 0.28, s * 1.9, s * 0.13, d.c);
    rect(ctx, -s * 0.95, s * 0.12, s * 1.9, s * 0.13, d.c);
    for (let i = -2; i <= 2; i++) {
      const x = i * s * 0.42;
      poly(ctx, [x - s * 0.11, s * 0.5, x - s * 0.11, -s * 0.42, x, -s * 0.58, x + s * 0.11, -s * 0.42, x + s * 0.11, s * 0.5], d.c);
    }
  },
  well(ctx, d) {
    const s = d.s; shadow(ctx, s);
    poly(ctx, [-s * 0.62, s * 0.6, -s * 0.52, -s * 0.05, s * 0.52, -s * 0.05, s * 0.62, s * 0.6], '#9a8f8a');
    ellipse(ctx, 0, -s * 0.05, s * 0.52, s * 0.16, '#2c3a6e');
    line(ctx, -s * 0.55, 0, -s * 0.55, -s * 0.85, s * 0.11, '#6e4525');
    line(ctx, s * 0.55, 0, s * 0.55, -s * 0.85, s * 0.11, '#6e4525');
    poly(ctx, [-s * 0.8, -s * 0.78, 0, -s * 1.3, s * 0.8, -s * 0.78], d.c);
    line(ctx, 0, -s * 0.85, 0, -s * 0.35, 2, '#3a3555');
    poly(ctx, [-s * 0.16, -s * 0.35, s * 0.16, -s * 0.35, s * 0.12, -s * 0.08, -s * 0.12, -s * 0.08], '#8a5a33');
  },
  bridge(ctx, d) {
    const s = d.s;
    ctx.strokeStyle = d.c; ctx.lineWidth = s * 0.16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(0, s * 0.75, s * 1.35, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
    for (let i = -3; i <= 3; i++) {
      const x = i * s * 0.42, y = s * 0.75 - Math.sqrt(Math.max(0, (s * 1.35) ** 2 - x * x));
      line(ctx, x, y, x, y + s * 0.42, s * 0.09, d.c);
    }
    ctx.strokeStyle = d.c2 || '#6e4525'; ctx.lineWidth = s * 0.1;
    ctx.beginPath(); ctx.arc(0, s * 1.17, s * 1.35, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
  },
  flag(ctx, d) {
    const s = d.s;
    line(ctx, 0, s * 0.8, 0, -s * 0.95, s * 0.09, '#5c4a3a');
    circle(ctx, 0, -s * 1.0, s * 0.1, '#f2c94c');
    ctx.fillStyle = d.c;
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.95);
    ctx.quadraticCurveTo(s * 0.55, -s * 1.08, s * 1.05, -s * 0.88);
    ctx.quadraticCurveTo(s * 0.55, -s * 0.68, 0, -s * 0.5);
    ctx.closePath(); ctx.fill();
    if (d.c2) circle(ctx, s * 0.42, -s * 0.78, s * 0.14, d.c2);
  },
};
