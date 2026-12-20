const unit = t => Math.max(0, Math.min(1, t));
const ease = t => t * t * (3 - 2 * t);

// One short, non-interactive flight on the existing foreground canvas.
export function playFarewell({
  ctx, width, height, trigger, onFinish, robot, drawPose, flakes, dust,
  surfaces, drawBank, snowmen, dot, random, summer, shovel, ready,
}) {
  const rect = trigger.getBoundingClientRect();
  const tx = rect.left + rect.width / 2;
  const ty = rect.top + rect.height / 2;
  const x = Math.min(width - 76, Math.max(76, robot.x ?? width / 2));
  const y = Math.min(height - 12, Math.max(175, robot.y || height / 2));
  const direction = tx >= x ? 1 : -1;
  const scoopX = x + direction * 43;
  const scoopY = y - 10;
  const launch = 3.65;

  // Sweep loose powder and every visible drift into one scoop.
  const sweep = 0.15;
  const powder = [];
  function add(px, py, radius, alpha, delay, fall = 0) {
    powder.push({
      px, py, radius, alpha, delay, fall, duration: random(0.61, 0.68) - delay,
      drift: random(-1, 1), lift: random(20, 85),
    });
  }
  for (const f of flakes) {
    if (f.wait > 0) continue;
    add(f.x, f.y, f.radius, f.alpha * (f.fade ?? 1), random(0.06, 0.22), f.speed);
  }
  for (const p of dust) add(p.x, p.y, p.radius, p.life, 0, p.vy);

  const stride = Math.max(2, Math.ceil(surfaces.reduce((n, b) => n + b.level.length, 0) / 850));
  for (const bank of surfaces) {
    for (let i = Math.floor(stride / 2); i < bank.level.length; i += stride) {
      const depth = bank.level[i];
      if (depth < 0.15) continue;
      add(bank.left + i * bank.step, bank.edge[i] - random(0, depth),
        Math.min(2.6, 0.8 + depth * 0.38), Math.min(0.9, depth), sweep + random(0, 0.06));
    }
    const figure = snowmen.get(bank.element);
    if (figure) {
      for (let i = 0; i < 24; i++) {
        add(bank.left + figure.offset + random(-10, 10), bank.y - random(0, 38), 2, 0.9, sweep);
      }
    }
  }

  function drawSnow(t) {
    if (t > 1.14) return;
    ctx.fillStyle = '#edf6ff';
    for (const bank of surfaces) {
      const opacity = 1 - ease(unit((t - sweep) / 0.16));
      if (opacity > 0) drawBank(bank, opacity);
    }
    for (const p of powder) {
      const u = unit((t - p.delay) / p.duration);
      if (u === 1 || (!u && !p.fall)) continue;
      const travel = ease(u * u);
      const spread = Math.sin(Math.PI * u);
      const curl = (p.drift + 0.55 * Math.sin(8 * u + p.drift * 3)) * spread;
      const px = p.px + (scoopX - p.px) * travel + curl * Math.min(90, width * 0.13);
      const py = p.py + (scoopY - p.py) * travel + p.fall * t * (1 - u)
        - p.lift * spread + 18 * curl;
      const opacity = p.alpha * (1 - u ** 4);
      dot(px, py, p.radius * (1 - 0.65 * travel), opacity);
    }

    // Follow the blade as it swings up, then break the snowball into glittering ice.
    const ball = ease(unit((t - 0.63) / 0.18));
    const burst = unit((t - 0.81) / 0.32);
    const bx = scoopX + direction * (10 * ball + 9 * burst);
    const by = scoopY - 61 * ball - 18 * burst;
    const size = 10 * ease(unit((t - 0.37) / 0.32)) * (1 - ease(unit(burst * 3)));
    if (size > 0) {
      ctx.fillStyle = '#bcdfff';
      dot(bx, by, size, 1);
      ctx.fillStyle = '#faffff';
      dot(bx, by - 2, size * 0.85, 1);
    }
    if (burst > 0 && burst < 1) {
      for (let i = 0; i < 38; i++) {
        const r = (25 + i % 7 * 6) * (1 - (1 - burst) ** 2);
        dot(bx + r * Math.cos(i * 2.4), by + r * Math.sin(i * 2.4) + 32 * burst ** 2,
          0.9 + i % 4 * 0.5, 1 - burst);
      }
    }
  }

  // Atlas frames are registered to the center of the feet, not the cell center.
  const anchors = [[236,399], [621,399], [1020,399], [246,777], [626,777],
    [1018,777], [233,1180], [606,1180], [971,1126]];
  function drawSummer(index, px, py, zoom = 1, angle = 0) {
    const row = Math.floor(index / 3);
    const left = index % 3 * 418;
    const top = [0, 420, 814][row];
    const h = [420, 394, 440][row];
    const [ax, ay] = anchors[index];
    const scale = 0.26 * zoom;
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.translate(px, py);
    ctx.rotate(angle);
    ctx.scale(direction * scale, scale);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(summer, left, top, 418, h, left - ax, top - ay, 418, h);
    ctx.restore();
  }

  // Hat, scarf, jacket, boots, mittens, shades in hand, shades on, lemonade.
  const beats = [0.97, 1.24, 1.52, 1.8, 2.08, 2.36, 2.61, 3.02, launch];
  // Continue the gesture into the next pose: the hat and boot tumble away
  // on ballistic arcs. Both are isolated regions of the same sprite sheet.
  function toss(index, u) {
    const hat = index === 1;
    const px = hat ? -41 * u : -34 - 38 * u;
    const py = hat ? -85 - 92 * u + 108 * u * u : -13 - 47 * u + 62 * u * u;
    const scale = 0.26 * (1 - ease(u));
    ctx.save();
    ctx.globalAlpha = 1 - u * u;
    ctx.translate(x + direction * px, y + py);
    ctx.scale(direction * scale, scale);
    ctx.rotate(-3.2 * u);
    if (hat) ctx.drawImage(summer, 153, 20, 162, 108, -81, -54, 162, 108);
    else ctx.drawImage(summer, 67, 689, 85, 78, -42, -39, 85, 78);
    ctx.restore();
  }

  function changeOutfit(t) {
    const index = beats.findIndex(time => time > t) - 1;
    const u = (t - beats[index]) / (beats[index + 1] - beats[index]);
    const accent = Math.sin(Math.PI * u);
    const rise = [4, 2, 4, 9, 3, 2, 3, 6][index] * accent;
    const lean = [0, -0.07, 0.05, 0.09, -0.06, 0, -0.04, -0.08][index];
    if (index === 1 || index === 4) toss(index, u);
    drawSummer(index, x, y - rise, 1, direction * lean * accent);
    if (index === 6 || index === 7) {
      // A tiny four-point glint on the shades, then on the rim of the drink.
      const star = Math.sin(Math.PI * unit((u - 0.12) * 1.65));
      ctx.save();
      ctx.translate(x + direction * (index === 6 ? 17 : 32), y - rise - (index === 6 ? 67 : 62));
      ctx.globalAlpha = star;
      ctx.fillStyle = index === 6 ? '#bffaff' : '#fff3a7';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const radius = (i % 2 ? 2 : 9) * star;
        ctx.lineTo(radius * Math.cos(i * Math.PI / 4), radius * Math.sin(i * Math.PI / 4));
      }
      ctx.fill();
      ctx.restore();
    }
  }

  // Lift vertically, bank toward the button, then shrink into the palm.
  function flight(u) {
    const s = ease(u);
    return {
      x: x + (tx - x) * s,
      y: y + (ty - y) * u - Math.min(105, (y - ty) * 0.25) * Math.sin(Math.PI * u),
      zoom: 1 - ease(unit((u - 0.48) / 0.52)),
    };
  }
  function drawFlight(t) {
    const u = (t - launch) / 0.86;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    // Sample the trajectory in time so the trail stays connected at low frame rates.
    for (let i = 30; i > 0; i--) {
      const past = u - i * 0.005;
      if (past < 0 || past > 1) continue;
      const pos = flight(past);
      const strength = (1 - i / 31) * pos.zoom;
      ctx.fillStyle = '#528bff';
      dot(pos.x, pos.y + i * 0.9, 8 * strength, 0.09 * strength);
      ctx.fillStyle = '#b2f6ff';
      dot(pos.x + Math.sin(i * 2 + t * 32) * 3, pos.y + i, 2 * strength, 0.72 * strength);
    }
    ctx.restore();
    if (u < 1) {
      const pos = flight(u);
      if (ready(summer)) drawSummer(8, pos.x, pos.y, pos.zoom, direction * 0.15 * Math.sin(Math.PI * u));
      else if (robot.x !== null) drawPose(13, pos.x, pos.y, direction, pos.zoom);
    }
  }

  function sparkle(t) {
    const u = unit((t - launch - 0.77) / 0.37);
    if (u === 0 || u === 1) return;
    ctx.save();
    ctx.translate(tx, ty);
    ctx.globalAlpha = Math.sin(Math.PI * u);
    ctx.lineCap = 'round';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.strokeStyle = i % 2 ? '#c1fbe2' : '#d5cdff';
      const r = 9 + (i % 2 ? 13 : 18) * ease(u);
      ctx.beginPath();
      ctx.moveTo(r, 0);
      ctx.lineTo(r + 5 * (1 - u), 0);
      ctx.stroke();
    }
    ctx.restore();
  }

  let frame;
  function finish() {
    cancelAnimationFrame(frame);
    document.removeEventListener('visibilitychange', finish);
    window.removeEventListener('resize', finish);
    ctx.canvas.remove();
    onFinish();
  }
  const began = performance.now();
  function tick(now) {
    const t = Math.max(0, (now - began) / 1000);
    if (t >= launch + 1.14) return finish();
    ctx.clearRect(0, 0, width, height);
    if (t < beats[0]) {
      if (ready(shovel)) {
        const grow = ease(unit(t / 0.28));
        const pose = t < 0.16 ? 8 : t < 0.59 ? 9 : t < 0.73 ? 10 : 11;
        drawPose(pose, x + ((robot.x ?? x) - x) * (1 - grow),
          y + ((robot.y || y) - y) * (1 - grow), direction, 1 + 0.38 * grow);
      }
    } else if (t < launch) {
      if (ready(summer)) changeOutfit(t);
      else if (robot.x !== null) drawPose(21 + Math.floor(t * 7) % 2, x, y, direction);
    } else drawFlight(t);
    drawSnow(t);
    sparkle(t);
    frame = requestAnimationFrame(tick);
  }
  document.addEventListener('visibilitychange', finish);
  window.addEventListener('resize', finish);
  frame = requestAnimationFrame(tick);
  return finish;
}
