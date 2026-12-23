import { mountWinterToggle } from './toggle.js';
import { playFarewell } from './robot/farewell.js';
import { random } from './geometry.js';
import { createSnow } from './snow/snow.js';
import { createRenderer } from './robot/renderer.js';
import { createRobotState, createRobot } from './robot/behavior.js';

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
  let frame, lastTime;
  const input = { pointer: null, drag: null };
  const robot = createRobotState();
  const renderer = createRenderer(ctx, dot, robot, input, signal);
  const { sheets, ready, drawPose } = renderer;
  const snow = createSnow({ canvas, ctx, dot, robot, input, snowman: sheets[13] });
  const { resize, settled } = snow;
  const { grip, clearPointer, updateRobot } = createRobot({ robot, input, snow, renderer, signal });

  function dot(x, y, radius, alpha) {
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function tick(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    const surfaces = snow.update(now, dt);
    updateRobot(surfaces, dt);
    snow.drawDust(dt);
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

  window.addEventListener('resize', resize, { signal });
  document.addEventListener('visibilitychange', sync, { signal });
  sync();
  return (trigger, onFinish) => {
    cancelAnimationFrame(frame);
    listeners.abort();
    snow.dispose();
    clearPointer();
    grip.remove();
    if (!trigger || !canvas.isConnected || document.hidden) {
      canvas.remove();
      return;
    }
    // The farewell uses the final on-screen positions, with no more document observers.
    robot.mode = 'depart';
    return playFarewell({
      ...snow.snapshot(), ctx, width: snow.width, height: snow.height, trigger, onFinish,
      robot, drawPose, dot, random, summer: renderer.loadSheet(14), shovel: renderer.loadSheet(2), ready,
    });
  };
}
