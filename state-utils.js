export const VALID_ROUND_SIZES = ["off", "10", "20"];
export const VALID_SPEECH_ENGINES = ["browser", "gemini"];
export const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
export const DAILY_HISTORY_RETENTION_DAYS = 60;
export const GRAMMAR_HISTORY_RETENTION_DAYS = 365;
export const MAX_FUTURE_CLOCK_SKEW_MS = 5 * 60 * 1000;
export const MAX_FUTURE_REVIEW_MS = 400 * 24 * 60 * 60 * 1000;

const VARIANT_CODE_PATTERN = /^[a-z0-9_-]{1,16}$/i;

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

export function sanitizeDailyHistory(
  rawHistory,
  retentionDays = DAILY_HISTORY_RETENTION_DAYS
) {
  const clean = {};
  if (!rawHistory || typeof rawHistory !== "object" || Array.isArray(rawHistory)) {
    return clean;
  }
  const safeDays = Math.max(1, toNonNegativeInt(retentionDays) || DAILY_HISTORY_RETENTION_DAYS);
  const cutoff = getLocalDateKeyOffset(safeDays - 1);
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

export function sanitizeDailyGrammar(raw, activeDate = "") {
  const date =
    typeof raw?.date === "string" && DATE_KEY_PATTERN.test(raw.date)
      ? raw.date
      : "";
  const rawPrev = Number(raw?.prevAccuracy);
  const prevAccuracy =
    raw?.prevAccuracy !== null &&
    raw?.prevAccuracy !== undefined &&
    Number.isFinite(rawPrev) &&
    rawPrev >= 0 &&
    rawPrev <= 100
      ? Math.round(rawPrev)
      : null;

  if (activeDate && date !== activeDate) {
    return { date: activeDate, answered: 0, correct: 0, prevAccuracy };
  }
  const effectiveDate = activeDate || date;
  const answered = toNonNegativeInt(raw?.answered);
  const correct = Math.min(answered, toNonNegativeInt(raw?.correct));
  return { date: effectiveDate, answered, correct, prevAccuracy };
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

export function sanitizeGrammarCardEntry(entry, now = Date.now()) {
  if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
    return null;
  }
  const boxNum = Number(entry.box);
  const box = Number.isFinite(boxNum) ? Math.max(1, Math.min(5, Math.floor(boxNum))) : 1;
  const seen = toNonNegativeInt(entry.seen);
  const correct = Math.min(seen, toNonNegativeInt(entry.correct));
  const streak = Math.min(10, toNonNegativeInt(entry.streak));
  const lapses = Math.min(99, toNonNegativeInt(entry.lapses));
  const masteryStreak =
    box >= 5 ? sanitizeMasteryStreak(entry.masteryStreak, box) : 0;
  const lastSeenAt = clampTimestamp(entry.lastSeenAt, now);
  const nextReviewAt = clampReviewTimestamp(entry.nextReviewAt, now);
  const rawVar =
    typeof entry.lastVariantId === "string" ? entry.lastVariantId.trim() : "";
  const lastVariantId = VARIANT_CODE_PATTERN.test(rawVar) ? rawVar : "";
  return {
    box,
    seen,
    correct,
    streak,
    lapses,
    masteryStreak,
    lastSeenAt,
    nextReviewAt,
    lastVariantId
  };
}

export function sanitizeGrammarCards(rawCards, validNoteIds) {
  const clean = {};
  if (!rawCards || typeof rawCards !== "object" || Array.isArray(rawCards)) {
    return clean;
  }
  const now = Date.now();
  for (const [id, entry] of Object.entries(rawCards)) {
    if (!isAllowedMapKey(id, validNoteIds)) {
      continue;
    }
    const cleanEntry = sanitizeGrammarCardEntry(entry, now);
    if (cleanEntry) {
      clean[id] = cleanEntry;
    }
  }
  return clean;
}

function shiftDateKey(dateKey, deltaDays) {
  if (!DATE_KEY_PATTERN.test(dateKey)) {
    return getLocalDateKeyOffset(-deltaDays);
  }
  const [y, m, d] = dateKey.split("-").map(Number);
  const target = new Date(y, m - 1, d + deltaDays);
  const yy = target.getFullYear();
  const mm = String(target.getMonth() + 1).padStart(2, "0");
  const dd = String(target.getDate()).padStart(2, "0");
  return `${yy}-${mm}-${dd}`;
}

export function computeStreakFromHistory(
  history,
  todayKey = getLocalDateKeyOffset(0),
  minCount = 1,
  maxLookbackDays = GRAMMAR_HISTORY_RETENTION_DAYS
) {
  if (!history || typeof history !== "object") {
    return 0;
  }
  const safeMin = Math.max(1, toNonNegativeInt(minCount) || 1);
  const todayCount = toNonNegativeInt(history[todayKey]);
  let startOffset = todayCount >= safeMin ? 0 : -1;
  let streak = 0;
  for (let i = 0; i < maxLookbackDays; i += 1) {
    const key = shiftDateKey(todayKey, startOffset - i);
    if (toNonNegativeInt(history[key]) >= safeMin) {
      streak += 1;
    } else {
      break;
    }
  }
  return streak;
}

export function computeFullDayStats(
  dailyHistory,
  dailyGrammarHistory,
  vocabTodayDone,
  todayKey = getLocalDateKeyOffset(0),
  grammarMin = 10
) {
  const safeMin = Math.max(1, toNonNegativeInt(grammarMin) || 10);
  const isFullOnOffset = (offset) => {
    const key = shiftDateKey(todayKey, -offset);
    const grammarCount = toNonNegativeInt(dailyGrammarHistory?.[key]);
    if (grammarCount < safeMin) {
      return false;
    }
    if (offset === 0) {
      return Boolean(vocabTodayDone);
    }
    return toNonNegativeInt(dailyHistory?.[key]) > 0;
  };

  let fullDays28 = 0;
  for (let offset = 0; offset < 28; offset += 1) {
    if (isFullOnOffset(offset)) {
      fullDays28 += 1;
    }
  }

  let fullDayStreak = 0;
  const startOffset = isFullOnOffset(0) ? 0 : 1;
  for (let offset = startOffset; offset < GRAMMAR_HISTORY_RETENTION_DAYS; offset += 1) {
    if (isFullOnOffset(offset)) {
      fullDayStreak += 1;
    } else {
      break;
    }
  }

  return { fullDays28, fullDayStreak };
}
