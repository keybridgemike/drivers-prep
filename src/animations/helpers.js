// Shared animation helpers — easing functions and utilities

export function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function easeOutBounce(t) {
  const n1 = 7.5625, d1 = 2.75;
  if (t < 1 / d1) return n1 * t * t;
  if (t < 2 / d1) return n1 * (t -= 1.5 / d1) * t + 0.75;
  if (t < 2.5 / d1) return n1 * (t -= 2.25 / d1) * t + 0.9375;
  return n1 * (t -= 2.625 / d1) * t + 0.984375;
}

export function easeOutElastic(t) {
  if (t === 0 || t === 1) return t;
  return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1;
}

export function easeOutBack(t) {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

// Lerp between two values
export function lerp(a, b, t) {
  return a + (b - a) * t;
}

// Clamp a sub-range of progress (e.g., only animate from 0.2 to 0.6 of the frame)
export function subProgress(progress, start, end) {
  if (progress <= start) return 0;
  if (progress >= end) return 1;
  return (progress - start) / (end - start);
}

// Stagger: given an index and total count, return the sub-progress for that item
export function stagger(progress, index, total, overlapPct = 0.3) {
  const itemDuration = 1 / (total * (1 - overlapPct) + overlapPct);
  const start = index * itemDuration * (1 - overlapPct);
  const end = start + itemDuration;
  return subProgress(progress, start, Math.min(end, 1));
}

// Pulse: oscillates 0→1→0 within a progress range
export function pulse(progress, speed = 1) {
  return Math.sin(progress * Math.PI * speed);
}

// Flash: returns 0 or 1 based on time
export function flash(progress, speed = 4) {
  return Math.floor(progress * speed * 2) % 2 === 0 ? 1 : 0;
}
