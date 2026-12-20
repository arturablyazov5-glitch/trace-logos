import { clamp, random, spanOf, landingOffset, robotSize } from '../geometry.js';
import { refillMs, visibleDepth } from '../snow/snow.js';
import { createMotion } from './motion.js';
import { bindWinterInput } from './input.js';

export function createRobotState() {
  return {
    floor: null, previous: null, offset: 0, direction: 1, elapsed: 0,
    job: null, clearing: null, searchDelay: 0,
    lastScroll: scrollY, glide: 0, scrollSpeed: 0, jetOrigin: 0, vx: 0, vy: 0,
    x: null, y: null, mode: 'walk', flight: null, dodgeCooldown: 0, greeted: false,
    slipDelay: random(5, 9), slideStart: 0, hit: 0,
    scoops: 0, activeTime: 0,
    nextBreak: 0, nextWarm: 9, nextDrift: 12, nextSnowman: 24,
  };
}

export function createRobot({ robot, input, snow, renderer, signal }) {
  const { catalog, visible, scatter, snowmen, revisitAfter } = snow;
  const { drawPose, drawExhaust, ready, sheets } = renderer;
  const baseSheets = sheets.slice(0, 9);
  const bladeReach = Math.round(robotSize * 0.4);
  const scoopRadius = 24;
  const clearMs = 2000;
  const recentLedges = [];

  function changePose(mode) {
    robot.mode = mode;
    robot.elapsed = 0;
    if (mode === 'jets' || mode === 'tumble' || mode === 'held') robot.clearing = null;
    if (mode === 'jets' || mode === 'slip' || mode === 'tumble' || mode === 'rest' || mode === 'held') {
      robot.job = null;
      robot.searchDelay = 0;
    }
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
    for (let i = 0; i < Math.min(24, Math.ceil(load)); i++) {
      const particle = scatter(blade, y - 28, robot.direction * random(45, 115));
      if (!particle) break;
      particle.vy = random(-105, -42);
    }
  }

  const { grip, clearPointer } = bindWinterInput({ robot, input, snow, signal, changePose });
  const { hopDuration, takeOff, startJets, jetRide, arrive, greet, fly, beginSlip, holdRobot, throwRobot, dropRobot, tumble, scatterImpact, slip, recover } =
    createMotion({ robot, input, snow, changePose, chooseJob, canIdle, startScene });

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
      const offset = robot.offset + robot.direction * renderer.snowmanOffset;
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
    if (!robot.clearing && !narrow && input.pointer && !robot.dodgeCooldown && performance.now() - input.pointer.time > 350 &&
        Math.hypot(input.pointer.x - robot.x, input.pointer.y - robot.y + 23) < 48) {
      const away = input.pointer.x < robot.x ? 1 : -1;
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
  function updateRobot(surfaces, dt) {
    if (!baseSheets.every(ready)) return;
    const top = Math.min(150, snow.height * 0.42);
    const bottom = snow.height - Math.min(105, snow.height * 0.22);
    // The bottom margin protects against working behind the fixed MCP banner.
    // Its own top edge is a usable ledge, even inside that margin.
    const banner = surfaces.find(bank => bank.element.matches('.mcp-beta'));
    const floors = surfaces.filter(bank => {
      const right = bank.left + spanOf(bank);
      if (spanOf(bank) < 44 || bank.y < top || bank.left < 0 || right > snow.width + 1) return false;
      if (bank === banner) return bank.y <= snow.height - 12;
      if (banner && bank.y >= banner.y && right > banner.left && bank.left < banner.left + spanOf(banner)) return false;
      return bank.y <= bottom;
    });
    if (robot.x === null) {
      // The visibility observer may run after cached sprite sheets have decoded.
      if (!visible.size) return;
      let first = floors.find(item => item.element.matches('.search-field')) || floors.find(canIdle);
      if (catalog) {
        const tiles = floors.filter(item => item.element.matches('.icon-wrap'));
        const distance = item => Math.hypot(item.left + spanOf(item) / 2 - snow.width / 2, item.y - snow.height * 0.4);
        if (tiles.length) first = tiles.reduce((a, b) => distance(a) < distance(b) ? a : b);
      }
      robot.x = snow.width * 0.6;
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
    robot.x = clamp(robot.x, robotSize / 2, snow.width - robotSize / 2);
    robot.y = clamp(robot.y, robot.mode === 'arrival' ? 0 : robotSize * 0.7, snow.height - 12);
    const prone = pose === 25 || pose === 34 || pose === 35;
    grip.style.transform = 'translate(' + Math.round(robot.x - 21) + 'px,' +
      Math.round(robot.y - (prone ? 45 : 58)) + 'px)' + (prone ? ' scale(1.45,0.6)' : '');
    drawExhaust(pose, dt);
    drawPose(pose);
  }

  return { grip, clearPointer, updateRobot };
}
