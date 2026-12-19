import { mountWinterToggle } from './winter-toggle.js';
import { playFarewell } from './winter-farewell.js';

// Set to false to disable the snow and robot everywhere.
const WINTER_ENABLED = true;

if (WINTER_ENABLED) mountWinterToggle(initWinter);

function initWinter() {
  const listeners = new AbortController();
  const { signal } = listeners;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:110';
  const ctx = canvas.getContext('2d');
  const random = (min, max) => min + Math.random() * (max - min);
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
  let width, height, frame, lastTime;
  let pointer = null;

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

  function dot(x, y, radius, alpha) {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function scatter(x, y, velocity) {
    if (dust.length >= 180) return;
    dust.push({ x, y, vx: velocity + random(-28, 28), vy: random(-48, -12),
      life: 1, radius: random(0.7, 2) });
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
      bank = { level: new Float64Array(size), pending: new Float64Array(size), radius, fixed, phase: random(0, 6.28) };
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
    const hovering = pointer && element.matches(':hover');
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
      if (!pointer) continue;
      const dy = Math.max(0, y - level[i] - pointer.y, pointer.y - y);
      if (hovering || Math.hypot(pointer.x - x, dy) < 56 + pulse * 75) {
        const remaining = Math.exp(-dt * (4 + pulse * 24 + Math.abs(gustX) / 100));
        if (level[i] > 0.65 && Math.random() < dt * (4 + pulse * 18)) {
          scatter(x, y - level[i], Math.sign(x - pointer.x) * (54 + 95 * pulse) + gustX * 0.2);
        }
        level[i] *= remaining;
        pending[i] *= remaining;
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

  const visibleDepth = 0.05;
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
        (pointer && Math.hypot(pointer.x - x, pointer.y - y + 22) < 27) ||
        (robot.floor === element && robot.mode === 'scoop' && !robot.clearing?.builtHere &&
          Math.abs(robot.job.blade - figure.offset) < 34)) {
      snowmen.delete(element);
      for (let i = 0; i < 24; i++) scatter(x, y - random(0, 38), random(-80, 80));
      return;
    }
    // Keep only the finished figure from the lower right cell, anchored to its ledge.
    const sheet = sheets[13];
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

  const sheets = ['walk.png', 'jump.png', 'shovel.png', 'jets.webp', 'arrival.webp', 'wave.webp',
    'slip.webp', 'held.webp', 'crash.webp', 'tea.webp', 'warm.webp', 'shake.webp',
    'buried.webp', 'snowman.webp', 'summer.webp'].map(name => {
    const image = new Image();
    image.src = new URL(name, import.meta.url);
    return image;
  });
  const robotSize = 86;
  const buildSize = 94;
  const snowmen = new WeakMap();
  const ready = image => image.complete && image.naturalWidth;
  const baseSheets = sheets.slice(0, 9);
  // Only the robot's body takes pointer events. The rest of the canvas stays click-through.
  const grip = document.createElement('div');
  grip.setAttribute('aria-hidden', 'true');
  grip.style.cssText = 'position:fixed;left:0;top:0;width:42px;height:58px;border-radius:40%;' +
    'transform:translateY(-100%);z-index:111;cursor:grab;touch-action:none;user-select:none;-webkit-touch-callout:none';
  let drag = null;
  const bladeReach = Math.round(robotSize * 0.4);
  const scoopRadius = 24;
  const clearMs = 2000;
  const refillMs = 3000;
  const revisitAfter = new WeakMap();
  const recentLedges = [];
  const robot = {
    floor: null, previous: null, offset: 0, direction: 1, elapsed: 0,
    job: null, clearing: null, searchDelay: 0,
    lastScroll: scrollY, glide: 0, scrollSpeed: 0, jetOrigin: 0, vx: 0, vy: 0,
    x: null, y: null, mode: 'walk', flight: null, dodgeCooldown: 0, greeted: false,
    slipDelay: random(5, 9), slideStart: 0, hit: 0,
    scoops: 0, activeTime: 0,
    nextBreak: 0, nextWarm: 9, nextDrift: 12, nextSnowman: 24,
  };
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const spanOf = bank => bank.step * bank.level.length;
  const landingOffset = (bank, offset) => spanOf(bank) < 84
    ? spanOf(bank) / 2 : clamp(offset, 30, spanOf(bank) - 30);

  function changePose(mode) {
    robot.mode = mode;
    robot.elapsed = 0;
    if (mode === 'jets' || mode === 'tumble' || mode === 'held') robot.clearing = null;
    if (mode === 'jets' || mode === 'slip' || mode === 'tumble' || mode === 'rest' || mode === 'held') {
      robot.job = null;
      robot.searchDelay = 0;
    }
  }

  function hopDuration(distance) {
    return catalog ? clamp(0.14 + distance / 680, 0.24, 1.05) : clamp(distance / 460, 0.43, 0.78);
  }

  // Measure the whole ledge and find the fullest shovel-width patch in one pass.
  function shovelJob(bank) {
    const { level, step } = bank;
    const count = Math.min(level.length, Math.floor(2 * scoopRadius / step));
    let total = 0;
    let load = 0;
    let heaviest = 0;
    let blade = 0;
    for (let i = 0; i < level.length; i++) {
      if (level[i] >= visibleDepth) {
        load += level[i];
        total += level[i] * step;
      }
      if (i >= count && level[i - count] >= visibleDepth) load -= level[i - count];
      if (i + 1 >= count && load > heaviest) {
        heaviest = load;
        blade = (i + 1 - count / 2) * step;
      }
    }
    if (total < 1) return null;
    // Compare snow depth across different widths. A long thin dusting shouldn't
    // outrank a short, deep drift just because the banner is wider.
    const mean = total / spanOf(bank);
    const depth = 0.6 * mean + 0.4 * heaviest / count;
    return { ...aimShovel(bank, blade), depth };
  }

  // After the deepest patch, sweep the remaining snow in one direction.
  function nextScoop(bank) {
    const { level, pending, step } = bank;
    const fromLeft = robot.clearing.fromLeft;
    const span = spanOf(bank);
    const radius = Math.min(scoopRadius, span / 2);
    for (let n = 0; n < level.length; n++) {
      const i = fromLeft ? n : level.length - 1 - n;
      if (level[i] + pending[i] < visibleDepth) continue;
      const blade = fromLeft ? i * step + radius : (i + 1) * step - radius;
      return aimShovel(bank, clamp(blade, radius, span - radius));
    }
    return null;
  }

  function aimShovel(bank, blade) {
    const span = spanOf(bank);
    // On a tile a single scoop spans the icon. Keep facing the direction of travel.
    const dx = bank.left + span / 2 - robot.x;
    const approach = Math.abs(dx) > 16 ? Math.sign(dx) : robot.direction;
    const direction = span < 84 ? approach : (blade >= span / 2 ? 1 : -1);
    const offset = clamp(blade - direction * bladeReach, 18, span - 18);
    return { bank, blade, direction, offset };
  }

  function chooseJob(floors) {
    const jobs = [];
    const now = performance.now();
    for (const bank of floors) {
      if (bank.hovering || revisitAfter.get(bank.element) > now) continue;
      const job = shovelJob(bank);
      if (job) jobs.push(job);
    }
    if (!jobs.length) return null;
    // Rotate completed ledges out on every page, relaxing the oldest exclusions
    // when the viewport contains only recently cleaned elements.
    const recent = recentLedges.slice(-Math.max(1, jobs.length - 1));
    const candidates = jobs.length === 1 ? jobs : jobs.filter(job => !recent.includes(job.bank.element));
    const deepest = candidates.reduce((max, job) => Math.max(max, job.depth), 0);
    let best;
    let bestCost = Infinity;
    for (const job of candidates) {
      if (job.depth < deepest * 0.8) continue;
      const distance = Math.hypot(job.bank.left + job.offset - robot.x, job.bank.y - robot.y);
      const cost = (0.25 + hopDuration(distance)) / job.depth;
      if (cost < bestCost) {
        bestCost = cost;
        best = job;
      }
    }
    return best;
  }

  // Clean the support button, but don't park in front of the sidebar instructions.
  const canIdle = bank => !bank.element.matches('#detail-placeholder .btn-support') &&
    !(revisitAfter.get(bank.element) > performance.now());

  function clean(bank, blade, y) {
    let load = 0;
    for (let i = 0; i < bank.level.length; i++) {
      const x = bank.left + (i + 0.5) * bank.step;
      if (Math.abs(x - blade) > scoopRadius) continue;
      load += bank.level[i];
      bank.level[i] = 0;
      bank.pending[i] = 0;
    }
    if (load > 0) robot.scoops++;
    for (let i = 0; i < Math.min(24, Math.ceil(load)) && dust.length < 180; i++) {
      scatter(blade, y - 28, robot.direction * random(45, 115));
      dust[dust.length - 1].vy = random(-105, -42);
    }
  }

  // Flight coordinates belong to the viewport. Only a grounded robot follows the DOM.
  function takeOff(bank, offset, fast = false) {
    const end = bank.left + offset;
    const distance = Math.hypot(end - robot.x, bank.y - robot.y);
    if (robot.job && spanOf(bank) < 84) robot.direction = robot.job.direction;
    else if (Math.abs(end - robot.x) > 5) robot.direction = Math.sign(end - robot.x);
    const arc = catalog ? clamp(distance * 0.32, 30, 82) : 65;
    robot.flight = {
      fromX: robot.x, fromY: robot.y, toX: end,
      target: bank.element, offset, fast,
      duration: fast ? clamp(distance / 1450, 0.24, 0.48) : hopDuration(distance),
      lift: Math.min(fast ? 20 : arc, Math.max(0, Math.min(robot.y, bank.y) - 122)),
      sway: catalog && !fast && Math.abs(end - robot.x) < 24 ? robot.direction * 16 : 0,
    };
    changePose('jump');
  }

  function startJets() {
    if (robot.mode === 'jets') return;
    robot.flight = null;
    robot.jetOrigin = robot.x;
    robot.direction = robot.x < width / 2 ? 1 : -1;
    robot.vx = 0;
    robot.vy = -215;
    changePose('jets');
  }

  // Keep the take-off point and velocity through changes of scroll direction.
  // Look for a landing only once the page has slowed down.
  function jetRide(floors, dt) {
    const t = robot.elapsed;
    const speed = clamp(robot.scrollSpeed / 1800, -1, 1);
    const reach = Math.min(width * 0.26, 220);
    const targetX = clamp(robot.jetOrigin + robot.direction * reach *
      (0.73 + 0.27 * Math.sin(t * 3.2)), 46, width - 46);
    const targetY = height * (0.5 + 0.13 * speed) + 10 * Math.sin(t * 4);
    // Damped pursuit, with a brief upward impulse before accelerating forward.
    const blend = 1 - Math.exp(-dt * 9);
    robot.vx += (clamp((targetX - robot.x) * 5, -420, 420) - robot.vx) * blend;
    robot.vy += (clamp((targetY - robot.y) * 5, -440, 440) - robot.vy) * blend;
    robot.x += robot.vx * dt;
    robot.y += robot.vy * dt;
    if (t > 0.23 && !robot.glide && floors.length) {
      let best;
      let bestScore = Infinity;
      const lead = clamp(robot.scrollSpeed * 0.7, -height * 0.26, height * 0.26);
      const landingY = clamp(robot.y + 68 + lead, height * 0.33, height * 0.75);
      const safe = floors.filter(bank => {
        const predictedY = bank.fixed ? bank.y : bank.y - robot.scrollSpeed * 0.4;
        return predictedY >= Math.min(130, height * 0.4) && predictedY <= height - 55;
      });
      robot.job = chooseJob(safe);
      if (robot.job) {
        takeOff(robot.job.bank, robot.job.offset, true);
        return 14;
      }
      for (const bank of safe) {
        if (!canIdle(bank)) continue;
        const offset = landingOffset(bank, robot.x + robot.vx * 0.14 - bank.left);
        const score = Math.hypot(bank.left + offset - robot.x, bank.y - landingY)
          + (bank.hovering ? 100 : 0);
        if (score < bestScore) {
          bestScore = score;
          best = { bank, offset };
        }
      }
      if (best) {
        takeOff(best.bank, best.offset, true);
        return 14;
      }
    }
    if (t < 0.11) return 12;
    if (Math.abs(robot.vx) > 85) return 13;
    if (robot.vy > 80) return 14;
    return 15;
  }

  function arrive(bank) {
    if (!bank) {
      startJets();
      return 12;
    }
    const progress = Math.min(1, robot.elapsed / 0.94);
    const drop = progress * progress * (3 - 2 * progress);
    robot.x = bank.left + robot.offset - 65 * (1 - drop);
    robot.y = bank.y * drop;
    if (progress === 1) {
      for (let i = 0; i < 16; i++) scatter(robot.x, bank.y, random(-90, 90));
      changePose('greet');
      return 18;
    }
    if (progress < 0.44) return 16;
    if (progress < 0.72) return 17;
    return 14;
  }

  function greet() {
    const t = robot.elapsed;
    if (t >= 0.6) robot.greeted = true;
    if (t < 0.15) return 18;
    if (t < 0.28) return 19;
    if (t < 0.45) return 20;
    if (t < 1.15) return Math.floor((t - 0.45) / 0.14) % 2 ? 22 : 21;
    if (t < 1.5) return 23;
    changePose('walk');
    return 20;
  }

  function fly(floors, dt) {
    const flight = robot.flight;
    const bank = floors.find(item => item.element === flight.target);
    if (!bank || Math.abs(bank.left + flight.offset - flight.toX) > 28 || flight.offset > spanOf(bank) - 18) {
      // Even a scroll reversal mid-jump starts a new arc from the last drawn feet.
      startJets();
      return 12;
    }
    const progress = Math.min(1, robot.elapsed / flight.duration);
    const blend = flight.fast ? progress ** 2 * (3 - 2 * progress) : progress;
    // Carry the jet velocity into braking and track the moving ledge until contact.
    const coast = flight.fast ? flight.duration * progress * (1 - progress) ** 2 : 0;
    const x = flight.fromX + (bank.left + flight.offset - flight.fromX) * blend + robot.vx * coast
      + flight.sway * Math.sin(Math.PI * progress);
    const y = flight.fromY + (bank.y - flight.fromY) * blend + robot.vy * coast
      - 4 * flight.lift * progress * (1 - progress);
    const distance = Math.hypot(x - robot.x, y - robot.y);
    const fraction = Math.min(1, 2000 * dt / Math.max(distance, 0.001));
    robot.x += (x - robot.x) * fraction;
    robot.y += (y - robot.y) * fraction;
    if (progress < 1 || fraction < 1) {
      if (flight.fast) return progress < 0.62 ? 14 : 15;
      return progress < 0.42 ? 5 : 6;
    }

    robot.previous = robot.floor;
    robot.floor = bank.element;
    robot.offset = flight.offset;
    robot.flight = null;
    if (!robot.job && spanOf(bank) >= 84) {
      if (robot.offset >= spanOf(bank) - 32) robot.direction = -1;
      else if (robot.offset <= 32) robot.direction = 1;
    }
    // Leave the drift intact until the robot has assessed the snow under its boots.
    if (!robot.job) {
      const center = Math.floor(robot.offset / bank.step);
      for (let i = center - 6; i <= center + 6; i++) {
        if (bank.level[i] > 0.2) {
          scatter(bank.left + i * bank.step, bank.y, (i - center) * 9);
          bank.level[i] *= 0.3;
        }
      }
    }
    if (!robot.greeted) {
      changePose('greet');
      return 18;
    }
    changePose('land');
    return 7;
  }

  function beginSlip(direction) {
    robot.direction = direction;
    robot.slideStart = robot.offset;
    robot.slipDelay = random(22, 38);
    robot.dodgeCooldown = 2.5;
    robot.hit = 0;
    changePose('slip');
  }

  function holdRobot(dt) {
    // Swing about the actual grab point, with inertia as the cursor changes direction.
    const lean = clamp((drag.x + drag.dx - robot.x) * 0.035, -0.65, 0.65);
    drag.spin += (lean * 38 - drag.angle * 65 - drag.spin * 7) * dt;
    drag.angle += drag.spin * dt;
    robot.x = drag.x + drag.dx;
    robot.y = drag.y + drag.dy;
    return [28, 29, 30, 31, 28, 31, 30, 29][Math.floor(robot.elapsed * 7) % 8];
  }

  const gravity = 1900;

  // A flick is ballistic until a ledge or viewport edge intercepts it.
  function throwRobot(floors, dt) {
    const inset = robotSize / 2;
    const wall = robot.vx > 0 ? width - inset : inset;
    const wallTime = robot.vx ? Math.max(0, (wall - robot.x) / robot.vx) : Infinity;
    const step = Math.min(dt, wallTime);
    const x = robot.x + robot.vx * step;
    const y = robot.y + (robot.vy + gravity * step / 2) * step;
    robot.vy += gravity * step;
    // A hard sideways throw clears intervening tiles on its way to the wall.
    // For softer throws check the whole segment so even a small logo catches it.
    if (y > robot.y && !(Math.abs(robot.vx) > 850 && wallTime < 0.6)) {
      let hit, offset;
      for (const bank of floors) {
        if (bank.y < robot.y || bank.y > y || (hit && bank.y >= hit.y)) continue;
        const at = robot.x + (x - robot.x) * (bank.y - robot.y) / (y - robot.y) - bank.left;
        if (at < 0 || at > spanOf(bank)) continue;
        hit = bank;
        offset = clamp(at, 18, spanOf(bank) - 18);
      }
      if (hit) return crash(hit, offset);
    }
    const ceiling = robotSize * 0.7;
    robot.x = x;
    robot.y = clamp(y, ceiling, height - 12);
    if (wallTime > dt && robot.y === y) return robot.vy < 160 ? 32 : 33;

    if (wallTime <= dt) robot.vx *= -0.56;
    if (y < ceiling) robot.vy *= -0.45;
    if (y >= height - 12) robot.vy = -Math.abs(robot.vy) * 0.55;
    for (let i = 0; i < 10; i++) scatter(robot.x, robot.y - 22, random(-100, 100));
    changePose('drop');
    return dropRobot(floors, true);
  }

  function dropRobot(floors, rebound = false) {
    let flight = robot.flight;
    let bank = flight && floors.find(item => item.element === flight.target);
    if (!bank) {
      // Measure to the nearest usable point, not the centre of a wide card.
      let best = Infinity;
      for (const item of floors) {
        if (!rebound && item.y < robot.y - 32) continue;
        const offset = landingOffset(item, robot.x - item.left);
        const distance = Math.hypot(item.left + offset - robot.x, item.y - robot.y);
        if (distance < best) {
          best = distance;
          bank = item;
        }
      }
      if (!bank) {
        // Below the last ledge, fall to the bottom edge and rebound from there.
        robot.flight = null;
        if (rebound) startJets();
        else changePose('throw');
        return rebound ? 12 : 33;
      }
      const drift = rebound ? clamp(robot.vx * 0.16, -140, 140) : 0;
      const offset = landingOffset(bank, robot.x + drift - bank.left);
      const dx = bank.left + offset - robot.x;
      const dy = bank.y - robot.y;
      if (Math.abs(dx) > 15) robot.direction = Math.sign(dx);
      const lift = rebound ? Math.min(115, 24 + Math.abs(robot.vx) * 0.05 + Math.max(0, -robot.vy) * 0.05)
        : dy < 0 ? 14 : 0;
      // Time up to the apex plus accelerated descent to the chosen ledge.
      const rise = Math.min(robot.y - robotSize * 0.7, Math.max(0, -dy) + lift);
      const duration = Math.sqrt(2 * rise / gravity) + Math.sqrt(2 * Math.max(0, rise + dy) / gravity);
      flight = robot.flight = {
        target: bank.element, offset, fromX: robot.x, fromY: robot.y,
        duration: Math.max(duration, Math.abs(dx) / 1100, 0.26),
        arc: (rise + Math.sqrt(rise * Math.max(0, rise + dy))) / 2,
        kick: drift,
      };
      robot.elapsed = 0;
    }
    const p = Math.min(1, robot.elapsed / flight.duration);
    robot.x = flight.fromX + (bank.left + flight.offset - flight.fromX) * p + flight.kick * p * (1 - p);
    robot.y = flight.fromY + (bank.y - flight.fromY) * p * p - 4 * flight.arc * p * (1 - p);
    if (p < 1) return p < 0.42 ? 32 : 33;
    return crash(bank, flight.offset);
  }

  function crash(bank, offset) {
    robot.floor = bank.element;
    robot.offset = offset;
    robot.x = bank.left + offset;
    robot.y = bank.y;
    robot.flight = null;
    robot.dodgeCooldown = 2.5;
    robot.slipDelay = random(22, 38);
    scatterImpact(bank);
    changePose('crash');
    return 34;
  }

  // When hit in flight, fall onto the first ledge below the boots.
  function tumble(floors, dt) {
    robot.x += robot.direction * 80 * dt;
    robot.vy += 1500 * dt;
    const nextY = robot.y + robot.vy * dt;
    const bank = floors.find(item => item.y >= robot.y && item.y <= nextY &&
      robot.x >= item.left + 12 && robot.x <= item.left + spanOf(item) - 12);
    if (bank) {
      robot.floor = bank.element;
      robot.offset = robot.x - bank.left;
      robot.y = bank.y;
      beginSlip(robot.direction);
      robot.elapsed = 0.25;
      return slip(bank, dt);
    }
    robot.y = nextY;
    if (robot.y > height - 90) {
      startJets();
      return 12;
    }
    return robot.elapsed < 0.16 ? 24 : 25;
  }

  function scatterImpact(bank) {
    for (let i = 0; i < bank.level.length; i++) {
      const x = bank.left + (i + 0.5) * bank.step;
      if (Math.abs(x - robot.x) > 27) continue;
      if (bank.level[i] > 0.15 || i % 3 === 0) scatter(x, bank.y, (x - robot.x) * 3);
      bank.level[i] *= 0.15;
      bank.pending[i] = 0;
    }
  }

  // A brief skid, a tumble, then a push off the shovel to stand back up.
  function slip(bank, dt) {
    const t = robot.elapsed;
    const slide = 1 - Math.max(0, 1 - t / 0.43) ** 2;
    robot.offset = clamp(robot.slideStart + robot.direction * 23 * slide, 18, spanOf(bank) - 18);
    robot.x = bank.left + robot.offset;
    if (t < 0.25) return 24;
    if (t - dt < 0.25) scatterImpact(bank);
    if (t < 0.68) return 25;
    return recover(t);
  }

  function recover(t) {
    if (t < 1.25) return 26;
    if (t < 1.62) return 27;
    // Both slips and thrown falls go straight from getting up to a snowy hat.
    const pose = startScene('shake');
    if (pose !== null) return pose;
    changePose('rest');
    return 3;
  }

  // Each pair gives a frame and the time (seconds) at which it ends.
  const scenes = {
    tea: [[36, 0.55], [37, 1.25], [38, 1.8], [39, 2.45], [38, 2.8], [39, 3.25], [36, 3.65]],
    warm: [[40, 0.48], [41, 0.95], [42, 1.4], [41, 1.8], [42, 2.2], [43, 2.7]],
    shake: [[44, 0.38], [45, 0.62], [46, 0.96], [47, 1.42]],
    buried: [[48, 0.24], [49, 0.9], [50, 1.22], [49, 1.46], [50, 1.76], [51, 2.08]],
    snowman: [[52, 0.72], [53, 1.5], [54, 2.35], [55, 3.45]],
  };

  function startScene(name) {
    const first = scenes[name][0][0];
    if (!ready(sheets[Math.floor(first / 4)])) return null;
    changePose(name);
    robot.nextBreak = robot.activeTime + random(9, 14);
    if (name === 'tea') robot.scoops = 0;
    if (name === 'warm') robot.nextWarm = robot.activeTime + random(49, 65);
    if (name === 'buried') robot.nextDrift = robot.activeTime + random(34, 52);
    if (name === 'snowman') robot.nextSnowman = robot.activeTime + random(58, 80);
    return first;
  }

  // Require a continuous, visibly deep patch. Pending flakes and isolated
  // spikes don't count. All distances and depths are in CSS pixels.
  function hasDrift(bank, center, radius, depth) {
    let covered = 0;
    let volume = 0;
    const first = Math.max(0, Math.floor((center - radius) / bank.step));
    const end = Math.min(bank.level.length, Math.ceil((center + radius) / bank.step));
    for (let i = first; i < end; i++) {
      const amount = bank.level[i];
      const left = Math.max(center - radius, i * bank.step);
      const right = Math.min(center + radius, (i + 1) * bank.step);
      if (amount >= depth * 0.75) covered += right - left;
      volume += Math.min(amount, depth * 1.5) * (right - left);
    }
    return covered >= 2 * radius * 0.8 && volume >= 2 * radius * depth;
  }

  function playScene(bank, dt) {
    const { mode, elapsed: t } = robot;
    const frame = scenes[mode].find(([, end]) => t < end);
    if (mode === 'shake' && t >= 0.62 && t - dt < 0.62) {
      for (let i = 0; i < 22; i++) scatter(robot.x, robot.y - 51, random(-120, 120));
    }
    if (mode === 'buried' && t >= 1.76 && t - dt < 1.76) scatterImpact(bank);
    if (mode === 'snowman') {
      // Roll up the local patch as the three stages of the snowman take shape.
      const radius = scoopRadius * Math.min(1, t / 2.35);
      for (let i = 0; i < bank.level.length; i++) {
        if (Math.abs((i + 0.5) * bank.step - robot.job.blade) > radius) continue;
        bank.level[i] = 0;
        bank.pending[i] = 0;
      }
    }
    if (frame) return frame[0];
    if (mode === 'snowman') {
      const offset = robot.offset + robot.direction * (450 - anchors[55]) * buildSize / 627;
      snowmen.set(bank.element, { offset, direction: robot.direction });
      robot.clearing.builtHere = true;
      robot.job = null;
    }
    // Keep the original shovel assignment across a mid-sweep interruption.
    changePose('walk');
    return 3;
  }

  function takeBreak(bank) {
    if (bank.hovering) return null;
    if (robot.activeTime < robot.nextBreak) return null;
    if (robot.activeTime > robot.nextWarm + 18) return startScene('warm');
    if (robot.scoops >= 17) return startScene('tea');
    if (robot.activeTime >= robot.nextWarm) return startScene('warm');
    return null;
  }

  function patrol(bank, floors, dt) {
    const t = robot.elapsed;
    if (scenes[robot.mode]) return playScene(bank, dt);
    if (robot.mode === 'crash') return t < 0.3 ? 34 : t < 0.85 ? 35 : recover(t - 0.17);
    if (robot.mode === 'slip') return slip(bank, dt);
    if (robot.mode === 'land' || robot.mode === 'rest') {
      const landing = robot.mode === 'land';
      if (t > (landing || robot.clearing ? 0.14 : 0.3)) changePose('walk');
      return landing ? 7 : 3;
    }
    if (robot.mode === 'scoop') {
      if (t >= 0.48 && t - dt < 0.48) clean(bank, bank.left + robot.job.blade, bank.y);
      if (t >= 0.8) changePose('rest');
      return 8 + Math.min(3, Math.floor(t / 0.16));
    }

    const span = spanOf(bank);
    const narrow = span < 84;
    if (!robot.clearing && !narrow && pointer && !robot.dodgeCooldown && performance.now() - pointer.time > 350 &&
        Math.hypot(pointer.x - robot.x, pointer.y - robot.y + 23) < 48) {
      const away = pointer.x < robot.x ? 1 : -1;
      const destination = clamp(robot.offset + away * 58, 25, span - 25);
      robot.dodgeCooldown = 2;
      robot.job = null;
      takeOff(bank, destination);
      return 4;
    }
    const room = robot.direction > 0 ? span - robot.offset : robot.offset;
    if (robot.slipDelay <= 0 && room > 55 && !bank.hovering) {
      beginSlip(robot.direction);
      return 24;
    }
    // A scoop ends at rest, but the ledge stays assigned across scoops and slips.
    if (robot.job && (robot.job.bank.level !== bank.level || (bank.hovering && !robot.clearing) ||
        robot.job.offset > span - 18)) robot.job = null;
    if (!robot.job && robot.clearing?.element === bank.element) {
      robot.job = nextScoop(bank);
      if (!robot.job) {
        revisitAfter.set(bank.element, performance.now() + clearMs + refillMs);
        recentLedges.push(bank.element);
        if (recentLedges.length > 7) recentLedges.shift();
        robot.clearing = null;
      }
    }
    if (!robot.clearing && !robot.job) {
      const pose = takeBreak(bank);
      if (pose !== null) return pose;
    }
    robot.searchDelay -= dt;
    if (!robot.job && robot.searchDelay <= 0) {
      robot.job = chooseJob(floors);
      robot.searchDelay = robot.job ? 0 : 0.2;
    }
    const job = robot.job;
    if (job) {
      const distance = job.offset - robot.offset;
      if (job.bank.element !== bank.element || (!robot.clearing && Math.abs(distance) > 105)) {
        takeOff(job.bank, job.offset);
        return 4;
      }
      const stride = clamp(Math.abs(distance) * 2, 90, 210) * dt;
      if (Math.abs(distance) <= stride) {
        const firstScoop = !robot.clearing;
        robot.clearing ??= { element: bank.element, fromLeft: job.blade <= span / 2 };
        robot.offset = job.offset;
        robot.direction = job.direction;
        robot.x = bank.left + robot.offset;
        if (firstScoop && !bank.hovering && span >= 130 && !snowmen.has(bank.element) &&
            robot.activeTime >= robot.nextSnowman && hasDrift(bank, job.blade, scoopRadius, 7)) {
          const pose = startScene('snowman');
          if (pose !== null) return pose;
        }
        if (robot.activeTime >= robot.nextDrift && hasDrift(bank, robot.offset, 15, 11)) {
          const pose = startScene('buried');
          if (pose !== null) return pose;
        }
        // On very long sweeps don't wait for the far edge to take a breather.
        if (robot.activeTime >= robot.nextBreak && robot.scoops >= 26) {
          const pose = startScene('tea');
          if (pose !== null) return pose;
        }
        changePose('scoop');
        return 8;
      }
      robot.direction = Math.sign(distance);
      robot.offset += robot.direction * stride;
      robot.x = bank.left + robot.offset;
      return Math.floor(t * 9) % 4;
    }

    // On a dry grid, wait for a real target instead of following DOM order along a row.
    if (catalog && narrow) {
      if (t > 2.5) changePose('greet');
      return 3;
    }
    // Only patrol by proximity while there is no visible snow to clear.
    if (narrow && t < 0.85) return 3;
    if (!narrow) robot.offset = clamp(robot.offset + robot.direction * 62 * dt, 24, span - 24);
    robot.x = bank.left + robot.offset;
    const blade = robot.offset + robot.direction * bladeReach;
    if (narrow || !canIdle(bank) || blade >= span - 5 || blade <= 5 || t > 3.2) {
      let next;
      let bestScore = Infinity;
      for (const item of floors) {
        if (item === bank || !canIdle(item)) continue;
        const center = item.left + spanOf(item) / 2;
        const score = Math.hypot(center - robot.x, item.y - robot.y)
          + (item.element === robot.previous ? 300 : 0) + (item.hovering ? 100 : 0);
        if (score < bestScore) {
          next = item;
          bestScore = score;
        }
      }
      if (next) {
        const offset = landingOffset(next, next.left + spanOf(next) / 2 > robot.x ? 0 : spanOf(next));
        takeOff(next, offset);
        return 4;
      }
      robot.direction *= -1;
      changePose('rest');
    }
    return Math.floor(t * 9) % 4;
  }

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

  function updateRobot(surfaces, dt) {
    if (!baseSheets.every(ready)) return;
    const top = Math.min(150, height * 0.42);
    const bottom = height - Math.min(105, height * 0.22);
    // The bottom margin protects against working behind the fixed MCP banner.
    // Its own top edge is a usable ledge, even inside that margin.
    const banner = surfaces.find(bank => bank.element.matches('.mcp-beta'));
    const floors = surfaces.filter(bank => {
      const right = bank.left + spanOf(bank);
      if (spanOf(bank) < 44 || bank.y < top || bank.left < 0 || right > width + 1) return false;
      if (bank === banner) return bank.y <= height - 12;
      if (banner && bank.y >= banner.y && right > banner.left && bank.left < banner.left + spanOf(banner)) return false;
      return bank.y <= bottom;
    });
    if (robot.x === null) {
      // The visibility observer may run after cached sprite sheets have decoded.
      if (!visible.size) return;
      let first = floors.find(item => item.element.matches('.search-field')) || floors.find(canIdle);
      if (catalog) {
        const tiles = floors.filter(item => item.element.matches('.icon-wrap'));
        const distance = item => Math.hypot(item.left + spanOf(item) / 2 - width / 2, item.y - height * 0.4);
        if (tiles.length) first = tiles.reduce((a, b) => distance(a) < distance(b) ? a : b);
      }
      robot.x = width * 0.6;
      robot.y = 0;
      robot.lastScroll = scrollY;
      const initialJob = chooseJob(floors);
      if (initialJob) first = initialJob.bank;
      if (first) {
        robot.floor = first.element;
        robot.offset = initialJob?.offset ?? landingOffset(first, spanOf(first) - 135);
        changePose('arrival');
      } else {
        startJets();
      }
    }

    const delta = scrollY - robot.lastScroll;
    robot.lastScroll = scrollY;
    const speed = clamp(delta / Math.max(dt, 0.001), -3600, 3600);
    robot.scrollSpeed += (speed - robot.scrollSpeed) * (1 - Math.exp(-dt * 16));
    const fast = Math.abs(delta) > 28 || Math.abs(robot.scrollSpeed) > 680;
    // Hysteresis prevents repeated take-offs as the trackpad coasts to a stop.
    const cruising = robot.mode === 'jets' && Math.abs(robot.scrollSpeed) > 250;
    robot.glide = fast || cruising ? 0.12 : Math.max(0, robot.glide - dt);
    const bank = floors.find(item => item.element === robot.floor);
    const manual = ['held', 'throw', 'drop'].includes(robot.mode);
    const grounded = !manual && !['arrival', 'jump', 'jets', 'tumble'].includes(robot.mode);
    const cleaningBanner = banner && robot.clearing?.element === banner.element;
    if ((fast && !cleaningBanner && !manual && robot.mode !== 'tumble') || (grounded && (!bank || robot.offset > spanOf(bank) - 18 ||
        Math.hypot(bank.left + robot.offset - robot.x, bank.y - robot.y) > 28))) {
      startJets();
    }
    if (robot.hit && (!grounded || robot.mode === 'jets')) {
      robot.direction = robot.hit;
      robot.hit = 0;
      robot.flight = null;
      robot.vy = 45;
      changePose('tumble');
    }
    robot.elapsed += dt;
    if (!manual) robot.activeTime += dt;
    robot.slipDelay -= dt;
    robot.dodgeCooldown = Math.max(0, robot.dodgeCooldown - dt);
    let pose;
    if (robot.mode === 'held') {
      pose = holdRobot(dt);
    } else if (robot.mode === 'drop') {
      pose = dropRobot(floors);
    } else if (robot.mode === 'throw') {
      pose = throwRobot(floors, dt);
    } else if (robot.mode === 'tumble') {
      pose = tumble(floors, dt);
    } else if (robot.mode === 'arrival') {
      pose = arrive(bank);
    } else if (robot.mode === 'jets') {
      pose = jetRide(floors, dt);
    } else if (robot.mode === 'jump') {
      pose = fly(floors, dt);
    } else {
      robot.x = bank.left + robot.offset;
      robot.y = bank.y;
      if (robot.hit) beginSlip(robot.hit);
      pose = robot.mode === 'greet' ? greet() : patrol(bank, floors, dt);
    }
    robot.x = clamp(robot.x, robotSize / 2, width - robotSize / 2);
    robot.y = clamp(robot.y, robot.mode === 'arrival' ? 0 : robotSize * 0.7, height - 12);
    const prone = pose === 25 || pose === 34 || pose === 35;
    grip.style.transform = 'translate(' + Math.round(robot.x - 21) + 'px,' +
      Math.round(robot.y - (prone ? 45 : 58)) + 'px)' + (prone ? ' scale(1.45,0.6)' : '');
    drawExhaust(pose, dt);
    drawPose(pose);
  }

  function drawPose(pose, x = robot.x, y = robot.y, direction = robot.direction, zoom = 1, tilt = 0) {
    const sheet = sheets[Math.floor(pose / 4)];
    const cell = sheet.naturalWidth / 2;
    const row = Math.floor(pose % 4 / 2);
    const size = pose >= 52 ? buildSize : pose >= 36 && pose < 48 ? 78 : robotSize;
    const scale = size / 627;
    ctx.save();
    ctx.globalAlpha = 1;
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(zoom, zoom);
    if (drag) {
      ctx.translate(-drag.dx, -drag.dy);
      ctx.rotate(drag.angle + 0.085 * Math.sin(robot.elapsed * 6));
      ctx.translate(drag.dx, drag.dy);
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

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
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
      if (pointer) {
        const dx = f.x - pointer.x;
        const dy = f.y - pointer.y;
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
    updateRobot(surfaces, dt);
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
    frame = requestAnimationFrame(tick);
  }

  function sync() {
    cancelAnimationFrame(frame);
    if (document.hidden) {
      clearPointer();
      return;
    }
    document.body.append(settled, canvas, grip);
    resize();
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }

  // Test the segment through the torso so a fast swipe works even between frames.
  // Track both edges across events, excluding the shovel, scarf and empty margins.
  let swipe = null;
  function checkSwipe(from, to) {
    if (drag || ['throw', 'drop', 'crash', 'slip', 'tumble'].includes(robot.mode) || robot.x === null || robot.hit || !from ||
        from.id !== to.id || to.time - from.time > 400) {
      swipe = null;
      return;
    }
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    if (!dx || Math.abs(dy) > Math.abs(dx)) {
      if (Math.abs(dy) > 3) swipe = null;
      return;
    }
    const dir = Math.sign(dx);
    const edge = robotSize * 0.07;
    const start = dir * (from.x - robot.x);
    const end = dir * (to.x - robot.x);
    const onBody = x => {
      const y = from.y + dy * (x - start) / (end - start);
      return y >= robot.y - robotSize * 0.55 && y <= robot.y - robotSize * 0.07;
    };
    if (start <= -edge && end >= -edge && onBody(-edge)) {
      swipe = { dir, x: from.x, time: to.time };
    }
    if (!swipe) return;
    if (dir !== swipe.dir || to.time - swipe.time > 400 || !onBody(Math.min(edge, end))) {
      swipe = null;
      return;
    }
    if (end >= edge && dir * (to.x - swipe.x) >= 2 * edge) {
      robot.hit = dir;
      swipe = null;
    }
  }

  function pointerSample(event) {
    return { x: event.clientX, y: event.clientY, time: event.timeStamp, id: event.pointerId };
  }
  grip.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0 || drag) return;
    event.preventDefault();
    grip.setPointerCapture(event.pointerId);
    grip.style.cursor = 'grabbing';
    drag = {
      ...pointerSample(event), dx: robot.x - event.clientX, dy: robot.y - event.clientY,
      angle: 0, spin: 0, vx: 0, vy: 0,
    };
    robot.hit = 0;
    robot.flight = null;
    robot.greeted = true;
    changePose('held');
  });
  grip.addEventListener('click', event => event.stopPropagation());
  function trackDrag(next) {
    // Smooth only the last part of the gesture, independent of pointer event rate.
    const ms = Math.max(4, next.time - drag.time);
    const blend = 1 - Math.exp(-ms / 36);
    drag.vx += ((next.x - drag.x) * 1000 / ms - drag.vx) * blend;
    drag.vy += ((next.y - drag.y) * 1000 / ms - drag.vy) * blend;
    Object.assign(drag, next);
  }
  function releaseRobot(event) {
    if (!drag || (event && event.pointerId !== drag.id)) return;
    // A quick drag can start and end between animation frames.
    if (event) trackDrag(pointerSample(event));
    robot.x = clamp(drag.x + drag.dx, robotSize / 2, width - robotSize / 2);
    robot.y = clamp(drag.y + drag.dy, robotSize * 0.7, height - 12);
    const speed = event ? Math.hypot(drag.vx, drag.vy) : 0;
    const force = speed > 300 ? Math.min(0.92, 2500 / speed) : 0;
    robot.vx = drag.vx * force;
    robot.vy = drag.vy * force;
    if (Math.abs(robot.vx) > 60) robot.direction = Math.sign(robot.vx);
    const id = drag.id;
    drag = null;
    grip.style.cursor = 'grab';
    if (grip.hasPointerCapture(id)) grip.releasePointerCapture(id);
    changePose(force ? 'throw' : 'drop');
  }
  grip.addEventListener('lostpointercapture', () => releaseRobot());
  function clearPointer() {
    releaseRobot();
    pointer = null;
    swipe = null;
  }
  window.addEventListener('pointermove', event => {
    if (!event.isPrimary || (drag && drag.id !== event.pointerId)) return;
    const next = pointerSample(event);
    if (drag) trackDrag(next);
    checkSwipe(pointer, next);
    if (pointer) {
      const dt = Math.max(12, event.timeStamp - pointer.time);
      gustX = Math.max(-700, Math.min(700, (event.clientX - pointer.x) * 1000 / dt));
      gustY = Math.max(-700, Math.min(700, (event.clientY - pointer.y) * 1000 / dt));
    }
    pointer = next;
  }, { passive: true, signal });
  window.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    swipe = null;
    pointer = pointerSample(event);
    pulse = 1;
  }, { passive: true, signal });
  document.addEventListener('pointerleave', () => { if (!drag) clearPointer(); }, { signal });
  window.addEventListener('pointercancel', event => {
    if (!drag || drag.id === event.pointerId) clearPointer();
  }, { signal });
  window.addEventListener('blur', clearPointer, { signal });
  window.addEventListener('pointerup', event => {
    releaseRobot(event);
    if (event.pointerType === 'touch') clearPointer();
  }, { signal });
  window.addEventListener('resize', resize, { signal });
  document.addEventListener('visibilitychange', sync, { signal });
  sync();
  return (trigger, onFinish) => {
    cancelAnimationFrame(frame);
    listeners.abort();
    observer.disconnect();
    catalogChanges.disconnect();
    clearPointer();
    grip.remove();
    settled.remove();
    if (!trigger || !canvas.isConnected || document.hidden) {
      canvas.remove();
      return;
    }
    // The farewell uses the final on-screen positions, with no more document observers.
    robot.mode = 'depart';
    const surfaces = lastSurfaces.map(bank => ({ ...bank, fixed: true }));
    return playFarewell({
      ctx, width, height, trigger, onFinish, robot, drawPose, flakes, dust,
      surfaces, drawBank, snowmen, dot, random, summer: sheets[14], shovel: sheets[2], ready,
    });
  };
}
