// Difference markers: numbered green rings on found differences,
// a golden pulsing hint ring with an arrow, and the red X flash for
// a wrong click. Drawn on both panels so the eye can cross-check.
export function drawFoundRing(ctx, x, y, r, num, pulse) {
  ctx.save();
  ctx.strokeStyle = '#1f9d55';
  ctx.lineWidth = 5;
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 6;
  ctx.beginPath(); ctx.arc(x, y, r + pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, r + pulse + 4, 0, Math.PI * 2); ctx.stroke();
  // number badge
  const bx = x + (r + pulse) * 0.72, by = y - (r + pulse) * 0.72;
  ctx.fillStyle = '#1f9d55';
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(bx, by, 13, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = '800 15px "Avenir Next", sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(String(num), bx, by + 1);
  ctx.restore();
}

export function drawHintRing(ctx, x, y, r, t) {
  const pulse = Math.sin(t / 160) * 5;
  ctx.save();
  ctx.strokeStyle = '#f2c94c';
  ctx.lineWidth = 5;
  ctx.setLineDash([12, 8]);
  ctx.lineDashOffset = -t / 28;
  ctx.shadowColor = 'rgba(242,201,76,0.8)';
  ctx.shadowBlur = 14;
  ctx.beginPath(); ctx.arc(x, y, r + 8 + pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  // bouncing arrow above
  const ay = y - r - 34 + Math.sin(t / 200) * 6;
  ctx.fillStyle = '#f2c94c';
  ctx.beginPath();
  ctx.moveTo(x - 13, ay); ctx.lineTo(x + 13, ay); ctx.lineTo(x, ay + 20);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#8a5a12'; ctx.lineWidth = 2; ctx.stroke();
  ctx.restore();
}

export function drawMissX(ctx, x, y, age) {
  const a = Math.max(0, 1 - age / 650);
  if (a <= 0) return;
  ctx.save();
  ctx.globalAlpha = a;
  ctx.strokeStyle = '#e0453a';
  ctx.lineWidth = 6; ctx.lineCap = 'round';
  const r = 17;
  ctx.beginPath();
  ctx.moveTo(x - r, y - r); ctx.lineTo(x + r, y + r);
  ctx.moveTo(x + r, y - r); ctx.lineTo(x - r, y + r);
  ctx.stroke();
  ctx.restore();
}
