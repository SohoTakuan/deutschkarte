export const VALID_ROUND_SIZES = ["off", "10", "20"];
export const VALID_SPEECH_ENGINES = ["browser", "gemini"];
export const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
export const DAILY_HISTORY_RETENTION_DAYS = 60;
export const MAX_FUTURE_CLOCK_SKEW_MS = 5 * 60 * 1000;
export const MAX_FUTURE_REVIEW_MS = 400 * 24 * 60 * 60 * 1000;

const FORBIDDEN_OBJECT_KEYS = new Set(["__proto__", "constructor", "prototype"]);

export function toNonNegativeInt(val) {
  const num = Number(val);
  return Number.isFinite(num) && num > 0 ? Math.floor(num) : 0;
}

export function clampTimestamp(val, now = Date.now(), maxSkewMs = MAX_FUTURE_CLOCK_SKEW_MS) {
  const num = toNonNegativeInt(val);
  if (!num) {
    return 0;
  }
  return Math.min(num, now + maxSkewMs);
}

export function clampReviewTimestamp(val, now = Date.now(), maxFutureMs = MAX_FUTURE_REVIEW_MS) {
  const num = toNonNegativeInt(val);
  if (!num) {
    return 0;
  }
  return Math.min(num, now + maxFutureMs);
}

export function sanitizeDebt(val) {
  const num = Number(val);
  return Number.isFinite(num) ? Math.max(-3, Math.min(0, Math.trunc(num))) : 0;
}

export function sanitizeMasteryStreak(val, box) {
  if (box < 4) {
    return 0;
  }
  const num = Number(val);
  return Number.isFinite(num) ? Math.max(0, Math.min(2, Math.floor(num))) : 0;
}

export function getLocalDateKeyOffset(daysAgo = 0) {
  const now = new Date();
  const target = new Date(now.getFullYear(), now.getMonth(), now.getDate() - daysAgo);
  const y = target.getFullYear();
  const m = String(target.getMonth() + 1).padStart(2, "0");
  const d = String(target.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function isAllowedMapKey(key, validIds) {
  if (typeof key !== "string" || !key || FORBIDDEN_OBJECT_KEYS.has(key)) {
    return false;
  }
  if (validIds && typeof validIds.has === "function") {
    return validIds.has(key);
  }
  return true;
}

export function sanitizeDailyHistory(rawHistory) {
  const clean = {};
  if (!rawHistory || typeof rawHistory !== "object" || Array.isArray(rawHistory)) {
    return clean;
  }
  const cutoff = getLocalDateKeyOffset(DAILY_HISTORY_RETENTION_DAYS - 1);
  const today = getLocalDateKeyOffset(0);
  for (const [dateKey, countVal] of Object.entries(rawHistory)) {
    if (!DATE_KEY_PATTERN.test(dateKey) || dateKey < cutoff || dateKey > today) {
      continue;
    }
    const count = toNonNegativeInt(countVal);
    if (count > 0) {
      clean[dateKey] = count;
    }
  }
  return clean;
}

export function sanitizeDailyDue(raw, activeDate = "") {
  const date =
    typeof raw?.date === "string" && DATE_KEY_PATTERN.test(raw.date)
      ? raw.date
      : "";
  if (activeDate && date !== activeDate) {
    return { date: activeDate, answered: 0, correct: 0, mastered: 0 };
  }
  const effectiveDate = activeDate || date;
  const answered = toNonNegativeInt(raw?.answered);
  const correct = Math.min(answered, toNonNegativeInt(raw?.correct));
  const mastered = Math.min(correct, toNonNegativeInt(raw?.mastered));
  return { date: effectiveDate, answered, correct, mastered };
}

export function sanitizeCardEntry(entry, now = Date.now()) {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
    return null;
  }
  const boxNum = Number(entry.box);
  const box = Number.isFinite(boxNum) ? Math.max(1, Math.min(5, Math.floor(boxNum))) : 1;
  const rawMaxBox = Number(entry.maxBox);
  const maxBox = Number.isFinite(rawMaxBox)
    ? Math.max(box, Math.min(5, Math.floor(rawMaxBox)))
    : box;
  const debt = sanitizeDebt(entry.debt);
  const masteryStreak = sanitizeMasteryStreak(entry.masteryStreak, box);
  const seen = toNonNegativeInt(entry.seen);
  const correct = Math.min(seen, toNonNegativeInt(entry.correct));
  const lastSeenAt = clampTimestamp(entry.lastSeenAt, now);
  const nextReviewAt = clampReviewTimestamp(entry.nextReviewAt, now);
  return { box, maxBox, debt, masteryStreak, seen, correct, lastSeenAt, nextReviewAt };
}

export function sanitizeCards(rawCards, validIds) {
  const clean = {};
  if (!rawCards || typeof rawCards !== "object" || Array.isArray(rawCards)) {
    return clean;
  }
  const now = Date.now();
  for (const [id, entry] of Object.entries(rawCards)) {
    if (!isAllowedMapKey(id, validIds)) {
      continue;
    }
    const cleanEntry = sanitizeCardEntry(entry, now);
    if (cleanEntry) {
      clean[id] = cleanEntry;
    }
  }
  return clean;
}

export function sanitizeMistakeEntry(entry, now = Date.now()) {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
    return null;
  }
  return {
    streak: Math.min(10, toNonNegativeInt(entry.streak)),
    misses: Math.max(1, toNonNegativeInt(entry.misses)),
    updatedAt: clampTimestamp(entry.updatedAt, now)
  };
}

export function sanitizeMistakes(rawMistakes, validIds) {
  const clean = {};
  if (!rawMistakes || typeof rawMistakes !== "object" || Array.isArray(rawMistakes)) {
    return clean;
  }
  const now = Date.now();
  for (const [id, entry] of Object.entries(rawMistakes)) {
    if (!isAllowedMapKey(id, validIds)) {
      continue;
    }
    const cleanEntry = sanitizeMistakeEntry(entry, now);
    if (cleanEntry) {
      clean[id] = cleanEntry;
    }
  }
  return clean;
}

export function sanitizeTimestampMap(rawMap, validIds) {
  const clean = {};
  if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) {
    return clean;
  }
  const now = Date.now();
  for (const [id, ts] of Object.entries(rawMap)) {
    if (!isAllowedMapKey(id, validIds)) {
      continue;
    }
    const num = clampTimestamp(ts, now);
    if (num > 0) {
      clean[id] = num;
    }
  }
  return clean;
}

export function sanitizeConjMistakes(rawMap, validVerbIds) {
  const clean = {};
  if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) {
    return clean;
  }
  for (const [id, count] of Object.entries(rawMap)) {
    if (!isAllowedMapKey(id, validVerbIds)) {
      continue;
    }
    const num = toNonNegativeInt(count);
    if (num > 0) {
      clean[id] = num;
    }
  }
  return clean;
}
