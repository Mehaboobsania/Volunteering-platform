/**
 * Return the next numeric id without colliding with any id already in use.
 *
 * The original app used `prev.length + 1`, which reuses ids after gaps. This
 * scans existing numeric ids, starts above the largest one, and still checks
 * every value (including string ids) before returning it.
 */
export function nextEventId(existingEvents = []) {
  const events = Array.isArray(existingEvents) ? existingEvents : [];
  const usedIds = new Set();

  let highestNumericId = 0;

  for (const event of events) {
    if (!event || event.id === undefined || event.id === null) {
      continue;
    }

    usedIds.add(event.id);
    usedIds.add(String(event.id));

    const numericId = Number(event.id);
    if (Number.isInteger(numericId) && numericId > highestNumericId) {
      highestNumericId = numericId;
    }
  }

  let candidate = highestNumericId + 1;

  while (usedIds.has(candidate) || usedIds.has(String(candidate))) {
    candidate += 1;
  }

  return candidate;
}

// Descriptive alias for callers/tests that prefer this name.
export const getNextEventId = nextEventId;
