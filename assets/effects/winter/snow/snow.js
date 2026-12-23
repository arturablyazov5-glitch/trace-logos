import { clamp, random, buildSize } from '../geometry.js';
import { settleDrift } from './drift.js';

export const visibleDepth = 0.05;
export const refillMs = 3000;

export function createSnow({ canvas, ctx, dot, robot, input, snowman }) {
  const targets = [
    '.search-field', '.search-submit', '.logo-card', '.catalog-cat',
    '.tool-card', '.dev-demo', '.ff-btn', '.blog-card', '.emoji-strip',
    '#content .card[id]:not(.coming-soon) .icon-wrap',
    '.detail-actions .btn', '.btn-support', '.btn-row .btn',
    '.variant-card', '.ecosystem-card', '.embed-box', '.color-swatch',
    '.related-card', '.related-more', '.howto-step', '.howto-cta',
    '.catalog-cta', '.catalog-cta-link', '.mcp-beta',
  ].join(',');
  const excluded = '.site-header, .mobile-header, .topbar, .site-footer, .faq-section, .faq-list, #preview-card, .hero-h1-row, #sidebar .nav-item';
  const visible = new Set();
  const banks = new WeakMap();
  const flakes = [];
  const dust = [];
  let lastSurfaces = [];
  const snowmen = new WeakMap();
  const revisitAfter = new WeakMap();
  let width, height;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting && entry.target.isConnected) visible.add(entry.target);
      else visible.delete(entry.target);
    }
  });
  function observeLedge(element) {
    if (!element.closest(excluded)) observer.observe(element);
  }
  for (const element of document.querySelectorAll(targets)) observeLedge(element);

  // Searching and scrolling mount new logo tiles and replace the detail panel.
  const catalog = document.querySelector('.center > .center-body > main');
  const catalogChanges = new MutationObserver(records => {
    for (const record of records) {
      for (const node of record.removedNodes) {
        if (node.nodeType !== 1 || node.isConnected) continue;
        observer.unobserve(node);
        visible.delete(node);
        for (const child of node.querySelectorAll('*')) {
          observer.unobserve(child);
          visible.delete(child);
        }
      }
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1 || !node.isConnected) continue;
        if (node.matches(targets)) observeLedge(node);
        for (const child of node.querySelectorAll(targets)) observeLedge(child);
      }
    }
  });
  for (const root of document.querySelectorAll('#content, #sidebar, #detail, .logo-layout')) {
    catalogChanges.observe(root, { childList: true, subtree: true });
  }

  // The browser scrolls this layer together with the document between animation frames.
  const settled = document.createElement('canvas');
  settled.setAttribute('aria-hidden', 'true');
  settled.style.cssText = 'position:absolute;left:0;pointer-events:none;z-index:25';
  const layer = settled.getContext('2d');
  let gustX = 0;
  let gustY = 0;
  let pulse = 0;

  function resize() {
    width = document.documentElement.clientWidth;
    height = innerHeight;
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    settled.width = canvas.width;
    settled.height = canvas.height;
    settled.style.width = width + 'px';
    settled.style.height = height + 'px';
    const count = Math.min(380, Math.ceil(width * height / 3900));
    flakes.length = Math.min(count, flakes.length);
    // Let the first snowfall enter from above, staggered by its natural travel time.
    while (flakes.length < count) {
      const flake = newFlake(-4);
      flake.wait = flakes.length < 5 ? random(0, 0.6) : random(0, height) / flake.speed;
      flake.fade = 0;
      flakes.push(flake);
    }
  }

  function newFlake(y) {
    const depth = Math.random();
    return {
      x: random(0, width), y, depth, phase: random(0, 6.28), vx: 0, vy: 0,
      speed: random(22, 38) + depth * 44, radius: 0.55 + depth ** 2 * 1.8,
      alpha: random(0.42, 0.9) * (0.45 + depth * 0.55),
    };
  }

  function scatter(x, y, velocity) {
    if (dust.length >= 180) return;
    dust.push({ x, y, vx: velocity + random(-28, 28), vy: random(-48, -12),
      life: 1, radius: random(0.7, 2) });
    return dust[dust.length - 1];
  }

  // Keep each drift in local coordinates so it follows hover transforms and scrolling.
  function measure(element, dt) {
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height || rect.top < -8 || rect.top > height + 12 ||
        rect.right <= 0 || rect.left >= width) return;
    let bank = banks.get(element);
    const size = Math.ceil(rect.width / 2);
    if (!bank) {
      const radius = parseFloat(getComputedStyle(element).borderTopLeftRadius) || 0;
      const fixed = !!element.closest('#sidebar, #detail, .mcp-beta');
      bank = {
        level: new Float64Array(size), pending: new Float64Array(size),
        radius, fixed, phase: random(0, 6.28), spill: 0, spillCooldown: 0,
      };
      banks.set(element, bank);
    } else if (Math.abs(bank.level.length - size) > 4) {
      // Keep the drift on the same ledge across responsive layout changes.
      for (const key of ['level', 'pending']) {
        const previous = bank[key];
        bank[key] = Float64Array.from({ length: size }, (_, i) =>
          previous[Math.floor((i + 0.5) * previous.length / size)]);
      }
    }
    const { level, pending, phase } = bank;
    // Ease fresh snow into the visible drift independently of frame rate.
    const settle = 1 - Math.exp(-dt / 0.65);
    const step = rect.width / level.length;
    const radius = Math.min(bank.radius, rect.height / 2, rect.width / 2);
    const hovering = input.pointer && element.matches(':hover');
    const edge = [];
    for (let i = 0; i < level.length; i++) {
      const local = (i + 0.5) * step;
      const corner = Math.max(0, radius - Math.min(local, rect.width - local));
      const x = rect.left + local;
      const y = rect.top + radius - Math.sqrt(radius ** 2 - corner ** 2);
      edge.push(y);
      const settledNow = pending[i] * settle;
      level[i] += settledNow;
      pending[i] -= settledNow;
      if (!input.pointer) continue;
      const dy = Math.max(0, y - level[i] - input.pointer.y, input.pointer.y - y);
      if (hovering || Math.hypot(input.pointer.x - x, dy) < 56 + pulse * 75) {
        const remaining = Math.exp(-dt * (4 + pulse * 24 + Math.abs(gustX) / 100));
        if (level[i] > 0.65 && Math.random() < dt * (4 + pulse * 18)) {
          scatter(x, y - level[i], Math.sign(x - input.pointer.x) * (54 + 95 * pulse) + gustX * 0.2);
        }
        level[i] *= remaining;
        pending[i] *= remaining;
      }
    }
    const depthLimit = clamp(9 + rect.height * 0.12 + Math.min(rect.width, 180) * 0.024, 11, 23);
    const clearing = element === robot.clearing?.element;
    const overflow = settleDrift(level, edge, step, depthLimit, phase, dt, !clearing);
    bank.spill = Math.min(24, bank.spill * Math.exp(-dt * 2) + overflow);
    bank.spillCooldown -= dt;
    if (bank.spill >= 9 && bank.spillCooldown <= 0) {
      bank.spill -= 9;
      bank.spillCooldown = random(0.3, 0.65);
      const direction = Math.random() < 0.5 ? -1 : 1;
      const i = direction < 0 ? 0 : level.length - 1;
      const x = rect.left + (i + 0.5) * step;
      const grain = scatter(x, edge[i] - level[i] * 0.35, direction * random(24, 42));
      if (grain) {
        grain.vy = random(14, 32);
        grain.radius = random(0.7, 1.4);
        grain.life = random(0.35, 0.65);
      }
    }
    return { element, y: rect.top, level, pending, phase, edge, step, left: rect.left, hovering, fixed: bank.fixed };
  }

  function land(flake, oldY, surfaces) {
    for (const { element, left, step, level, pending, edge, phase, hovering } of surfaces) {
      const i = Math.floor((flake.x - left) / step);
      // Fresh flakes pass through the working ledge until this finite pass is done.
      if (i < 0 || i >= level.length || hovering || element === robot.clearing?.element) continue;
      const top = edge[i] - level[i];
      if (oldY > top || flake.y < top || Math.random() > 0.86) continue;
      // Keep the ledge clear for two seconds, then ease back to normal snowfall.
      const resumeAt = revisitAfter.get(element);
      const rate = resumeAt === undefined ? 1 : clamp(1 - (resumeAt - performance.now()) / refillMs, 0, 1);
      if (!rate) continue;
      const spread = random(3.5, 8);
      for (let j = Math.max(0, i - 12); j <= Math.min(level.length - 1, i + 12); j++) {
        const distance = (j - i) * step;
        // Deeper snow packs down gradually instead of hitting a height ceiling.
        const depth = level[j] + pending[j];
        const packed = 1 + (depth / (12 + 3 * Math.sin(j / 13 + phase))) ** 2;
        const taper = Math.min(1, (j + 1) / 4, (level.length - j) / 4);
        const deposit = flake.radius * 1.14 * rate * Math.exp(-0.5 * (distance / spread) ** 2);
        pending[j] += deposit * taper / packed;
      }
      return true;
    }
    return false;
  }

  function drawBank({ element, fixed, left, step, level, edge, y }, opacity = 1) {
    const ctx = fixed ? canvas.getContext('2d') : layer;
    // Overlapping soft lobes fade individually at the thin ends of a drift.
    for (let i = 0; i < level.length; i++) {
      const amount = level[i];
      if (amount < visibleDepth) continue;
      const x = left + (i + 0.5) * step;
      ctx.globalAlpha = opacity * Math.min(0.96, amount * 0.85);
      ctx.beginPath();
      ctx.ellipse(x, edge[i] - amount / 2 + 0.25, step, amount / 2 + 0.4, 0, 0, 2 * Math.PI);
      ctx.fill();
    }
    const figure = snowmen.get(element);
    if (!figure) return;
    const x = left + figure.offset;
    if (figure.offset > step * level.length - 16 ||
        (input.pointer && Math.hypot(input.pointer.x - x, input.pointer.y - y + 22) < 27) ||
        (robot.floor === element && robot.mode === 'scoop' && !robot.clearing?.builtHere &&
          Math.abs(robot.job.blade - figure.offset) < 34)) {
      snowmen.delete(element);
      for (let i = 0; i < 24; i++) scatter(x, y - random(0, 38), random(-80, 80));
      return;
    }
    // Keep only the finished figure from the lower right cell, anchored to its ledge.
    const sheet = snowman;
    const unit = sheet.naturalWidth / 1254;
    const scale = buildSize / 627;
    ctx.save();
    ctx.globalAlpha = opacity;
    ctx.translate(x, y);
    ctx.scale(figure.direction, 1);
    ctx.drawImage(sheet, 947 * unit, 810 * unit, 270 * unit, 350 * unit,
      -130 * scale, -334 * scale, 270 * scale, 350 * scale);
    ctx.restore();
  }

  function gust(event, pointer) {
    const dt = Math.max(12, event.timeStamp - pointer.time);
    gustX = Math.max(-700, Math.min(700, (event.clientX - pointer.x) * 1000 / dt));
    gustY = Math.max(-700, Math.min(700, (event.clientY - pointer.y) * 1000 / dt));
  }

  function update(now, dt) {
    const time = now / 1000;
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = '#edf6ff';
    const pageBottom = document.body.getBoundingClientRect().bottom;
    const layerTop = Math.max(0, Math.min(scrollY, scrollY + pageBottom - height));
    settled.style.top = layerTop + 'px';
    layer.resetTransform();
    const scale = settled.width / width;
    layer.scale(scale, scale);
    layer.clearRect(0, 0, width, height);
    layer.translate(0, scrollY - layerTop);
    layer.fillStyle = '#edf6ff';
    gustX *= Math.exp(-7 * dt);
    gustY *= Math.exp(-7 * dt);
    pulse *= Math.exp(-6 * dt);
    const surfaces = [];
    for (const element of visible) {
      const bank = measure(element, dt);
      if (bank) surfaces.push(bank);
    }
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      if (f.wait > 0) {
        f.wait -= dt;
        continue;
      }
      const oldY = f.y;
      if (input.pointer) {
        const dx = f.x - input.pointer.x;
        const dy = f.y - input.pointer.y;
        const distance = Math.hypot(dx, dy);
        const reach = 145 + pulse * 95;
        if (distance < reach) {
          const force = (1 - distance / reach) ** 2 * dt;
          f.vx += ((dx - dy * 0.9) * (28 + pulse * 110) + gustX * 4) * force;
          f.vy += ((dy + dx * 0.9) * (28 + pulse * 110) + gustY * 4) * force;
        }
      }
      if (f.y < -15) f.y = -10;
      f.vx *= Math.exp(-3 * dt);
      f.vy *= Math.exp(-3 * dt);
      f.x += (f.vx + 14 * Math.sin(time * 0.65 + f.phase) + 9 * Math.sin(time * 0.37)) * dt;
      f.y += (f.vy + f.speed) * dt;
      if (f.x < -5) f.x += width + 10;
      if (f.x > width + 5) f.x -= width + 10;
      if (f.y > height + 5) {
        flakes[i] = newFlake(-4);
        continue;
      }
      // Replenish the falling layer below each collision. Returning every flake
      // to the top starves lower rows, especially in the dense catalog grid.
      if (f.depth > 0.17 && f.depth < 0.94 && land(f, oldY, surfaces)) {
        f.x = (f.x + random(-64, 64) + width) % width;
        f.y += 14;
        f.vx = f.vy = 0;
        f.phase = random(0, 6.28);
        f.fade = 0;
        continue;
      }
      f.fade = Math.min(1, (f.fade ?? 1) + dt * 3);
      if (f.depth > 0.9) dot(f.x, f.y, f.radius * 1.8, f.alpha * f.fade * 0.12);
      dot(f.x, f.y, f.radius, f.alpha * f.fade * (0.85 + 0.15 * Math.sin(time + f.phase)));
    }
    lastSurfaces = surfaces;
    for (const surface of surfaces) drawBank(surface);
    return surfaces;
  }

  function drawDust(dt) {
    for (let i = dust.length - 1; i >= 0; i--) {
      const particle = dust[i];
      particle.life -= dt * 1.2;
      if (particle.life <= 0) {
        dust.splice(i, 1);
        continue;
      }
      particle.vy += 220 * dt;
      particle.x += particle.vx * dt;
      particle.y += particle.vy * dt;
      dot(particle.x, particle.y, particle.radius, particle.life);
    }
  }

  function dispose() {
    observer.disconnect();
    catalogChanges.disconnect();
    settled.remove();
  }

  return {
    settled, resize, update, drawDust, dispose, gust, pulse: () => { pulse = 1; },
    scatter, snowmen, revisitAfter, catalog, visible,
    get width() { return width; },
    get height() { return height; },
    snapshot: () => ({ flakes, dust, drawBank, snowmen, surfaces: lastSurfaces.map(bank => ({ ...bank, fixed: true })) }),
  };
}
