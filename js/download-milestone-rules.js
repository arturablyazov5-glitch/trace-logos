const jubilees = new Set([125000, 250000, 500000, 1000000]);

export function milestoneKind(ordinal) {
  if (!Number.isSafeInteger(ordinal) || ordinal < 1) return null;
  if (ordinal === 123456) return 'sequence';
  if (jubilees.has(ordinal)) return 'jubilee';
  return ordinal % 10000 === 0 ? 'round' : null;
}
