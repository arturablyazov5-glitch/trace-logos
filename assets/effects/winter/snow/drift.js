// Only snow above the angle of repose moves. Shallow crests stay in place.
const reposeSlope = 0.8;

export function settleDrift(level, edge, step, depthLimit, phase, dt, allowSlump = true) {
  const slump = 1 - Math.exp(-dt / 0.4);
  const shed = 1 - Math.exp(-dt / 0.9);
  const last = level.length - 1;
  let overflow = 0;

  if (allowSlump) {
    for (let i = 0; i < last; i++) {
      const ledgeDrop = edge[i + 1] - edge[i];
      const drop = ledgeDrop + level[i] - level[i + 1];
      // The rounded edge of an empty ledge should not cause a slide.
      const excess = Math.abs(drop) - Math.max(step * reposeSlope, Math.abs(ledgeDrop));
      if (excess <= 0) continue;
      const from = drop > 0 ? i : i + 1;
      const to = drop > 0 ? i + 1 : i;
      const amount = Math.min(level[from], excess / 2) * slump;
      level[from] -= amount;
      level[to] += amount;
    }
  }

  for (let i = 0; i <= last; i++) {
    const x = (i + 0.5) * step;
    const rim = Math.min(x, (last - i + 0.5) * step);
    const support = Math.min(1, 0.28 + rim / 12);
    // Vary the depth that the ledge can hold so full banks still have peaks and dips.
    const profile = 0.88 + 0.16 * Math.sin(x / 17 + phase) + 0.08 * Math.sin(x / 6 + phase * 2);
    const excess = level[i] - depthLimit * support * profile;
    if (excess <= 0) continue;
    const amount = Math.max(excess * shed, excess - 4);
    level[i] -= amount;
    overflow += amount * step;
  }
  return overflow;
}
