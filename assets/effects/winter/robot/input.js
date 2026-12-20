import { clamp, robotSize } from '../geometry.js';

export function bindWinterInput({ robot, input, snow, signal, changePose }) {
  // Only the robot's body takes pointer events. The rest of the canvas stays click-through.
  const grip = document.createElement('div');
  grip.setAttribute('aria-hidden', 'true');
  grip.style.cssText = 'position:fixed;left:0;top:0;width:42px;height:58px;border-radius:40%;' +
    'transform:translateY(-100%);z-index:111;cursor:grab;touch-action:none;user-select:none;-webkit-touch-callout:none';
  // Test the segment through the torso so a fast swipe works even between frames.
  // Track both edges across events, excluding the shovel, scarf and empty margins.
  let swipe = null;
  function checkSwipe(from, to) {
    if (input.drag || ['throw', 'drop', 'crash', 'slip', 'tumble'].includes(robot.mode) || robot.x === null || robot.hit || !from ||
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
    if (!event.isPrimary || event.button !== 0 || input.drag) return;
    event.preventDefault();
    grip.setPointerCapture(event.pointerId);
    grip.style.cursor = 'grabbing';
    input.drag = {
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
    const ms = Math.max(4, next.time - input.drag.time);
    const blend = 1 - Math.exp(-ms / 36);
    input.drag.vx += ((next.x - input.drag.x) * 1000 / ms - input.drag.vx) * blend;
    input.drag.vy += ((next.y - input.drag.y) * 1000 / ms - input.drag.vy) * blend;
    Object.assign(input.drag, next);
  }
  function releaseRobot(event) {
    if (!input.drag || (event && event.pointerId !== input.drag.id)) return;
    // A quick drag can start and end between animation frames.
    if (event) trackDrag(pointerSample(event));
    robot.x = clamp(input.drag.x + input.drag.dx, robotSize / 2, snow.width - robotSize / 2);
    robot.y = clamp(input.drag.y + input.drag.dy, robotSize * 0.7, snow.height - 12);
    const speed = event ? Math.hypot(input.drag.vx, input.drag.vy) : 0;
    const force = speed > 300 ? Math.min(0.92, 2500 / speed) : 0;
    robot.vx = input.drag.vx * force;
    robot.vy = input.drag.vy * force;
    if (Math.abs(robot.vx) > 60) robot.direction = Math.sign(robot.vx);
    const id = input.drag.id;
    input.drag = null;
    grip.style.cursor = 'grab';
    if (grip.hasPointerCapture(id)) grip.releasePointerCapture(id);
    changePose(force ? 'throw' : 'drop');
  }
  grip.addEventListener('lostpointercapture', () => releaseRobot());
  function clearPointer() {
    releaseRobot();
    input.pointer = null;
    swipe = null;
  }
  window.addEventListener('pointermove', event => {
    if (!event.isPrimary || (input.drag && input.drag.id !== event.pointerId)) return;
    const next = pointerSample(event);
    if (input.drag) trackDrag(next);
    checkSwipe(input.pointer, next);
    if (input.pointer) snow.gust(event, input.pointer);
    input.pointer = next;
  }, { passive: true, signal });
  window.addEventListener('pointerdown', event => {
    if (!event.isPrimary) return;
    swipe = null;
    input.pointer = pointerSample(event);
    snow.pulse();
  }, { passive: true, signal });
  document.addEventListener('pointerleave', () => { if (!input.drag) clearPointer(); }, { signal });
  window.addEventListener('pointercancel', event => {
    if (!input.drag || input.drag.id === event.pointerId) clearPointer();
  }, { signal });
  window.addEventListener('blur', clearPointer, { signal });
  window.addEventListener('pointerup', event => {
    releaseRobot(event);
    if (event.pointerType === 'touch') clearPointer();
  }, { signal });
  return { grip, clearPointer };
}
