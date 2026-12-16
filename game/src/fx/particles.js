// Tiny particle bursts for finds, combo fireworks and the clear
// celebration. Purely cosmetic; positions are in panel space.
export class Particles {
  constructor() { this.list = []; }

  burst(x, y, colors, n = 26, power = 1) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const v = (40 + Math.random() * 150) * power;
      this.list.push({
        x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 70,
        life: 0, ttl: 620 + Math.random() * 520,
        r: 2.5 + Math.random() * 4,
        c: colors[Math.floor(Math.random() * colors.length)],
        star: Math.random() < 0.3,
      });
    }
  }

  confetti(w, h) {
    const colors = ['#e0453a', '#f2c94c', '#37c978', '#2d9cdb', '#eb5fa2', '#f6ecd7'];
    for (let i = 0; i < 130; i++) {
      this.list.push({
        x: Math.random() * w, y: -20 - Math.random() * h * 0.4,
        vx: (Math.random() - 0.5) * 60, vy: 90 + Math.random() * 130,
        life: 0, ttl: 2200 + Math.random() * 1400,
        r: 3 + Math.random() * 4.5,
        c: colors[i % colors.length], star: false, sway: Math.random() * 6.28,
      });
    }
  }

  step(dtMs) {
    const dt = dtMs / 1000;
    this.list = this.list.filter((p) => {
      p.life += dtMs;
      p.x += p.vx * dt + (p.sway ? Math.sin(p.life / 240 + p.sway) * 26 * dt : 0);
      p.y += p.vy * dt;
      p.vy += (p.sway ? 26 : 300) * dt;
      return p.life < p.ttl;
    });
  }

  draw(ctx) {
    for (const p of this.list) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - p.life / p.ttl);
      ctx.fillStyle = p.c;
      if (p.star) {
        ctx.translate(p.x, p.y);
        ctx.rotate(p.life / 300);
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
          const a = (i * Math.PI) / 5, r = i % 2 ? p.r * 0.45 : p.r;
          ctx[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath(); ctx.fill();
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
  }
}
