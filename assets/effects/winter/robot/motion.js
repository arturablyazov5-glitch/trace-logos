import { clamp, random, spanOf, landingOffset, robotSize } from '../geometry.js';

export function createMotion({ robot, input, snow, changePose, chooseJob, canIdle, startScene }) {
  const { scatter, catalog } = snow;
  function hopDuration(distance) {
    return catalog ? clamp(0.14 + distance / 680, 0.24, 1.05) : clamp(distance / 460, 0.43, 0.78);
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
    robot.direction = robot.x < snow.width / 2 ? 1 : -1;
    robot.vx = 0;
    robot.vy = -215;
    changePose('jets');
  }

  // Keep the take-off point and velocity through changes of scroll direction.
  // Look for a landing only once the page has slowed down.
  function jetRide(floors, dt) {
    const t = robot.elapsed;
    const speed = clamp(robot.scrollSpeed / 1800, -1, 1);
    const reach = Math.min(snow.width * 0.26, 220);
    const targetX = clamp(robot.jetOrigin + robot.direction * reach *
      (0.73 + 0.27 * Math.sin(t * 3.2)), 46, snow.width - 46);
    const targetY = snow.height * (0.5 + 0.13 * speed) + 10 * Math.sin(t * 4);
    // Damped pursuit, with a brief upward impulse before accelerating forward.
    const blend = 1 - Math.exp(-dt * 9);
    robot.vx += (clamp((targetX - robot.x) * 5, -420, 420) - robot.vx) * blend;
    robot.vy += (clamp((targetY - robot.y) * 5, -440, 440) - robot.vy) * blend;
    robot.x += robot.vx * dt;
    robot.y += robot.vy * dt;
    if (t > 0.23 && !robot.glide && floors.length) {
      let best;
      let bestScore = Infinity;
      const lead = clamp(robot.scrollSpeed * 0.7, -snow.height * 0.26, snow.height * 0.26);
      const landingY = clamp(robot.y + 68 + lead, snow.height * 0.33, snow.height * 0.75);
      const safe = floors.filter(bank => {
        const predictedY = bank.fixed ? bank.y : bank.y - robot.scrollSpeed * 0.4;
        return predictedY >= Math.min(130, snow.height * 0.4) && predictedY <= snow.height - 55;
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
    const lean = clamp((input.drag.x + input.drag.dx - robot.x) * 0.035, -0.65, 0.65);
    input.drag.spin += (lean * 38 - input.drag.angle * 65 - input.drag.spin * 7) * dt;
    input.drag.angle += input.drag.spin * dt;
    robot.x = input.drag.x + input.drag.dx;
    robot.y = input.drag.y + input.drag.dy;
    return [28, 29, 30, 31, 28, 31, 30, 29][Math.floor(robot.elapsed * 7) % 8];
  }

  const gravity = 1900;

  // A flick is ballistic until a ledge or viewport edge intercepts it.
  function throwRobot(floors, dt) {
    const inset = robotSize / 2;
    const wall = robot.vx > 0 ? snow.width - inset : inset;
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
    robot.y = clamp(y, ceiling, snow.height - 12);
    if (wallTime > dt && robot.y === y) return robot.vy < 160 ? 32 : 33;

    if (wallTime <= dt) robot.vx *= -0.56;
    if (y < ceiling) robot.vy *= -0.45;
    if (y >= snow.height - 12) robot.vy = -Math.abs(robot.vy) * 0.55;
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
    if (robot.y > snow.height - 90) {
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

  return { hopDuration, takeOff, startJets, jetRide, arrive, greet, fly, beginSlip, holdRobot, throwRobot, dropRobot, tumble, scatterImpact, slip, recover };
}
