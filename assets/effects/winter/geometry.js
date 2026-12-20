export const random = (min, max) => min + Math.random() * (max - min);
export const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
export const spanOf = bank => bank.step * bank.level.length;
export const landingOffset = (bank, offset) => spanOf(bank) < 84
    ? spanOf(bank) / 2 : clamp(offset, 30, spanOf(bank) - 30);
export const robotSize = 86;
export const buildSize = 94;
