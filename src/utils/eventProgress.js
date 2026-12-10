export const PROGRESS_MIN = 0;
export const PROGRESS_MAX = 100;

/**
 * Clamp a percentage to the 0–100 range. Non-numeric and NaN values are safe
 * and render as zero progress rather than leaking invalid CSS.
 */
export function clampProgressPercent(value) {
  const numericValue = Number(value);

  // NaN-safe, while +/-Infinity still clamp naturally to the finite bounds.
  if (Number.isNaN(numericValue)) {
    return PROGRESS_MIN;
  }

  return Math.min(PROGRESS_MAX, Math.max(PROGRESS_MIN, numericValue));
}

/**
 * Calculate trash-collected progress for an event.
 *
 * Missing, non-numeric, negative-percentage, and impossible-total inputs are
 * treated as no progress. Valid percentages are clamped to 0–100.
 */
export function calculateProgress(trashCollected, totalTrash) {
  const collected = Number(trashCollected);
  const total = Number(totalTrash);

  if (
    Number.isNaN(collected) ||
    !Number.isFinite(total) ||
    total <= 0
  ) {
    return PROGRESS_MIN;
  }

  return clampProgressPercent((collected / total) * 100);
}

export function safeNumber(value, fallback = 0) {
  const numericValue = Number(value);
  return Number.isFinite(numericValue) ? numericValue : fallback;
}

export function formatEventNumber(value, fallback = 0) {
  return safeNumber(value, fallback);
}
