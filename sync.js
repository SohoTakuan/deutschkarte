import {
  clampTimestamp,
  GRAMMAR_HISTORY_RETENTION_DAYS,
  sanitizeCardEntry,
  sanitizeConjMistakes,
  sanitizeDailyDue,
  sanitizeDailyGrammar,
  sanitizeDailyHistory,
  sanitizeDebt,
  sanitizeGrammarCardEntry,
  sanitizeGrammarCards,
  sanitizeMasteryStreak,
  sanitizeMistakeEntry,
  sanitizeTimestampMap,
  toNonNegativeInt,
  VALID_ROUND_SIZES,
  VALID_SPEECH_ENGINES
} from "./state-utils.js";
import { pickNewerGrammarCard } from "./grammar-srs.js";

export { sanitizeDailyHistory };

export const SYNC_STORAGE_KEY = "deutschkarte_gist_sync_v1";
export const GIST_FILENAME = "deutschkarte-sync.json";
export const GIST_DESCRIPTION = "DeutschKarte ilerleme senkronizasyonu";
const GIST_API_BASE = "https://api.github.com/gists";
const GIST_RAW_ORIGIN = "https://gist.githubusercontent.com";
const SYNC_TIMEOUT_MS = 20000;
const MAX_GIST_BYTES = 1024 * 1024;
const GITHUB_TOKEN_PATTERN = /^(ghp_[A-Za-z0-9_]{20,250}|github_pat_[A-Za-z0-9_]{20,250})$/;
const GEMINI_KEY_PREFIX_PATTERN = /^(?:AIza|AQ\.)/i;

function mergeDailyHistory(localHist, remoteHist, retentionDays) {
  const merged = sanitizeDailyHistory(localHist, retentionDays);
  for (const [dateKey, count] of Object.entries(
    sanitizeDailyHistory(remoteHist, retentionDays)
  )) {
    if (count > (merged[dateKey] || 0)) {
      merged[dateKey] = count;
    }
  }
  return merged;
}

export function mergeDailyGrammar(
  localRaw,
  remoteRaw,
  activeDate,
  preferRemote = false
) {
  const localG = sanitizeDailyGrammar(localRaw, activeDate);
  const remoteG = sanitizeDailyGrammar(remoteRaw, activeDate);
  const answered = Math.max(localG.answered, remoteG.answered);
  const correct = Math.min(answered, Math.max(localG.correct, remoteG.correct));
  const prevAccuracy = preferRemote
    ? remoteG.prevAccuracy !== null
      ? remoteG.prevAccuracy
      : localG.prevAccuracy
    : localG.prevAccuracy !== null
      ? localG.prevAccuracy
      : remoteG.prevAccuracy;
  return { date: activeDate, answered, correct, prevAccuracy };
}

function mergeDailyDue(localRaw, remoteRaw, activeDate) {
  const localDue = sanitizeDailyDue(localRaw, activeDate);
  const remoteDue = sanitizeDailyDue(remoteRaw, activeDate);
  const answered = Math.max(localDue.answered, remoteDue.answered);
  const correct = Math.min(answered, Math.max(localDue.correct, remoteDue.correct));
  const mastered = Math.min(correct, Math.max(localDue.mastered, remoteDue.mastered));
  return { date: activeDate, answered, correct, mastered };
}

export function isValidTokenFormat(token) {
  if (typeof token !== "string") {
    return false;
  }
  const trimmed = token.trim();
  if (!trimmed || GEMINI_KEY_PREFIX_PATTERN.test(trimmed)) {
    return false;
  }
  return GITHUB_TOKEN_PATTERN.test(trimmed);
}

export function isValidGistId(gistId) {
  return typeof gistId === "string" && /^[a-fA-F0-9]{8,64}$/.test(gistId.trim());
}

function parseSyncConfigRaw(raw, fallbackSessionOnly) {
  if (!raw) {
    return null;
  }
  const parsed = JSON.parse(raw);
  const rawToken = typeof parsed?.token === "string" ? parsed.token.trim() : "";
  const rawGistId = typeof parsed?.gistId === "string" ? parsed.gistId.trim() : "";
  return {
    token: isValidTokenFormat(rawToken) ? rawToken : "",
    gistId: isValidGistId(rawGistId) ? rawGistId : "",
    lastSyncAt: toNonNegativeInt(parsed?.lastSyncAt),
    sessionOnly:
      typeof parsed?.sessionOnly === "boolean" ? parsed.sessionOnly : fallbackSessionOnly
  };
}

export function loadSyncConfig() {
  try {
    if (typeof sessionStorage !== "undefined") {
      const sessionCfg = parseSyncConfigRaw(sessionStorage.getItem(SYNC_STORAGE_KEY), true);
      if (sessionCfg) {
        return sessionCfg;
      }
    }
    if (typeof localStorage !== "undefined") {
      const localCfg = parseSyncConfigRaw(localStorage.getItem(SYNC_STORAGE_KEY), false);
      if (localCfg) {
        return localCfg;
      }
    }
    return { token: "", gistId: "", lastSyncAt: 0, sessionOnly: true };
  } catch {
    return { token: "", gistId: "", lastSyncAt: 0, sessionOnly: true };
  }
}

export function saveSyncConfig(config) {
  const rawToken = String(config?.token || "").trim();
  const rawGistId = String(config?.gistId || "").trim();
  const sessionOnly = Boolean(config?.sessionOnly);
  const payload = {
    token: isValidTokenFormat(rawToken) ? rawToken : "",
    gistId: isValidGistId(rawGistId) ? rawGistId : "",
    lastSyncAt: toNonNegativeInt(config?.lastSyncAt),
    sessionOnly
  };
  try {
    const serialized = JSON.stringify(payload);
    if (sessionOnly) {
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(SYNC_STORAGE_KEY, serialized);
      }
      if (typeof localStorage !== "undefined") {
        localStorage.removeItem(SYNC_STORAGE_KEY);
      }
    } else {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(SYNC_STORAGE_KEY, serialized);
      }
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.removeItem(SYNC_STORAGE_KEY);
      }
    }
  } catch {
    // Ignore storage quota errors
  }
  return payload;
}

export function clearSyncConfig() {
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(SYNC_STORAGE_KEY);
    }
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.removeItem(SYNC_STORAGE_KEY);
    }
  } catch {
    // Ignore storage removal errors
  }
}

function pickNewerCard(a, b) {
  if (!a) return b;
  if (!b) return a;
  let winner;
  if (b.lastSeenAt !== a.lastSeenAt) {
    winner = b.lastSeenAt > a.lastSeenAt ? b : a;
  } else if (b.seen !== a.seen) {
    winner = b.seen > a.seen ? b : a;
  } else if (b.box !== a.box) {
    winner = b.box > a.box ? b : a;
  } else {
    winner = (b.debt ?? 0) <= (a.debt ?? 0) ? b : a;
  }
  const maxBox = Math.max(
    a.maxBox || a.box || 1,
    b.maxBox || b.box || 1,
    winner.box || 1
  );
  let masteryStreak = 0;
  if ((winner.box || 1) >= 4) {
    if (
      a.lastSeenAt === b.lastSeenAt &&
      a.seen === b.seen &&
      a.box === b.box
    ) {
      masteryStreak = Math.max(a.masteryStreak || 0, b.masteryStreak || 0);
    } else {
      masteryStreak = sanitizeMasteryStreak(winner.masteryStreak, winner.box);
    }
  }
  return { ...winner, maxBox, masteryStreak };
}

function pickSharedSnapshot(state) {
  return {
    resetAt: clampTimestamp(state.resetAt),
    roundSize: VALID_ROUND_SIZES.includes(state.settings?.roundSize)
      ? state.settings.roundSize
      : "off",
    speechEngine: VALID_SPEECH_ENGINES.includes(state.settings?.speechEngine)
      ? state.settings.speechEngine
      : "browser",
    autoSpeak: Boolean(state.settings?.autoSpeak),
    keepAiOpen: Boolean(state.settings?.keepAiOpen),
    progress: state.progress,
    daily: {
      date: state.daily?.date || "",
      count: toNonNegativeInt(state.daily?.count),
      newCount: toNonNegativeInt(state.daily?.newCount),
      streakDays: toNonNegativeInt(state.daily?.streakDays),
      lastCompletedDate: state.daily?.lastCompletedDate || null
    },
    dailyDue: sanitizeDailyDue(state.dailyDue, state.daily?.date || ""),
    dailyHistory: sanitizeDailyHistory(state.dailyHistory),
    dailyGrammar: sanitizeDailyGrammar(state.dailyGrammar, state.daily?.date || ""),
    dailyGrammarHistory: sanitizeDailyHistory(
      state.dailyGrammarHistory,
      GRAMMAR_HISTORY_RETENTION_DAYS
    ),
    cards: state.cards || {},
    grammarCards: state.grammarCards || {},
    mistakes: state.mistakes || {},
    mistakeClearedAt: state.mistakeClearedAt || {},
    conjMistakes: state.conjMistakes || {},
    hiddenWords: state.hiddenWords || {},
    hiddenRestoredAt: state.hiddenRestoredAt || {},
    starredNotes: state.starredNotes || {},
    starredNotesRemovedAt: state.starredNotesRemovedAt || {}
  };
}

function stableStringify(value) {
  if (value === null || typeof value !== "object") {
    return JSON.stringify(value);
  }
  if (Array.isArray(value)) {
    return `[${value.map((v) => stableStringify(v)).join(",")}]`;
  }
  const keys = Object.keys(value).sort();
  return `{${keys
    .map((k) => `${JSON.stringify(k)}:${stableStringify(value[k])}`)
    .join(",")}}`;
}

function mergeHiddenState(
  localHidden,
  localRestored,
  remoteHidden,
  remoteRestored,
  validWordIds
) {
  const mergedRestoredAt = sanitizeTimestampMap(localRestored, validWordIds);
  for (const [id, num] of Object.entries(
    sanitizeTimestampMap(remoteRestored, validWordIds)
  )) {
    if (num > (mergedRestoredAt[id] || 0)) {
      mergedRestoredAt[id] = num;
    }
  }

  const candidateHidden = sanitizeTimestampMap(localHidden, validWordIds);
  for (const [id, num] of Object.entries(
    sanitizeTimestampMap(remoteHidden, validWordIds)
  )) {
    if (num > (candidateHidden[id] || 0)) {
      candidateHidden[id] = num;
    }
  }

  const mergedHiddenWords = {};
  for (const [id, num] of Object.entries(candidateHidden)) {
    if (num > (mergedRestoredAt[id] || 0)) {
      mergedHiddenWords[id] = num;
    }
  }

  return { mergedHiddenWords, mergedRestoredAt };
}

export function mergeStates(
  localState,
  remoteState,
  validWordIds,
  normalizeDailyFn,
  validNoteIds = null,
  validVerbIds = null
) {
  const normalizeDaily =
    typeof normalizeDailyFn === "function"
      ? normalizeDailyFn
      : (d) => ({
          date: typeof d?.date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d.date) ? d.date : "",
          count: toNonNegativeInt(d?.count),
          streakDays: toNonNegativeInt(d?.streakDays),
          lastCompletedDate:
            typeof d?.lastCompletedDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d.lastCompletedDate)
              ? d.lastCompletedDate
              : null
        });

  if (!remoteState || typeof remoteState !== "object") {
    return {
      mergedState: localState,
      localChanged: false,
      remoteNeedsPush: true
    };
  }

  const now = Date.now();
  const localUpdatedAt = clampTimestamp(localState.updatedAt, now);
  const remoteUpdatedAt = clampTimestamp(remoteState.updatedAt, now);
  const localResetAt = clampTimestamp(localState.resetAt, now);
  const remoteResetAt = clampTimestamp(remoteState.resetAt, now);
  const safeRemoteRoundSize = VALID_ROUND_SIZES.includes(remoteState.settings?.roundSize)
    ? remoteState.settings.roundSize
    : null;
  const safeRemoteSpeechEngine = VALID_SPEECH_ENGINES.includes(
    remoteState.settings?.speechEngine
  )
    ? remoteState.settings.speechEngine
    : null;

  // Explicit reset dominance: if one side reset more recently than the other side's last edit
  if (remoteResetAt > localUpdatedAt && remoteResetAt >= localResetAt) {
    const {
      mergedHiddenWords: adoptedHiddenWords,
      mergedRestoredAt: adoptedHiddenRestoredAt
    } = mergeHiddenState(
      remoteState.hiddenWords,
      remoteState.hiddenRestoredAt,
      null,
      null,
      validWordIds
    );
    const {
      mergedHiddenWords: adoptedStarredNotes,
      mergedRestoredAt: adoptedStarredNotesRemovedAt
    } = mergeHiddenState(
      remoteState.starredNotes,
      remoteState.starredNotesRemovedAt,
      null,
      null,
      validNoteIds
    );
    const adoptedTotalAnswered = toNonNegativeInt(remoteState.progress?.totalAnswered);
    const adoptedDaily = normalizeDaily(remoteState.daily);
    const adopted = {
      settings: {
        ...localState.settings,
        roundSize: safeRemoteRoundSize ?? localState.settings.roundSize ?? "off",
        speechEngine:
          safeRemoteSpeechEngine ?? localState.settings.speechEngine ?? "browser",
        autoSpeak:
          typeof remoteState.settings?.autoSpeak === "boolean"
            ? remoteState.settings.autoSpeak
            : localState.settings.autoSpeak,
        keepAiOpen:
          typeof remoteState.settings?.keepAiOpen === "boolean"
            ? remoteState.settings.keepAiOpen
            : Boolean(localState.settings.keepAiOpen)
      },
      progress: {
        totalAnswered: adoptedTotalAnswered,
        totalCorrect: Math.min(
          adoptedTotalAnswered,
          toNonNegativeInt(remoteState.progress?.totalCorrect)
        ),
        bestStreak: toNonNegativeInt(remoteState.progress?.bestStreak)
      },
      daily: adoptedDaily,
      dailyDue: sanitizeDailyDue(remoteState.dailyDue, adoptedDaily.date),
      dailyHistory: sanitizeDailyHistory(remoteState.dailyHistory),
      dailyGrammar: sanitizeDailyGrammar(remoteState.dailyGrammar, adoptedDaily.date),
      dailyGrammarHistory: sanitizeDailyHistory(
        remoteState.dailyGrammarHistory,
        GRAMMAR_HISTORY_RETENTION_DAYS
      ),
      cards: {},
      grammarCards: sanitizeGrammarCards(remoteState.grammarCards, validNoteIds),
      mistakes: {},
      mistakeClearedAt: {},
      conjMistakes: sanitizeConjMistakes(remoteState.conjMistakes, validVerbIds),
      hiddenWords: adoptedHiddenWords,
      hiddenRestoredAt: adoptedHiddenRestoredAt,
      starredNotes: adoptedStarredNotes,
      starredNotesRemovedAt: adoptedStarredNotesRemovedAt,
      updatedAt: remoteUpdatedAt,
      resetAt: remoteResetAt
    };

    for (const [id, entry] of Object.entries(remoteState.cards || {})) {
      if (validWordIds.has(id)) {
        const clean = sanitizeCardEntry(entry, now);
        if (clean) adopted.cards[id] = clean;
      }
    }
    adopted.mistakeClearedAt = sanitizeTimestampMap(remoteState.mistakeClearedAt, validWordIds);
    for (const [id, entry] of Object.entries(remoteState.mistakes || {})) {
      if (validWordIds.has(id)) {
        const clean = sanitizeMistakeEntry(entry, now);
        if (clean && clean.updatedAt > (adopted.mistakeClearedAt[id] || 0)) {
          adopted.mistakes[id] = clean;
        }
      }
    }

    const localChanged =
      stableStringify(pickSharedSnapshot(adopted)) !==
      stableStringify(pickSharedSnapshot(localState));
    return { mergedState: adopted, localChanged, remoteNeedsPush: false };
  }

  if (localResetAt > remoteUpdatedAt && localResetAt > remoteResetAt) {
    return {
      mergedState: localState,
      localChanged: false,
      remoteNeedsPush: true
    };
  }

  // Merge cards per wordId (newest lastSeenAt wins)
  const mergedCards = {};
  const allCardIds = new Set([
    ...Object.keys(localState.cards || {}),
    ...Object.keys(remoteState.cards || {})
  ]);
  for (const id of allCardIds) {
    if (!validWordIds.has(id)) continue;
    const localCard = sanitizeCardEntry(localState.cards?.[id], now);
    const remoteCard = sanitizeCardEntry(remoteState.cards?.[id], now);
    const winner = pickNewerCard(localCard, remoteCard);
    if (winner) {
      mergedCards[id] = winner;
    }
  }

  const mergedGrammarCards = {};
  const allGrammarIds = new Set([
    ...Object.keys(localState.grammarCards || {}),
    ...Object.keys(remoteState.grammarCards || {})
  ]);
  for (const id of allGrammarIds) {
    if (validNoteIds && typeof validNoteIds.has === "function" && !validNoteIds.has(id)) {
      continue;
    }
    const localGCard = sanitizeGrammarCardEntry(localState.grammarCards?.[id], now);
    const remoteGCard = sanitizeGrammarCardEntry(remoteState.grammarCards?.[id], now);
    const winner = pickNewerGrammarCard(localGCard, remoteGCard);
    if (winner) {
      mergedGrammarCards[id] = winner;
    }
  }

  // Merge mistake tombstones + active mistakes
  const localCleared = sanitizeTimestampMap(localState.mistakeClearedAt, validWordIds);
  const remoteCleared = sanitizeTimestampMap(remoteState.mistakeClearedAt, validWordIds);
  const mergedClearedAt = { ...localCleared };
  for (const [id, ts] of Object.entries(remoteCleared)) {
    if (ts > (mergedClearedAt[id] || 0)) {
      mergedClearedAt[id] = ts;
    }
  }

  const mergedMistakes = {};
  const allMistakeIds = new Set([
    ...Object.keys(localState.mistakes || {}),
    ...Object.keys(remoteState.mistakes || {})
  ]);
  for (const id of allMistakeIds) {
    if (!validWordIds.has(id)) continue;
    const localM = sanitizeMistakeEntry(localState.mistakes?.[id], now);
    const remoteM = sanitizeMistakeEntry(remoteState.mistakes?.[id], now);
    let chosen = null;
    if (localM && remoteM) {
      chosen = remoteM.updatedAt > localM.updatedAt ? remoteM : localM;
    } else {
      chosen = localM || remoteM;
    }
    if (chosen && chosen.updatedAt > (mergedClearedAt[id] || 0)) {
      mergedMistakes[id] = chosen;
    }
  }

  const mergedConjMistakes = sanitizeConjMistakes(localState.conjMistakes, validVerbIds);
  for (const [id, cnt] of Object.entries(
    sanitizeConjMistakes(remoteState.conjMistakes, validVerbIds)
  )) {
    if (cnt > (mergedConjMistakes[id] || 0)) {
      mergedConjMistakes[id] = cnt;
    }
  }

  // Merge daily progress
  const localDaily = normalizeDaily(localState.daily);
  const remoteDaily = normalizeDaily(remoteState.daily);
  let latestCompleted = localDaily.lastCompletedDate;
  if (
    remoteDaily.lastCompletedDate &&
    (!latestCompleted || remoteDaily.lastCompletedDate > latestCompleted)
  ) {
    latestCompleted = remoteDaily.lastCompletedDate;
  }
  const mergedDaily = {
    date: localDaily.date,
    count: Math.max(localDaily.count, remoteDaily.count),
    newCount: Math.max(
      toNonNegativeInt(localDaily.newCount),
      toNonNegativeInt(remoteDaily.newCount)
    ),
    streakDays: Math.max(localDaily.streakDays, remoteDaily.streakDays),
    lastCompletedDate: latestCompleted || null
  };

  // Merge cumulative progress
  const localAnswered = toNonNegativeInt(localState.progress?.totalAnswered);
  const remoteAnswered = toNonNegativeInt(remoteState.progress?.totalAnswered);
  const localCorrect = toNonNegativeInt(localState.progress?.totalCorrect);
  const remoteCorrect = toNonNegativeInt(remoteState.progress?.totalCorrect);

  const mergedAnswered = Math.max(localAnswered, remoteAnswered);
  const mergedCorrect = Math.min(mergedAnswered, Math.max(localCorrect, remoteCorrect));

  const mergedBestStreak = Math.max(
    toNonNegativeInt(localState.progress?.bestStreak),
    toNonNegativeInt(remoteState.progress?.bestStreak)
  );

  // Preserve current device's active study UI mode/lesson, sync preferences from newer edit
  const preferRemotePrefs = remoteUpdatedAt > localUpdatedAt;
  const mergedSettings = {
    ...localState.settings,
    roundSize: preferRemotePrefs
      ? safeRemoteRoundSize ?? localState.settings.roundSize ?? "off"
      : localState.settings.roundSize ?? "off",
    speechEngine: preferRemotePrefs
      ? safeRemoteSpeechEngine ?? localState.settings.speechEngine ?? "browser"
      : localState.settings.speechEngine ?? "browser",
    autoSpeak:
      preferRemotePrefs && typeof remoteState.settings?.autoSpeak === "boolean"
        ? remoteState.settings.autoSpeak
        : localState.settings.autoSpeak,
    keepAiOpen:
      preferRemotePrefs && typeof remoteState.settings?.keepAiOpen === "boolean"
        ? remoteState.settings.keepAiOpen
        : Boolean(localState.settings.keepAiOpen)
  };

  const { mergedHiddenWords, mergedRestoredAt } = mergeHiddenState(
    localState.hiddenWords,
    localState.hiddenRestoredAt,
    remoteState.hiddenWords,
    remoteState.hiddenRestoredAt,
    validWordIds
  );
  const {
    mergedHiddenWords: mergedStarredNotes,
    mergedRestoredAt: mergedStarredNotesRemovedAt
  } = mergeHiddenState(
    localState.starredNotes,
    localState.starredNotesRemovedAt,
    remoteState.starredNotes,
    remoteState.starredNotesRemovedAt,
    validNoteIds
  );

  const mergedDailyDue = mergeDailyDue(
    localState.dailyDue,
    remoteState.dailyDue,
    mergedDaily.date
  );
  const mergedDailyHistory = mergeDailyHistory(
    localState.dailyHistory,
    remoteState.dailyHistory
  );
  if (mergedDaily.date && mergedDaily.count > 0) {
    mergedDailyHistory[mergedDaily.date] = Math.max(
      mergedDailyHistory[mergedDaily.date] || 0,
      mergedDaily.count
    );
  }
  const mergedDailyGrammar = mergeDailyGrammar(
    localState.dailyGrammar,
    remoteState.dailyGrammar,
    mergedDaily.date,
    preferRemotePrefs
  );
  const mergedDailyGrammarHistory = mergeDailyHistory(
    localState.dailyGrammarHistory,
    remoteState.dailyGrammarHistory,
    GRAMMAR_HISTORY_RETENTION_DAYS
  );
  if (mergedDaily.date && mergedDailyGrammar.answered > 0) {
    mergedDailyGrammarHistory[mergedDaily.date] = Math.max(
      mergedDailyGrammarHistory[mergedDaily.date] || 0,
      mergedDailyGrammar.answered
    );
  }

  const mergedState = {
    settings: mergedSettings,
    progress: {
      totalAnswered: mergedAnswered,
      totalCorrect: mergedCorrect,
      bestStreak: mergedBestStreak
    },
    daily: mergedDaily,
    dailyDue: mergedDailyDue,
    dailyHistory: mergedDailyHistory,
    dailyGrammar: mergedDailyGrammar,
    dailyGrammarHistory: mergedDailyGrammarHistory,
    cards: mergedCards,
    grammarCards: mergedGrammarCards,
    mistakes: mergedMistakes,
    mistakeClearedAt: mergedClearedAt,
    conjMistakes: mergedConjMistakes,
    hiddenWords: mergedHiddenWords,
    hiddenRestoredAt: mergedRestoredAt,
    starredNotes: mergedStarredNotes,
    starredNotesRemovedAt: mergedStarredNotesRemovedAt,
    updatedAt: Math.max(localUpdatedAt, remoteUpdatedAt),
    resetAt: Math.max(localResetAt, remoteResetAt)
  };

  const remoteCleanCards = {};
  for (const [id, rawCard] of Object.entries(remoteState.cards || {})) {
    if (!validWordIds.has(id)) continue;
    const cleanCard = sanitizeCardEntry(rawCard, now);
    if (cleanCard) remoteCleanCards[id] = cleanCard;
  }
  const remoteCleanMistakes = {};
  for (const [id, rawMistake] of Object.entries(remoteState.mistakes || {})) {
    if (!validWordIds.has(id)) continue;
    const cleanM = sanitizeMistakeEntry(rawMistake, now);
    if (cleanM && cleanM.updatedAt > (remoteCleared[id] || 0)) {
      remoteCleanMistakes[id] = cleanM;
    }
  }
  const remoteHidden = {};
  const remoteRestoredAt = sanitizeTimestampMap(remoteState.hiddenRestoredAt, validWordIds);
  for (const [id, ts] of Object.entries(sanitizeTimestampMap(remoteState.hiddenWords, validWordIds))) {
    if (ts > (remoteRestoredAt[id] || 0)) remoteHidden[id] = ts;
  }
  const remoteStarred = {};
  const remoteStarredRemovedAt = sanitizeTimestampMap(
    remoteState.starredNotesRemovedAt,
    validNoteIds
  );
  for (const [id, ts] of Object.entries(sanitizeTimestampMap(remoteState.starredNotes, validNoteIds))) {
    if (ts > (remoteStarredRemovedAt[id] || 0)) remoteStarred[id] = ts;
  }

  const mergedSnap = stableStringify(pickSharedSnapshot(mergedState));
  const localSnap = stableStringify(pickSharedSnapshot(localState));
  const remoteSnap = stableStringify(
    pickSharedSnapshot({
      ...remoteState,
      settings: {
        roundSize: safeRemoteRoundSize ?? "off",
        speechEngine: safeRemoteSpeechEngine ?? "browser",
        autoSpeak: Boolean(remoteState.settings?.autoSpeak),
        keepAiOpen: Boolean(remoteState.settings?.keepAiOpen)
      },
      progress: {
        totalAnswered: remoteAnswered,
        totalCorrect: Math.min(remoteAnswered, remoteCorrect),
        bestStreak: toNonNegativeInt(remoteState.progress?.bestStreak)
      },
      daily: remoteDaily,
      dailyDue: sanitizeDailyDue(remoteState.dailyDue, remoteDaily.date),
      dailyHistory: sanitizeDailyHistory(remoteState.dailyHistory),
      dailyGrammar: sanitizeDailyGrammar(remoteState.dailyGrammar, remoteDaily.date),
      dailyGrammarHistory: sanitizeDailyHistory(
        remoteState.dailyGrammarHistory,
        GRAMMAR_HISTORY_RETENTION_DAYS
      ),
      cards: remoteCleanCards,
      grammarCards: sanitizeGrammarCards(remoteState.grammarCards, validNoteIds),
      mistakes: remoteCleanMistakes,
      mistakeClearedAt: remoteCleared,
      conjMistakes: sanitizeConjMistakes(remoteState.conjMistakes, validVerbIds),
      hiddenWords: remoteHidden,
      hiddenRestoredAt: remoteRestoredAt,
      starredNotes: remoteStarred,
      starredNotesRemovedAt: remoteStarredRemovedAt
    })
  );

  return {
    mergedState,
    localChanged: mergedSnap !== localSnap,
    remoteNeedsPush: mergedSnap !== remoteSnap
  };
}

export class SyncHttpError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = "SyncHttpError";
    this.status = status;
  }
}

async function githubGistRequest(url, token, options = {}) {
  const controller = new AbortController();
  const timerId = setTimeout(() => controller.abort(), SYNC_TIMEOUT_MS);
  let response;
  try {
    response = await fetch(url, {
      ...options,
      credentials: "omit",
      cache: "no-store",
      referrerPolicy: "no-referrer",
      signal: controller.signal,
      headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "X-GitHub-Api-Version": "2022-11-28",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
        ...(options.headers || {})
      }
    });
  } catch (err) {
    if (err?.name === "AbortError") {
      throw new SyncHttpError("GitHub senkronizasyon isteği zaman aşımına uğradı.", 0);
    }
    throw new SyncHttpError(
      "İnternet bağlantısı yok. Çevrimiçi olunca ilerlemeniz otomatik eşitlenecek.",
      0
    );
  } finally {
    clearTimeout(timerId);
  }

  if (response.status === 401) {
    throw new SyncHttpError("GitHub token geçersiz veya süresi dolmuş.", 401);
  }
  if (response.status === 403) {
    throw new SyncHttpError(
      "Token'ın 'gist' izni eksik veya istek sınırı doldu. Classic token oluştururken 'gist' kutucuğunu işaretleyin.",
      403
    );
  }
  if (response.status === 404) {
    throw new SyncHttpError("Gist bulunamadı.", 404);
  }
  if (!response.ok) {
    throw new SyncHttpError(
      `GitHub senkronizasyon hatası (HTTP ${response.status}).`,
      response.status
    );
  }

  return response.json();
}

export async function findExistingSyncGist(token) {
  const gists = await githubGistRequest(`${GIST_API_BASE}?per_page=100`, token, {
    method: "GET"
  });
  if (!Array.isArray(gists)) {
    return null;
  }
  return (
    gists.find(
      (gist) =>
        gist?.public === false && gist?.files && gist.files[GIST_FILENAME]
    ) || null
  );
}

export async function fetchSyncGistContent(token, gistId) {
  if (!isValidGistId(gistId)) {
    throw new SyncHttpError("Gist bulunamadı.", 404);
  }
  const gist = await githubGistRequest(`${GIST_API_BASE}/${encodeURIComponent(gistId)}`, token, {
    method: "GET"
  });
  if (gist?.public !== false) {
    throw new SyncHttpError(
      "Güvenlik nedeniyle yalnızca gizli (Secret) Gist üzerinden senkronizasyon yapılır.",
      0
    );
  }
  const file = gist?.files?.[GIST_FILENAME];
  if (!file) {
    return null;
  }

  let rawText = file.content;
  if ((file.truncated || typeof rawText !== "string") && file.raw_url) {
    let rawOrigin = "";
    try {
      rawOrigin = new URL(file.raw_url).origin;
    } catch {
      rawOrigin = "";
    }
    if (rawOrigin !== GIST_RAW_ORIGIN) {
      throw new SyncHttpError("Güvenilmeyen Gist içerik kaynağı reddedildi.", 0);
    }
    const rawController = new AbortController();
    const rawTimer = setTimeout(() => rawController.abort(), SYNC_TIMEOUT_MS);
    let rawResp;
    try {
      rawResp = await fetch(file.raw_url, {
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        redirect: "error",
        signal: rawController.signal
      });
    } catch {
      throw new SyncHttpError("Gist içeriği indirilemedi veya zaman aşımına uğradı.", 0);
    } finally {
      clearTimeout(rawTimer);
    }
    if (!rawResp.ok) {
      throw new SyncHttpError("Gist içeriği indirilemedi.", rawResp.status);
    }
    const contentLengthHeader = Number(rawResp.headers?.get?.("content-length"));
    if (Number.isFinite(contentLengthHeader) && contentLengthHeader > MAX_GIST_BYTES) {
      throw new SyncHttpError(
        "Gist yedek boyutu 1 MB sınırını aşıyor; uzak verinin korunması için eşitleme durduruldu.",
        0
      );
    }
    if (rawResp.body && typeof rawResp.body.getReader === "function") {
      const reader = rawResp.body.getReader();
      const chunks = [];
      let totalBytes = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          totalBytes += value.byteLength;
          if (totalBytes > MAX_GIST_BYTES) {
            await reader.cancel().catch(() => {});
            throw new SyncHttpError(
              "Gist yedek boyutu 1 MB sınırını aşıyor; uzak verinin korunması için eşitleme durduruldu.",
              0
            );
          }
          chunks.push(value);
        }
      }
      const combined = new Uint8Array(totalBytes);
      let offset = 0;
      for (const chunk of chunks) {
        combined.set(chunk, offset);
        offset += chunk.byteLength;
      }
      rawText = new TextDecoder().decode(combined);
    } else {
      rawText = await rawResp.text();
    }
  }

  if (!rawText) {
    return null;
  }
  const byteLength =
    typeof TextEncoder !== "undefined"
      ? new TextEncoder().encode(rawText).length
      : rawText.length;
  if (byteLength > MAX_GIST_BYTES) {
    throw new SyncHttpError(
      "Gist yedek boyutu 1 MB sınırını aşıyor; uzak verinin korunması için eşitleme durduruldu.",
      0
    );
  }
  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== "object" || parsed.app !== "DeutschKarte") {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function buildRemotePayload(state) {
  return {
    app: "DeutschKarte",
    syncVersion: 1,
    syncedAt: new Date().toISOString(),
    updatedAt: clampTimestamp(state.updatedAt),
    resetAt: clampTimestamp(state.resetAt),
    settings: {
      roundSize: VALID_ROUND_SIZES.includes(state.settings?.roundSize)
        ? state.settings.roundSize
        : "off",
      speechEngine: VALID_SPEECH_ENGINES.includes(state.settings?.speechEngine)
        ? state.settings.speechEngine
        : "browser",
      autoSpeak: Boolean(state.settings.autoSpeak),
      keepAiOpen: Boolean(state.settings.keepAiOpen)
    },
    progress: state.progress,
    daily: state.daily,
    dailyDue: sanitizeDailyDue(state.dailyDue, state.daily?.date || ""),
    dailyHistory: sanitizeDailyHistory(state.dailyHistory),
    dailyGrammar: sanitizeDailyGrammar(state.dailyGrammar, state.daily?.date || ""),
    dailyGrammarHistory: sanitizeDailyHistory(
      state.dailyGrammarHistory,
      GRAMMAR_HISTORY_RETENTION_DAYS
    ),
    cards: state.cards,
    grammarCards: state.grammarCards || {},
    mistakes: state.mistakes,
    mistakeClearedAt: state.mistakeClearedAt || {},
    conjMistakes: state.conjMistakes || {},
    hiddenWords: state.hiddenWords || {},
    hiddenRestoredAt: state.hiddenRestoredAt || {},
    starredNotes: state.starredNotes || {},
    starredNotesRemovedAt: state.starredNotesRemovedAt || {}
  };
}

export function buildBoundedRemotePayloadText(state) {
  const payload = buildRemotePayload(state);
  const contentText = JSON.stringify(payload);
  const byteLength =
    typeof TextEncoder !== "undefined"
      ? new TextEncoder().encode(contentText).length
      : contentText.length;
  if (byteLength > MAX_GIST_BYTES) {
    throw new SyncHttpError(
      "Yedek verisi 1 MB GitHub Gist sınırını aşıyor; gönderim durduruldu.",
      413
    );
  }
  return contentText;
}

export async function createSyncGist(token, state) {
  const contentText = buildBoundedRemotePayloadText(state);
  const created = await githubGistRequest(GIST_API_BASE, token, {
    method: "POST",
    body: JSON.stringify({
      description: GIST_DESCRIPTION,
      public: false,
      files: {
        [GIST_FILENAME]: {
          content: contentText
        }
      }
    })
  });
  return created.id;
}

export async function updateSyncGist(token, gistId, state) {
  if (!isValidGistId(gistId)) {
    throw new SyncHttpError("Gist kimliği geçersiz.", 404);
  }
  const contentText = buildBoundedRemotePayloadText(state);
  await githubGistRequest(`${GIST_API_BASE}/${encodeURIComponent(gistId)}`, token, {
    method: "PATCH",
    body: JSON.stringify({
      description: GIST_DESCRIPTION,
      files: {
        [GIST_FILENAME]: {
          content: contentText
        }
      }
    })
  });
}

export async function syncWithGitHubGist({
  token,
  gistId,
  localState,
  validWordIds,
  validNoteIds = null,
  validVerbIds = null,
  normalizeDailyFn
}) {
  const cleanToken = String(token || "").trim();
  if (!isValidTokenFormat(cleanToken)) {
    const isGeminiLike = GEMINI_KEY_PREFIX_PATTERN.test(cleanToken);
    throw new SyncHttpError(
      isGeminiLike
        ? "Bu bir Google Gemini anahtarı gibi görünüyor; buraya GitHub Personal Access Token (ghp_... / github_pat_...) girin."
        : "Lütfen geçerli bir GitHub Personal Access Token (ghp_... veya github_pat_...) girin.",
      0
    );
  }

  let activeGistId = String(gistId || "").trim();
  let remoteState = null;
  let foundExisting = false;

  if (activeGistId) {
    try {
      remoteState = await fetchSyncGistContent(cleanToken, activeGistId);
      foundExisting = true;
    } catch (err) {
      if (err instanceof SyncHttpError && err.status === 404) {
        activeGistId = "";
      } else {
        throw err;
      }
    }
  }

  if (!activeGistId) {
    const existing = await findExistingSyncGist(cleanToken);
    if (existing?.id) {
      activeGistId = existing.id;
      remoteState = await fetchSyncGistContent(cleanToken, activeGistId);
      foundExisting = true;
    }
  }

  if (!foundExisting) {
    const newGistId = await createSyncGist(cleanToken, localState);
    return {
      gistId: newGistId,
      mergedState: localState,
      localChanged: false,
      action: "created"
    };
  }

  const { mergedState, localChanged, remoteNeedsPush } = mergeStates(
    localState,
    remoteState,
    validWordIds,
    normalizeDailyFn,
    validNoteIds,
    validVerbIds
  );

  if (remoteNeedsPush || !remoteState) {
    await updateSyncGist(cleanToken, activeGistId, mergedState);
  }

  return {
    gistId: activeGistId,
    mergedState,
    localChanged,
    action: "synced"
  };
}
