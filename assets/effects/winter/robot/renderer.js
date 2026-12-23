import { clamp, random, buildSize, robotSize } from '../geometry.js';

export function createRenderer(ctx, dot, robot, input, signal) {
  const files = ['walk.webp', 'jump.webp', 'shovel.webp', 'jets.webp', 'arrival.webp', 'wave.webp',
    'slip.webp', 'held.webp', 'crash.webp', 'tea.webp', 'warm.webp', 'shake.webp',
    'buried.webp', 'snowman.webp', 'summer.webp'];
  const sheets = files.map(() => new Image());
  function loadSheet(index) {
    const sheet = sheets[index];
    if (!sheet.src) {
      sheet.fetchPriority = 'low';
      sheet.src = new URL('../sprites/' + files[index], import.meta.url);
    }
    return sheet;
  }
  // Start snow immediately. Give visible logos a head start, then decode
  // one sheet at a time, beginning with the robot's arrival.
  const timer = setTimeout(async () => {
    for (const index of [4, 3, 0, 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]) {
      if (signal.aborted) break;
      try { await loadSheet(index).decode(); } catch { /* Other poses remain usable. */ }
    }
  }, 1500);
  signal.addEventListener('abort', () => clearTimeout(timer), { once: true });
  const ready = image => image.complete && image.naturalWidth;

  // Each sheet is a 2×2 atlas. Align frames at the feet in the original 627px cells.
  const baselines = [
    530, 530, 518, 518, 526, 520, 466, 505, 525, 525, 510, 510,
    485, 470, 470, 474, 520, 479, 525, 525, 543, 543, 535, 535,
    505, 511, 484, 485,
    506, 509, 500, 497, 514, 490, 466, 466,
    549, 549, 546, 546, 521, 521, 521, 521,
    545, 546, 526, 527, 536, 536, 564, 569,
    511, 511, 515, 514,
  ];
  const anchors = [
    256, 256, 256, 256, 256, 256, 256, 256, 256, 256, 256, 256,
    265, 253, 266, 260, 275, 278, 262, 254, 294, 263, 286, 263,
    288, 268, 263, 252,
    310, 293, 310, 299, 277, 253, 275, 286,
    306, 260, 305, 286, 295, 270, 284, 298,
    295, 250, 286, 262, 309, 290, 309, 286,
    220, 184, 197, 182,
  ];

  const exhaust = [];
  function drawExhaust(pose, dt) {
    const jets = [
      [[-3, 5], [3, 5]], [[-17, 3], [-11, 4]],
      [[8, 3], [14, 0]], [[-3, 5], [4, 5]],
    ][pose - 12];
    if (jets) {
      const sideways = pose === 13 ? -80 : pose === 14 ? 60 : 0;
      for (const [x, y] of jets) {
        exhaust.push({
          x: robot.x + robot.direction * x * robotSize / 76, y: robot.y + y * robotSize / 76,
          vx: robot.direction * sideways + random(-15, 15), vy: random(55, 110), life: 1,
        });
      }
    }
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = exhaust.length - 1; i >= 0; i--) {
      const p = exhaust[i];
      p.life -= dt * 4.8;
      if (p.life <= 0) {
        exhaust.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      ctx.fillStyle = '#22bcff';
      dot(p.x, p.y, 3 * p.life, 0.15 * p.life);
      ctx.fillStyle = '#94faff';
      dot(p.x, p.y, p.life, p.life * 0.8);
    }
    ctx.restore();
  }

  function drawPose(pose, x = robot.x, y = robot.y, direction = robot.direction, zoom = 1, tilt = 0) {
    let sheet = sheets[Math.floor(pose / 4)];
    if (!ready(sheet)) {
      if (!ready(sheets[4])) return;
      pose = 16;
      sheet = sheets[4];
    }
    const cell = sheet.naturalWidth / 2;
    const row = Math.floor(pose % 4 / 2);
    const size = pose >= 52 ? buildSize : pose >= 36 && pose < 48 ? 78 : robotSize;
    const scale = size / 627;
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(zoom, zoom);
    if (input.drag) {
      ctx.translate(-input.drag.dx, -input.drag.dy);
      ctx.rotate(input.drag.angle + 0.085 * Math.sin(robot.elapsed * 6));
      ctx.translate(input.drag.dx, input.drag.dy);
    }
    ctx.scale(direction, 1);
    if (robot.mode === 'throw') {
      ctx.translate(0, -26);
      ctx.rotate(clamp(robot.vy / 1800, -0.45, 0.55));
      ctx.translate(0, 26);
    }
    if (pose === 34) {
      const bounce = robot.elapsed / 0.3;
      ctx.translate(0, -10 * Math.sin(Math.PI * bounce) * (1 - bounce));
    }
    if (pose === 25) ctx.translate(0, -4 * Math.abs(Math.sin((robot.elapsed - 0.25) * 14)) * (0.68 - robot.elapsed) / 0.43);
    if (pose === 26) ctx.rotate(0.06 * Math.sin(robot.elapsed * 16));
    if (pose === 40 || pose === 49) ctx.translate(Math.sin(robot.elapsed * 38) * 1.3, 0);
    if (pose === 45 || pose === 46) ctx.rotate(0.07 * Math.sin(robot.elapsed * 31));
    if (pose === 52 || pose === 53) ctx.rotate(0.04 * Math.sin(robot.elapsed * 10));
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(sheet, pose % 2 * cell, row * cell, cell, cell,
      -anchors[pose] * scale, -baselines[pose] * scale, size, size);
    ctx.restore();
  }
  return { snowmanOffset: (450 - anchors[55]) * buildSize / 627, drawPose, drawExhaust, sheets, ready, loadSheet };
}
