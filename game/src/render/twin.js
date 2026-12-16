// Twin-panel renderer: paints both pictures from the same scene
// data (the copy carries Pip's mutations), then the markers,
// particles and feedback overlays on top.
import { paintOrder } from '../sim/build.js';
import { drawBackdrop } from '../fx/backdrop.js';
import { drawFoundRing, drawHintRing, drawMissX } from '../fx/markers.js';
import { skyPainters } from '../fx/painters-sky.js';
import { landPainters } from '../fx/painters-land.js';
import { buildPainters } from '../fx/painters-build.js';
import { creaturePainters } from '../fx/painters-creatures.js';
import { propPainters } from '../fx/painters-props.js';

const PAINTERS = {
  ...skyPainters, ...landPainters, ...buildPainters,
  ...creaturePainters, ...propPainters,
};

export function painterKinds() { return Object.keys(PAINTERS); }

function drawDetail(ctx, d) {
  const paint = PAINTERS[d.k];
  if (!paint) return;
  ctx.save();
  ctx.translate(d.x, d.y);
  if (d.rot) ctx.rotate(d.rot);
  if (d.flip) ctx.scale(-1, 1);
  paint(ctx, d);
  ctx.restore();
}

function drawPanel(ctx, hunt, side, nowMs, particles) {
  drawBackdrop(ctx, hunt.scene);
  const details = side === 'left' ? hunt.left : hunt.right;
  for (const d of paintOrder(details)) drawDetail(ctx, d);

  hunt.diffs.forEach((diff, i) => {
    if (!diff.found) return;
    const x = side === 'left' ? diff.lx : diff.rx;
    const y = side === 'left' ? diff.ly : diff.ry;
    const pulse = Math.sin(nowMs / 420 + i) * 1.6;
    drawFoundRing(ctx, x, y, diff.r * 0.82, i + 1, pulse);
  });

  if (hunt.hintIdx >= 0) {
    const diff = hunt.diffs[hunt.hintIdx];
    const x = side === 'left' ? diff.lx : diff.rx;
    const y = side === 'left' ? diff.ly : diff.ry;
    drawHintRing(ctx, x, y, diff.r * 0.82, nowMs);
  }

  if (hunt.missMark && hunt.missMark.side === side) {
    drawMissX(ctx, hunt.missMark.x, hunt.missMark.y, nowMs - hunt.missMark.at);
  }

  if (particles) particles.draw(ctx);
}

export function renderHunt(canvases, hunt, nowMs, particles) {
  drawPanel(canvases.left.getContext('2d'), hunt, 'left', nowMs, particles);
  drawPanel(canvases.right.getContext('2d'), hunt, 'right', nowMs, particles);
}
