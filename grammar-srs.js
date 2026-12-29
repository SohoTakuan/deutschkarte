import { sanitizeMasteryStreak, toNonNegativeInt } from "./state-utils.js";

export const GRAMMAR_INTERVAL_DAYS = {
  1: 0,
  2: 1,
  3: 3,
  4: 7,
  5: 14
};

export const GRAMMAR_BOX5_INTERVAL_DAYS = [14, 30, 60];
export const GRAMMAR_ROUND_SIZE = 10;
export const GRAMMAR_SLOW_MS = 15000;

export function getStartOfLocalDay(ts = Date.now()) {
  const d = new Date(ts);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

export function getNextReviewTimestamp(days, now = Date.now()) {
  const d = new Date(now);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + Math.max(0, days));
  return d.getTime();
}

export function isGrammarNoteDue(card, now = Date.now()) {
  if (!card || toNonNegativeInt(card.seen) === 0) {
    return false;
  }
  const nextAt = Number(card.nextReviewAt) || 0;
  return nextAt === 0 || nextAt <= now;
}

export function pickNewerGrammarCard(a, b) {
  if (!a) return b;
  if (!b) return a;
  if (b.lastSeenAt !== a.lastSeenAt) {
    return b.lastSeenAt > a.lastSeenAt ? b : a;
  }
  if (b.seen !== a.seen) {
    return b.seen > a.seen ? b : a;
  }
  const aLapses = toNonNegativeInt(a.lapses);
  const bLapses = toNonNegativeInt(b.lapses);
  if (bLapses !== aLapses) {
    return bLapses > aLapses ? b : a;
  }
  if (b.box !== a.box) {
    return b.box < a.box ? b : a;
  }
  return (b.streak || 0) <= (a.streak || 0) ? b : a;
}

function hashNoteId(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

export function selectGrammarVariant(
  noteId,
  variants,
  card,
  {
    missedThisSession = false,
    sessionSeenCodes = null,
    failedCode = "",
    ruleTier = 1
  } = {}
) {
  if (!Array.isArray(variants) || variants.length === 0) {
    return null;
  }
  const box = card?.box || 1;
  const seen = toNonNegativeInt(card?.seen);
  const lapses = toNonNegativeInt(card?.lapses);

  let eligible = variants;
  if (box >= 4) {
    const tier3 = variants.filter((v) => v.tier === 3);
    const tier23 = variants.filter((v) => v.tier >= 2);
    eligible = tier3.length >= 2 ? tier3 : tier23.length > 0 ? tier23 : variants;
  } else if (box === 3) {
    const tier3 = variants.filter((v) => v.tier === 3);
    const tier23 = variants.filter((v) => v.tier >= 2);
    eligible =
      tier3.length > 0
        ? [...tier3, ...variants.filter((v) => v.tier === 2)]
        : tier23.length > 0
          ? tier23
          : variants;
  } else if (
    box === 2 ||
    lapses > 0 ||
    missedThisSession ||
    (seen === 0 && ruleTier === 2)
  ) {
    const tier23 = variants.filter((v) => v.tier >= 2);
    eligible = tier23.length > 0 ? tier23 : variants;
  }

  const ordered = [...eligible].sort((a, b) => a.id.localeCompare(b.id));
  const startIdx = (hashNoteId(String(noteId)) + seen) % ordered.length;
  const lastCode = card?.lastVariantId || "";

  for (let pass = 0; pass < 3; pass += 1) {
    for (let offset = 0; offset < ordered.length; offset += 1) {
      const candidate = ordered[(startIdx + offset) % ordered.length];
      const code = candidate.code || candidate.id;
      if (pass === 0) {
        if (
          code !== lastCode &&
          code !== failedCode &&
          !sessionSeenCodes?.has(code)
        ) {
          return candidate;
        }
      } else if (pass === 1) {
        if (code !== failedCode && !sessionSeenCodes?.has(code)) {
          return candidate;
        }
      } else if (code !== failedCode || ordered.length === 1) {
        return candidate;
      }
    }
  }
  return ordered[0];
}

export function computeLapseEase(lapses = 0) {
  return Math.max(0.55, 1 - Math.min(4, toNonNegativeInt(lapses)) * 0.1);
}

export function computeDueUrgency(card, tier = 1, now = Date.now()) {
  const seen = toNonNegativeInt(card?.seen);
  const correct = Math.min(seen, toNonNegativeInt(card?.correct));
  const accuracy = seen > 0 ? correct / seen : 1;
  const overdueDays = Math.max(0, (now - (Number(card?.nextReviewAt) || now)) / 86400000);
  const tierBoost = tier === 0 ? 0.35 : tier === 1 ? 0.15 : 0;
  return (
    (1 - accuracy) * 3.5 +
    Math.min(toNonNegativeInt(card?.lapses), 6) * 0.55 +
    Math.min(overdueDays, 14) * 0.15 +
    tierBoost
  );
}

export function buildDailyGrammarQueue({
  drillsByNote,
  tierMap = {},
  grammarCards = {},
  roundSize = GRAMMAR_ROUND_SIZE,
  now = Date.now(),
  extraMode = false
}) {
  const noteIds = Object.keys(drillsByNote || {}).filter(
    (id) => Array.isArray(drillsByNote[id]) && drillsByNote[id].length > 0
  );
  if (noteIds.length === 0) {
    return [];
  }

  const dueIds = [];
  const newIds = [];
  const weakOrOldIds = [];

  for (const id of noteIds) {
    const card = grammarCards[id];
    if (!card || toNonNegativeInt(card.seen) === 0) {
      newIds.push(id);
    } else if (isGrammarNoteDue(card, now)) {
      dueIds.push(id);
    } else {
      weakOrOldIds.push(id);
    }
  }

  dueIds.sort((a, b) => {
    const ca = grammarCards[a];
    const cb = grammarCards[b];
    const ua = computeDueUrgency(ca, tierMap[a] ?? 1, now);
    const ub = computeDueUrgency(cb, tierMap[b] ?? 1, now);
    if (Math.abs(ub - ua) > 0.001) return ub - ua;
    const na = ca.nextReviewAt || 0;
    const nb = cb.nextReviewAt || 0;
    if (na !== nb) return na - nb;
    return a.localeCompare(b);
  });

  const tierOrder = new Map(Object.keys(tierMap || {}).map((id, idx) => [id, idx]));

  newIds.sort((a, b) => {
    const ta = tierMap[a] ?? 1;
    const tb = tierMap[b] ?? 1;
    if (ta !== tb) return ta - tb;
    const oa = tierOrder.get(a) ?? Number.MAX_SAFE_INTEGER;
    const ob = tierOrder.get(b) ?? Number.MAX_SAFE_INTEGER;
    if (oa !== ob) return oa - ob;
    return a.localeCompare(b);
  });

  weakOrOldIds.sort((a, b) => {
    const ca = grammarCards[a];
    const cb = grammarCards[b];
    const accA = ca.seen > 0 ? ca.correct / ca.seen : 1;
    const accB = cb.seen > 0 ? cb.correct / cb.seen : 1;
    if (Math.abs(accA - accB) > 0.001) return accA - accB;
    const la = toNonNegativeInt(ca.lapses);
    const lb = toNonNegativeInt(cb.lapses);
    if (la !== lb) return lb - la;
    return (ca.lastSeenAt || 0) - (cb.lastSeenAt || 0);
  });

  const dueCount = dueIds.length;
  const newCap = extraMode
    ? roundSize
    : dueCount < 15
      ? 5
      : dueCount <= 22
        ? 2
        : 0;

  const selected = [];
  const used = new Set();

  const pushId = (id) => {
    if (!used.has(id) && selected.length < roundSize) {
      used.add(id);
      selected.push(id);
    }
  };

  for (const id of dueIds) {
    pushId(id);
    if (selected.length >= roundSize) break;
  }

  let addedNew = 0;
  for (const id of newIds) {
    if (addedNew >= newCap || selected.length >= roundSize) break;
    pushId(id);
    addedNew += 1;
  }

  for (const id of weakOrOldIds) {
    if (selected.length >= roundSize) break;
    pushId(id);
  }

  for (const id of newIds) {
    if (selected.length >= roundSize) break;
    pushId(id);
  }

  return selected;
}

export function recordGrammarReview(
  prevCard,
  {
    isCorrect,
    variantCode = "",
    variantTier = 1,
    ruleTier = 1,
    elapsedMs = 0,
    missedThisSession = false,
    usedHint = false,
    now = Date.now()
  }
) {
  const prev = prevCard
    ? { ...prevCard }
    : {
        box: 1,
        seen: 0,
        correct: 0,
        streak: 0,
        lapses: 0,
        masteryStreak: 0,
        lastSeenAt: 0,
        nextReviewAt: 0,
        lastVariantId: ""
      };

  const seen = toNonNegativeInt(prev.seen) + 1;
  const correct = toNonNegativeInt(prev.correct) + (isCorrect ? 1 : 0);
  const lastVariantId = variantCode || prev.lastVariantId || "";

  if (!isCorrect) {
    const nextBox = prev.box >= 4 ? 2 : 1;
    return {
      card: {
        box: nextBox,
        seen,
        correct,
        streak: 0,
        lapses: Math.min(99, toNonNegativeInt(prev.lapses) + 1),
        masteryStreak: 0,
        lastSeenAt: now,
        nextReviewAt: getNextReviewTimestamp(1, now),
        lastVariantId
      },
      prevBox: prev.box,
      nextBox,
      held: false,
      heldReason: "",
      fastTracked: false
    };
  }

  const sameDayLocked =
    prev.seen > 0 && getStartOfLocalDay(prev.lastSeenAt) >= getStartOfLocalDay(now);
  const slowGate = prev.box >= 4 && elapsedMs > GRAMMAR_SLOW_MS;
  const held = Boolean(missedThisSession || usedHint || sameDayLocked || slowGate);

  let heldReason = "";
  if (missedThisSession) heldReason = "session_miss";
  else if (usedHint) heldReason = "hint";
  else if (sameDayLocked) heldReason = "same_day";
  else if (slowGate) heldReason = "slow";

  let nextBox = prev.box;
  let masteryStreak = prev.box >= 5 ? sanitizeMasteryStreak(prev.masteryStreak, prev.box) : 0;
  let intervalDays = prev.box >= 5
    ? GRAMMAR_BOX5_INTERVAL_DAYS[masteryStreak] ?? 14
    : GRAMMAR_INTERVAL_DAYS[prev.box] ?? 1;
  let fastTracked = false;
  const ease = computeLapseEase(prev.lapses);

  if (!held) {
    if (prev.seen === 0 && ruleTier === 2 && variantTier >= 2) {
      nextBox = 3;
      intervalDays = GRAMMAR_INTERVAL_DAYS[3];
      fastTracked = true;
    } else if (prev.box < 5) {
      nextBox = Math.min(5, prev.box + 1);
      masteryStreak = 0;
      const baseDays = GRAMMAR_INTERVAL_DAYS[nextBox] ?? 14;
      intervalDays = Math.max(1, Math.round(baseDays * ease));
    } else {
      nextBox = 5;
      masteryStreak = Math.min(2, masteryStreak + 1);
      const baseDays = GRAMMAR_BOX5_INTERVAL_DAYS[masteryStreak] ?? 60;
      intervalDays = Math.max(1, Math.round(baseDays * ease));
    }
  }

  const nextReviewAt =
    held && prev.nextReviewAt > now
      ? prev.nextReviewAt
      : getNextReviewTimestamp(held ? Math.max(1, intervalDays) : intervalDays, now);

  return {
    card: {
      box: nextBox,
      seen,
      correct,
      streak: Math.min(10, toNonNegativeInt(prev.streak) + 1),
      lapses: Math.min(99, toNonNegativeInt(prev.lapses)),
      masteryStreak: nextBox >= 5 ? masteryStreak : 0,
      lastSeenAt: now,
      nextReviewAt,
      lastVariantId
    },
    prevBox: prev.box,
    nextBox,
    held,
    heldReason,
    fastTracked
  };
}

export function getWeakestGrammarNotes(grammarCards = {}, notesById = new Map(), limit = 2) {
  const entries = [];
  for (const [noteId, card] of Object.entries(grammarCards)) {
    const seen = toNonNegativeInt(card?.seen);
    const correct = Math.min(seen, toNonNegativeInt(card?.correct));
    if (seen === 0 || correct >= seen) {
      continue;
    }
    const note = notesById instanceof Map ? notesById.get(noteId) : notesById[noteId];
    if (!note) {
      continue;
    }
    entries.push({
      noteId,
      title: note.title,
      seen,
      correct,
      lapses: toNonNegativeInt(card?.lapses),
      accuracy: Math.round((correct / seen) * 100)
    });
  }
  entries.sort((a, b) => {
    if (a.accuracy !== b.accuracy) return a.accuracy - b.accuracy;
    if (a.lapses !== b.lapses) return b.lapses - a.lapses;
    return b.seen - a.seen;
  });
  return entries.slice(0, limit);
}
