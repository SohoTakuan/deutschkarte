import {
  ALL_WORDS,
  getLessonList,
  getLessonSummary,
  getLevelSummary,
  getWordsForLesson
} from "./data/index.js";
import {
  CONJUGATION_VERBS,
  GRAMMAR_NOTE_CATEGORIES,
  GRAMMAR_NOTES,
  PRONOUN_SLOTS
} from "./data/grammar.js";
import {
  clearSyncConfig,
  loadSyncConfig,
  saveSyncConfig,
  SyncHttpError,
  syncWithGitHubGist
} from "./sync.js";
import {
  clampTimestamp,
  computeStreakFromHistory,
  DATE_KEY_PATTERN,
  getLocalDateKeyOffset,
  GRAMMAR_HISTORY_RETENTION_DAYS,
  sanitizeCards,
  sanitizeConjMistakes,
  sanitizeDailyDue,
  sanitizeDailyGrammar,
  sanitizeDailyHistory,
  sanitizeDebt,
  sanitizeGrammarCards,
  sanitizeMasteryStreak,
  sanitizeMistakes,
  sanitizeTimestampMap,
  toNonNegativeInt,
  VALID_ROUND_SIZES,
  VALID_SPEECH_ENGINES
} from "./state-utils.js";
import { createGrammarRoundController } from "./grammar-round.js";
import { GRAMMAR_ROUND_SIZE } from "./grammar-srs.js";
import {
  clearTtsAudioCache,
  evaluateUserSentence,
  generateArticleMnemonic,
  getTtsCacheStats,
  getTtsStatusInfo,
  hasConfiguredGeminiKey,
  initAiTutor,
  resetTtsCooldowns,
  synthesizeGermanSpeech
} from "./ai-tutor.js";
import { createTtsEngine, isSpeechSupported } from "./tts-engine.js";
import { createCustomSelect } from "./custom-select.js";
import { rankDictionaryWords } from "./dict-search.js";

const STORAGE_KEY = "deutschkarte_state_v1";
const THEME_STORAGE_KEY = "deutschkarte_theme";
const VALID_MODES = ["mixed", "choice", "typing", "articles", "cloze", "due", "mistakes"];
const PRACTICE_MODE_LABELS = {
  mixed: "Karma",
  choice: "Şıklı",
  typing: "Yazmalı",
  articles: "Artikel",
  cloze: "Boşluk"
};
const DICT_TYPE_LABELS = {
  noun: "İsimler",
  phrase: "Kalıp ve Fiiller",
  mistakes: "Zorlandıklarım",
  unlearned: "Kalanlar",
  mastered: "Kalıcı (Kutu 5)",
  hidden: "Gizlenenler"
};
const DICT_ARTICLE_LABELS = {
  der: "der",
  die: "die",
  das: "das",
  "nur Pl.": "nur Pl.",
  "nur Sg.": "nur Sg."
};
const CONJ_GROUP_LABELS = {
  regular: "Düzenli",
  td: "-t / -d (-e- kuralı)",
  irregular: "Düzensiz"
};
const VALID_THEMES = ["light", "dark"];
const SRS_INTERVAL_DAYS = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 21 };
const BOX5_INTERVAL_DAYS = [21, 60, 120];
const DAY_MS = 24 * 60 * 60 * 1000;
const DICT_PAGE_SIZE = 80;
const DAILY_NEW_SOFT_CAP = 20;
const VOCAB_RETRY_DELAY_STEPS = 2;
const VOCAB_SLOW_TYPING_MS = 22000;
const VOCAB_SLOW_NOUN_TYPING_MS = 26000;
const VOCAB_IDLE_IGNORE_MS = 120000;
const TR_SHORT_MONTHS = [
  "Oca",
  "Şub",
  "Mar",
  "Nis",
  "May",
  "Haz",
  "Tem",
  "Ağu",
  "Eyl",
  "Eki",
  "Kas",
  "Ara"
];
const WORD_BY_ID = new Map(ALL_WORDS.map((word) => [word.id, word]));
const WORD_ID_SET = new Set(WORD_BY_ID.keys());
const NOTE_BY_ID = new Map(GRAMMAR_NOTES.map((note) => [note.id, note]));
const NOTE_ID_SET = new Set(NOTE_BY_ID.keys());
const CONJ_PAIR_KEY_SET = new Set(
  CONJUGATION_VERBS.flatMap((v) =>
    PRONOUN_SLOTS.flatMap((s) => [`${v.id}:${s.key}`, `${v.id}:perfekt:${s.key}`])
  )
);
const EXTRA_A1_CONJUGATED_FORMS = [
  "bin", "bist", "ist", "sind", "seid",
  "war", "warst", "waren", "wart",
  "habe", "hast", "hat", "haben", "habt",
  "hatte", "hattest", "hatten", "hattet",
  "kann", "kannst", "können", "könnt",
  "muss", "musst", "müssen", "müsst",
  "will", "willst", "wollen", "wollt",
  "darf", "darfst", "dürfen", "dürft",
  "soll", "sollst", "sollen", "sollt",
  "mag", "magst", "mögen", "mögt",
  "weiß", "weißt", "wissen", "wisst",
  "isst", "esst", "liest", "lest",
  "fährt", "fahrt", "nimmst", "nimmt",
  "gibst", "gibt", "siehst", "sieht",
  "spricht", "hilfst", "hilft",
  "schläft", "wäscht"
];
const VOCAB_SINGLE_WORDS = new Set(EXTRA_A1_CONJUGATED_FORMS);
for (const v of CONJUGATION_VERBS) {
  for (const f of Object.values(v.forms || {})) {
    const clean = String(f || "").trim().toLowerCase();
    if (clean && !clean.includes(" ")) {
      VOCAB_SINGLE_WORDS.add(clean);
    }
  }
  const perfThird = String(v.principalParts || "").split("·")[2] || "";
  const perfMatch = /^(?:hat|ist)\s+([^\s]+)$/i.exec(perfThird.trim());
  if (perfMatch?.[1]) {
    VOCAB_SINGLE_WORDS.add(perfMatch[1].toLowerCase());
  }
}
for (const w of ALL_WORDS) {
  const forms =
    w.category === "noun"
      ? [w.singular, w.plural]
      : [w.de, ...(Array.isArray(w.alt) ? w.alt : w.alt ? [w.alt] : [])];
  for (const raw of forms.flat()) {
    const clean = String(raw || "").replace(/\|/g, "").trim().toLowerCase();
    if (clean && !clean.includes(" ")) {
      VOCAB_SINGLE_WORDS.add(clean);
    }
  }
}
const MAX_IMPORT_BYTES = 1024 * 1024;
let aiTutor = null;
let lessonSelectCtrl = null;
let dictLessonSelectCtrl = null;
let activeDictPopoverTrigger = null;
let exampleChunksCache = null;
let grammarDrillsCache = null;
let grammarRound = null;
const clozeCache = new Map();

async function loadExampleChunks() {
  if (!exampleChunksCache) {
    const mod = await import("./data/example-chunks.js");
    exampleChunksCache = mod.EXAMPLE_CHUNKS;
  }
  return exampleChunksCache;
}

async function loadGrammarDrills() {
  if (!grammarDrillsCache) {
    grammarDrillsCache = await import("./data/grammar-drills.js");
  }
  return grammarDrillsCache;
}

function maybeAutoCloseAi() {
  if (!appState?.settings?.keepAiOpen && aiTutor?.isOpen()) {
    aiTutor.close({ restoreFocus: false });
  }
}

function getLocalDateKey(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getOffsetDateKey(daysAgo = 0) {
  return getLocalDateKeyOffset(daysAgo);
}

function getStartOfLocalDay(timestamp = Date.now()) {
  const d = new Date(timestamp);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
}

function getNextReviewTimestamp(intervalDays, now = Date.now()) {
  if (!intervalDays || intervalDays <= 0) {
    return now;
  }
  const d = new Date(now);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + intervalDays).getTime();
}

function isCardDue(card, now = Date.now()) {
  if (!card || !card.seen) {
    return false;
  }
  return getStartOfLocalDay(card.nextReviewAt) <= getStartOfLocalDay(now);
}

function getYesterdayDateKey() {
  return getOffsetDateKey(1);
}

function normalizeDailyState(rawDaily) {
  const today = getLocalDateKey();
  const yesterday = getYesterdayDateKey();
  if (!rawDaily || typeof rawDaily !== "object") {
    return {
      date: today,
      count: 0,
      newCount: 0,
      streakDays: 0,
      lastCompletedDate: null
    };
  }

  const savedDate =
    typeof rawDaily.date === "string" && DATE_KEY_PATTERN.test(rawDaily.date)
      ? rawDaily.date
      : today;
  const lastCompletedDate =
    typeof rawDaily.lastCompletedDate === "string" &&
    DATE_KEY_PATTERN.test(rawDaily.lastCompletedDate)
      ? rawDaily.lastCompletedDate
      : null;

  const isSameDay = savedDate === today;
  const count = isSameDay ? toNonNegativeInt(rawDaily.count) : 0;
  const newCount = isSameDay ? toNonNegativeInt(rawDaily.newCount) : 0;

  let streakDays = toNonNegativeInt(rawDaily.streakDays);
  if (lastCompletedDate !== today && lastCompletedDate !== yesterday) {
    streakDays = 0;
  }

  return {
    date: today,
    count,
    newCount,
    streakDays,
    lastCompletedDate
  };
}

function normalizeDailyDueState(raw) {
  return sanitizeDailyDue(raw, getLocalDateKey());
}

function normalizeDailyGrammarState(raw) {
  return sanitizeDailyGrammar(raw, getLocalDateKey());
}

function createDefaultState() {
  return {
    settings: {
      mode: "mixed",
      lesson: "all",
      roundSize: "off",
      speechEngine: "browser",
      autoSpeak: false,
      keepAiOpen: false
    },
    progress: {
      totalAnswered: 0,
      totalCorrect: 0,
      bestStreak: 0
    },
    daily: normalizeDailyState(null),
    dailyDue: normalizeDailyDueState(null),
    dailyHistory: {},
    dailyGrammar: normalizeDailyGrammarState(null),
    dailyGrammarHistory: {},
    cards: {},
    grammarCards: {},
    mistakes: {},
    mistakeClearedAt: {},
    conjMistakes: {},
    hiddenWords: {},
    hiddenRestoredAt: {},
    starredNotes: {},
    starredNotesRemovedAt: {},
    updatedAt: 0,
    resetAt: 0
  };
}

function sanitizeHiddenState(rawHidden, rawRestored) {
  const hiddenRestoredAt = sanitizeTimestampMap(rawRestored, WORD_ID_SET);
  const candidateHidden = sanitizeTimestampMap(rawHidden, WORD_ID_SET);
  const hiddenWords = {};
  for (const [id, ts] of Object.entries(candidateHidden)) {
    if (ts > (hiddenRestoredAt[id] || 0)) {
      hiddenWords[id] = ts;
    }
  }
  return { hiddenWords, hiddenRestoredAt };
}

function sanitizeStarredNotesState(rawStarred, rawRemoved) {
  const starredNotesRemovedAt = sanitizeTimestampMap(rawRemoved, NOTE_ID_SET);
  const candidateStarred = sanitizeTimestampMap(rawStarred, NOTE_ID_SET);
  const starredNotes = {};
  for (const [id, ts] of Object.entries(candidateStarred)) {
    if (ts > (starredNotesRemovedAt[id] || 0)) {
      starredNotes[id] = ts;
    }
  }
  return { starredNotes, starredNotesRemovedAt };
}

function getMistakeClearTargetBox(card) {
  const box = card?.box || 1;
  const rawMax = Number(card?.maxBox);
  const maxBox = Number.isFinite(rawMax)
    ? Math.max(box, Math.min(5, Math.floor(rawMax)))
    : box;
  return Math.max(3, maxBox);
}

function isCardBox5Mastered(card) {
  return Boolean(
    card &&
      card.seen > 0 &&
      card.correct > 0 &&
      sanitizeDebt(card.debt) === 0 &&
      card.box >= 5
  );
}

function getBox5IntervalDays(card) {
  const idx = sanitizeMasteryStreak(card?.masteryStreak, card?.box ?? 1);
  return BOX5_INTERVAL_DAYS[idx] ?? BOX5_INTERVAL_DAYS[0];
}

function loadState() {
  const defaults = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return defaults;
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return defaults;
    }

    const mode = VALID_MODES.includes(parsed.settings?.mode)
      ? parsed.settings.mode
      : "mixed";
    const lessons = getLessonList().map((l) => l.title);
    const lesson =
      parsed.settings?.lesson === "all" || lessons.includes(parsed.settings?.lesson)
        ? parsed.settings.lesson
        : "all";
    const roundSize = VALID_ROUND_SIZES.includes(parsed.settings?.roundSize)
      ? parsed.settings.roundSize
      : "off";
    const speechEngine = VALID_SPEECH_ENGINES.includes(
      parsed.settings?.speechEngine
    )
      ? parsed.settings.speechEngine
      : "browser";
    const autoSpeak = Boolean(parsed.settings?.autoSpeak);
    const keepAiOpen = Boolean(parsed.settings?.keepAiOpen);

    const totalAnswered = toNonNegativeInt(parsed.progress?.totalAnswered);
    const totalCorrect = Math.min(
      totalAnswered,
      toNonNegativeInt(parsed.progress?.totalCorrect)
    );
    const bestStreak = toNonNegativeInt(parsed.progress?.bestStreak);

    const { hiddenWords, hiddenRestoredAt } = sanitizeHiddenState(
      parsed.hiddenWords,
      parsed.hiddenRestoredAt
    );
    const { starredNotes, starredNotesRemovedAt } = sanitizeStarredNotesState(
      parsed.starredNotes,
      parsed.starredNotesRemovedAt
    );

    const normalizedDaily = normalizeDailyState(parsed.daily);
    const dailyHistory = sanitizeDailyHistory(parsed.dailyHistory);
    if (normalizedDaily.count > 0) {
      dailyHistory[normalizedDaily.date] = Math.max(
        dailyHistory[normalizedDaily.date] || 0,
        normalizedDaily.count
      );
    }
    const normalizedDailyGrammar = normalizeDailyGrammarState(parsed.dailyGrammar);
    const dailyGrammarHistory = sanitizeDailyHistory(
      parsed.dailyGrammarHistory,
      GRAMMAR_HISTORY_RETENTION_DAYS
    );
    if (normalizedDailyGrammar.answered > 0) {
      dailyGrammarHistory[normalizedDailyGrammar.date] = Math.max(
        dailyGrammarHistory[normalizedDailyGrammar.date] || 0,
        normalizedDailyGrammar.answered
      );
    }

    return {
      settings: {
        mode,
        lesson,
        roundSize,
        speechEngine,
        autoSpeak,
        keepAiOpen
      },
      progress: { totalAnswered, totalCorrect, bestStreak },
      daily: normalizedDaily,
      dailyDue: normalizeDailyDueState(parsed.dailyDue),
      dailyHistory,
      dailyGrammar: normalizedDailyGrammar,
      dailyGrammarHistory,
      cards: sanitizeCards(parsed.cards, WORD_ID_SET),
      grammarCards: sanitizeGrammarCards(parsed.grammarCards, NOTE_ID_SET),
      mistakes: sanitizeMistakes(parsed.mistakes, WORD_ID_SET),
      mistakeClearedAt: sanitizeTimestampMap(parsed.mistakeClearedAt, WORD_ID_SET),
      conjMistakes: sanitizeConjMistakes(parsed.conjMistakes, CONJ_PAIR_KEY_SET),
      hiddenWords,
      hiddenRestoredAt,
      starredNotes,
      starredNotesRemovedAt,
      updatedAt: clampTimestamp(parsed.updatedAt),
      resetAt: clampTimestamp(parsed.resetAt)
    };
  } catch {
    return defaults;
  }
}

let syncDebounceTimer = null;
let syncInFlight = false;

function saveState({ sync = false, preserveTimestamp = false } = {}) {
  if (!preserveTimestamp) {
    appState.updatedAt = Date.now();
  }
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch {
    // Ignore storage quota errors silently
  }
  if (sync) {
    scheduleBackgroundSync();
  }
}

let appState = loadState();

const runtime = {
  activeTab: "study",
  sessionAnswered: 0,
  sessionStreak: 0,
  roundAnswered: 0,
  roundCorrect: 0,
  roundMastered: 0,
  dueInitialCount: 0,
  showingRoundSummary: false,
  showingDueSummary: false,
  currentWord: null,
  currentCloze: null,
  currentQuestionType: "typing",
  currentOptions: [],
  answered: false,
  lastWrongSnapshot: null,
  typoRetryUsed: false,
  selectedArticle: null,
  lastWordId: null,
  recentWordIds: [],
  roundCorrectWordIds: new Set(),
  missedThisSession: new Set(),
  vocabRetryQueue: new Map(),
  cardShownAt: 0,
  cardHiddenAt: 0,
  cardHiddenTotalMs: 0,
  dictFilter: "all",
  dictLesson: "all",
  dictQuery: "",
  dictVisibleLimit: DICT_PAGE_SIZE,
  dictSearchTimer: null,
  grammarSubTab: "drill",
  grammarNoteCategory: "all",
  grammarInitialized: false,
  grammarNotesRendered: false,
  conjGroup: "all",
  conjTense: "praesens",
  conjMode: "choice",
  conjCurrent: null,
  conjLastPairKey: "",
  conjAnswered: false
};

const els = {
  tabStudy: document.getElementById("tab-study"),
  tabGrammar: document.getElementById("tab-grammar"),
  tabDictionary: document.getElementById("tab-dictionary"),
  studyView: document.getElementById("study-view"),
  grammarView: document.getElementById("grammar-view"),
  dictionaryView: document.getElementById("dictionary-view"),
  grammarSubDrill: document.getElementById("grammar-sub-drill"),
  grammarSubNotes: document.getElementById("grammar-sub-notes"),
  grammarDrillPanel: document.getElementById("grammar-drill-panel"),
  grammarNotesPanel: document.getElementById("grammar-notes-panel"),
  conjGroupShelf: document.getElementById("conj-group-shelf"),
  btnConjGroupToggle: document.getElementById("btn-conj-group-toggle"),
  conjGroupToggleLabel: document.getElementById("conj-group-toggle-label"),
  conjGroupTray: document.getElementById("conj-group-tray"),
  grammarGroupChips: Array.from(
    document.querySelectorAll("#grammar-group-filters .filter-chip[data-group]")
  ),
  conjTenseBtns: Array.from(document.querySelectorAll(".conj-tense-btn")),
  conjModeBtns: Array.from(document.querySelectorAll(".conj-mode-btn")),
  conjCard: document.getElementById("conj-card"),
  conjGroupLabel: document.getElementById("conj-group-label"),
  conjPronoun: document.getElementById("conj-pronoun"),
  conjVerb: document.getElementById("conj-verb"),
  conjSpeakPrompt: document.getElementById("conj-speak-prompt"),
  conjTrCue: document.getElementById("conj-tr-cue"),
  conjChoiceArea: document.getElementById("conj-choice-area"),
  conjChoiceList: document.getElementById("conj-choice-list"),
  conjChoiceActions: document.getElementById("conj-choice-actions"),
  conjSkipChoice: document.getElementById("conj-skip-choice"),
  conjTypingArea: document.getElementById("conj-typing-area"),
  conjInput: document.getElementById("conj-input"),
  conjInputGuidance: document.getElementById("conj-input-guidance"),
  conjTypingActions: document.getElementById("conj-typing-actions"),
  conjCheck: document.getElementById("conj-check"),
  conjSkipTyping: document.getElementById("conj-skip-typing"),
  conjFeedbackArea: document.getElementById("conj-feedback-area"),
  conjFeedbackBanner: document.getElementById("conj-feedback-banner"),
  conjRuleTip: document.getElementById("conj-rule-tip"),
  conjPrincipalParts: document.getElementById("conj-principal-parts"),
  conjMiniTable: document.getElementById("conj-mini-table"),
  conjExample: document.getElementById("conj-example"),
  conjExampleDe: document.getElementById("conj-example-de"),
  conjExampleTr: document.getElementById("conj-example-tr"),
  conjSpeakExample: document.getElementById("conj-speak-example"),
  conjNext: document.getElementById("conj-next"),
  conjSpeak: document.getElementById("conj-speak"),
  grammarNotesFilters: document.getElementById("grammar-notes-filters"),
  grammarNotesList: document.getElementById("grammar-notes-list"),
  modeBtns: Array.from(document.querySelectorAll(".mode-btn[data-mode]")),
  practiceModeShelf: document.getElementById("practice-mode-shelf"),
  btnPracticeToggle: document.getElementById("btn-practice-toggle"),
  practiceToggleLabel: document.getElementById("practice-toggle-label"),
  practiceModeTray: document.getElementById("practice-mode-tray"),
  dueModeBtn: document.querySelector('.mode-btn[data-mode="due"]'),
  dueBadge: document.getElementById("due-badge"),
  dueDoneMark: document.getElementById("due-done-mark"),
  mistakesBadge: document.getElementById("mistakes-badge"),
  deckRight: document.querySelector(".deck-right"),
  lessonSelect: document.getElementById("lesson-select"),
  dailyProgress: document.getElementById("daily-progress"),
  masteredCount: document.getElementById("mastered-count"),
  btnGrammarRound: document.getElementById("btn-grammar-round"),
  grammarRoundBadge: document.getElementById("grammar-round-badge"),
  grammarDoneMark: document.getElementById("grammar-done-mark"),
  grammarRuleTagText: document.getElementById("grammar-rule-tag-text"),
  fullDayPill: document.getElementById("full-day-pill"),
  fullDayCount: document.getElementById("full-day-count"),
  sessionRoundGroup: document.getElementById("session-round-group"),
  sessionRoundBtns: Array.from(
    document.querySelectorAll("#session-round-group .round-toggle-btn")
  ),

  studyCard: document.getElementById("study-card"),
  grammarRoundCard: document.getElementById("grammar-round-card"),
  grammarProgressFill: document.getElementById("grammar-progress-fill"),
  grammarActiveBody: document.getElementById("grammar-active-body"),
  grammarSummaryBody: document.getElementById("grammar-summary-body"),
  grammarRuleLabel: document.getElementById("grammar-rule-label"),
  grammarMetaRetry: document.getElementById("grammar-meta-retry"),
  grammarMetaRemaining: document.getElementById("grammar-meta-remaining"),
  grammarMetaAccuracy: document.getElementById("grammar-meta-accuracy"),
  grammarMetaStreak: document.getElementById("grammar-meta-streak"),
  grammarRetrySummary: document.getElementById("grammar-retry-summary"),
  grammarPromptMain: document.getElementById("grammar-prompt-main"),
  grammarPromptTr: document.getElementById("grammar-prompt-tr"),
  grammarPromptHint: document.getElementById("grammar-prompt-hint"),
  grammarBtnHint: document.getElementById("grammar-btn-hint"),
  grammarChoiceArea: document.getElementById("grammar-choice-area"),
  grammarChoiceList: document.getElementById("grammar-choice-list"),
  grammarTypingArea: document.getElementById("grammar-typing-area"),
  grammarTypingInput: document.getElementById("grammar-typing-input"),
  grammarTypingGuidance: document.getElementById("grammar-typing-guidance"),
  grammarTypingCheck: document.getElementById("grammar-typing-check"),
  grammarOrderArea: document.getElementById("grammar-order-area"),
  grammarOrderAnswer: document.getElementById("grammar-order-answer"),
  grammarOrderPool: document.getElementById("grammar-order-pool"),
  grammarOrderCheck: document.getElementById("grammar-order-check"),
  grammarOrderClear: document.getElementById("grammar-order-clear"),
  grammarUnknownBtn: document.getElementById("grammar-unknown-btn"),
  grammarFeedbackArea: document.getElementById("grammar-feedback-area"),
  grammarFeedbackBanner: document.getElementById("grammar-feedback-banner"),
  grammarLapseTag: document.getElementById("grammar-lapse-tag"),
  grammarContrastRow: document.getElementById("grammar-contrast-row"),
  grammarWhyLine: document.getElementById("grammar-why-line"),
  grammarRevealRuleBtn: document.getElementById("grammar-reveal-rule-btn"),
  grammarOpenNoteBtn: document.getElementById("grammar-open-note-btn"),
  grammarFullSentence: document.getElementById("grammar-full-sentence"),
  grammarFullSentenceDe: document.getElementById("grammar-full-sentence-de"),
  grammarFullSentenceTr: document.getElementById("grammar-full-sentence-tr"),
  grammarSpeakAnswer: document.getElementById("grammar-speak-answer"),
  grammarEchoBox: document.getElementById("grammar-echo-box"),
  grammarEchoPrompt: document.getElementById("grammar-echo-prompt"),
  grammarEchoInput: document.getElementById("grammar-echo-input"),
  grammarNextBtn: document.getElementById("grammar-next-btn"),
  grammarSummaryHero: document.getElementById("grammar-summary-hero"),
  grammarSummaryTitle: document.getElementById("grammar-summary-title"),
  grammarSummaryCompare: document.getElementById("grammar-summary-compare"),
  grammarWeakList: document.getElementById("grammar-weak-list"),
  grammarSummaryExtraBtn: document.getElementById("grammar-summary-extra"),
  grammarSummaryExitBtn: document.getElementById("grammar-summary-exit"),
  grammarNoteModal: document.getElementById("grammar-note-modal"),
  grammarNoteModalTitle: document.getElementById("grammar-note-modal-title"),
  grammarNoteModalBody: document.getElementById("grammar-note-modal-body"),
  grammarNoteModalClose: document.getElementById("grammar-note-modal-close"),
  grammarNoteModalReturn: document.getElementById("grammar-note-modal-return"),
  grammarNoteModalAll: document.getElementById("grammar-note-modal-all"),
  roundProgressTrack: document.getElementById("round-progress-track"),
  roundProgressFill: document.getElementById("round-progress-fill"),
  cardActiveBody: document.getElementById("card-active-body"),
  cardEmptyState: document.getElementById("card-empty-state"),
  cardRoundSummary: document.getElementById("card-round-summary"),
  roundSummaryKicker: document.getElementById("round-summary-kicker"),
  roundSummaryGoalPill: document.getElementById("round-summary-goal-pill"),
  roundSummaryHeroValue: document.getElementById("round-summary-hero-value"),
  roundSummaryTitle: document.getElementById("round-summary-title"),
  roundSummaryDetail: document.getElementById("round-summary-detail"),
  roundSummaryMastered: document.getElementById("round-summary-mastered"),
  btnRoundContinue: document.getElementById("btn-round-continue"),
  btnRoundGrammar: document.getElementById("btn-round-grammar"),
  btnRoundMistakes: document.getElementById("btn-round-mistakes"),
  emptyTitle: document.getElementById("empty-title"),
  emptyDesc: document.getElementById("empty-desc"),
  emptySwitchMixed: document.getElementById("empty-switch-mixed"),
  emptyAllLessons: document.getElementById("empty-all-lessons"),
  emptyOpenHidden: document.getElementById("empty-open-hidden"),

  cardLessonLabel: document.getElementById("card-lesson-label"),
  cardDueTag: document.getElementById("card-due-tag"),
  cardDueTagText: document.getElementById("card-due-tag-text"),
  cardBoxPips: document.getElementById("card-box-pips"),
  cardKindLabel: document.getElementById("card-kind-label"),
  promptTr: document.getElementById("prompt-tr"),
  promptHint: document.getElementById("prompt-hint"),
  btnRevealHint: document.getElementById("btn-reveal-hint"),
  btnSpeakPrompt: document.getElementById("btn-speak-prompt"),

  typingArea: document.getElementById("typing-area"),
  nounFields: document.getElementById("noun-fields"),
  phraseFields: document.getElementById("phrase-fields"),
  inputPhraseLabel: document.getElementById("input-phrase-label"),
  articleBtns: Array.from(document.querySelectorAll(".article-btn")),
  inputSingular: document.getElementById("input-singular"),
  inputPlural: document.getElementById("input-plural"),
  inputPhrase: document.getElementById("input-phrase"),
  singularLockNote: document.getElementById("singular-lock-note"),
  pluralLockNote: document.getElementById("plural-lock-note"),
  inputGuidance: document.getElementById("input-guidance"),
  typingActions: document.getElementById("typing-actions"),
  btnCheck: document.getElementById("btn-check"),
  btnSkip: document.getElementById("btn-skip"),

  choiceArea: document.getElementById("choice-area"),
  choiceList: document.getElementById("choice-list"),
  choiceActions: document.getElementById("choice-actions"),
  btnSkipChoice: document.getElementById("btn-skip-choice"),

  articleDrillArea: document.getElementById("article-drill-area"),
  articleDrillBtns: Array.from(document.querySelectorAll(".drill-btn")),
  articleDrillActions: document.getElementById("article-drill-actions"),
  btnSkipArticle: document.getElementById("btn-skip-article"),

  feedbackArea: document.getElementById("feedback-area"),
  feedbackBanner: document.getElementById("feedback-banner"),
  feedbackBreakdown: document.getElementById("feedback-breakdown"),
  feedbackTip: document.getElementById("feedback-tip"),
  feedbackNote: document.getElementById("feedback-note"),
  feedbackExample: document.getElementById("feedback-example"),
  feedbackExampleDe: document.getElementById("feedback-example-de"),
  feedbackExampleTr: document.getElementById("feedback-example-tr"),
  btnSpeakExample: document.getElementById("btn-speak-example"),
  feedbackMistakeStatus: document.getElementById("feedback-mistake-status"),
  btnSentenceCoach: document.getElementById("btn-sentence-coach"),
  btnArticleMnemonic: document.getElementById("btn-article-mnemonic"),
  mnemonicCard: document.getElementById("mnemonic-card"),
  sentenceCoachPanel: document.getElementById("sentence-coach-panel"),
  sentenceCoachInput: document.getElementById("sentence-coach-input"),
  btnSentenceCheck: document.getElementById("btn-sentence-check"),
  sentenceCoachResult: document.getElementById("sentence-coach-result"),
  btnNext: document.getElementById("btn-next"),
  btnSpeakAnswer: document.getElementById("btn-speak-answer"),

  dictSearch: document.getElementById("dict-search"),
  dictLessonSelect: document.getElementById("dict-lesson-select"),
  dictTypeShelf: document.getElementById("dict-type-shelf"),
  btnDictTypeToggle: document.getElementById("btn-dict-type-toggle"),
  dictTypeToggleLabel: document.getElementById("dict-type-toggle-label"),
  dictTypeTray: document.getElementById("dict-type-tray"),
  dictArticleShelf: document.getElementById("dict-article-shelf"),
  btnDictArticleToggle: document.getElementById("btn-dict-article-toggle"),
  dictArticleToggleLabel: document.getElementById("dict-article-toggle-label"),
  dictArticleTray: document.getElementById("dict-article-tray"),
  dictFilterChips: Array.from(
    document.querySelectorAll("#dictionary-view .filter-chip[data-filter]")
  ),
  dictHiddenBadge: document.getElementById("dict-hidden-badge"),
  dictCount: document.getElementById("dict-count"),
  dictList: document.getElementById("dict-list"),
  dictMoreWrap: document.getElementById("dict-more-wrap"),
  dictLoadMore: document.getElementById("dict-load-more"),
  dictEmpty: document.getElementById("dict-empty"),
  dictEmptyText: document.getElementById("dict-empty-text"),
  dictClearFilters: document.getElementById("dict-clear-filters"),
  dictExamplePopover: document.getElementById("dict-example-popover"),

  openBackup: document.getElementById("open-backup"),
  toggleTheme: document.getElementById("toggle-theme"),
  themeToggleLabel: document.getElementById("theme-toggle-label"),
  backupDialog: document.getElementById("backup-dialog"),
  closeBackup: document.getElementById("close-backup"),
  modalTabProgress: document.getElementById("modal-tab-progress"),
  modalTabSettings: document.getElementById("modal-tab-settings"),
  modalPanelProgress: document.getElementById("modal-panel-progress"),
  modalPanelSettings: document.getElementById("modal-panel-settings"),
  statLearned: document.getElementById("stat-learned"),
  statDailyStreak: document.getElementById("stat-daily-streak"),
  statStreakBox: document.getElementById("stat-streak-box"),
  statGrammarStreakTip: document.getElementById("stat-grammar-streak-tip"),
  statTotal: document.getElementById("stat-total"),
  statAccuracy: document.getElementById("stat-accuracy"),
  statBestStreak: document.getElementById("stat-best-streak"),
  activityHeatmap: document.getElementById("activity-heatmap"),
  rhythmActiveDays: document.getElementById("rhythm-active-days"),
  heatmapStatus: document.getElementById("heatmap-status"),
  srsSummary: document.getElementById("srs-summary"),
  levelProgressList: document.getElementById("level-progress-list"),
  settingsTtsBtns: Array.from(
    document.querySelectorAll("#settings-tts-group .round-toggle-btn")
  ),
  ttsEngineNote: document.getElementById("tts-engine-note"),
  ttsCacheRow: document.getElementById("tts-cache-row"),
  ttsCacheMeta: document.getElementById("tts-cache-meta"),
  btnClearTtsCache: document.getElementById("btn-clear-tts-cache"),
  autoSpeakToggle: document.getElementById("auto-speak-toggle"),
  keepAiOpenToggle: document.getElementById("keep-ai-open-toggle"),
  btnExportJson: document.getElementById("btn-export-json"),
  btnImportJson: document.getElementById("btn-import-json"),
  inputImportJson: document.getElementById("input-import-json"),
  backupStatus: document.getElementById("backup-status"),
  syncMeta: document.getElementById("sync-meta"),
  syncDisconnected: document.getElementById("sync-disconnected"),
  syncConnected: document.getElementById("sync-connected"),
  syncConnectedInfo: document.getElementById("sync-connected-info"),
  gistTokenInput: document.getElementById("gist-token-input"),
  syncSessionOnly: document.getElementById("sync-session-only"),
  btnSyncConnect: document.getElementById("btn-sync-connect"),
  btnSyncNow: document.getElementById("btn-sync-now"),
  btnSyncDisconnect: document.getElementById("btn-sync-disconnect"),
  syncStatus: document.getElementById("sync-status"),
  resetInitialRow: document.getElementById("reset-initial-row"),
  resetConfirmRow: document.getElementById("reset-confirm-row"),
  btnResetAsk: document.getElementById("btn-reset-ask"),
  btnResetConfirm: document.getElementById("btn-reset-confirm"),
  btnResetCancel: document.getElementById("btn-reset-cancel"),

  undoToast: document.getElementById("undo-toast"),
  undoToastText: document.getElementById("undo-toast-text"),
  btnUndoHide: document.getElementById("btn-undo-hide"),
  swUpdateToast: document.getElementById("sw-update-toast"),
  btnSwReload: document.getElementById("btn-sw-reload"),
  ttsNoticeToast: document.getElementById("tts-notice-toast"),
  ttsNoticeText: document.getElementById("tts-notice-text"),
  srAnnouncer: document.getElementById("sr-announcer")
};

/* Speech Synthesis (Smart Browser Voice + Cached Gemini Natural TTS) */

const ttsEngine = createTtsEngine({
  getSpeechEngine: () => appState?.settings?.speechEngine,
  hasGeminiKey: hasConfiguredGeminiKey,
  synthesizeGermanSpeech,
  onNotice: (msg) => showTtsNotice(msg),
  onStatusChange: updateTtsEngineNote
});

function isAnySpeechAvailable() {
  return ttsEngine.isAnySpeechAvailable();
}

function stopCurrentAudio() {
  ttsEngine.stopCurrentAudio();
}

function speakGerman(text, triggerBtn = null) {
  return ttsEngine.speakGerman(text, triggerBtn);
}

function stripSeparablePipe(text) {
  return String(text || "").replace(/\|/g, "");
}

function appendSeparableText(container, text) {
  const str = String(text || "");
  if (!str.includes("|")) {
    container.appendChild(document.createTextNode(str));
    return;
  }
  const rx = /([\p{L}]+)\|([\p{L}]+)/gu;
  let lastIndex = 0;
  let match;
  while ((match = rx.exec(str)) !== null) {
    if (match.index > lastIndex) {
      container.appendChild(document.createTextNode(str.slice(lastIndex, match.index)));
    }
    const prefixSpan = document.createElement("span");
    prefixSpan.className = "sep-prefix";
    prefixSpan.textContent = match[1];
    const barSpan = document.createElement("span");
    barSpan.className = "sep-bar";
    barSpan.textContent = "|";
    container.appendChild(prefixSpan);
    container.appendChild(barSpan);
    container.appendChild(document.createTextNode(match[2]));
    lastIndex = rx.lastIndex;
  }
  if (lastIndex < str.length) {
    container.appendChild(document.createTextNode(str.slice(lastIndex)));
  }
}

function getSpokenGermanForWord(word, includeArticle = true) {
  if (!word) {
    return "";
  }
  if (word.category !== "noun") {
    return stripSeparablePipe(word.de);
  }
  if (!includeArticle) {
    return word.onlyPlural ? toArray(word.plural)[0] : toArray(word.singular)[0];
  }
  if (word.onlyPlural) {
    return `die ${toArray(word.plural)[0]}`;
  }
  if (word.onlySingular) {
    return `${word.article} ${toArray(word.singular)[0]}`;
  }
  return `${word.article} ${toArray(word.singular)[0]}, die ${toArray(word.plural)[0]}`;
}

/* Helpers */

function toArray(value) {
  if (value === null || value === undefined) {
    return [];
  }
  return Array.isArray(value) ? value : [value];
}

function collapseSpaces(str) {
  return String(str || "").trim().replace(/\s+/g, " ");
}

function normalizeApostrophes(str) {
  return str.replace(/[’`´]/g, "'");
}

function formatGermanVariants(article, forms) {
  const arr = toArray(forms);
  if (arr.length === 0) {
    return "";
  }
  if (!article) {
    return arr.join(" / ");
  }
  return arr.map((item) => `${article} ${item}`).join(" / ");
}

function formatNounSummary(word) {
  if (word.onlyPlural) {
    return `die ${toArray(word.plural).join(" / die ")} (nur Plural)`;
  }
  if (word.onlySingular) {
    return `${formatGermanVariants(word.article, word.singular)} (nur Singular)`;
  }
  const sg = formatGermanVariants(word.article, word.singular);
  const pl = formatGermanVariants("die", word.plural);
  return `${sg}, ${pl}`;
}

function formatNounChoicePrimary(word) {
  if (word.onlyPlural) {
    return `die ${toArray(word.plural)[0]} (nur Plural)`;
  }
  if (word.onlySingular) {
    return `${word.article} ${toArray(word.singular)[0]} (nur Singular)`;
  }
  return `${word.article} ${toArray(word.singular)[0]}, die ${toArray(word.plural)[0]}`;
}

function getKindLabel(word) {
  if (word.category === "noun") {
    return "İsim";
  }
  if (word.category === "verb") {
    return "Fiil";
  }
  return "Kalıp";
}

function getWordSrsStatus(wordId) {
  const card = appState.cards[wordId];
  if (!card || !card.seen) {
    return { key: "new", label: "Yeni" };
  }
  if (card.box >= 4) {
    return { key: "learned", label: "Öğrenildi" };
  }
  if (isCardDue(card)) {
    return { key: "due", label: "Tekrar" };
  }
  return { key: "learning", label: "Öğreniliyor" };
}

function countMasteredWords(words = ALL_WORDS) {
  let count = 0;
  for (const word of words) {
    if ((appState.cards[word.id]?.box || 0) >= 4) {
      count += 1;
    }
  }
  return count;
}

function announce(message) {
  els.srAnnouncer.textContent = "";
  window.setTimeout(() => {
    els.srAnnouncer.textContent = message;
  }, 30);
}

/* Hidden Word Management & Undo Toast */

function isWordHidden(wordId) {
  return Boolean(appState.hiddenWords[wordId]);
}

function getActiveWords(words = ALL_WORDS) {
  return words.filter((word) => !appState.hiddenWords[word.id]);
}

function getActiveMistakeCount() {
  return Object.keys(appState.mistakes).filter(
    (id) => !appState.hiddenWords[id]
  ).length;
}

function getHiddenCount() {
  return Object.keys(appState.hiddenWords).length;
}

function getWordShortLabel(word) {
  if (!word) {
    return "";
  }
  if (word.category !== "noun") {
    return word.de;
  }
  if (word.onlyPlural) {
    return `die ${toArray(word.plural)[0]}`;
  }
  return `${word.article} ${toArray(word.singular)[0]}`;
}

let undoToastTimer = null;
let lastHiddenWordId = null;
let ttsNoticeTimer = null;

function showTtsNotice(message) {
  if (!message) {
    return;
  }
  announce(message);
  if (!els.ttsNoticeToast || !els.ttsNoticeText) {
    return;
  }
  if (ttsNoticeTimer) {
    window.clearTimeout(ttsNoticeTimer);
  }
  els.ttsNoticeText.textContent = message;
  els.ttsNoticeToast.hidden = false;
  ttsNoticeTimer = window.setTimeout(() => {
    if (els.ttsNoticeToast) {
      els.ttsNoticeToast.hidden = true;
    }
    ttsNoticeTimer = null;
  }, 5000);
}

function hideUndoToast() {
  if (undoToastTimer) {
    window.clearTimeout(undoToastTimer);
    undoToastTimer = null;
  }
  lastHiddenWordId = null;
  if (els.undoToast) {
    els.undoToast.hidden = true;
  }
}

function showUndoToast(word) {
  if (!els.undoToast || !els.undoToastText || !word) {
    return;
  }
  if (undoToastTimer) {
    window.clearTimeout(undoToastTimer);
  }
  lastHiddenWordId = word.id;
  els.undoToastText.textContent = `"${getWordShortLabel(word)}" gizlendi.`;
  els.undoToast.hidden = false;
  undoToastTimer = window.setTimeout(() => {
    hideUndoToast();
  }, 6000);
}

function hideWord(wordId, { fromCard = false } = {}) {
  if (!WORD_BY_ID.has(wordId)) {
    return;
  }
  const now = Math.max(Date.now(), (appState.hiddenRestoredAt[wordId] || 0) + 1);
  appState.hiddenWords[wordId] = now;
  saveState({ sync: true });
  populateLessonSelects();
  updateTopControls();

  const word = WORD_BY_ID.get(wordId);
  showUndoToast(word);
  announce(`"${getWordShortLabel(word)}" çalışma listesinden gizlendi.`);

  if (fromCard || runtime.currentWord?.id === wordId) {
    showNextCard();
  }
  if (runtime.activeTab === "dictionary") {
    renderDictionary();
  }
  if (els.backupDialog?.open) {
    refreshBackupModal();
  }
}

function unhideWord(wordId, { fromUndo = false } = {}) {
  if (!WORD_BY_ID.has(wordId)) {
    return;
  }
  const now = Math.max(Date.now(), (appState.hiddenWords[wordId] || 0) + 1);
  delete appState.hiddenWords[wordId];
  appState.hiddenRestoredAt[wordId] = now;
  saveState({ sync: true });

  if (lastHiddenWordId === wordId) {
    hideUndoToast();
  }
  populateLessonSelects();
  updateTopControls();

  if (runtime.currentWord === null || (fromUndo && runtime.activeTab === "study")) {
    showNextCard();
  }
  if (runtime.activeTab === "dictionary") {
    renderDictionary();
  }
  if (els.backupDialog?.open) {
    refreshBackupModal();
  }

  const word = WORD_BY_ID.get(wordId);
  announce(`"${getWordShortLabel(word)}" tekrar çalışma listesine eklendi.`);
}

/* Lesson Selectors & Top UI */

function initLessonSelectControls() {
  if (!lessonSelectCtrl && els.lessonSelect) {
    lessonSelectCtrl = createCustomSelect(els.lessonSelect, {
      ariaLabel: "Ders seçimi",
      onChange: (nextLesson) => {
        appState.settings.lesson = nextLesson;
        runtime.vocabRetryQueue.clear();
        saveState({ sync: false, preserveTimestamp: true });
        showNextCard();
      }
    });
  }
  if (!dictLessonSelectCtrl && els.dictLessonSelect) {
    dictLessonSelectCtrl = createCustomSelect(els.dictLessonSelect, {
      ariaLabel: "Sözlük ders filtresi",
      onChange: (nextDictLesson) => {
        runtime.dictLesson = nextDictLesson;
        runtime.dictVisibleLimit = DICT_PAGE_SIZE;
        renderDictionary();
      }
    });
  }
}

function populateLessonSelects() {
  initLessonSelectControls();
  const lessons = getLessonList();
  const activeTotal = getActiveWords().length;
  const items = [{ value: "all", label: `Tüm Dersler (${activeTotal})` }];

  const byLevel = new Map();
  for (const lesson of lessons) {
    if (!byLevel.has(lesson.level)) {
      byLevel.set(lesson.level, []);
    }
    byLevel.get(lesson.level).push(lesson);
  }

  for (const [level, group] of byLevel.entries()) {
    items.push({
      groupLabel: `${level} Seviyesi`,
      options: group.map((lesson) => {
        const activeLessonCount = getWordsForLesson(lesson.id).filter(
          (w) => !isWordHidden(w.id)
        ).length;
        return {
          value: lesson.title,
          label: `${lesson.title} (${activeLessonCount})`
        };
      })
    });
  }

  if (lessonSelectCtrl) {
    lessonSelectCtrl.setOptions(items);
    lessonSelectCtrl.setValue(appState.settings.lesson);
  }
  if (dictLessonSelectCtrl) {
    dictLessonSelectCtrl.setOptions(items);
    dictLessonSelectCtrl.setValue(runtime.dictLesson);
  }
}

function setPracticeShelfOpen(isOpen) {
  if (!els.practiceModeShelf || !els.practiceModeTray || !els.btnPracticeToggle) {
    return;
  }
  const open = Boolean(isOpen);
  els.practiceModeShelf.classList.toggle("is-open", open);
  els.practiceModeTray.hidden = !open;
  els.btnPracticeToggle.setAttribute("aria-expanded", String(open));
}

function setDictShelfOpen(which, isOpen) {
  const specs = [
    {
      key: "type",
      shelf: els.dictTypeShelf,
      tray: els.dictTypeTray,
      toggle: els.btnDictTypeToggle
    },
    {
      key: "article",
      shelf: els.dictArticleShelf,
      tray: els.dictArticleTray,
      toggle: els.btnDictArticleToggle
    }
  ];
  for (const spec of specs) {
    const open = Boolean(isOpen) && spec.key === which;
    spec.shelf?.classList.toggle("is-open", open);
    if (spec.tray) {
      spec.tray.hidden = !open;
    }
    spec.toggle?.setAttribute("aria-expanded", String(open));
  }
}

function syncDictFilterUI() {
  const filter = runtime.dictFilter || "all";
  for (const chip of els.dictFilterChips) {
    const isSelected = chip.dataset.filter === filter;
    chip.classList.toggle("is-active", isSelected);
    chip.setAttribute("aria-pressed", String(isSelected));
  }
  const isTypeActive = Boolean(DICT_TYPE_LABELS[filter]);
  const isArticleActive = Boolean(DICT_ARTICLE_LABELS[filter]);
  if (els.dictTypeToggleLabel) {
    els.dictTypeToggleLabel.textContent = DICT_TYPE_LABELS[filter] || "Türler";
  }
  els.btnDictTypeToggle?.classList.toggle("is-active", isTypeActive);
  if (els.dictArticleToggleLabel) {
    els.dictArticleToggleLabel.textContent = DICT_ARTICLE_LABELS[filter] || "Artikel";
  }
  els.btnDictArticleToggle?.classList.toggle("is-active", isArticleActive);
}

function setConjGroupShelfOpen(isOpen) {
  if (!els.conjGroupShelf || !els.conjGroupTray || !els.btnConjGroupToggle) {
    return;
  }
  const open = Boolean(isOpen);
  els.conjGroupShelf.classList.toggle("is-open", open);
  els.conjGroupTray.hidden = !open;
  els.btnConjGroupToggle.setAttribute("aria-expanded", String(open));
}

function syncConjGroupUI() {
  const group = runtime.conjGroup || "all";
  for (const item of els.grammarGroupChips) {
    const active = item.dataset.group === group;
    item.classList.toggle("is-active", active);
    item.setAttribute("aria-pressed", String(active));
  }
  if (els.conjGroupToggleLabel) {
    els.conjGroupToggleLabel.textContent = CONJ_GROUP_LABELS[group] || "Gruplar";
  }
  els.btnConjGroupToggle?.classList.toggle(
    "is-active",
    Boolean(CONJ_GROUP_LABELS[group])
  );
}

function getDueWords(now = Date.now()) {
  return getActiveWords().filter((word) => {
    const card = appState.cards[word.id];
    return isCardDue(card, now);
  });
}

function updateTopControls() {
  appState.daily = normalizeDailyState(appState.daily);

  const dueCount = getDueWords().length;
  const hasAnySeenCards = Object.keys(appState.cards).length > 0;
  if (appState.settings.mode === "due" && dueCount > runtime.dueInitialCount) {
    runtime.dueInitialCount = dueCount;
  }

  if (els.dueModeBtn) {
    els.dueModeBtn.classList.toggle("has-due", dueCount > 0);
  }
  if (els.dueBadge) {
    els.dueBadge.textContent = String(dueCount);
    els.dueBadge.hidden = dueCount === 0;
  }
  if (els.dueDoneMark) {
    els.dueDoneMark.hidden = !(dueCount === 0 && hasAnySeenCards);
  }

  const inDueMode = appState.settings.mode === "due";
  els.studyCard?.classList.toggle("is-due-mode", inDueMode);
  const inMistakesMode = appState.settings.mode === "mistakes";
  els.studyCard?.classList.toggle("is-mistakes-mode", inMistakesMode);
  if (els.cardDueTag && els.cardDueTagText) {
    els.cardDueTag.hidden = !inDueMode;
    if (inDueMode) {
      els.cardDueTagText.textContent =
        dueCount > 0 ? `Günün Kartları · ${dueCount} kaldı` : "Günün Kartları";
    }
  }

  const mistakeCount = getActiveMistakeCount();
  els.mistakesBadge.textContent = String(mistakeCount);
  els.mistakesBadge.hidden = mistakeCount === 0;

  if (els.dictHiddenBadge) {
    const hiddenCount = getHiddenCount();
    els.dictHiddenBadge.textContent = String(hiddenCount);
    els.dictHiddenBadge.hidden = hiddenCount === 0;
  }

  const grammarActive = Boolean(grammarRound?.isActive());

  for (const btn of els.modeBtns) {
    const isActive = !grammarActive && btn.dataset.mode === appState.settings.mode;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  }

  const practiceLabel = PRACTICE_MODE_LABELS[appState.settings.mode];
  const isPracticeMode = !grammarActive && Boolean(practiceLabel);
  if (els.practiceToggleLabel) {
    els.practiceToggleLabel.textContent = practiceLabel || "Modlar";
  }
  if (els.btnPracticeToggle) {
    els.btnPracticeToggle.classList.toggle("is-active", isPracticeMode);
  }

  const lessonScoped = isLessonScopedMode();
  const scopedWords = (
    lessonScoped ? getWordsForLesson(appState.settings.lesson) : ALL_WORDS
  ).filter((word) => !isWordHidden(word.id));
  const scopedLearned = countMasteredWords(scopedWords);
  const scopedTotal = scopedWords.length;
  const activeRoundSize = VALID_ROUND_SIZES.includes(appState.settings.roundSize)
    ? appState.settings.roundSize
    : "off";
  const roundSupported = isRoundModeSupported();

  lessonSelectCtrl?.setValue(appState.settings.lesson);
  if (els.deckRight) {
    els.deckRight.hidden = grammarActive || !lessonScoped;
  }
  if (els.sessionRoundGroup) {
    els.sessionRoundGroup.hidden = grammarActive || !roundSupported;
  }
  for (const btn of els.sessionRoundBtns) {
    const active = btn.dataset.round === activeRoundSize;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  }
  els.dailyProgress.textContent = String(appState.daily.count);
  els.masteredCount.textContent = `${scopedLearned} / ${scopedTotal}`;

  const dailyGrammar = normalizeDailyGrammarState(appState.dailyGrammar);
  appState.dailyGrammar = dailyGrammar;
  const gDoneCount = dailyGrammar.answered;
  const grammarPendingInRound = grammarActive ? grammarRound.getPendingCount() : 0;
  const grammarRetryPending = grammarActive ? grammarRound.getRetryPendingCount() : 0;
  const dailyQuotaRemaining = Math.max(0, GRAMMAR_ROUND_SIZE - gDoneCount);
  const effectiveRemaining = grammarActive ? grammarPendingInRound : dailyQuotaRemaining;
  const gDone =
    gDoneCount >= GRAMMAR_ROUND_SIZE &&
    grammarRetryPending === 0 &&
    (!grammarActive || grammarPendingInRound === 0);
  if (els.btnGrammarRound) {
    els.btnGrammarRound.classList.toggle("has-due", effectiveRemaining > 0);
    els.btnGrammarRound.classList.toggle("is-active", grammarActive);
    els.btnGrammarRound.setAttribute("aria-pressed", String(grammarActive));
  }
  if (els.grammarRoundBadge) {
    els.grammarRoundBadge.textContent = String(effectiveRemaining);
    els.grammarRoundBadge.hidden = effectiveRemaining === 0;
  }
  if (els.grammarDoneMark) {
    els.grammarDoneMark.hidden = !gDone || effectiveRemaining > 0;
  }
  if (els.grammarRuleTagText) {
    els.grammarRuleTagText.textContent =
      effectiveRemaining > 0
        ? `Günün Kuralları · ${effectiveRemaining} kaldı`
        : "Günün Kuralları";
  }
  const vocabDone = dueCount === 0 && appState.daily.count > 0;
  const fullParts = (vocabDone ? 1 : 0) + (gDone ? 1 : 0);
  if (els.fullDayCount) {
    els.fullDayCount.textContent = fullParts === 2 ? "2/2 ✓" : `${fullParts}/2`;
  }
  if (els.fullDayPill) {
    els.fullDayPill.classList.toggle("is-done", fullParts === 2);
  }
}

/* Pool & Leitner Weighted Scheduling */

function escapeRegex(str) {
  return String(str || "").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function stripSentencePunct(str) {
  return normalizeApostrophes(collapseSpaces(str))
    .replace(/[.!?]+$/g, "")
    .trim();
}

function buildClozeForWord(word) {
  if (!word) {
    return null;
  }
  if (clozeCache.has(word.id)) {
    return clozeCache.get(word.id);
  }
  const fullSentence = word?.example?.de;
  if (!fullSentence) {
    clozeCache.set(word.id, null);
    return null;
  }

  const candidateMap = new Map();
  const registerGroup = (rawForms) => {
    const group = [...new Set(toArray(rawForms).map(stripSentencePunct).filter(Boolean))];
    for (const cand of group) {
      const key = cand.toLowerCase();
      const existing = candidateMap.get(key);
      if (existing) {
        for (const form of group) {
          if (!existing.group.some((g) => g.toLowerCase() === form.toLowerCase())) {
            existing.group.push(form);
          }
        }
      } else {
        candidateMap.set(key, { cand, group: [...group] });
      }
    }
  };

  if (word.category === "noun") {
    registerGroup(word.singular);
    registerGroup(word.plural);
  } else {
    registerGroup([word.de, ...toArray(word.alt)].map(stripSeparablePipe));
  }

  const sortedEntries = [...candidateMap.values()].sort(
    (a, b) => b.cand.length - a.cand.length
  );

  for (const entry of sortedEntries) {
    const rx = new RegExp(
      `(?<![\\p{L}\\p{N}_])${escapeRegex(entry.cand)}(?![\\p{L}\\p{N}_])`,
      "iu"
    );
    const match = fullSentence.match(rx);
    if (match && typeof match.index === "number") {
      const target = match[0];
      const before = fullSentence.slice(0, match.index);
      const after = fullSentence.slice(match.index + target.length);
      const blank = "_____";
      const maskedSentence = `${before}${blank}${after}`;
      const acceptedTargets = [
        target,
        ...entry.group.filter((item) => item.toLowerCase() !== target.toLowerCase())
      ];
      const result = {
        before,
        after,
        maskedSentence,
        target,
        acceptedTargets,
        isSentenceStart: match.index === 0 || /[.!?]\s*$/.test(before),
        trCue: word.example.tr || word.tr,
        fullSentence
      };
      clozeCache.set(word.id, result);
      return result;
    }
  }

  clozeCache.set(word.id, null);
  return null;
}

function getActiveStudyPool() {
  if (appState.settings.mode === "due") {
    return getDueWords();
  }
  if (appState.settings.mode === "mistakes") {
    return getActiveWords().filter((word) => Boolean(appState.mistakes[word.id]));
  }
  const lessonWords = getWordsForLesson(appState.settings.lesson).filter(
    (word) => !isWordHidden(word.id)
  );
  if (appState.settings.mode === "articles") {
    return lessonWords.filter((word) => word.category === "noun");
  }
  if (appState.settings.mode === "cloze") {
    return lessonWords.filter((word) => Boolean(buildClozeForWord(word)));
  }
  return lessonWords;
}

function pickNextWord(pool) {
  if (pool.length === 0) {
    return null;
  }
  if (pool.length === 1) {
    return pool[0];
  }

  if (runtime.vocabRetryQueue.size > 0) {
    const poolById = new Map(pool.map((w) => [w.id, w]));
    let bestId = "";
    let bestStep = Infinity;
    for (const [id, dueAtStep] of runtime.vocabRetryQueue.entries()) {
      if (isWordHidden(id)) {
        runtime.vocabRetryQueue.delete(id);
        continue;
      }
      if (
        dueAtStep <= runtime.sessionAnswered &&
        poolById.has(id) &&
        id !== runtime.lastWordId &&
        dueAtStep < bestStep
      ) {
        bestStep = dueAtStep;
        bestId = id;
      }
    }
    if (bestId) {
      return poolById.get(bestId);
    }
  }

  const now = Date.now();
  const inTimedRound = getEffectiveRoundTarget() > 0;
  let roundPool = pool;
  if (inTimedRound && runtime.roundCorrectWordIds.size > 0) {
    const unseenInRound = pool.filter((word) => !runtime.roundCorrectWordIds.has(word.id));
    if (unseenInRound.length > 0) {
      roundPool = unseenInRound;
    }
  }

  const cooldownSize = Math.min(8, Math.max(1, Math.floor((roundPool.length - 1) * 0.6)));
  const recentSet = new Set(runtime.recentWordIds.slice(-cooldownSize));
  const cooledPool = roundPool.filter((word) => !recentSet.has(word.id));
  const fallbackPool = roundPool.filter((word) => word.id !== runtime.lastWordId);
  const weightedList =
    cooledPool.length > 0
      ? cooledPool
      : fallbackPool.length > 0
        ? fallbackPool
        : roundPool;
  const isDueMode = appState.settings.mode === "due";
  const seenInPool = weightedList.some((w) => appState.cards[w.id]?.seen > 0);
  const dailyNewReached =
    appState.settings.lesson === "all" &&
    normalizeDailyState(appState.daily).newCount >= DAILY_NEW_SOFT_CAP &&
    seenInPool;
  const unseenInPoolCount = dailyNewReached
    ? weightedList.filter((w) => !appState.cards[w.id]?.seen).length
    : 0;
  const cappedUnseenWeight = dailyNewReached
    ? Math.min(0.2, 2 / Math.max(1, unseenInPoolCount))
    : 5.5;

  const weights = weightedList.map((word) => {
    const card = appState.cards[word.id];
    const debtBoost = 1 + Math.abs(sanitizeDebt(card?.debt)) * 0.35;
    if (isDueMode && card) {
      const overdueDays = Math.max(
        0,
        Math.round((getStartOfLocalDay(now) - getStartOfLocalDay(card.nextReviewAt)) / DAY_MS)
      );
      const seen = Math.max(0, Number(card.seen) || 0);
      const correct = Math.min(seen, Math.max(0, Number(card.correct) || 0));
      const misses = Math.max(0, seen - correct);
      const accuracy = seen > 0 ? correct / seen : 1;
      const mistakeBoost =
        (1 - accuracy) * 6 +
        Math.min(misses, 6) * 0.9 +
        (appState.mistakes[word.id] ? 2.5 : 0);
      return (2 + Math.min(4, overdueDays) * 0.75 + mistakeBoost) * debtBoost;
    }
    const mistake = appState.mistakes[word.id];
    if (mistake) {
      return Math.min(10, (5 + Math.min(2, mistake.misses * 0.5)) * debtBoost);
    }
    if (!card || !card.seen) {
      return cappedUnseenWeight;
    }
    if (isCardDue(card, now)) {
      const seen = Math.max(0, Number(card.seen) || 0);
      const correct = Math.min(seen, Math.max(0, Number(card.correct) || 0));
      const accuracy = seen > 0 ? correct / seen : 1;
      return Math.min(10, (4.5 + (1 - accuracy) * 3) * debtBoost);
    }
    if (card.box <= 3) {
      return 2.2 * debtBoost;
    }
    return 0.8;
  });

  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  let target = Math.random() * totalWeight;
  for (let i = 0; i < weightedList.length; i += 1) {
    target -= weights[i];
    if (target <= 0) {
      return weightedList[i];
    }
  }
  return weightedList[weightedList.length - 1];
}

function decideQuestionType(word) {
  if (appState.settings.mode === "articles") {
    return "articles";
  }
  if (appState.settings.mode === "cloze") {
    return "cloze";
  }
  if (appState.settings.mode === "choice") {
    return "choice";
  }
  if (appState.settings.mode === "typing") {
    return "typing";
  }
  const card = appState.cards[word?.id];
  if (!card || !card.seen || card.correct === 0) {
    return "choice";
  }
  const box = card.box || 1;
  if (box === 1) {
    return "typing";
  }
  if (box === 2) {
    return buildClozeForWord(word) ? "cloze" : "typing";
  }
  const canPromoteNow =
    isCardDue(card) || (card.maxBox || 0) >= Math.min(5, box + 1);
  if (box === 3 && canPromoteNow) {
    return "typing";
  }
  if (box === 4 && canPromoteNow) {
    return buildClozeForWord(word) ? "cloze" : "typing";
  }
  if (buildClozeForWord(word) && Math.random() < 0.5) {
    return "cloze";
  }
  return "typing";
}

/* Multiple Choice Builder */

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildNounPluralTraps(singular, actualPlurals) {
  const traps = [];
  if (!singular) {
    return traps;
  }
  const actualSet = new Set(actualPlurals);

  if (/[aeou]$/i.test(singular)) {
    traps.push(`${singular}en`, `${singular}n`, singular);
  } else if (/(er|el|en)$/i.test(singular)) {
    traps.push(`${singular}n`, `${singular}e`, `${singular}s`);
  } else if (/y$/i.test(singular)) {
    traps.push(`${singular.slice(0, -1)}ies`, `${singular}en`, `${singular}e`);
  } else {
    traps.push(`${singular}en`, `${singular}s`, `${singular}e`, `${singular}er`);
  }

  for (const pl of actualPlurals) {
    const withoutUmlaut = pl
      .replace(/ä/g, "a")
      .replace(/ö/g, "o")
      .replace(/ü/g, "u")
      .replace(/Ä/g, "A")
      .replace(/Ö/g, "O")
      .replace(/Ü/g, "U");
    if (withoutUmlaut !== pl) {
      traps.unshift(withoutUmlaut);
    }
  }

  return traps.filter((candidate) => !actualSet.has(candidate));
}

function prioritizeActivePools(...pools) {
  const activeParts = pools.map((list) =>
    shuffleArray(list.filter((item) => !isWordHidden(item.id)))
  );
  const hiddenParts = pools.map((list) =>
    shuffleArray(list.filter((item) => isWordHidden(item.id)))
  );
  return [...activeParts.flat(), ...hiddenParts.flat()];
}

function buildChoiceOptions(word) {
  const options = [];
  const seenLabels = new Set();

  function addOption(label, isCorrect) {
    if (!label || seenLabels.has(label)) {
      return false;
    }
    seenLabels.add(label);
    options.push({ label, isCorrect });
    return true;
  }

  if (word.category === "noun") {
    const correctLabel = formatNounChoicePrimary(word);
    addOption(correctLabel, true);

    const sgMain = toArray(word.singular)[0];
    const plList = toArray(word.plural);
    const plMain = plList[0];

    if (word.onlyPlural) {
      addOption(`die ${plMain} (nur Singular)`, false);
      addOption(`der ${plMain}, die ${plMain}`, false);
      addOption(`das ${plMain}, die ${plMain}s`, false);
    } else if (word.onlySingular) {
      const otherArticles = ["der", "die", "das"].filter((a) => a !== word.article);
      for (const art of otherArticles) {
        addOption(`${art} ${sgMain} (nur Singular)`, false);
      }
      addOption(`${word.article} ${sgMain}, die ${sgMain}s`, false);
    } else {
      const otherArticles = shuffleArray(
        ["der", "die", "das"].filter((a) => a !== word.article)
      );
      addOption(`${otherArticles[0]} ${sgMain}, die ${plMain}`, false);

      const trapPlurals = buildNounPluralTraps(sgMain, plList);
      if (trapPlurals.length > 0) {
        addOption(`${word.article} ${sgMain}, die ${trapPlurals[0]}`, false);
      }
      if (otherArticles[1]) {
        addOption(`${otherArticles[1]} ${sgMain}, die ${plMain}`, false);
      }
    }

    const otherNouns = ALL_WORDS.filter(
      (item) =>
        item.category === "noun" &&
        item.id !== word.id &&
        item.tr !== word.tr
    );
    for (const candidate of prioritizeActivePools(otherNouns)) {
      if (options.length >= 4) {
        break;
      }
      addOption(formatNounChoicePrimary(candidate), false);
    }
  } else {
    const forbidden = new Set([word.de, ...toArray(word.alt)]);
    addOption(word.de, true);

    const hasPhraseOverlap = (item) =>
      [item.de, ...toArray(item.alt)].some((form) => forbidden.has(form));

    const sameCategory = ALL_WORDS.filter(
      (item) =>
        item.id !== word.id &&
        item.category === word.category &&
        item.tr !== word.tr &&
        !hasPhraseOverlap(item)
    );
    const fallbackPool = ALL_WORDS.filter(
      (item) =>
        item.id !== word.id &&
        item.category !== "noun" &&
        item.category !== word.category &&
        item.tr !== word.tr &&
        !hasPhraseOverlap(item)
    );
    for (const candidate of prioritizeActivePools(sameCategory, fallbackPool)) {
      if (options.length >= 4) {
        break;
      }
      addOption(candidate.de, false);
    }
  }

  return shuffleArray(options.slice(0, 4));
}

/* Card Rendering & Round Progress */

function isRoundModeSupported(mode = appState.settings.mode) {
  return mode !== "due" && mode !== "mistakes";
}

function isLessonScopedMode(mode = appState.settings.mode) {
  return mode !== "due" && mode !== "mistakes";
}

function getEffectiveRoundTarget() {
  if (!isRoundModeSupported()) {
    return 0;
  }
  const setting = appState.settings.roundSize || "off";
  if (setting === "10") return 10;
  if (setting === "20") return 20;
  return 0;
}

function shouldTriggerRoundSummary() {
  const target = getEffectiveRoundTarget();
  return target > 0 && runtime.roundAnswered >= target;
}

function shouldTriggerDueSummary() {
  if (appState.settings.mode !== "due") {
    return false;
  }
  const dueStats = normalizeDailyDueState(appState.dailyDue);
  return dueStats.answered > 0 && getDueWords().length === 0;
}

function updateRoundProgressBar() {
  if (!els.roundProgressTrack || !els.roundProgressFill) {
    return;
  }
  if (
    appState.settings.mode === "due" &&
    runtime.dueInitialCount > 0 &&
    !runtime.showingRoundSummary
  ) {
    const remaining = getDueWords().length;
    const completed = Math.max(0, runtime.dueInitialCount - remaining);
    const pct = Math.min(
      100,
      Math.round((completed / runtime.dueInitialCount) * 100)
    );
    els.roundProgressTrack.hidden = false;
    els.roundProgressFill.classList.remove("is-mistakes-fill");
    els.roundProgressFill.classList.add("is-due-fill");
    els.roundProgressFill.style.width = `${pct}%`;
    return;
  }
  els.roundProgressFill.classList.remove("is-due-fill");
  els.roundProgressFill.classList.toggle(
    "is-mistakes-fill",
    appState.settings.mode === "mistakes"
  );
  const target = getEffectiveRoundTarget();
  if (target === 0 || (!runtime.currentWord && !runtime.showingRoundSummary)) {
    els.roundProgressTrack.hidden = true;
    els.roundProgressFill.style.width = "0%";
    return;
  }
  els.roundProgressTrack.hidden = false;
  const pct = Math.min(100, Math.round((runtime.roundAnswered / target) * 100));
  els.roundProgressFill.style.width = `${pct}%`;
}

function populateBoxPips(container, wordId) {
  if (!container) {
    return;
  }
  container.innerHTML = "";
  const card = appState.cards[wordId];
  const rawBox = card && card.seen ? card.box : 0;
  const debt = sanitizeDebt(card?.debt);
  const activeCount = card && card.correct > 0 && debt === 0 ? rawBox : 0;
  const isBox5 = activeCount === 5;
  container.classList.toggle("is-box5", isBox5);
  const label =
    activeCount === 0
      ? card && card.seen
        ? "Pekiştirme aşaması: 0 / 5"
        : "Yeni kelime"
      : isBox5
        ? `Kalıcı hafıza (5 / 5 · ${getBox5IntervalDays(card)} gün)`
        : activeCount >= 4
          ? `Öğrenildi (${activeCount} / 5)`
          : activeCount === 3
            ? "Pekiştirme aşaması: 3 / 5 (Yazmalı veya Boşluk ile Öğrenildi olur)"
            : `Pekiştirme aşaması: ${activeCount} / 5`;

  container.setAttribute("aria-label", label);
  container.title = label;

  if (isBox5) {
    const badge = document.createElement("span");
    badge.className = "box5-badge";
    badge.setAttribute("aria-hidden", "true");

    const svgNS = "http://www.w3.org/2000/svg";
    const star = document.createElementNS(svgNS, "svg");
    star.setAttribute("viewBox", "0 0 24 24");
    star.setAttribute("class", "box5-star");
    star.setAttribute("aria-hidden", "true");

    const polygon = document.createElementNS(svgNS, "polygon");
    polygon.setAttribute(
      "points",
      "12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
    );
    star.appendChild(polygon);

    const text = document.createElement("span");
    text.className = "box5-badge-label";
    text.textContent = "Kalıcı";

    badge.appendChild(star);
    badge.appendChild(text);
    container.appendChild(badge);
    return;
  }

  for (let i = 1; i <= 5; i += 1) {
    const pip = document.createElement("span");
    let cls = "box-pip";
    if (i <= activeCount) {
      cls += activeCount >= 4 ? " is-active is-mastered" : " is-active";
    }
    pip.className = cls;
    pip.setAttribute("aria-hidden", "true");
    container.appendChild(pip);
  }
}

function renderCardBoxPips(wordId) {
  populateBoxPips(els.cardBoxPips, wordId);
}

function resetRoundTracker() {
  runtime.roundAnswered = 0;
  runtime.roundCorrect = 0;
  runtime.roundMastered = 0;
  runtime.showingRoundSummary = false;
  runtime.showingDueSummary = false;
  runtime.roundCorrectWordIds.clear();
  runtime.vocabRetryQueue.clear();
  els.studyCard?.classList.remove("is-round-summary");
  if (els.cardRoundSummary) {
    els.cardRoundSummary.hidden = true;
  }
  if (els.btnNext) {
    els.btnNext.textContent = "Sonraki kart";
  }
  updateRoundProgressBar();
}

function showRoundSummary({ dueComplete = false } = {}) {
  closeDictExamplePopover();
  runtime.showingRoundSummary = true;
  runtime.showingDueSummary = Boolean(dueComplete);

  els.cardActiveBody.hidden = true;
  els.cardEmptyState.hidden = true;
  els.studyCard.classList.add("is-round-summary");
  els.studyCard.dataset.gender = "resolved";
  els.studyCard.classList.remove("is-advancing");
  void els.studyCard.offsetWidth;
  els.studyCard.classList.add("is-advancing");
  updateRoundProgressBar();

  const dueStats = dueComplete ? normalizeDailyDueState(appState.dailyDue) : null;
  const totalAnswered = dueComplete ? dueStats.answered : runtime.roundAnswered;
  const totalCorrect = dueComplete ? dueStats.correct : runtime.roundCorrect;
  const totalMastered = dueComplete ? dueStats.mastered : runtime.roundMastered;
  const accuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const wrongCount = Math.max(0, totalAnswered - totalCorrect);

  const dailyGrammar = normalizeDailyGrammarState(appState.dailyGrammar);
  const grammarRemaining = Math.max(0, GRAMMAR_ROUND_SIZE - dailyGrammar.answered);
  const showGrammarCta = dueComplete && grammarRemaining > 0;

  if (els.roundSummaryKicker) {
    els.roundSummaryKicker.textContent = dueComplete
      ? grammarRemaining > 0
        ? "Tam Gün: 1/2 — Kural kaldı"
        : "Tam Gün · 2/2"
      : appState.settings.mode === "mistakes"
        ? "Zorlandıklarım özeti"
        : "Tur özeti";
  }
  if (els.roundSummaryGoalPill) {
    els.roundSummaryGoalPill.textContent = `Bugün ${appState.daily.count} kart`;
  }
  if (els.roundSummaryHeroValue) {
    els.roundSummaryHeroValue.textContent = `%${accuracy}`;
  }
  if (els.roundSummaryTitle) {
    els.roundSummaryTitle.textContent = dueComplete
      ? `${totalAnswered} kartlık günlük tekrar tamamlandı`
      : `${totalAnswered} kartlık tur tamamlandı`;
  }
  if (els.roundSummaryDetail) {
    els.roundSummaryDetail.textContent = `${totalCorrect} doğru, ${wrongCount} yanlış`;
  }

  if (els.roundSummaryMastered) {
    if (totalMastered > 0) {
      els.roundSummaryMastered.textContent = dueComplete
        ? `Bugünkü tekrarda ${totalMastered} kelime "Öğrenildi" seviyesine geçti.`
        : `Bu turda ${totalMastered} kelime "Öğrenildi" seviyesine geçti.`;
      els.roundSummaryMastered.hidden = false;
    } else {
      els.roundSummaryMastered.hidden = true;
      els.roundSummaryMastered.textContent = "";
    }
  }

  if (els.btnRoundGrammar) {
    els.btnRoundGrammar.hidden = !showGrammarCta;
    els.btnRoundGrammar.textContent = `Kural Turunu Bitir (${grammarRemaining})`;
  }

  if (els.btnRoundContinue) {
    els.btnRoundContinue.textContent = dueComplete
      ? "Karma moda geç"
      : "Yeni tura başla";
    els.btnRoundContinue.className = showGrammarCta ? "btn-secondary" : "btn-primary";
  }

  if (els.btnRoundMistakes) {
    els.btnRoundMistakes.hidden =
      getActiveMistakeCount() === 0 || appState.settings.mode === "mistakes";
  }

  if (els.cardRoundSummary) {
    els.cardRoundSummary.hidden = false;
  }

  announce(dueComplete ? "Günün Kartları tamamlandı." : "Tur tamamlandı.");
  aiTutor?.refreshContext();

  if (!els.backupDialog.open && runtime.activeTab === "study") {
    window.setTimeout(() => {
      if (!els.backupDialog.open && runtime.activeTab === "study") {
        (showGrammarCta ? els.btnRoundGrammar : els.btnRoundContinue)?.focus();
      }
    }, 10);
  }
}

function continueFromRoundSummary() {
  if (runtime.showingDueSummary) {
    appState.settings.mode = "mixed";
    saveState({ sync: false, preserveTimestamp: true });
    resetRoundTracker();
    maybeAutoCloseAi();
    showNextCard();
    return;
  }
  resetRoundTracker();
  maybeAutoCloseAi();
  showNextCard();
}

function advanceAfterAnswer() {
  if (shouldTriggerDueSummary()) {
    showRoundSummary({ dueComplete: true });
    return;
  }
  if (shouldTriggerRoundSummary()) {
    showRoundSummary();
    return;
  }
  maybeAutoCloseAi();
  showNextCard();
}

function showNextCard({ preserveWord = false } = {}) {
  runtime.lastWrongSnapshot = null;
  closeDictExamplePopover();
  const target = getEffectiveRoundTarget();
  if (target > 0 && runtime.roundAnswered >= target) {
    resetRoundTracker();
  } else {
    runtime.showingRoundSummary = false;
    runtime.showingDueSummary = false;
    els.studyCard?.classList.remove("is-round-summary");
    if (els.cardRoundSummary) {
      els.cardRoundSummary.hidden = true;
    }
    if (els.btnNext) {
      els.btnNext.textContent = "Sonraki kart";
    }
  }
  const pool = getActiveStudyPool();
  updateTopControls();

  if (pool.length === 0) {
    if (
      appState.settings.mode === "due" &&
      normalizeDailyDueState(appState.dailyDue).answered > 0
    ) {
      showRoundSummary({ dueComplete: true });
      return;
    }
    const lessonAllWords = getWordsForLesson(appState.settings.lesson);
    const hiddenInLesson = lessonAllWords.filter((w) => isWordHidden(w.id)).length;

    runtime.currentWord = null;
    runtime.currentCloze = null;
    els.promptTr.classList.remove("is-cloze-prompt");
    updateRoundProgressBar();
    els.cardActiveBody.hidden = true;
    els.cardEmptyState.hidden = false;
    els.studyCard.dataset.gender = "neutral";
    els.emptyOpenHidden.hidden = true;

    if (appState.settings.mode === "due") {
      els.emptyTitle.textContent = "Bugünün tekrarları tamamlandı";
      els.emptyDesc.textContent =
        "Vakti gelmiş tüm kartları bitirdiniz. Yeni kelimeler çalışmak için Karma moda geçebilirsiniz.";
      els.emptySwitchMixed.hidden = false;
      els.emptyAllLessons.hidden = true;
    } else if (appState.settings.mode === "mistakes") {
      els.emptyTitle.textContent = "Zorlandığınız kelime yok";
      els.emptyDesc.textContent =
        "Yanlış yaptığınız kelimeler burada toplanır ve art arda iki kez doğru bilene kadar sıkça karşınıza çıkar.";
      els.emptySwitchMixed.hidden = false;
      els.emptyAllLessons.hidden = true;
    } else if (appState.settings.mode === "articles") {
      const hasAnyNounInLesson = lessonAllWords.some(
        (w) => w.category === "noun"
      );
      els.emptyTitle.textContent = "Artikel sorusu bulunamadı";
      els.emptyDesc.textContent = hasAnyNounInLesson
        ? "Bu dersteki tüm isimler gizlenmiş. Gizlenenler bölümünden tekrar çalışmaya alabilirsiniz."
        : "Bu derste artikel çalışılacak isim bulunmuyor.";
      els.emptySwitchMixed.hidden = false;
      els.emptyAllLessons.hidden = appState.settings.lesson === "all";
      els.emptyOpenHidden.hidden = !hasAnyNounInLesson;
    } else if (appState.settings.mode === "cloze") {
      const hasAnyClozeInLesson = lessonAllWords.some((w) =>
        Boolean(buildClozeForWord(w))
      );
      els.emptyTitle.textContent = "Boşluk sorusu bulunamadı";
      els.emptyDesc.textContent = hasAnyClozeInLesson
        ? "Bu dersteki uygun kelimeler gizlenmiş. Gizlenenler bölümünden tekrar çalışmaya alabilirsiniz."
        : "Bu derste cümle içi boşluk doldurma için uygun örnek bulunamadı.";
      els.emptySwitchMixed.hidden = false;
      els.emptyAllLessons.hidden = appState.settings.lesson === "all";
      els.emptyOpenHidden.hidden = !hasAnyClozeInLesson;
    } else if (hiddenInLesson > 0 && hiddenInLesson === lessonAllWords.length) {
      els.emptyTitle.textContent =
        appState.settings.lesson === "all"
          ? "Tüm kelimeler gizlendi"
          : "Bu dersteki tüm kelimeler gizlendi";
      els.emptyDesc.textContent =
        "Kelime Sözlüğü'ndeki Gizlenenler filtresinden istediğiniz kelimeleri tekrar çalışmaya alabilirsiniz.";
      els.emptySwitchMixed.hidden = true;
      els.emptyAllLessons.hidden = appState.settings.lesson === "all";
      els.emptyOpenHidden.hidden = false;
    } else {
      els.emptyTitle.textContent = "Bu derste kelime bulunamadı";
      els.emptyDesc.textContent = "Farklı bir ders seçerek çalışmaya devam edebilirsiniz.";
      els.emptySwitchMixed.hidden = true;
      els.emptyAllLessons.hidden = false;
    }
    return;
  }

  els.cardEmptyState.hidden = true;
  els.cardActiveBody.hidden = false;

  const canPreserve =
    preserveWord &&
    !runtime.answered &&
    !runtime.showingRoundSummary &&
    runtime.currentWord &&
    pool.some((item) => item.id === runtime.currentWord.id);
  const word = canPreserve ? runtime.currentWord : pickNextWord(pool);
  const questionType = decideQuestionType(word);
  const clozeData = questionType === "cloze" ? buildClozeForWord(word) : null;

  runtime.currentWord = word;
  runtime.currentCloze = clozeData;
  runtime.lastWordId = word.id;
  if (runtime.recentWordIds[runtime.recentWordIds.length - 1] !== word.id) {
    runtime.recentWordIds.push(word.id);
    if (runtime.recentWordIds.length > 12) {
      runtime.recentWordIds.shift();
    }
  }
  runtime.answered = false;
  runtime.typoRetryUsed = false;
  runtime.selectedArticle = null;
  runtime.currentQuestionType = questionType;
  runtime.currentOptions =
    questionType === "choice" ? buildChoiceOptions(word) : [];
  resetCardTimer();
  updateRoundProgressBar();

  els.studyCard.classList.remove("is-advancing");
  void els.studyCard.offsetWidth;
  els.studyCard.classList.add("is-advancing");

  const isMasteredBox5 = isCardBox5Mastered(appState.cards[word.id]);
  els.studyCard.classList.toggle("is-mastered-box5", isMasteredBox5);
  els.studyCard.classList.remove("is-box5-graduated");

  els.cardLessonLabel.textContent = `${word.level}, ${word.lesson}`;
  renderCardBoxPips(word.id);
  els.cardKindLabel.textContent =
    questionType === "cloze" ? "Cümle İçi Boşluk" : getKindLabel(word);
  els.promptTr.classList.toggle("is-cloze-prompt", questionType === "cloze");

  const speechReady = isAnySpeechAvailable();

  if (questionType === "cloze" && clozeData) {
    els.studyCard.dataset.gender = "neutral";
    els.promptTr.textContent = "";
    if (clozeData.before) {
      els.promptTr.appendChild(document.createTextNode(clozeData.before));
    }
    const blankSpan = document.createElement("span");
    blankSpan.className = "cloze-blank";
    blankSpan.setAttribute("role", "img");
    blankSpan.setAttribute("aria-label", "boşluk");
    blankSpan.textContent = "…";
    els.promptTr.appendChild(blankSpan);
    if (clozeData.after) {
      els.promptTr.appendChild(document.createTextNode(clozeData.after));
    }
    els.promptHint.textContent = clozeData.trCue;
    els.promptHint.hidden = !clozeData.trCue;
    if (els.btnRevealHint) {
      els.btnRevealHint.hidden = true;
    }
    els.btnSpeakPrompt.hidden = true;
  } else if (questionType === "articles") {
    els.studyCard.dataset.gender = "neutral";
    els.promptTr.textContent = getSpokenGermanForWord(word, false);
    els.promptHint.textContent = word.tr;
    els.promptHint.hidden = false;
    if (els.btnRevealHint) {
      els.btnRevealHint.hidden = true;
    }
    els.btnSpeakPrompt.hidden = !speechReady;
  } else {
    els.studyCard.dataset.gender = "neutral";
    els.promptTr.textContent = word.tr;
    if (word.hint) {
      els.promptHint.textContent = word.hint;
      if (isMasteredBox5) {
        els.promptHint.hidden = true;
        if (els.btnRevealHint) {
          els.btnRevealHint.hidden = false;
        }
      } else {
        els.promptHint.hidden = false;
        if (els.btnRevealHint) {
          els.btnRevealHint.hidden = true;
        }
      }
    } else {
      els.promptHint.hidden = true;
      els.promptHint.textContent = "";
      if (els.btnRevealHint) {
        els.btnRevealHint.hidden = true;
      }
    }
    els.btnSpeakPrompt.hidden = true;
  }

  resetAiCoachUI(null);
  els.feedbackArea.hidden = true;
  els.inputGuidance.hidden = true;
  els.inputGuidance.textContent = "";

  if (questionType === "cloze") {
    renderClozeView();
  } else if (questionType === "articles") {
    renderArticleDrillView();
  } else if (questionType === "choice") {
    renderChoiceView();
  } else {
    renderTypingView(word);
  }
  aiTutor?.refreshContext();
}

function renderClozeView() {
  els.choiceArea.hidden = true;
  els.articleDrillArea.hidden = true;
  els.typingArea.hidden = false;
  els.typingActions.hidden = false;
  els.nounFields.hidden = true;
  els.phraseFields.hidden = false;

  els.inputPhrase.value = "";
  els.inputPhrase.disabled = false;
  els.inputPhraseLabel.textContent = "Boşluğa gelecek Almanca kelime / ifade";
  els.inputPhrase.placeholder = "Eksik kelimeyi yazın";

  if (!els.backupDialog.open && runtime.activeTab === "study") {
    window.setTimeout(() => {
      if (!els.backupDialog.open && runtime.activeTab === "study") {
        els.inputPhrase.focus();
      }
    }, 10);
  }
}

function renderChoiceView() {
  els.typingArea.hidden = true;
  els.articleDrillArea.hidden = true;
  els.choiceArea.hidden = false;
  els.choiceActions.hidden = false;
  els.choiceList.innerHTML = "";

  runtime.currentOptions.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.dataset.index = String(index);

    const keySpan = document.createElement("span");
    keySpan.className = "choice-key";
    keySpan.textContent = String(index + 1);

    const textSpan = document.createElement("span");
    appendSeparableText(textSpan, option.label);

    btn.appendChild(keySpan);
    btn.appendChild(textSpan);
    btn.addEventListener("click", () => handleChoiceSelect(index));
    els.choiceList.appendChild(btn);
  });
}

function renderArticleDrillView() {
  els.typingArea.hidden = true;
  els.choiceArea.hidden = true;
  els.articleDrillArea.hidden = false;
  els.articleDrillActions.hidden = false;

  for (const btn of els.articleDrillBtns) {
    btn.disabled = false;
    btn.classList.remove("is-correct", "is-wrong");
  }
}

function renderTypingView(word) {
  els.choiceArea.hidden = true;
  els.articleDrillArea.hidden = true;
  els.typingArea.hidden = false;
  els.typingActions.hidden = false;

  for (const btn of els.articleBtns) {
    btn.classList.remove("is-selected");
    btn.setAttribute("aria-pressed", "false");
    btn.disabled = false;
  }

  els.inputSingular.value = "";
  els.inputPlural.value = "";
  els.inputPhrase.value = "";
  els.inputSingular.disabled = false;
  els.inputPlural.disabled = false;
  els.inputPhrase.disabled = false;

  els.inputPhraseLabel.textContent = "Almanca karşılığı";
  els.inputPhrase.placeholder = "Almanca ifadeyi yazın";

  if (word.category === "noun") {
    els.nounFields.hidden = false;
    els.phraseFields.hidden = true;
    applyNounFieldLocks();
    if (!els.backupDialog.open && runtime.activeTab === "study") {
      window.setTimeout(() => {
        if (!els.backupDialog.open && runtime.activeTab === "study") {
          const target = !els.inputSingular.disabled
            ? els.inputSingular
            : els.inputPlural;
          target.focus();
        }
      }, 10);
    }
  } else {
    els.nounFields.hidden = true;
    els.phraseFields.hidden = false;
    if (!els.backupDialog.open && runtime.activeTab === "study") {
      window.setTimeout(() => {
        if (!els.backupDialog.open && runtime.activeTab === "study") {
          els.inputPhrase.focus();
        }
      }, 10);
    }
  }
}

function applyNounFieldLocks() {
  const word = runtime.currentWord;
  if (!word || word.category !== "noun") {
    return;
  }

  const disableSingular = runtime.selectedArticle === "nur Pl.";
  const disablePlural = runtime.selectedArticle === "nur Sg.";

  els.inputSingular.disabled = disableSingular;
  if (disableSingular) {
    els.inputSingular.value = "";
    els.singularLockNote.textContent =
      "nur Pl. seçildiği için tekil alanı kilitli";
    els.singularLockNote.hidden = false;
  } else {
    els.singularLockNote.hidden = true;
  }

  els.inputPlural.disabled = disablePlural;
  if (disablePlural) {
    els.inputPlural.value = "";
    els.pluralLockNote.textContent =
      "nur Sg. seçildiği için çoğul alanı kilitli";
    els.pluralLockNote.hidden = false;
  } else {
    els.pluralLockNote.hidden = true;
  }
}

/* Text Normalization & Validation */

function inspectAccidentalArticle(rawValue, expectedList, expectedArticle) {
  const match = rawValue.match(/^(der|die|das)\s+(.+)$/i);
  if (!match) {
    return {
      cleaned: rawValue,
      strippedArticleTip: false,
      conflictingArticle: null
    };
  }
  const expectedHasArticle = expectedList.some((item) =>
    /^(der|die|das)\s+/i.test(item)
  );
  if (expectedHasArticle) {
    return {
      cleaned: rawValue,
      strippedArticleTip: false,
      conflictingArticle: null
    };
  }
  const typedArticle = match[1].toLowerCase();
  const candidate = collapseSpaces(match[2]);
  if (expectedArticle && typedArticle === expectedArticle.toLowerCase()) {
    return {
      cleaned: candidate,
      strippedArticleTip: true,
      conflictingArticle: null
    };
  }
  return {
    cleaned: rawValue,
    strippedArticleTip: false,
    conflictingArticle: typedArticle
  };
}

function foldDiacritics(str) {
  return str
    .toLowerCase()
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/é/g, "e")
    .replace(/ß/g, "ss");
}

function detectSpecialCharTips(userText, expectedList) {
  const userLower = userText.toLowerCase();
  const userFolded = foldDiacritics(userText);

  let needsEszett = false;
  let needsUmlaut = false;

  for (const exp of expectedList) {
    if (foldDiacritics(exp) !== userFolded) {
      continue;
    }
    if (exp.includes("ß") && !userText.includes("ß")) {
      needsEszett = true;
    }
    const expWithoutEszett = exp.toLowerCase().replace(/ß/g, "ss");
    const userWithoutEszett = userLower.replace(/ß/g, "ss");
    if (expWithoutEszett !== userWithoutEszett) {
      needsUmlaut = true;
    }
  }

  return { needsEszett, needsUmlaut };
}

function checkNounCapitalization(candidate, expected) {
  if (candidate === expected) {
    return { hasLowercaseIssue: false, isAllCaps: false };
  }
  const allCaps =
    candidate.length > 1 &&
    candidate === candidate.toLocaleUpperCase("de-DE") &&
    expected !== expected.toLocaleUpperCase("de-DE");
  if (allCaps) {
    return { hasLowercaseIssue: false, isAllCaps: true };
  }
  for (let i = 0; i < expected.length; i += 1) {
    const expChar = expected[i];
    const gotChar = candidate[i];
    if (expChar !== expChar.toLowerCase() && gotChar === expChar.toLowerCase()) {
      return { hasLowercaseIssue: true, isAllCaps: false };
    }
  }
  return { hasLowercaseIssue: false, isAllCaps: false };
}

function normalizeTypoCompare(str) {
  return normalizeApostrophes(collapseSpaces(String(str || "")))
    .replace(/[.!?]+$/g, "")
    .replace(/,\s*/g, " ")
    .replace(/'/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

function isWithinOneEdit(a, b) {
  if (!a || !b || a === b || b.length < 4) {
    return false;
  }
  const diff = a.length - b.length;
  if (Math.abs(diff) > 1) {
    return false;
  }
  if (diff === 0) {
    let i = 0;
    while (i < a.length && a[i] === b[i]) {
      i += 1;
    }
    if (a.slice(i + 1) === b.slice(i + 1)) {
      return true;
    }
    return (
      i + 1 < a.length &&
      a[i] === b[i + 1] &&
      a[i + 1] === b[i] &&
      a.slice(i + 2) === b.slice(i + 2)
    );
  }
  if (diff === -1) {
    let i = 0;
    while (i < a.length && a[i] === b[i]) {
      i += 1;
    }
    return a.slice(i) === b.slice(i + 1);
  }
  let i = 0;
  while (i < b.length && a[i] === b[i]) {
    i += 1;
  }
  return a.slice(i + 1) === b.slice(i);
}

function isNearTypoMatch(candidate, expectedList, forbiddenList = []) {
  const cand = normalizeTypoCompare(candidate);
  if (!cand) {
    return false;
  }
  const forbiddenSet = new Set(
    toArray(forbiddenList).map(normalizeTypoCompare).filter(Boolean)
  );
  if (forbiddenSet.has(cand)) {
    return false;
  }
  const expectedNormalized = toArray(expectedList).map(normalizeTypoCompare).filter(Boolean);
  const expectedSet = new Set(expectedNormalized);
  if (VOCAB_SINGLE_WORDS.has(cand) && !expectedSet.has(cand)) {
    return false;
  }
  for (const exp of expectedNormalized) {
    if (isWithinOneEdit(cand, exp)) {
      return true;
    }
  }
  return false;
}

function evaluateGermanWord(
  rawInput,
  expectedValue,
  expectedArticle,
  forbiddenValues = []
) {
  const expectedList = toArray(expectedValue);
  const trimmed = collapseSpaces(rawInput);

  if (!trimmed) {
    return {
      ok: false,
      userDisplay: "(Boş bırakıldı)",
      expectedDisplay: expectedList.join(" / "),
      lowercaseTip: false,
      allCapsTip: false,
      strippedArticleTip: false,
      conflictingArticle: null,
      umlautTip: false,
      eszettTip: false,
      nearTypo: false
    };
  }

  const articleInfo = inspectAccidentalArticle(
    trimmed,
    expectedList,
    expectedArticle
  );
  const candidate = articleInfo.cleaned;

  if (articleInfo.conflictingArticle) {
    return {
      ok: false,
      userDisplay: trimmed,
      expectedDisplay: expectedList.join(" / "),
      lowercaseTip: false,
      allCapsTip: false,
      strippedArticleTip: false,
      conflictingArticle: articleInfo.conflictingArticle,
      umlautTip: false,
      eszettTip: false,
      nearTypo: false
    };
  }

  for (const expected of expectedList) {
    if (candidate === expected) {
      return {
        ok: true,
        userDisplay: trimmed,
        expectedDisplay: expectedList.join(" / "),
        lowercaseTip: false,
        allCapsTip: false,
        strippedArticleTip: articleInfo.strippedArticleTip,
        conflictingArticle: null,
        umlautTip: false,
        eszettTip: false,
        nearTypo: false
      };
    }
  }

  for (const expected of expectedList) {
    if (candidate.toLowerCase() === expected.toLowerCase()) {
      const cap = checkNounCapitalization(candidate, expected);
      return {
        ok: true,
        userDisplay: trimmed,
        expectedDisplay: expectedList.join(" / "),
        lowercaseTip: cap.hasLowercaseIssue,
        allCapsTip: cap.isAllCaps,
        strippedArticleTip: articleInfo.strippedArticleTip,
        conflictingArticle: null,
        umlautTip: false,
        eszettTip: false,
        nearTypo: false
      };
    }
  }

  const charTips = detectSpecialCharTips(candidate, expectedList);
  return {
    ok: false,
    userDisplay: trimmed,
    expectedDisplay: expectedList.join(" / "),
    lowercaseTip: false,
    allCapsTip: false,
    strippedArticleTip: articleInfo.strippedArticleTip,
    conflictingArticle: null,
    umlautTip: charTips.needsUmlaut,
    eszettTip: charTips.needsEszett,
    nearTypo: isNearTypoMatch(candidate, expectedList, forbiddenValues)
  };
}

function classifyPhraseCaseTip(candidate, expected, word) {
  if (candidate === expected) {
    return null;
  }
  if (word.category === "verb") {
    return "İpucu: Almanca fiil mastarları küçük harfle yazılır.";
  }
  if (expected.includes("Ihnen") && /\bihnen\b/.test(candidate)) {
    return "İpucu: Resmi hitapta \"Ihnen\" kelimesi büyük harfle başlar.";
  }
  if (/\bSie\b/.test(expected) && /\bsie\b/.test(candidate)) {
    return "İpucu: Resmi hitapta \"Sie\" zamiri daima büyük harfle yazılır.";
  }
  const expTokens = expected.replace(/[,!?.'’]/g, " ").split(/\s+/);
  const gotTokens = candidate.replace(/[,!?.'’]/g, " ").split(/\s+/);
  for (let i = 0; i < expTokens.length; i += 1) {
    const eTok = expTokens[i];
    const gTok = gotTokens[i];
    if (
      eTok &&
      gTok &&
      eTok[0] !== eTok[0].toLowerCase() &&
      gTok[0] === eTok[0].toLowerCase()
    ) {
      return "İpucu: Almancada cümle başı ve isimler büyük harfle başlar.";
    }
  }
  return null;
}

function evaluatePhrase(rawInput, word) {
  const expectedList = [word.de, ...toArray(word.alt)];
  const clean = (s) =>
    normalizeApostrophes(collapseSpaces(stripSeparablePipe(s)))
      .replace(/[.!?]+$/g, "")
      .trim();
  const stripCommasAndApos = (s) =>
    s.replace(/,\s*/g, " ").replace(/'/g, "").replace(/\s+/g, " ").trim();

  const candidate = clean(rawInput);
  if (!candidate) {
    return {
      ok: false,
      caseTip: null,
      eszettTip: false,
      umlautTip: false,
      nearTypo: false
    };
  }

  for (const expected of expectedList) {
    const cleanExpected = clean(expected);
    if (candidate === cleanExpected) {
      return {
        ok: true,
        caseTip: null,
        eszettTip: false,
        umlautTip: false,
        nearTypo: false
      };
    }
  }

  for (const expected of expectedList) {
    const cleanExpected = clean(expected);
    if (candidate.toLowerCase() === cleanExpected.toLowerCase()) {
      return {
        ok: true,
        caseTip: classifyPhraseCaseTip(candidate, cleanExpected, word),
        eszettTip: false,
        umlautTip: false,
        nearTypo: false
      };
    }
    if (
      stripCommasAndApos(candidate).toLowerCase() ===
      stripCommasAndApos(cleanExpected).toLowerCase()
    ) {
      return {
        ok: true,
        caseTip: classifyPhraseCaseTip(candidate, cleanExpected, word),
        eszettTip: false,
        umlautTip: false,
        nearTypo: false
      };
    }
  }

  const cleanExpectedList = expectedList.map(clean);
  const charTips = detectSpecialCharTips(candidate, cleanExpectedList);
  return {
    ok: false,
    caseTip: null,
    eszettTip: charTips.needsEszett,
    umlautTip: charTips.needsEszett ? false : charTips.needsUmlaut,
    nearTypo: isNearTypoMatch(candidate, cleanExpectedList)
  };
}

function evaluateClozeAnswer(rawInput, targetOrList, word, isSentenceStart = false) {
  const candidate = stripSentencePunct(stripSeparablePipe(rawInput));
  const stripCommasAndApos = (s) =>
    s.replace(/,\s*/g, " ").replace(/'/g, "").replace(/\s+/g, " ").trim();
  const cleanTargets = [
    ...new Set(toArray(targetOrList).map(stripSentencePunct).filter(Boolean))
  ];
  if (!candidate || cleanTargets.length === 0) {
    return {
      ok: false,
      matchedTarget: null,
      caseTip: null,
      eszettTip: false,
      umlautTip: false,
      nearTypo: false
    };
  }

  for (const cleanTarget of cleanTargets) {
    if (candidate === cleanTarget) {
      return {
        ok: true,
        matchedTarget: cleanTarget,
        caseTip: null,
        eszettTip: false,
        umlautTip: false,
        nearTypo: false
      };
    }
  }

  for (const cleanTarget of cleanTargets) {
    if (
      candidate.toLowerCase() === cleanTarget.toLowerCase() ||
      stripCommasAndApos(candidate).toLowerCase() ===
        stripCommasAndApos(cleanTarget).toLowerCase()
    ) {
      let caseTip = null;
      if (word.category === "noun") {
        const cap = checkNounCapitalization(candidate, cleanTarget);
        if (cap.hasLowercaseIssue) {
          caseTip = "İpucu: Almanca isimler büyük harfle başlar.";
        } else if (cap.isAllCaps) {
          caseTip = "İpucu: Yalnızca kelimenin baş harfini büyük yazın.";
        }
      } else if (
        isSentenceStart &&
        cleanTarget[0] !== cleanTarget[0].toLowerCase() &&
        candidate[0] === cleanTarget[0].toLowerCase()
      ) {
        caseTip = /\bSie\b/.test(word.de || "")
          ? "İpucu: Resmi hitapta \"Sie\" zamiri daima büyük harfle yazılır."
          : "İpucu: Cümle başı büyük harfle başlar.";
      } else {
        caseTip = classifyPhraseCaseTip(candidate, cleanTarget, word);
      }
      return {
        ok: true,
        matchedTarget: cleanTarget,
        caseTip,
        eszettTip: false,
        umlautTip: false,
        nearTypo: false
      };
    }
  }

  const charTips = detectSpecialCharTips(candidate, cleanTargets);
  return {
    ok: false,
    matchedTarget: null,
    caseTip: null,
    eszettTip: charTips.needsEszett,
    umlautTip: charTips.needsEszett ? false : charTips.needsUmlaut,
    nearTypo: isNearTypoMatch(candidate, cleanTargets)
  };
}

/* Submission Handlers */

function handleTypingSubmit() {
  if (runtime.answered || !runtime.currentWord) {
    return;
  }

  const word = runtime.currentWord;
  els.inputGuidance.hidden = true;

  if (runtime.currentQuestionType === "cloze" && runtime.currentCloze) {
    const raw = collapseSpaces(els.inputPhrase.value);
    if (!raw) {
      els.inputGuidance.textContent =
        "Boşluğa gelecek kelimeyi yazın veya \"Kartı atla\" ile sıradaki karta geçin.";
      els.inputGuidance.hidden = false;
      els.inputPhrase.focus();
      return;
    }

    const acceptedList =
      runtime.currentCloze.acceptedTargets || [runtime.currentCloze.target];
    const res = evaluateClozeAnswer(
      raw,
      acceptedList,
      word,
      runtime.currentCloze.isSentenceStart
    );
    if (!res.ok && !runtime.typoRetryUsed && res.nearTypo) {
      runtime.typoRetryUsed = true;
      els.inputGuidance.textContent =
        "Ufak bir yazım hatası var gibi görünüyor — kontrol edip tekrar deneyin.";
      els.inputGuidance.hidden = false;
      els.inputPhrase.focus();
      return;
    }
    const tips = [];
    if (res.caseTip) {
      tips.push(res.caseTip);
    }
    if (res.eszettTip) {
      tips.push("İpucu: Bu kelimede \"ss\" yerine \"ß\" harfi kullanılır.");
    }
    if (res.umlautTip) {
      tips.push("İpucu: Umlaut ve aksan işaretlerine dikkat edin (ä, ö, ü, é).");
    }

    const clozeDisplay = res.ok
      ? res.matchedTarget || runtime.currentCloze.target
      : acceptedList.join(" / ");

    finalizeTurn(word, res.ok, {
      clozeTarget: clozeDisplay,
      tip: tips.join(" ")
    });
    return;
  }

  if (word.category === "noun") {
    const rawSingularInput = collapseSpaces(els.inputSingular.value);
    const hasAnyInput =
      Boolean(runtime.selectedArticle) ||
      Boolean(rawSingularInput) ||
      Boolean(collapseSpaces(els.inputPlural.value));

    if (!hasAnyInput) {
      els.inputGuidance.textContent =
        "Kontrol etmek için en azından bir artikel seçin veya kelimeyi yazın; bilmiyorsanız \"Kartı atla\" düğmesini kullanabilirsiniz.";
      els.inputGuidance.hidden = false;
      return;
    }

    const expectedSingularHasArticle = toArray(word.singular).some((item) =>
      /^(der|die|das)\s+/i.test(item)
    );
    const inlineArticleMatch =
      !runtime.selectedArticle && !word.onlyPlural && !expectedSingularHasArticle
        ? rawSingularInput.match(/^(der|die|das)\s+(.+)$/i)
        : null;
    const inferredArticle = inlineArticleMatch
      ? inlineArticleMatch[1].toLowerCase()
      : null;
    const effectiveArticle = runtime.selectedArticle || inferredArticle;
    if (!effectiveArticle) {
      els.inputGuidance.textContent =
        "Artikel seçilmedi. Lütfen kontrol etmeden önce bir artikel seçin (der, die, das, nur Pl. veya nur Sg.).";
      els.inputGuidance.hidden = false;
      announce("Artikel seçilmedi. Lütfen bir artikel seçin.");
      return;
    }
    const singularEvalInput = inlineArticleMatch
      ? collapseSpaces(inlineArticleMatch[2])
      : els.inputSingular.value;

    let articleOk = false;
    let expectedArticleDisplay = word.article;

    if (word.onlySingular) {
      articleOk =
        effectiveArticle === word.article ||
        effectiveArticle === "nur Sg.";
      expectedArticleDisplay = `${word.article} (veya nur Sg.)`;
    } else if (word.onlyPlural) {
      articleOk = effectiveArticle === "nur Pl.";
      expectedArticleDisplay = "nur Pl.";
    } else {
      articleOk = effectiveArticle === word.article;
    }

    let singularResult;
    let extraOnlyPluralTip = false;
    if (word.onlyPlural) {
      const singularRaw = rawSingularInput;
      if (!singularRaw) {
        singularResult = {
          na: true,
          ok: true,
          expectedDisplay: "Tekil yok (nur Plural)",
          userDisplay: ""
        };
      } else {
        extraOnlyPluralTip = true;
        singularResult = {
          na: false,
          ok: false,
          expectedDisplay: "Tekil yok (nur Plural)",
          userDisplay: singularRaw
        };
      }
    } else {
      singularResult = {
        na: false,
        ...evaluateGermanWord(
          singularEvalInput,
          word.singular,
          word.article,
          []
        )
      };
    }

    let pluralResult;
    let extraOnlySingularTip = false;
    if (word.onlySingular) {
      const pluralRaw = collapseSpaces(els.inputPlural.value);
      if (!pluralRaw) {
        pluralResult = {
          na: true,
          ok: true,
          expectedDisplay: "Çoğul yok (nur Singular)",
          userDisplay: ""
        };
      } else {
        extraOnlySingularTip = true;
        pluralResult = {
          na: false,
          ok: false,
          expectedDisplay: "Çoğul yok (nur Singular)",
          userDisplay: pluralRaw
        };
      }
    } else {
      pluralResult = {
        na: false,
        ...evaluateGermanWord(
          els.inputPlural.value,
          word.plural,
          "die",
          []
        )
      };
    }

    const allCorrect = articleOk && singularResult.ok && pluralResult.ok;

    if (
      !allCorrect &&
      !runtime.typoRetryUsed &&
      articleOk &&
      !extraOnlyPluralTip &&
      !extraOnlySingularTip &&
      !singularResult.conflictingArticle &&
      !pluralResult.conflictingArticle &&
      (singularResult.ok || singularResult.nearTypo) &&
      (pluralResult.ok || pluralResult.nearTypo)
    ) {
      runtime.typoRetryUsed = true;
      if (!singularResult.ok && !pluralResult.ok) {
        els.inputGuidance.textContent =
          "Tekil ve çoğul yazılışında ufak yazım hatası var gibi — kontrol edip tekrar deneyin.";
        els.inputSingular.focus();
      } else if (!singularResult.ok) {
        els.inputGuidance.textContent =
          "Tekil yazılışında ufak bir yazım hatası var gibi — kontrol edip tekrar deneyin.";
        els.inputSingular.focus();
      } else {
        els.inputGuidance.textContent =
          "Çoğul yazılışında ufak bir yazım hatası var gibi — kontrol edip tekrar deneyin.";
        els.inputPlural.focus();
      }
      els.inputGuidance.hidden = false;
      return;
    }

    const tips = [];
    if (extraOnlyPluralTip) {
      tips.push(
        "İpucu: Bu isim yalnızca çoğul kullanılır; \"nur Pl.\" seçip tekil alanını boş bırakın."
      );
    }
    if (extraOnlySingularTip) {
      tips.push(
        "İpucu: Bu isim yalnızca tekil kullanılır; çoğul alanını boş bırakın veya \"nur Sg.\" seçin."
      );
    }
    if (singularResult.lowercaseTip || pluralResult.lowercaseTip) {
      tips.push("İpucu: Almanca isimler büyük harfle başlar.");
    } else if (singularResult.allCapsTip || pluralResult.allCapsTip) {
      tips.push("İpucu: Yalnızca kelimenin baş harfini büyük yazın.");
    }

    if (singularResult.conflictingArticle || pluralResult.conflictingArticle) {
      tips.push(
        "İpucu: Yazı alanının içine artikel eklemeyin; artikeli yalnızca üstteki düğmelerden seçin."
      );
    } else if (
      runtime.selectedArticle &&
      (singularResult.strippedArticleTip || pluralResult.strippedArticleTip)
    ) {
      tips.push(
        "İpucu: Artikeli üstteki düğmelerden seçtiğiniz için yazı alanına yalnızca kelimenin kendisini yazmanız yeterlidir."
      );
    }

    if (singularResult.eszettTip || pluralResult.eszettTip) {
      tips.push("İpucu: Bu kelimede \"ss\" yerine \"ß\" harfi kullanılır.");
    }
    if (singularResult.umlautTip || pluralResult.umlautTip) {
      tips.push("İpucu: Umlaut ve aksan işaretlerine dikkat edin (ä, ö, ü, é).");
    }
    if (word.onlyPlural && effectiveArticle === "die") {
      tips.push(
        "İpucu: Çoğul artikeli \"die\" olsa da sadece çoğul kullanılan isimlerde \"nur Pl.\" seçeneğini işaretleyin."
      );
    }

    finalizeTurn(word, allCorrect, {
      parts: [
        {
          label: "Artikel",
          ok: articleOk,
          na: false,
          expected: expectedArticleDisplay,
          user: effectiveArticle || "(Seçilmedi)"
        },
        {
          label: "Tekil",
          ok: singularResult.ok,
          na: singularResult.na,
          expected: singularResult.expectedDisplay,
          user: singularResult.userDisplay
        },
        {
          label: "Çoğul",
          ok: pluralResult.ok,
          na: pluralResult.na,
          expected: pluralResult.expectedDisplay,
          user: pluralResult.userDisplay
        }
      ],
      tip: tips.join(" ")
    });
  } else {
    const raw = collapseSpaces(els.inputPhrase.value);
    if (!raw) {
      els.inputGuidance.textContent =
        "Almanca karşılığını yazın veya \"Kartı atla\" ile sıradaki karta geçin.";
      els.inputGuidance.hidden = false;
      els.inputPhrase.focus();
      return;
    }

    const res = evaluatePhrase(raw, word);
    if (!res.ok && !runtime.typoRetryUsed && res.nearTypo) {
      runtime.typoRetryUsed = true;
      els.inputGuidance.textContent =
        "Ufak bir yazım hatası var gibi görünüyor — kontrol edip tekrar deneyin.";
      els.inputGuidance.hidden = false;
      els.inputPhrase.focus();
      return;
    }
    const tips = [];
    if (res.caseTip) {
      tips.push(res.caseTip);
    }
    if (res.eszettTip) {
      tips.push("İpucu: Bu ifadede \"ss\" yerine \"ß\" harfi kullanılır.");
    }
    if (res.umlautTip) {
      tips.push("İpucu: Umlaut ve aksan işaretlerine dikkat edin (ä, ö, ü, é).");
    }

    finalizeTurn(word, res.ok, {
      altList: toArray(word.alt),
      tip: tips.join(" ")
    });
  }
}

function handleChoiceSelect(index) {
  if (runtime.answered || !runtime.currentWord) {
    return;
  }

  const chosen = runtime.currentOptions[index];
  if (!chosen) {
    return;
  }

  const optionButtons = Array.from(els.choiceList.querySelectorAll(".choice-btn"));
  optionButtons.forEach((btn, idx) => {
    btn.disabled = true;
    const opt = runtime.currentOptions[idx];
    if (opt.isCorrect) {
      btn.classList.add("is-correct");
    } else if (idx === index && !opt.isCorrect) {
      btn.classList.add("is-wrong");
    }
  });

  finalizeTurn(runtime.currentWord, chosen.isCorrect, {
    altList: toArray(runtime.currentWord.alt)
  });
}

function handleArticleDrillSelect(index) {
  if (runtime.answered || !runtime.currentWord) {
    return;
  }

  const btn = els.articleDrillBtns[index];
  if (!btn) {
    return;
  }

  const word = runtime.currentWord;
  const chosenArticle = btn.dataset.article;
  const expectedArticle = word.onlyPlural ? "nur Pl." : word.article;
  const isCorrect = chosenArticle === expectedArticle;

  for (const item of els.articleDrillBtns) {
    item.disabled = true;
    if (item.dataset.article === expectedArticle) {
      item.classList.add("is-correct");
    } else if (item === btn && !isCorrect) {
      item.classList.add("is-wrong");
    }
  }

  finalizeTurn(word, isCorrect, {});
}

function isStudyCardTimerPaused() {
  return Boolean(
    document.hidden ||
      runtime.activeTab !== "study" ||
      grammarRound?.isActive() ||
      (els.grammarRoundCard && !els.grammarRoundCard.hidden) ||
      els.backupDialog?.open ||
      els.grammarNoteModal?.open ||
      aiTutor?.isOpen()
  );
}

function syncCardTimerState(now = Date.now()) {
  if (!runtime.cardShownAt || runtime.answered) {
    return;
  }
  if (isStudyCardTimerPaused()) {
    if (!runtime.cardHiddenAt) {
      runtime.cardHiddenAt = now;
    }
  } else if (runtime.cardHiddenAt) {
    runtime.cardHiddenTotalMs += Math.max(0, now - runtime.cardHiddenAt);
    runtime.cardHiddenAt = 0;
  }
}

function resetCardTimer() {
  runtime.cardShownAt = Date.now();
  runtime.cardHiddenAt = isStudyCardTimerPaused() ? runtime.cardShownAt : 0;
  runtime.cardHiddenTotalMs = 0;
}

function getCardElapsedMs(now = Date.now()) {
  if (!runtime.cardShownAt) {
    return 0;
  }
  syncCardTimerState(now);
  const activeHidden = runtime.cardHiddenAt
    ? Math.max(0, now - runtime.cardHiddenAt)
    : 0;
  const elapsed = Math.max(
    0,
    now - runtime.cardShownAt - runtime.cardHiddenTotalMs - activeHidden
  );
  return elapsed > VOCAB_IDLE_IGNORE_MS ? 0 : elapsed;
}

function getVocabSlowThresholdMs(word, questionType) {
  if (questionType !== "typing" && questionType !== "cloze") {
    return 0;
  }
  if (word?.category === "noun" && questionType === "typing") {
    return VOCAB_SLOW_NOUN_TYPING_MS;
  }
  return VOCAB_SLOW_TYPING_MS;
}

function computeVocabLapseEase(card) {
  const seen = Math.max(0, Number(card?.seen) || 0);
  const correct = Math.min(seen, Math.max(0, Number(card?.correct) || 0));
  const misses = Math.max(0, seen - correct);
  if (misses === 0 && seen >= 3) {
    return 1.2;
  }
  if (misses <= 1) {
    return 1.0;
  }
  return Math.max(0.55, 1 - Math.min(4, misses - 1) * 0.12);
}

function scaleVocabIntervalDays(baseDays, card) {
  if (baseDays <= 0) {
    return 0;
  }
  return Math.max(1, Math.round(baseDays * computeVocabLapseEase(card)));
}

function recordCardReview(
  wordId,
  isCorrect,
  { isProduction = false, inDueMode = false, elapsedMs = 0, slowThresholdMs = 0 } = {}
) {
  const now = Date.now();
  const prev = appState.cards[wordId] || {
    box: 1,
    maxBox: 1,
    debt: 0,
    masteryStreak: 0,
    seen: 0,
    correct: 0,
    lastSeenAt: 0,
    nextReviewAt: 0
  };
  const prevDebt = sanitizeDebt(prev.debt);
  const rawPrevMax = Number(prev.maxBox);
  const prevMaxBox = Number.isFinite(rawPrevMax)
    ? Math.max(prev.box, Math.min(5, Math.floor(rawPrevMax)))
    : prev.box;
  const prevMasteryStreak = sanitizeMasteryStreak(prev.masteryStreak, prev.box);
  const wasDueToday = prev.seen > 0 && isCardDue(prev, now);
  const prevIsDue = !prev.seen || wasDueToday;
  const nextCandidateBox = Math.min(5, prev.box + 1);
  const thresholdUnlocked = prevMaxBox >= nextCandidateBox;

  let nextBox = 1;
  let nextDebt = 0;
  let nextMasteryStreak = 0;
  let heldAtBox3 = false;
  let heldAtBox4 = false;
  let heldAtBox5 = false;
  let heldByCooldown = false;
  let heldBySlow = false;
  let graduatedToBox5 = false;
  let box5Escalated = false;
  let nextBox5IntervalDays = 0;
  let nextReviewAt = now;

  if (isCorrect) {
    const updatedCounts = { seen: prev.seen + 1, correct: prev.correct + 1 };
    const isSlowRecall =
      prev.box >= 3 &&
      prevIsDue &&
      !runtime.missedThisSession.has(wordId) &&
      elapsedMs > 0 &&
      slowThresholdMs > 0 &&
      elapsedMs > slowThresholdMs;
    if (prevDebt < 0) {
      nextBox = 1;
      nextDebt = prevDebt + 1;
      nextReviewAt =
        inDueMode || wasDueToday
          ? now
          : prev.nextReviewAt || getNextReviewTimestamp(1, now);
    } else if (prev.box === 3 && !isProduction) {
      nextBox = 3;
      heldAtBox3 = true;
      nextReviewAt = prev.nextReviewAt || now;
    } else if (prev.box === 4 && !isProduction) {
      nextBox = 4;
      heldAtBox4 = true;
      nextMasteryStreak = prevMasteryStreak;
      nextReviewAt = prev.nextReviewAt || now;
    } else if (prev.box >= 5) {
      nextBox = 5;
      if (prevIsDue && !runtime.missedThisSession.has(wordId)) {
        if (!isProduction) {
          heldAtBox5 = true;
          nextMasteryStreak = prevMasteryStreak;
          nextReviewAt =
            prev.nextReviewAt ||
            getNextReviewTimestamp(BOX5_INTERVAL_DAYS[prevMasteryStreak], now);
        } else if (isSlowRecall) {
          heldBySlow = true;
          nextMasteryStreak = prevMasteryStreak;
          nextReviewAt = getNextReviewTimestamp(1, now);
        } else {
          nextMasteryStreak = Math.min(
            BOX5_INTERVAL_DAYS.length - 1,
            prevMasteryStreak + 1
          );
          const intervalDays = scaleVocabIntervalDays(
            BOX5_INTERVAL_DAYS[nextMasteryStreak],
            updatedCounts
          );
          nextReviewAt = getNextReviewTimestamp(intervalDays, now);
          box5Escalated = nextMasteryStreak > prevMasteryStreak;
          nextBox5IntervalDays = intervalDays;
        }
      } else {
        nextMasteryStreak = prevMasteryStreak;
        nextReviewAt =
          prev.nextReviewAt ||
          getNextReviewTimestamp(BOX5_INTERVAL_DAYS[prevMasteryStreak], now);
      }
    } else if (prev.box >= 3 && !prevIsDue && !thresholdUnlocked) {
      nextBox = prev.box;
      nextMasteryStreak = prev.box >= 4 ? prevMasteryStreak : 0;
      heldByCooldown = true;
      nextReviewAt = prev.nextReviewAt;
    } else if (isSlowRecall) {
      heldBySlow = true;
      nextBox = prev.box;
      nextMasteryStreak = prev.box >= 4 ? prevMasteryStreak : 0;
      nextReviewAt = getNextReviewTimestamp(1, now);
    } else {
      nextBox = nextCandidateBox;
      if (nextBox === 5) {
        nextMasteryStreak = prevMasteryStreak;
        const baseDays =
          BOX5_INTERVAL_DAYS[nextMasteryStreak] ?? BOX5_INTERVAL_DAYS[0];
        const intervalDays = scaleVocabIntervalDays(baseDays, updatedCounts);
        nextReviewAt = getNextReviewTimestamp(intervalDays, now);
        graduatedToBox5 = prev.box < 5;
        nextBox5IntervalDays = intervalDays;
      } else {
        nextMasteryStreak = 0;
        const intervalDays = scaleVocabIntervalDays(
          SRS_INTERVAL_DAYS[nextBox] ?? 0,
          updatedCounts
        );
        nextReviewAt = getNextReviewTimestamp(intervalDays, now);
      }
    }
  } else {
    runtime.missedThisSession.add(wordId);
    if (prev.box === 1) {
      nextBox = 1;
      nextDebt = prev.correct === 0 ? Math.max(-3, prevDebt - 1) : prevDebt;
    } else if (prev.box >= 5) {
      nextBox = 3;
      nextDebt = 0;
      nextMasteryStreak = 0;
    } else {
      nextBox = Math.max(1, prev.box - 2);
      nextDebt = 0;
    }
    nextReviewAt =
      inDueMode || wasDueToday ? now : getNextReviewTimestamp(1, now);
  }

  appState.cards[wordId] = {
    box: nextBox,
    maxBox: Math.max(prevMaxBox, nextBox),
    debt: nextDebt,
    masteryStreak: nextMasteryStreak,
    seen: prev.seen + 1,
    correct: prev.correct + (isCorrect ? 1 : 0),
    lastSeenAt: now,
    nextReviewAt
  };

  appState.daily = normalizeDailyState(appState.daily);
  appState.daily.count += 1;
  if (prev.seen === 0) {
    appState.daily.newCount = (appState.daily.newCount || 0) + 1;
  }

  const today = getLocalDateKey();
  const yesterday = getYesterdayDateKey();
  appState.dailyHistory = sanitizeDailyHistory(appState.dailyHistory);
  appState.dailyHistory[today] = Math.max(
    (appState.dailyHistory[today] || 0) + 1,
    appState.daily.count
  );

  const vocabDueRemaining = getDueWords().length;
  if (
    isCorrect &&
    vocabDueRemaining === 0 &&
    appState.daily.lastCompletedDate !== today
  ) {
    appState.daily.streakDays =
      appState.daily.lastCompletedDate === yesterday
        ? appState.daily.streakDays + 1
        : 1;
    appState.daily.lastCompletedDate = today;
  }

  return {
    prevBox: prev.box,
    nextBox,
    heldAtBox3,
    heldAtBox4,
    heldAtBox5,
    heldByCooldown,
    heldBySlow,
    graduatedToLearned: isCorrect && prev.box < 4 && nextBox >= 4,
    graduatedToBox5,
    returnedToBox5: graduatedToBox5 && prevMaxBox >= 5,
    box5Escalated,
    nextBox5IntervalDays
  };
}

function finalizeTurn(word, isCorrect, details) {
  const inTimedRound = getEffectiveRoundTarget() > 0;
  const inDueMode = appState.settings.mode === "due";
  const todayKey = getLocalDateKey();
  runtime.lastWrongSnapshot = !isCorrect
    ? {
        wordId: word.id,
        card: appState.cards[word.id] ? { ...appState.cards[word.id] } : null,
        mistake: appState.mistakes[word.id] ? { ...appState.mistakes[word.id] } : null,
        hadMistakeClearedAt: Object.prototype.hasOwnProperty.call(
          appState.mistakeClearedAt,
          word.id
        ),
        mistakeClearedAtValue: appState.mistakeClearedAt[word.id],
        sessionAnswered: runtime.sessionAnswered,
        sessionStreak: runtime.sessionStreak,
        roundAnswered: runtime.roundAnswered,
        hadInRoundCorrect: runtime.roundCorrectWordIds.has(word.id),
        totalAnswered: appState.progress.totalAnswered,
        daily: { ...normalizeDailyState(appState.daily) },
        todayKey,
        todayHistoryCount: appState.dailyHistory[todayKey],
        dailyDue: inDueMode ? { ...normalizeDailyDueState(appState.dailyDue) } : null,
        hadRetryEntry: runtime.vocabRetryQueue.has(word.id),
        prevRetryDueStep: runtime.vocabRetryQueue.get(word.id)
      }
    : null;
  const elapsedMs = getCardElapsedMs();
  const slowThresholdMs = getVocabSlowThresholdMs(word, runtime.currentQuestionType);
  runtime.answered = true;
  runtime.sessionAnswered += 1;
  if (isCorrect) {
    runtime.vocabRetryQueue.delete(word.id);
  } else {
    runtime.vocabRetryQueue.set(
      word.id,
      runtime.sessionAnswered + VOCAB_RETRY_DELAY_STEPS
    );
  }
  if (inTimedRound) {
    runtime.roundAnswered += 1;
  }
  appState.progress.totalAnswered += 1;

  if (isCorrect) {
    if (inTimedRound) {
      runtime.roundCorrectWordIds.add(word.id);
      runtime.roundCorrect += 1;
    }
    runtime.sessionStreak += 1;
    appState.progress.totalCorrect += 1;
    if (runtime.sessionStreak > appState.progress.bestStreak) {
      appState.progress.bestStreak = runtime.sessionStreak;
    }
  } else {
    if (inTimedRound) {
      runtime.roundCorrectWordIds.delete(word.id);
    }
    runtime.sessionStreak = 0;
  }

  const isProduction =
    runtime.currentQuestionType === "typing" ||
    runtime.currentQuestionType === "cloze";
  const reviewResult = recordCardReview(word.id, isCorrect, {
    isProduction,
    inDueMode,
    elapsedMs,
    slowThresholdMs
  });
  if (inTimedRound && reviewResult.graduatedToLearned) {
    runtime.roundMastered += 1;
  }
  if (inDueMode) {
    appState.dailyDue = normalizeDailyDueState(appState.dailyDue);
    appState.dailyDue.answered += 1;
    if (isCorrect) {
      appState.dailyDue.correct += 1;
    }
    if (reviewResult.graduatedToLearned) {
      appState.dailyDue.mastered += 1;
    }
  }

  if (els.btnRevealHint) {
    els.btnRevealHint.hidden = true;
  }

  const finalDetails = { ...details };
  if (reviewResult.heldAtBox3) {
    const gateTip =
      "Bu kelimeyi \"Öğrenildi\" seviyesine geçirmek için Yazmalı veya Boşluk modunda en az bir kez doğru yazın.";
    finalDetails.tip = finalDetails.tip
      ? `${finalDetails.tip} ${gateTip}`
      : gateTip;
  } else if (reviewResult.heldAtBox4) {
    const gateTip4 =
      "Kalıcı hafızaya (Kutu 5) geçmek için Yazmalı veya Boşluk modunda doğru yazın.";
    finalDetails.tip = finalDetails.tip
      ? `${finalDetails.tip} ${gateTip4}`
      : gateTip4;
  } else if (reviewResult.heldAtBox5) {
    const gateTip5 =
      "Kutu 5 tekrar aralığını uzatmak için Yazmalı veya Boşluk modunda doğru yazın.";
    finalDetails.tip = finalDetails.tip
      ? `${finalDetails.tip} ${gateTip5}`
      : gateTip5;
  } else if (reviewResult.heldByCooldown && reviewResult.prevBox === 3) {
    const cooldownTip =
      "Bu kelime yarın \"Günün Kartları\" modunda doğru yazıldığında \"Öğrenildi\" seviyesine yükselecek.";
    finalDetails.tip = finalDetails.tip
      ? `${finalDetails.tip} ${cooldownTip}`
      : cooldownTip;
  } else if (reviewResult.heldBySlow) {
    const slowTip =
      "Doğru ama yavaş — akıcılık kazanana kadar yarın tekrar gelecek.";
    finalDetails.tip = finalDetails.tip
      ? `${finalDetails.tip} ${slowTip}`
      : slowTip;
  } else if (reviewResult.graduatedToBox5) {
    const box5Tip = reviewResult.returnedToBox5
      ? `Kalıcı hafızaya geri döndü (Kutu 5) · Sonraki tekrar ${reviewResult.nextBox5IntervalDays} gün sonra.`
      : `Kalıcı hafızaya eklendi (Kutu 5) · Sonraki tekrar ${reviewResult.nextBox5IntervalDays} gün sonra.`;
    finalDetails.tip = finalDetails.tip
      ? `${finalDetails.tip} ${box5Tip}`
      : box5Tip;
  } else if (reviewResult.box5Escalated) {
    const box5EscTip = `Kalıcı hafıza güçlendi · Sonraki tekrar ${reviewResult.nextBox5IntervalDays} gün sonra.`;
    finalDetails.tip = finalDetails.tip
      ? `${finalDetails.tip} ${box5EscTip}`
      : box5EscTip;
  }

  let mistakeStatusText = "";
  const existingMistake = appState.mistakes[word.id];
  const cardAfter = appState.cards[word.id];
  const currentBox = cardAfter?.box || 1;
  const currentDebt = sanitizeDebt(cardAfter?.debt);
  const targetBox = getMistakeClearTargetBox(cardAfter);
  const reachedTargetBox = currentDebt === 0 && currentBox >= targetBox;

  if (!isCorrect) {
    appState.mistakes[word.id] = {
      streak: 0,
      misses: (existingMistake?.misses || 0) + 1,
      updatedAt: Date.now()
    };
    if (reachedTargetBox) {
      mistakeStatusText =
        "Zorlandıklarım listesine eklendi (art arda 2 doğru cevapta listeden çıkar).";
    } else {
      const stepsNeeded = Math.max(
        2,
        Math.abs(currentDebt) + Math.max(0, targetBox - currentBox)
      );
      mistakeStatusText = `Zorlandıklarım listesine eklendi (Kutu ${targetBox} hedefine ulaşana dek listede kalır · ${stepsNeeded} doğru gerekir).`;
    }
  } else if (existingMistake) {
    const newStreak = existingMistake.streak + 1;
    if (newStreak >= 2 && reachedTargetBox) {
      delete appState.mistakes[word.id];
      appState.mistakeClearedAt[word.id] = Date.now();
      mistakeStatusText =
        newStreak > 2
          ? `Kutu ${targetBox} hedefine ulaşıldı. Zorlandıklarım listesinden çıkarıldı.`
          : `Art arda 2 kez doğru bildiniz (Kutu ${targetBox}). Zorlandıklarım listesinden çıkarıldı.`;
    } else {
      appState.mistakes[word.id] = {
        ...existingMistake,
        streak: newStreak,
        updatedAt: Date.now()
      };
      const remainingSteps = Math.max(
        Math.abs(currentDebt) + Math.max(0, targetBox - currentBox),
        Math.max(0, 2 - newStreak)
      );
      mistakeStatusText = reachedTargetBox
        ? "Zorlandıklarım ilerlemesi: 1 / 2 doğru (1 doğru daha gerekir)."
        : `Zorlandıklarım: Kutu ${targetBox} hedefine ${remainingSteps} doğru kaldı (şu an Kutu ${currentBox}).`;
    }
  }

  saveState({ sync: true });
  updateTopControls();
  updateRoundProgressBar();
  renderCardBoxPips(word.id);

  const isNowBox5 = isCardBox5Mastered(appState.cards[word.id]);
  els.studyCard.classList.toggle("is-mastered-box5", isNowBox5);
  if (reviewResult.graduatedToBox5 || reviewResult.box5Escalated) {
    els.studyCard.classList.remove("is-box5-graduated");
    void els.studyCard.offsetWidth;
    els.studyCard.classList.add("is-box5-graduated");
  }

  if (
    runtime.currentQuestionType === "typing" ||
    runtime.currentQuestionType === "cloze"
  ) {
    for (const btn of els.articleBtns) {
      btn.disabled = true;
    }
    els.inputSingular.disabled = true;
    els.inputPlural.disabled = true;
    els.inputPhrase.disabled = true;
    els.typingActions.hidden = true;
  } else if (runtime.currentQuestionType === "articles") {
    els.articleDrillActions.hidden = true;
  } else {
    els.choiceActions.hidden = true;
  }

  if (word.category === "noun") {
    els.studyCard.dataset.gender = word.article;
  } else {
    els.studyCard.dataset.gender = "resolved";
  }

  if (
    runtime.currentQuestionType === "cloze" &&
    runtime.currentCloze
  ) {
    const blankEl = els.promptTr?.querySelector(".cloze-blank");
    if (blankEl) {
      blankEl.textContent =
        isCorrect && finalDetails.clozeTarget
          ? finalDetails.clozeTarget
          : runtime.currentCloze.target;
      blankEl.classList.add("is-resolved", isCorrect ? "is-correct" : "is-wrong");
      blankEl.tabIndex = 0;
      blankEl.setAttribute("role", "button");
      blankEl.setAttribute("aria-expanded", "false");
      blankEl.setAttribute("aria-controls", "dict-example-popover");
      blankEl.setAttribute(
        "aria-label",
        `${blankEl.textContent} — Türkçe anlamını göster`
      );
      blankEl.dataset.wordId = word.id;
    }
  }

  if (els.btnNext) {
    els.btnNext.textContent = shouldTriggerDueSummary()
      ? "Günlük özeti gör"
      : shouldTriggerRoundSummary()
        ? "Tur özetini gör"
        : "Sonraki kart";
  }

  renderFeedback(word, isCorrect, finalDetails, mistakeStatusText);
  if (appState.settings.autoSpeak) {
    speakGerman(getSpokenGermanForWord(word, true));
  }
  if (runtime.activeTab === "dictionary") {
    renderDictionary();
  }
  aiTutor?.refreshContext();
}

function undoLastWrongAnswer() {
  if (
    !runtime.answered ||
    !runtime.currentWord ||
    !runtime.lastWrongSnapshot ||
    runtime.lastWrongSnapshot.wordId !== runtime.currentWord.id
  ) {
    return false;
  }

  const snap = runtime.lastWrongSnapshot;
  runtime.lastWrongSnapshot = null;
  const wordId = snap.wordId;
  runtime.missedThisSession.delete(wordId);
  if (snap.hadRetryEntry) {
    runtime.vocabRetryQueue.set(wordId, snap.prevRetryDueStep);
  } else {
    runtime.vocabRetryQueue.delete(wordId);
  }

  if (snap.card) {
    appState.cards[wordId] = { ...snap.card };
  } else {
    delete appState.cards[wordId];
  }

  if (snap.mistake) {
    appState.mistakes[wordId] = { ...snap.mistake };
    if (snap.hadMistakeClearedAt) {
      appState.mistakeClearedAt[wordId] = snap.mistakeClearedAtValue;
    } else {
      delete appState.mistakeClearedAt[wordId];
    }
  } else {
    delete appState.mistakes[wordId];
    appState.mistakeClearedAt[wordId] = Math.max(
      snap.mistakeClearedAtValue || 0,
      Date.now()
    );
  }

  runtime.sessionAnswered = snap.sessionAnswered;
  runtime.sessionStreak = snap.sessionStreak;
  runtime.roundAnswered = snap.roundAnswered;
  if (snap.hadInRoundCorrect) {
    runtime.roundCorrectWordIds.add(wordId);
  }
  appState.progress.totalAnswered = snap.totalAnswered;
  appState.daily = { ...snap.daily };
  if (snap.todayHistoryCount === undefined) {
    delete appState.dailyHistory[snap.todayKey];
  } else {
    appState.dailyHistory[snap.todayKey] = snap.todayHistoryCount;
  }
  if (snap.dailyDue) {
    appState.dailyDue = { ...snap.dailyDue };
  }

  saveState({ sync: true });
  updateTopControls();
  updateRoundProgressBar();
  renderCardBoxPips(wordId);

  els.studyCard.classList.toggle(
    "is-mastered-box5",
    isCardBox5Mastered(appState.cards[wordId])
  );

  if (els.btnNext) {
    els.btnNext.textContent = shouldTriggerDueSummary()
      ? "Günlük özeti gör"
      : shouldTriggerRoundSummary()
        ? "Tur özetini gör"
        : "Sonraki kart";
  }

  const undoMsg = snap.card
    ? `Yanlış geri alındı (F10) · Kart önceki durumuna döndürüldü (Kutu ${snap.card.box}).`
    : "Yanlış geri alındı (F10) · Kart önceki durumuna döndürüldü.";
  if (els.feedbackMistakeStatus) {
    els.feedbackMistakeStatus.textContent = undoMsg;
    els.feedbackMistakeStatus.hidden = false;
  }
  announce(undoMsg);
  if (runtime.activeTab === "dictionary") {
    renderDictionary();
  }
  aiTutor?.refreshContext();
  return true;
}

function resetAiCoachUI(word = null) {
  if (els.mnemonicCard) {
    els.mnemonicCard.innerHTML = "";
    els.mnemonicCard.hidden = true;
  }
  if (els.sentenceCoachPanel) {
    els.sentenceCoachPanel.hidden = true;
  }
  if (els.sentenceCoachResult) {
    els.sentenceCoachResult.innerHTML = "";
    els.sentenceCoachResult.hidden = true;
  }
  if (els.sentenceCoachInput) {
    els.sentenceCoachInput.value = "";
  }
  if (els.btnSentenceCoach) {
    els.btnSentenceCoach.classList.remove("is-active");
    els.btnSentenceCoach.setAttribute("aria-expanded", "false");
  }
  if (els.btnArticleMnemonic) {
    const canMnemonic = Boolean(
      word &&
        word.category === "noun" &&
        ["der", "die", "das"].includes(word.article)
    );
    els.btnArticleMnemonic.hidden = !canMnemonic;
    els.btnArticleMnemonic.disabled = false;
    els.btnArticleMnemonic.textContent = "Artikel ipucu";
  }
  if (els.btnSentenceCheck) {
    els.btnSentenceCheck.disabled = false;
    els.btnSentenceCheck.textContent = "Kontrol et";
  }
}

function renderNoApiKeyNotice(container, featureLabel) {
  if (!container) {
    return;
  }
  container.innerHTML = "";
  const row = document.createElement("div");
  row.className = "coach-key-row";

  const msg = document.createElement("span");
  msg.className = "coach-copy";
  msg.textContent = `${featureLabel} için Almanca Asistan'a ücretsiz Gemini API anahtarı ekleyin.`;

  const keyBtn = document.createElement("button");
  keyBtn.type = "button";
  keyBtn.className = "coach-key-btn";
  keyBtn.textContent = "Anahtar ekle";
  keyBtn.addEventListener("click", () => {
    aiTutor?.openSettings();
  });

  row.appendChild(msg);
  row.appendChild(keyBtn);
  container.appendChild(row);
  container.hidden = false;
}

async function handleArticleMnemonicClick() {
  if (!runtime.currentWord || !runtime.answered || !els.mnemonicCard) {
    return;
  }
  const word = runtime.currentWord;
  const reqWordId = word.id;

  els.mnemonicCard.innerHTML = "";
  const loading = document.createElement("p");
  loading.className = "coach-loading";
  loading.textContent = "İpucu hazırlanıyor...";
  els.mnemonicCard.appendChild(loading);
  els.mnemonicCard.hidden = false;

  if (els.btnArticleMnemonic) {
    els.btnArticleMnemonic.disabled = true;
    els.btnArticleMnemonic.textContent = "Hazırlanıyor...";
  }

  try {
    const result = await generateArticleMnemonic({ word });
    if (runtime.currentWord?.id !== reqWordId || !runtime.answered) {
      return;
    }
    els.mnemonicCard.innerHTML = "";
    const head = document.createElement("div");
    head.className = "coach-result-head";
    const tag = document.createElement("span");
    tag.className = "coach-tag";
    tag.textContent = result.ruleTag;
    head.appendChild(tag);

    const body = document.createElement("p");
    body.className = "coach-copy";
    body.textContent = result.mnemonicTr;

    els.mnemonicCard.appendChild(head);
    els.mnemonicCard.appendChild(body);
    els.mnemonicCard.hidden = false;
  } catch (err) {
    if (runtime.currentWord?.id !== reqWordId || !runtime.answered) {
      return;
    }
    if (err?.code === "NO_API_KEY") {
      renderNoApiKeyNotice(els.mnemonicCard, "Artikel ipucu");
    } else {
      els.mnemonicCard.innerHTML = "";
      const errEl = document.createElement("p");
      errEl.className = "coach-error";
      errEl.textContent = err?.message || "Artikel ipucu alınamadı.";
      els.mnemonicCard.appendChild(errEl);
      els.mnemonicCard.hidden = false;
    }
  } finally {
    if (runtime.currentWord?.id === reqWordId && els.btnArticleMnemonic) {
      els.btnArticleMnemonic.disabled = false;
      els.btnArticleMnemonic.textContent = "Artikel ipucu";
    }
  }
}

async function handleSentenceCoachSubmit() {
  if (!runtime.currentWord || !runtime.answered || !els.sentenceCoachResult) {
    return;
  }
  const sentence = collapseSpaces(els.sentenceCoachInput?.value || "");
  if (!sentence) {
    els.sentenceCoachResult.innerHTML = "";
    const errEl = document.createElement("p");
    errEl.className = "coach-error";
    errEl.textContent = "Lütfen kısa bir Almanca cümle yazın.";
    els.sentenceCoachResult.appendChild(errEl);
    els.sentenceCoachResult.hidden = false;
    els.sentenceCoachInput?.focus();
    return;
  }

  const word = runtime.currentWord;
  const reqWordId = word.id;

  els.sentenceCoachResult.innerHTML = "";
  const loading = document.createElement("p");
  loading.className = "coach-loading";
  loading.textContent = "Değerlendiriliyor...";
  els.sentenceCoachResult.appendChild(loading);
  els.sentenceCoachResult.hidden = false;

  if (els.btnSentenceCheck) {
    els.btnSentenceCheck.disabled = true;
    els.btnSentenceCheck.textContent = "Kontrol ediliyor...";
  }

  try {
    const result = await evaluateUserSentence({ word, userSentence: sentence });
    if (runtime.currentWord?.id !== reqWordId || !runtime.answered) {
      return;
    }
    els.sentenceCoachResult.innerHTML = "";

    const head = document.createElement("div");
    head.className = "coach-result-head";
    const badge = document.createElement("span");
    badge.className = result.isCorrect
      ? "coach-badge is-ok"
      : "coach-badge is-warn";
    badge.textContent = result.isCorrect ? "Doğru" : result.errorType;
    head.appendChild(badge);

    if (isAnySpeechAvailable() && result.corrected) {
      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "speak-btn speak-btn-sm";
      speakBtn.title = "Düzeltilmiş cümleyi dinle";
      speakBtn.setAttribute("aria-label", "Düzeltilmiş cümleyi dinle");
      speakBtn.appendChild(createSpeakerSvg());
      speakBtn.addEventListener("click", () => speakGerman(result.corrected, speakBtn));
      head.appendChild(speakBtn);
    }

    els.sentenceCoachResult.appendChild(head);

    if (result.corrected) {
      const correctedEl = document.createElement("p");
      correctedEl.className = "coach-corrected";
      correctedEl.textContent = result.corrected;
      els.sentenceCoachResult.appendChild(correctedEl);
    }

    if (result.explanationTr) {
      const copyEl = document.createElement("p");
      copyEl.className = "coach-copy";
      copyEl.textContent = result.explanationTr;
      els.sentenceCoachResult.appendChild(copyEl);
    }

    els.sentenceCoachResult.hidden = false;
  } catch (err) {
    if (runtime.currentWord?.id !== reqWordId || !runtime.answered) {
      return;
    }
    if (err?.code === "NO_API_KEY") {
      renderNoApiKeyNotice(els.sentenceCoachResult, "Cümle koçu");
    } else {
      els.sentenceCoachResult.innerHTML = "";
      const errEl = document.createElement("p");
      errEl.className = "coach-error";
      errEl.textContent = err?.message || "Cümle değerlendirilemedi.";
      els.sentenceCoachResult.appendChild(errEl);
      els.sentenceCoachResult.hidden = false;
    }
  } finally {
    if (runtime.currentWord?.id === reqWordId && els.btnSentenceCheck) {
      els.btnSentenceCheck.disabled = false;
      els.btnSentenceCheck.textContent = "Kontrol et";
    }
  }
}

function renderFeedback(word, isCorrect, details, mistakeStatusText) {
  resetAiCoachUI(word);
  els.feedbackArea.hidden = false;
  els.feedbackBanner.className = `feedback-banner ${isCorrect ? "is-correct" : "is-wrong"}`;

  if (runtime.currentQuestionType === "cloze" && details.clozeTarget) {
    els.feedbackBanner.textContent = isCorrect
      ? `Doğru: ${details.clozeTarget}`
      : `Yanlış. Doğru cevap: ${details.clozeTarget}`;
  } else if (word.category === "noun") {
    const summary = formatNounSummary(word);
    els.feedbackBanner.textContent = isCorrect
      ? `Doğru: ${summary}`
      : `Yanlış. Doğru cevap: ${summary}`;
  } else {
    const altText =
      details.altList && details.altList.length > 0
        ? ` (Diğer kabul edilenler: ${details.altList.join(" / ")})`
        : "";
    els.feedbackBanner.textContent = "";
    appendSeparableText(
      els.feedbackBanner,
      isCorrect
        ? `Doğru: ${word.de}${altText}`
        : `Yanlış. Doğru cevap: ${word.de}${altText}`
    );
  }

  if (details.parts && details.parts.length > 0) {
    els.feedbackBreakdown.innerHTML = "";
    for (const part of details.parts) {
      const box = document.createElement("div");
      const statusClass = part.na ? "is-na" : part.ok ? "is-ok" : "is-bad";
      box.className = `part-card ${statusClass}`;

      const labelEl = document.createElement("span");
      labelEl.className = "part-label";
      labelEl.textContent = part.na
        ? part.label
        : `${part.label} (${part.ok ? "Doğru" : "Yanlış"})`;

      const valEl = document.createElement("span");
      valEl.className = "part-value";
      valEl.textContent = part.expected;

      box.appendChild(labelEl);
      box.appendChild(valEl);

      if (!part.na && !part.ok && part.user) {
        const userEl = document.createElement("span");
        userEl.className = "part-user";
        userEl.textContent = `Yazılan: ${part.user}`;
        box.appendChild(userEl);
      }

      els.feedbackBreakdown.appendChild(box);
    }
    els.feedbackBreakdown.hidden = false;
  } else {
    els.feedbackBreakdown.hidden = true;
    els.feedbackBreakdown.innerHTML = "";
  }

  if (details.tip) {
    els.feedbackTip.textContent = details.tip;
    els.feedbackTip.hidden = false;
  } else {
    els.feedbackTip.hidden = true;
  }

  if (word.note) {
    els.feedbackNote.textContent = `Not: ${word.note}`;
    els.feedbackNote.hidden = false;
  } else {
    els.feedbackNote.hidden = true;
  }

  const speechReady = isAnySpeechAvailable();
  if (word.example && word.example.de) {
    els.feedbackExampleDe.textContent = word.example.de;
    const hasChunks = Boolean(word.example?.de);
    if (hasChunks) {
      els.feedbackExampleDe.classList.add("is-chunk-trigger");
      els.feedbackExampleDe.tabIndex = 0;
      els.feedbackExampleDe.setAttribute("role", "button");
      els.feedbackExampleDe.setAttribute("aria-expanded", "false");
      els.feedbackExampleDe.setAttribute("aria-controls", "dict-example-popover");
      els.feedbackExampleDe.dataset.wordId = word.id;
    } else {
      els.feedbackExampleDe.classList.remove("is-chunk-trigger");
      els.feedbackExampleDe.removeAttribute("tabindex");
      els.feedbackExampleDe.removeAttribute("role");
      els.feedbackExampleDe.removeAttribute("aria-expanded");
      els.feedbackExampleDe.removeAttribute("aria-controls");
      delete els.feedbackExampleDe.dataset.wordId;
    }
    els.feedbackExampleTr.textContent = word.example.tr || "";
    els.btnSpeakExample.hidden = !speechReady;
    els.feedbackExample.hidden = false;
  } else {
    els.feedbackExampleDe.classList.remove("is-chunk-trigger");
    els.feedbackExampleDe.removeAttribute("tabindex");
    els.feedbackExampleDe.removeAttribute("role");
    els.feedbackExampleDe.removeAttribute("aria-expanded");
    els.feedbackExampleDe.removeAttribute("aria-controls");
    delete els.feedbackExampleDe.dataset.wordId;
    els.feedbackExample.hidden = true;
  }

  els.btnSpeakAnswer.hidden = !speechReady;

  if (mistakeStatusText) {
    els.feedbackMistakeStatus.textContent = mistakeStatusText;
    els.feedbackMistakeStatus.hidden = false;
  } else {
    els.feedbackMistakeStatus.hidden = true;
  }

  announce(els.feedbackBanner.textContent);
  if (!els.backupDialog.open && runtime.activeTab === "study") {
    window.setTimeout(() => {
      if (!els.backupDialog.open && runtime.activeTab === "study") {
        els.btnNext.focus();
      }
    }, 10);
  }
}

/* Dictionary View */

function getFilteredDictionaryWords() {
  const baseWords = getWordsForLesson(runtime.dictLesson);

  const filtered = baseWords.filter((word) => {
    const hidden = isWordHidden(word.id);
    if (runtime.dictFilter === "hidden") {
      if (!hidden) {
        return false;
      }
    } else if (hidden) {
      return false;
    }

    if (runtime.dictFilter === "noun" && word.category !== "noun") {
      return false;
    }
    if (
      runtime.dictFilter === "phrase" &&
      word.category !== "phrase" &&
      word.category !== "verb"
    ) {
      return false;
    }
    if (
      ["der", "die", "das", "nur Pl."].includes(runtime.dictFilter) &&
      (word.category !== "noun" || word.article !== runtime.dictFilter)
    ) {
      return false;
    }
    if (runtime.dictFilter === "nur Sg." && !word.onlySingular) {
      return false;
    }
    if (runtime.dictFilter === "mistakes" && !appState.mistakes[word.id]) {
      return false;
    }
    if (
      runtime.dictFilter === "unlearned" &&
      (appState.cards[word.id]?.box || 0) >= 4
    ) {
      return false;
    }
    if (
      runtime.dictFilter === "mastered" &&
      !isCardBox5Mastered(appState.cards[word.id])
    ) {
      return false;
    }

    return true;
  });

  return rankDictionaryWords(filtered, runtime.dictQuery);
}

function createSpeakerSvg() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
  poly.setAttribute("points", "11 5 6 9 2 9 2 15 6 15 11 19 11 5");
  svg.appendChild(poly);

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", "M15.54 8.46a5 5 0 0 1 0 7.07");
  svg.appendChild(path);

  return svg;
}

function positionDictExamplePopover(triggerEl) {
  const pop = els.dictExamplePopover;
  if (!pop || !triggerEl) return;

  pop.style.top = "0px";
  pop.style.left = "0px";

  const rects = triggerEl.getClientRects();
  const firstRect = rects.length > 0 ? rects[0] : triggerEl.getBoundingClientRect();
  const lastRect = rects.length > 0 ? rects[rects.length - 1] : firstRect;
  const popRect = pop.getBoundingClientRect();
  const margin = 12;
  const gap = 8;

  let top = lastRect.bottom + gap;
  if (
    top + popRect.height > window.innerHeight - margin &&
    firstRect.top - popRect.height - gap >= margin
  ) {
    top = firstRect.top - popRect.height - gap;
  }
  top = Math.max(
    margin,
    Math.min(top, window.innerHeight - popRect.height - margin)
  );

  let left = firstRect.left;
  left = Math.max(
    margin,
    Math.min(left, window.innerWidth - popRect.width - margin)
  );

  pop.style.top = `${Math.round(top)}px`;
  pop.style.left = `${Math.round(left)}px`;
}

function closeDictExamplePopover() {
  if (activeDictPopoverTrigger) {
    activeDictPopoverTrigger.classList.remove("is-popover-open");
    activeDictPopoverTrigger.setAttribute("aria-expanded", "false");
    activeDictPopoverTrigger = null;
  }
  if (els.dictExamplePopover) {
    els.dictExamplePopover.hidden = true;
    els.dictExamplePopover.style.top = "";
    els.dictExamplePopover.style.left = "";
    els.dictExamplePopover.replaceChildren();
  }
}

function preparePopoverTrigger(triggerEl) {
  const pop = els.dictExamplePopover;
  if (!pop || !triggerEl) return null;

  if (activeDictPopoverTrigger && activeDictPopoverTrigger !== triggerEl) {
    activeDictPopoverTrigger.classList.remove("is-popover-open");
    activeDictPopoverTrigger.setAttribute("aria-expanded", "false");
  }

  activeDictPopoverTrigger = triggerEl;
  triggerEl.classList.add("is-popover-open");
  triggerEl.setAttribute("aria-expanded", "true");
  pop.replaceChildren();
  return pop;
}

function appendChunkTiles(pop, chunks) {
  if (!Array.isArray(chunks) || chunks.length === 0) return false;

  const chunksWrap = document.createElement("div");
  chunksWrap.className = "dict-popover-chunks";

  for (const [deChunk, trChunk] of chunks) {
    const tile = document.createElement("div");
    tile.className = "dict-chunk";

    const deSpan = document.createElement("span");
    deSpan.className = "dict-chunk-de";
    deSpan.textContent = deChunk;

    const trSpan = document.createElement("span");
    trSpan.className = "dict-chunk-tr";
    trSpan.textContent = trChunk;

    tile.appendChild(deSpan);
    tile.appendChild(trSpan);
    chunksWrap.appendChild(tile);
  }

  pop.appendChild(chunksWrap);
  return true;
}

async function openDictExamplePopover(triggerEl, word) {
  if (!word?.example?.tr) return;
  const pop = preparePopoverTrigger(triggerEl);
  if (!pop) return;

  const headEl = document.createElement("div");
  headEl.className = "dict-popover-head";

  const trEl = document.createElement("div");
  trEl.className = "dict-popover-tr";
  trEl.textContent = word.example.tr;
  headEl.appendChild(trEl);

  if (word.example?.de && isAnySpeechAvailable()) {
    const speakBtn = document.createElement("button");
    speakBtn.type = "button";
    speakBtn.className = "speak-btn speak-btn-sm dict-popover-speak";
    speakBtn.title = "Örnek cümleyi dinle";
    speakBtn.setAttribute("aria-label", `${word.example.de} cümlesini dinle`);
    speakBtn.appendChild(createSpeakerSvg());
    speakBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      speakGerman(word.example.de);
    });
    headEl.appendChild(speakBtn);
  }

  pop.appendChild(headEl);

  try {
    const chunksMap = await loadExampleChunks();
    if (activeDictPopoverTrigger !== triggerEl) return;
    appendChunkTiles(pop, chunksMap[word.id]);
  } catch {
    if (activeDictPopoverTrigger !== triggerEl) return;
  }

  pop.hidden = false;
  positionDictExamplePopover(triggerEl);
  announce(word.example.tr);
}

function openClozeMeaningPopover(triggerEl, word) {
  if (!word?.tr) return;
  const pop = preparePopoverTrigger(triggerEl);
  if (!pop) return;

  const trEl = document.createElement("div");
  trEl.className = "dict-popover-tr";
  trEl.textContent = word.tr;
  pop.appendChild(trEl);

  if (word.hint) {
    const hintEl = document.createElement("div");
    hintEl.className = "dict-popover-hint";
    hintEl.textContent = word.hint;
    pop.appendChild(hintEl);
  }

  pop.hidden = false;
  positionDictExamplePopover(triggerEl);
  announce(word.hint ? `${word.tr} (${word.hint})` : word.tr);
}

async function openFeedbackChunksPopover(triggerEl, word) {
  let chunksMap;
  try {
    chunksMap = await loadExampleChunks();
  } catch {
    closeDictExamplePopover();
    return;
  }
  const chunks = chunksMap?.[word?.id];
  if (!Array.isArray(chunks) || chunks.length === 0) return;
  const pop = preparePopoverTrigger(triggerEl);
  if (!pop) return;

  appendChunkTiles(pop, chunks);

  pop.hidden = false;
  positionDictExamplePopover(triggerEl);
  announce(chunks.map(([de, tr]) => `${de}: ${tr}`).join(", "));
}

function renderDictionary() {
  closeDictExamplePopover();
  if (els.dictHiddenBadge) {
    const hiddenCount = getHiddenCount();
    els.dictHiddenBadge.textContent = String(hiddenCount);
    els.dictHiddenBadge.hidden = hiddenCount === 0;
  }

  const items = getFilteredDictionaryWords();
  const isFiltered =
    runtime.dictFilter !== "all" ||
    runtime.dictLesson !== "all" ||
    runtime.dictQuery.trim().length > 0;
  els.dictCount.textContent = isFiltered
    ? `${items.length} sonuç`
    : `${items.length} kelime`;
  els.dictList.innerHTML = "";

  if (items.length === 0) {
    if (els.dictEmptyText) {
      if (
        runtime.dictFilter === "hidden" &&
        runtime.dictQuery.trim() === "" &&
        runtime.dictLesson === "all"
      ) {
        els.dictEmptyText.textContent = "Gizlediğiniz kelime yok.";
      } else if (
        runtime.dictFilter === "unlearned" &&
        runtime.dictQuery.trim() === ""
      ) {
        els.dictEmptyText.textContent = "Bu kapsamda öğrenilmemiş kelime kalmadı!";
      } else if (
        runtime.dictFilter === "mastered" &&
        runtime.dictQuery.trim() === ""
      ) {
        els.dictEmptyText.textContent = "Bu kapsamda henüz Kutu 5 (Kalıcı) kelime yok.";
      } else {
        els.dictEmptyText.textContent = "Arama ölçütünüze uygun kelime bulunamadı.";
      }
    }
    els.dictList.hidden = true;
    els.dictEmpty.hidden = false;
    if (els.dictMoreWrap) els.dictMoreWrap.hidden = true;
    return;
  }
  els.dictList.hidden = false;
  els.dictEmpty.hidden = true;

  const speechReady = isAnySpeechAvailable();
  const visibleItems = items.slice(0, runtime.dictVisibleLimit);
  const fragment = document.createDocumentFragment();

  for (const word of visibleItems) {
    const isHidden = isWordHidden(word.id);
    const li = document.createElement("li");
    li.className = isHidden ? "dict-item is-hidden-item" : "dict-item";
    li.dataset.article = word.category === "noun" ? word.article : word.category;

    const main = document.createElement("div");
    main.className = "dict-item-main";

    const deEl = document.createElement("div");
    deEl.className = "dict-de";
    if (word.category === "noun") {
      deEl.textContent = formatNounSummary(word);
    } else {
      const altList = toArray(word.alt);
      appendSeparableText(
        deEl,
        altList.length > 0 ? `${word.de} / ${altList.join(" / ")}` : word.de
      );
    }

    const trEl = document.createElement("div");
    trEl.className = "dict-tr";
    trEl.textContent = word.hint ? `${word.tr} (${word.hint})` : word.tr;

    main.appendChild(deEl);
    main.appendChild(trEl);

    if (word.example?.de) {
      const exEl = document.createElement("div");
      exEl.className = "dict-example";
      if (word.example?.tr) {
        const trigger = document.createElement("span");
        trigger.className = "dict-example-trigger";
        trigger.tabIndex = 0;
        trigger.setAttribute("role", "button");
        trigger.setAttribute("aria-expanded", "false");
        trigger.setAttribute("aria-controls", "dict-example-popover");
        trigger.dataset.wordId = word.id;
        trigger.textContent = word.example.de;
        exEl.appendChild(trigger);
      } else {
        exEl.textContent = word.example.de;
      }
      main.appendChild(exEl);
    }

    if (word.note) {
      const noteEl = document.createElement("div");
      noteEl.className = "dict-note";
      noteEl.textContent = word.note;
      main.appendChild(noteEl);
    }

    const side = document.createElement("div");
    side.className = "dict-item-side";

    const metaRow = document.createElement("div");
    metaRow.className = "dict-meta-row";

    const srsTag = document.createElement("span");
    if (isHidden) {
      srsTag.className = "srs-tag is-hidden";
      srsTag.textContent = "Gizli";
    } else {
      const srs = getWordSrsStatus(word.id);
      srsTag.className = `srs-tag is-${srs.key}`;
      srsTag.textContent = srs.label;
    }

    const lessonTag = document.createElement("span");
    lessonTag.className = "dict-lesson-tag";
    lessonTag.textContent = `${word.level} ${word.lesson}`;

    metaRow.appendChild(srsTag);
    if (!isHidden && appState.cards[word.id]?.seen) {
      const pipsEl = document.createElement("span");
      pipsEl.className = "box-pips dict-box-pips";
      populateBoxPips(pipsEl, word.id);
      metaRow.appendChild(pipsEl);
    }
    metaRow.appendChild(lessonTag);

    const sideActions = document.createElement("div");
    sideActions.className = "dict-side-actions";

    if (speechReady) {
      const speakBtn = document.createElement("button");
      speakBtn.type = "button";
      speakBtn.className = "dict-speak-btn";
      speakBtn.setAttribute("aria-label", `${deEl.textContent} telaffuzunu dinle`);
      speakBtn.appendChild(createSpeakerSvg());
      speakBtn.addEventListener("click", () => {
        speakGerman(getSpokenGermanForWord(word, true));
      });
      sideActions.appendChild(speakBtn);
    }

    if (isHidden) {
      const restoreBtn = document.createElement("button");
      restoreBtn.type = "button";
      restoreBtn.className = "dict-restore-btn";
      restoreBtn.setAttribute(
        "aria-label",
        `${deEl.textContent} kelimesini tekrar çalışmaya al`
      );
      restoreBtn.textContent = "Listeye al";
      restoreBtn.addEventListener("click", () => {
        unhideWord(word.id);
      });
      sideActions.appendChild(restoreBtn);
    } else {
      const isMistake = Boolean(appState.mistakes[word.id]);
      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = `dict-mistake-toggle ${isMistake ? "is-marked" : ""}`;
      toggleBtn.setAttribute("aria-pressed", String(isMistake));
      toggleBtn.setAttribute(
        "aria-label",
        isMistake ? "Zorlandıklarımdan çıkar" : "Zorlandıklarıma ekle"
      );
      toggleBtn.textContent = isMistake ? "Zorlandıklarımda" : "Zorlandım";
      toggleBtn.addEventListener("click", () => {
        if (appState.mistakes[word.id]) {
          delete appState.mistakes[word.id];
          appState.mistakeClearedAt[word.id] = Date.now();
        } else {
          appState.mistakes[word.id] = {
            streak: 0,
            misses: 1,
            updatedAt: Date.now()
          };
        }
        saveState({ sync: true });
        updateTopControls();
        renderDictionary();
        if (
          appState.settings.mode === "mistakes" &&
          (!runtime.currentWord ||
            (!runtime.answered &&
              runtime.currentWord.id === word.id &&
              !appState.mistakes[word.id]))
        ) {
          showNextCard();
        }
      });

      const hideBtn = document.createElement("button");
      hideBtn.type = "button";
      hideBtn.className = "dict-hide-btn";
      hideBtn.setAttribute(
        "aria-label",
        `${deEl.textContent} kelimesini çalışma listesinden gizle`
      );
      hideBtn.textContent = "Gizle";
      hideBtn.addEventListener("click", () => {
        hideWord(word.id);
      });

      sideActions.appendChild(toggleBtn);
      sideActions.appendChild(hideBtn);
    }

    side.appendChild(metaRow);
    side.appendChild(sideActions);

    li.appendChild(main);
    li.appendChild(side);
    fragment.appendChild(li);
  }

  els.dictList.appendChild(fragment);
  if (els.dictMoreWrap && els.dictLoadMore) {
    const remaining = items.length - visibleItems.length;
    els.dictMoreWrap.hidden = remaining <= 0;
    if (remaining > 0) {
      els.dictLoadMore.textContent = `Daha fazla göster (${remaining} kaldı)`;
    }
  }
  if (runtime.activeTab === "dictionary") {
    aiTutor?.refreshContext();
  }
}

/* Backup & Stats Modal */

function switchBackupModalTab(tabName) {
  const showProgress = tabName !== "settings";
  els.modalTabProgress?.classList.toggle("is-active", showProgress);
  els.modalTabProgress?.setAttribute("aria-selected", String(showProgress));
  els.modalTabSettings?.classList.toggle("is-active", !showProgress);
  els.modalTabSettings?.setAttribute("aria-selected", String(!showProgress));

  if (els.modalPanelProgress) els.modalPanelProgress.hidden = !showProgress;
  if (els.modalPanelSettings) els.modalPanelSettings.hidden = showProgress;
}

function renderActivityHeatmap() {
  if (!els.activityHeatmap) {
    return;
  }
  els.activityHeatmap.innerHTML = "";
  const history = appState.dailyHistory || {};
  const entries = [];
  let maxCount = 0;
  let activeDays = 0;

  const mondayIndex = (new Date().getDay() + 6) % 7;
  const startDaysAgo = 3 * 7 + mondayIndex;
  const endDaysAgo = mondayIndex - 6;

  for (let daysAgo = startDaysAgo; daysAgo >= endDaysAgo; daysAgo -= 1) {
    if (daysAgo < 0) {
      entries.push({ isFuture: true });
      continue;
    }
    const dateKey = getOffsetDateKey(daysAgo);
    const rawCount = toNonNegativeInt(history[dateKey]);
    const count =
      daysAgo === 0 ? Math.max(rawCount, appState.daily.count) : rawCount;
    const rawGrammarCount = toNonNegativeInt(appState.dailyGrammarHistory?.[dateKey]);
    const grammarCount =
      daysAgo === 0
        ? Math.max(rawGrammarCount, normalizeDailyGrammarState(appState.dailyGrammar).answered)
        : rawGrammarCount;
    if (count > 0) {
      activeDays += 1;
    }
    if (count > maxCount) {
      maxCount = count;
    }
    entries.push({
      dateKey,
      count,
      grammarCount,
      isToday: daysAgo === 0,
      isFuture: false
    });
  }

  const scaleMax = Math.max(120, maxCount);
  const level2Min = Math.ceil(scaleMax * 0.3);
  const level3Min = Math.ceil(scaleMax * 0.7);

  const fragment = document.createDocumentFragment();
  entries.forEach((entry, idx) => {
    if (entry.isFuture) {
      const cell = document.createElement("span");
      cell.className = "heatmap-cell is-future";
      cell.setAttribute("aria-hidden", "true");
      fragment.appendChild(cell);
      return;
    }
    const cell = document.createElement("button");
    cell.type = "button";

    let level = "0";
    if (entry.count >= level3Min) {
      level = "3";
    } else if (entry.count >= level2Min) {
      level = "2";
    } else if (entry.count > 0) {
      level = "1";
    }

    const [, mm, dd] = entry.dateKey.split("-");
    const monthLabel = TR_SHORT_MONTHS[Number(mm) - 1] || "";
    const grammarSuffix = entry.grammarCount > 0 ? ` · ${entry.grammarCount} kural` : "";
    const tooltipText = `${Number(dd)} ${monthLabel} · ${entry.count} kart${grammarSuffix}`;
    const colIdx = idx % 7;

    cell.className = entry.isToday ? "heatmap-cell is-today" : "heatmap-cell";
    cell.dataset.level = level;
    cell.dataset.tooltip = tooltipText;
    cell.dataset.col = colIdx <= 1 ? "left" : colIdx >= 5 ? "right" : "mid";
    cell.setAttribute("aria-label", tooltipText);
    cell.addEventListener("click", () => {
      if (els.heatmapStatus) {
        els.heatmapStatus.textContent = tooltipText;
        els.heatmapStatus.hidden = false;
      }
      announce(tooltipText);
    });
    fragment.appendChild(cell);
  });

  els.activityHeatmap.appendChild(fragment);
  if (els.heatmapStatus) {
    els.heatmapStatus.hidden = true;
  }
  els.activityHeatmap.setAttribute(
    "aria-label",
    `Son 4 haftalık çalışma ritmi: ${activeDays} aktif gün`
  );
  if (els.rhythmActiveDays) {
    els.rhythmActiveDays.textContent = `${activeDays} aktif gün`;
  }
}

async function refreshTtsCacheMeta() {
  if (!els.ttsCacheRow || !els.ttsCacheMeta) {
    return;
  }
  const { count, totalBytes } = await getTtsCacheStats();
  const showRow = count > 0 || appState.settings.speechEngine === "gemini";
  els.ttsCacheRow.hidden = !showRow;
  if (!showRow) {
    return;
  }
  const sizeLabel =
    totalBytes >= 1024 * 1024
      ? `${(totalBytes / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.round(totalBytes / 1024)} KB`;
  els.ttsCacheMeta.textContent =
    count > 0
      ? `Ses önbelleği: ${count} kayıt (${sizeLabel})`
      : "Ses önbelleği: 0 kayıt";
  if (els.btnClearTtsCache) {
    els.btnClearTtsCache.disabled = count === 0;
  }
}

function updateTtsEngineNote() {
  if (!els.ttsEngineNote) {
    return;
  }
  const activeSpeechEngine = VALID_SPEECH_ENGINES.includes(
    appState.settings.speechEngine
  )
    ? appState.settings.speechEngine
    : "browser";
  if (activeSpeechEngine !== "gemini") {
    els.ttsEngineNote.hidden = true;
    return;
  }
  if (!hasConfiguredGeminiKey()) {
    els.ttsEngineNote.textContent =
      "Gemini Doğal ses için sağ alttaki Almanca Asistan ayarlarına API anahtarı ekleyin; anahtar yokken tarayıcı sesi çalar.";
    els.ttsEngineNote.hidden = false;
    return;
  }
  const ttsStatus = getTtsStatusInfo();
  const hasRecentError =
    Boolean(ttsStatus.lastErrorMessage) &&
    (ttsStatus.allCoolingDown || Date.now() - ttsStatus.updatedAt < 5 * 60_000);
  els.ttsEngineNote.textContent = hasRecentError
    ? ttsStatus.lastErrorMessage
    : "Doğal insan tonlaması aktif. Üretilen sesler cihazında kalıcı olarak saklanır; sonraki dinlemelerde API kotası harcamaz.";
  els.ttsEngineNote.hidden = false;
}

function refreshBackupModal() {
  appState.daily = normalizeDailyState(appState.daily);
  const { totalAnswered, totalCorrect, bestStreak } = appState.progress;
  const accuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;
  const activeWords = getActiveWords();
  const learnedTotal = countMasteredWords(activeWords);

  els.statLearned.textContent = `${learnedTotal} / ${activeWords.length}`;
  els.statDailyStreak.textContent = `${appState.daily.streakDays} gün`;
  els.statTotal.textContent = String(totalAnswered);
  els.statAccuracy.textContent = `%${accuracy}`;
  els.statBestStreak.textContent = String(bestStreak);
  const todayKey = getLocalDateKey();
  const grammarStreak = computeStreakFromHistory(
    appState.dailyGrammarHistory,
    todayKey,
    GRAMMAR_ROUND_SIZE
  );
  if (els.statGrammarStreakTip) {
    els.statGrammarStreakTip.textContent = `Kural serisi: ${grammarStreak} gün`;
  }
  if (els.statStreakBox) {
    els.statStreakBox.classList.remove("is-open");
    els.statStreakBox.setAttribute("aria-expanded", "false");
  }
  renderActivityHeatmap();

  const activeSpeechEngine = VALID_SPEECH_ENGINES.includes(
    appState.settings.speechEngine
  )
    ? appState.settings.speechEngine
    : "browser";
  for (const btn of els.settingsTtsBtns) {
    const active = btn.dataset.tts === activeSpeechEngine;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  }
  updateTtsEngineNote();
  refreshTtsCacheMeta();
  els.autoSpeakToggle.checked = Boolean(appState.settings.autoSpeak);
  els.autoSpeakToggle.disabled =
    !isSpeechSupported() && activeSpeechEngine !== "gemini";
  if (els.keepAiOpenToggle) {
    els.keepAiOpenToggle.checked = Boolean(appState.settings.keepAiOpen);
  }

  // Level progress & Leitner SRS summary
  const summaries = getLevelSummary(appState.cards, appState.hiddenWords);
  const lessonSummaries = getLessonSummary(
    appState.cards,
    appState.hiddenWords
  );
  const lessonsByLevel = new Map();
  for (const lessonItem of lessonSummaries) {
    const arr = lessonsByLevel.get(lessonItem.level) || [];
    arr.push(lessonItem);
    lessonsByLevel.set(lessonItem.level, arr);
  }

  const now = Date.now();
  let dueCount = 0;
  let learningCount = 0;
  let unseenCount = 0;

  for (const word of activeWords) {
    const card = appState.cards[word.id];
    if (!card || !card.seen) {
      unseenCount += 1;
    } else if (card.box < 4) {
      if (isCardDue(card, now)) {
        dueCount += 1;
      } else {
        learningCount += 1;
      }
    }
  }

  const hiddenCount = getHiddenCount();
  const hiddenNote = hiddenCount > 0 ? `, ${hiddenCount} gizli` : "";
  els.srsSummary.textContent = `${dueCount} tekrar zamanı, ${learningCount} öğreniliyor, ${unseenCount} yeni${hiddenNote}`;
  els.levelProgressList.innerHTML = "";

  for (const item of summaries) {
    const pct = item.total > 0 ? Math.round((item.learned / item.total) * 100) : 0;
    const details = document.createElement("details");
    details.className = "level-row level-accordion";
    details.open = item.learned < item.total || summaries.length === 1;

    const summary = document.createElement("summary");
    summary.className = "level-accordion-summary";

    const head = document.createElement("div");
    head.className = "level-row-head";

    const nameWrap = document.createElement("span");
    nameWrap.className = "level-name-wrap";

    const chevron = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    chevron.setAttribute("width", "14");
    chevron.setAttribute("height", "14");
    chevron.setAttribute("viewBox", "0 0 24 24");
    chevron.setAttribute("fill", "none");
    chevron.setAttribute("stroke", "currentColor");
    chevron.setAttribute("stroke-width", "2.4");
    chevron.setAttribute("stroke-linecap", "round");
    chevron.setAttribute("stroke-linejoin", "round");
    chevron.setAttribute("aria-hidden", "true");
    chevron.setAttribute("class", "level-chevron");
    const poly = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    poly.setAttribute("points", "9 18 15 12 9 6");
    chevron.appendChild(poly);

    const name = document.createElement("span");
    name.className = "level-name";
    name.textContent = `${item.level} Seviyesi`;
    nameWrap.appendChild(chevron);
    nameWrap.appendChild(name);

    const counts = document.createElement("span");
    counts.className = "level-counts";
    counts.textContent = `${item.learned} / ${item.total} öğrenildi (%${pct})`;

    const track = document.createElement("div");
    track.className = "level-bar-track";
    const fill = document.createElement("div");
    fill.className = "level-bar-fill";
    fill.style.width = `${pct}%`;
    track.appendChild(fill);

    head.appendChild(nameWrap);
    head.appendChild(counts);
    summary.appendChild(head);
    summary.appendChild(track);
    details.appendChild(summary);

    const levelLessons = lessonsByLevel.get(item.level) || [];
    if (levelLessons.length > 0) {
      const lessonsList = document.createElement("div");
      lessonsList.className = "level-lessons-list";

      for (const lessonItem of levelLessons) {
        const subrow = document.createElement("div");
        subrow.className = "lesson-subrow";

        const subHead = document.createElement("div");
        subHead.className = "lesson-subrow-head";

        const subTitle = document.createElement("span");
        subTitle.className = "lesson-subrow-title";
        subTitle.textContent = lessonItem.title;

        const subCounts = document.createElement("span");
        subCounts.className = "level-counts";
        subCounts.textContent = `${lessonItem.learned} / ${lessonItem.total} (%${lessonItem.percent})`;

        subHead.appendChild(subTitle);
        subHead.appendChild(subCounts);

        const subTrack = document.createElement("div");
        subTrack.className = "level-bar-track is-compact";
        const subFill = document.createElement("div");
        subFill.className = "level-bar-fill";
        subFill.style.width = `${lessonItem.percent}%`;
        subTrack.appendChild(subFill);

        const foot = document.createElement("div");
        foot.className = "lesson-row-foot";

        const hiddenText = lessonItem.hidden > 0 ? `, ${lessonItem.hidden} gizli` : "";
        const detail = document.createElement("span");
        detail.textContent = `${lessonItem.remaining} kalan (${lessonItem.inProgress} öğreniliyor, ${lessonItem.unseen} yeni${hiddenText})`;
        foot.appendChild(detail);

        if (lessonItem.remaining > 0) {
          const jumpBtn = document.createElement("button");
          jumpBtn.type = "button";
          jumpBtn.className = "lesson-jump-btn";
          jumpBtn.textContent = "Kalanları gör";
          jumpBtn.addEventListener("click", () => {
            els.backupDialog?.close();
            runtime.dictLesson = lessonItem.title;
            dictLessonSelectCtrl?.setValue(lessonItem.title);
            if (runtime.dictSearchTimer) {
              window.clearTimeout(runtime.dictSearchTimer);
              runtime.dictSearchTimer = null;
            }
            runtime.dictFilter = "unlearned";
            runtime.dictQuery = "";
            runtime.dictVisibleLimit = DICT_PAGE_SIZE;
            if (els.dictSearch) {
              els.dictSearch.value = "";
            }
            syncDictFilterUI();
            setDictShelfOpen(null, false);
            switchTab("dictionary");
          });
          foot.appendChild(jumpBtn);
        } else {
          const doneTag = document.createElement("span");
          doneTag.className = "lesson-done-tag";
          doneTag.textContent = "Tamamlandı";
          foot.appendChild(doneTag);
        }

        subrow.appendChild(subHead);
        subrow.appendChild(subTrack);
        subrow.appendChild(foot);
        lessonsList.appendChild(subrow);
      }

      details.appendChild(lessonsList);
    }

    els.levelProgressList.appendChild(details);
  }

  refreshSyncUI();
  els.resetInitialRow.hidden = false;
  els.resetConfirmRow.hidden = true;
}

function showSyncStatus(message, isError = false) {
  if (!els.syncStatus) return;
  els.syncStatus.textContent = message;
  els.syncStatus.className = `backup-status ${isError ? "is-error" : "is-ok"}`;
  els.syncStatus.hidden = false;
}

function formatSyncTime(ts) {
  if (!ts) return "";
  try {
    return new Date(ts).toLocaleTimeString("tr-TR", {
      hour: "2-digit",
      minute: "2-digit"
    });
  } catch {
    return "";
  }
}

function refreshSyncUI() {
  const cfg = loadSyncConfig();
  const connected = Boolean(cfg.token);
  if (els.syncDisconnected) els.syncDisconnected.hidden = connected;
  if (els.syncConnected) els.syncConnected.hidden = !connected;
  if (els.syncSessionOnly && !connected) {
    els.syncSessionOnly.checked = Boolean(cfg.sessionOnly);
  }

  if (els.syncMeta) {
    if (!connected) {
      els.syncMeta.textContent = "Bağlı değil";
    } else if (!navigator.onLine) {
      els.syncMeta.textContent = "Çevrimdışı bekliyor";
    } else if (cfg.lastSyncAt) {
      els.syncMeta.textContent = `Son eşitleme: ${formatSyncTime(cfg.lastSyncAt)}`;
    } else {
      els.syncMeta.textContent = "Bağlı";
    }
  }
}

function setSyncBusy(busy) {
  if (els.btnSyncConnect) {
    els.btnSyncConnect.disabled = busy;
    els.btnSyncConnect.textContent = busy ? "Eşitleniyor..." : "Bağlan ve eşitle";
  }
  if (els.btnSyncNow) {
    els.btnSyncNow.disabled = busy;
    els.btnSyncNow.textContent = busy ? "Eşitleniyor..." : "Şimdi eşitle";
  }
  if (els.btnSyncDisconnect) {
    els.btnSyncDisconnect.disabled = busy;
  }
}

function scheduleBackgroundSync() {
  const cfg = loadSyncConfig();
  if (!cfg.token) {
    return;
  }
  if (syncDebounceTimer) {
    window.clearTimeout(syncDebounceTimer);
  }
  syncDebounceTimer = window.setTimeout(() => {
    syncDebounceTimer = null;
    if (navigator.onLine) {
      runCloudSync({ manual: false });
    } else {
      refreshSyncUI();
    }
  }, 4000);
}

async function runCloudSync({ manual = false, customToken = null } = {}) {
  if (syncInFlight) {
    return;
  }
  const savedCfg = loadSyncConfig();
  const activeToken =
    typeof customToken === "string" ? customToken.trim() : savedCfg.token;

  if (!activeToken) {
    if (manual) {
      showSyncStatus("Lütfen geçerli bir GitHub token'ı girin.", true);
    }
    return;
  }

  const validWordIds = new Set(WORD_BY_ID.keys());
  syncInFlight = true;
  if (manual) {
    if (els.syncStatus) els.syncStatus.hidden = true;
    setSyncBusy(true);
  }

  try {
    const result = await syncWithGitHubGist({
      token: activeToken,
      gistId: customToken ? "" : savedCfg.gistId,
      localState: appState,
      validWordIds,
      validNoteIds: NOTE_ID_SET,
      validVerbIds: CONJ_PAIR_KEY_SET,
      normalizeDailyFn: normalizeDailyState
    });

    saveSyncConfig({
      token: activeToken,
      gistId: result.gistId,
      lastSyncAt: Date.now(),
      sessionOnly: customToken ? Boolean(els.syncSessionOnly?.checked) : savedCfg.sessionOnly
    });

    if (result.localChanged) {
      const prevPoolEmpty = runtime.currentWord === null;
      const prevResetAt = clampTimestamp(appState.resetAt);
      appState = {
        ...result.mergedState,
        dailyDue: normalizeDailyDueState(
          result.mergedState.dailyDue ?? appState.dailyDue
        ),
        dailyGrammar: normalizeDailyGrammarState(
          result.mergedState.dailyGrammar ?? appState.dailyGrammar
        ),
        dailyGrammarHistory: sanitizeDailyHistory(
          result.mergedState.dailyGrammarHistory ?? appState.dailyGrammarHistory,
          GRAMMAR_HISTORY_RETENTION_DAYS
        ),
        grammarCards: sanitizeGrammarCards(
          result.mergedState.grammarCards ?? appState.grammarCards,
          NOTE_ID_SET
        )
      };
      if (clampTimestamp(appState.resetAt) > prevResetAt) {
        grammarRound?.exit();
      }
      saveState({ sync: false, preserveTimestamp: true });
      populateLessonSelects();
      updateTopControls();
      if (
        !grammarRound?.isActive() &&
        (prevPoolEmpty ||
          (runtime.activeTab === "study" &&
            !runtime.answered &&
            runtime.currentWord &&
            (isWordHidden(runtime.currentWord.id) ||
              (appState.settings.mode === "mistakes" &&
                !appState.mistakes[runtime.currentWord.id]))))
      ) {
        showNextCard();
      }
      if (runtime.activeTab === "dictionary") {
        renderDictionary();
      }
      if (runtime.activeTab === "grammar" && runtime.grammarSubTab === "notes") {
        renderGrammarNotes();
      } else {
        runtime.grammarNotesRendered = false;
      }
    }

    refreshSyncUI();
    if (els.backupDialog?.open) {
      refreshBackupModal();
    }

    if (manual) {
      if (els.gistTokenInput) {
        els.gistTokenInput.value = "";
      }
      showSyncStatus(
        result.action === "created"
          ? "GitHub Gist hesabı bağlandı ve ilerlemeniz yedeklendi."
          : "İlerlemeniz GitHub Gist ile eşitlendi."
      );
    }
  } catch (err) {
    refreshSyncUI();
    const isAuthError =
      err instanceof SyncHttpError && (err.status === 401 || err.status === 403);
    if (manual || isAuthError) {
      showSyncStatus(err.message || "Senkronizasyon başarısız oldu.", true);
    }
  } finally {
    syncInFlight = false;
    if (manual) {
      setSyncBusy(false);
    }
  }
}

function showBackupStatus(message, isError = false) {
  els.backupStatus.textContent = message;
  els.backupStatus.className = `backup-status ${isError ? "is-error" : "is-ok"}`;
  els.backupStatus.hidden = false;
}

function exportBackupJson() {
  const payload = {
    app: "DeutschKarte",
    version: 2,
    exportedAt: new Date().toISOString(),
    settings: {
      ...appState.settings,
      theme: document.documentElement.dataset.theme === "dark" ? "dark" : "light"
    },
    progress: appState.progress,
    daily: appState.daily,
    dailyDue: appState.dailyDue,
    dailyHistory: sanitizeDailyHistory(appState.dailyHistory),
    dailyGrammar: appState.dailyGrammar,
    dailyGrammarHistory: sanitizeDailyHistory(
      appState.dailyGrammarHistory,
      GRAMMAR_HISTORY_RETENTION_DAYS
    ),
    cards: appState.cards,
    grammarCards: appState.grammarCards || {},
    mistakes: appState.mistakes,
    mistakeClearedAt: appState.mistakeClearedAt,
    conjMistakes: appState.conjMistakes,
    hiddenWords: appState.hiddenWords,
    hiddenRestoredAt: appState.hiddenRestoredAt,
    starredNotes: appState.starredNotes,
    starredNotesRemovedAt: appState.starredNotesRemovedAt,
    updatedAt: appState.updatedAt,
    resetAt: appState.resetAt
  };
  const blob = new Blob([JSON.stringify(payload)], {
    type: "application/json"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const dateTag = getLocalDateKey();
  link.href = url;
  link.download = `deutschkarte-yedek-${dateTag}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  showBackupStatus("Yedek dosyası indirildi.");
}

async function importBackupJson(file) {
  if (!file) {
    return;
  }
  if (file.size > MAX_IMPORT_BYTES) {
    showBackupStatus("Yedek dosyası 1 MB sınırını aşıyor.", true);
    return;
  }
  try {
    const text = await file.text();
    const parsed = JSON.parse(text);
    if (
      !parsed ||
      typeof parsed !== "object" ||
      Array.isArray(parsed) ||
      parsed.app !== "DeutschKarte" ||
      !parsed.progress ||
      typeof parsed.progress !== "object" ||
      Array.isArray(parsed.progress) ||
      (parsed.version !== undefined &&
        (!Number.isFinite(Number(parsed.version)) || Number(parsed.version) <= 0))
    ) {
      showBackupStatus(
        "Geçersiz yedek dosyası. Lütfen DeutschKarte yedeği seçin.",
        true
      );
      return;
    }

    if (
      typeof window.confirm === "function" &&
      !window.confirm(
        "Mevcut ilerlemenizin üzerine bu yedek dosyası yazılacak. Devam etmek istiyor musunuz?"
      )
    ) {
      showBackupStatus("Yedek geri yükleme iptal edildi.");
      return;
    }

    const cleanMistakes = sanitizeMistakes(parsed.mistakes, WORD_ID_SET);
    const cleanMistakeClearedAt = sanitizeTimestampMap(
      parsed.mistakeClearedAt,
      WORD_ID_SET
    );
    for (const [id, entry] of Object.entries(cleanMistakes)) {
      if ((cleanMistakeClearedAt[id] || 0) >= (entry?.updatedAt || 0)) {
        delete cleanMistakes[id];
      }
    }
    const cleanCards = sanitizeCards(parsed.cards, WORD_ID_SET);
    const { hiddenWords, hiddenRestoredAt } = sanitizeHiddenState(
      parsed.hiddenWords,
      parsed.hiddenRestoredAt
    );
    const { starredNotes, starredNotesRemovedAt } = sanitizeStarredNotesState(
      parsed.starredNotes,
      parsed.starredNotesRemovedAt
    );
    const lessons = getLessonList().map((l) => l.title);
    const totalAnswered = toNonNegativeInt(parsed.progress.totalAnswered);
    const totalCorrect = Math.min(
      totalAnswered,
      toNonNegativeInt(parsed.progress.totalCorrect)
    );
    const bestStreak = toNonNegativeInt(parsed.progress.bestStreak);

    const importedDaily = normalizeDailyState(parsed.daily);
    const importedHistory = sanitizeDailyHistory(parsed.dailyHistory);
    if (importedDaily.count > 0) {
      importedHistory[importedDaily.date] = Math.max(
        importedHistory[importedDaily.date] || 0,
        importedDaily.count
      );
    }
    const importedDailyGrammar = normalizeDailyGrammarState(parsed.dailyGrammar);
    const importedGrammarHistory = sanitizeDailyHistory(
      parsed.dailyGrammarHistory,
      GRAMMAR_HISTORY_RETENTION_DAYS
    );
    if (importedDailyGrammar.answered > 0) {
      importedGrammarHistory[importedDailyGrammar.date] = Math.max(
        importedGrammarHistory[importedDailyGrammar.date] || 0,
        importedDailyGrammar.answered
      );
    }

    appState = {
      settings: {
        mode: VALID_MODES.includes(parsed.settings?.mode)
          ? parsed.settings.mode
          : "mixed",
        lesson:
          parsed.settings?.lesson === "all" ||
          lessons.includes(parsed.settings?.lesson)
            ? parsed.settings.lesson
            : "all",
        roundSize: VALID_ROUND_SIZES.includes(parsed.settings?.roundSize)
          ? parsed.settings.roundSize
          : "off",
        speechEngine: VALID_SPEECH_ENGINES.includes(
          parsed.settings?.speechEngine
        )
          ? parsed.settings.speechEngine
          : "browser",
        autoSpeak: Boolean(parsed.settings?.autoSpeak),
        keepAiOpen:
          typeof parsed.settings?.keepAiOpen === "boolean"
            ? parsed.settings.keepAiOpen
            : Boolean(appState.settings.keepAiOpen)
      },
      progress: { totalAnswered, totalCorrect, bestStreak },
      daily: importedDaily,
      dailyDue: normalizeDailyDueState(parsed.dailyDue),
      dailyHistory: importedHistory,
      dailyGrammar: importedDailyGrammar,
      dailyGrammarHistory: importedGrammarHistory,
      cards: cleanCards,
      grammarCards: sanitizeGrammarCards(parsed.grammarCards, NOTE_ID_SET),
      mistakes: cleanMistakes,
      mistakeClearedAt: cleanMistakeClearedAt,
      conjMistakes: sanitizeConjMistakes(parsed.conjMistakes, CONJ_PAIR_KEY_SET),
      hiddenWords,
      hiddenRestoredAt,
      starredNotes,
      starredNotesRemovedAt,
      updatedAt: Date.now(),
      resetAt: clampTimestamp(parsed.resetAt)
    };
    if (VALID_THEMES.includes(parsed.settings?.theme)) {
      applyTheme(parsed.settings.theme, true);
    }
    hideUndoToast();
    grammarRound?.exit();
    saveState({ sync: true, preserveTimestamp: true });
    populateLessonSelects();
    refreshBackupModal();
    updateTopControls();
    showNextCard();
    if (runtime.activeTab === "dictionary") {
      renderDictionary();
    }
    if (runtime.activeTab === "grammar" && runtime.grammarSubTab === "notes") {
      renderGrammarNotes();
    } else {
      runtime.grammarNotesRendered = false;
    }
    showBackupStatus("Yedek geri yüklendi.");
  } catch {
    showBackupStatus("Dosya okunamadı. Geçerli bir JSON dosyası seçin.", true);
  } finally {
    els.inputImportJson.value = "";
  }
}

/* Theme Management */

function getInitialTheme() {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (VALID_THEMES.includes(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  return prefersDark ? "dark" : "light";
}

function applyTheme(theme, persist = false) {
  const resolved = theme === "dark" ? "dark" : "light";
  document.documentElement.dataset.theme = resolved;

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute(
      "content",
      resolved === "dark" ? "#1A1F26" : "#132033"
    );
  }

  if (els.toggleTheme) {
    const isDark = resolved === "dark";
    els.toggleTheme.setAttribute("aria-pressed", String(isDark));
    els.toggleTheme.setAttribute(
      "aria-label",
      isDark ? "Aydınlık moda geç" : "Karanlık moda geç"
    );
  }

  if (els.themeToggleLabel) {
    els.themeToggleLabel.textContent =
      resolved === "dark" ? "Aydınlık" : "Karanlık";
  }

  if (persist) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, resolved);
    } catch {
      // Ignore storage quota errors
    }
  }
}

function watchSystemTheme() {
  if (!window.matchMedia) {
    return;
  }
  const mq = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = (event) => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (VALID_THEMES.includes(saved)) {
        return;
      }
    } catch {
      // Ignore storage errors
    }
    applyTheme(event.matches ? "dark" : "light", false);
  };
  if (typeof mq.addEventListener === "function") {
    mq.addEventListener("change", onChange);
  }
}

/* Grammar Notes & Conjugation Drill */

function getVerbGroupLabel(group) {
  if (group === "td") return "-t / -d (-e- kuralı)";
  if (group === "irregular") return "Düzensiz";
  return "Düzenli";
}

const AUX_FORMS = {
  haben: {
    ich: "habe",
    du: "hast",
    er: "hat",
    wir: "haben",
    ihr: "habt",
    sie: "haben"
  },
  sein: {
    ich: "bin",
    du: "bist",
    er: "ist",
    wir: "sind",
    ihr: "seid",
    sie: "sind"
  }
};

function parsePerfektInfo(verb) {
  const thirdPart = String(verb?.principalParts || "").split("·")[2] || "";
  const match = /^(hat|ist)\s+(.+)$/i.exec(thirdPart.trim());
  if (!match) {
    return null;
  }
  return {
    aux: match[1].toLowerCase() === "ist" ? "sein" : "haben",
    partizip: match[2].trim()
  };
}

function getConjugationForm(verb, slotKey, tense = "praesens") {
  if (tense === "perfekt") {
    const info = parsePerfektInfo(verb);
    if (info) {
      return `${AUX_FORMS[info.aux][slotKey]} ${info.partizip}`;
    }
  }
  return verb.forms[slotKey];
}

function getConjugationSpokenText(verb, slot, tense = runtime.conjTense) {
  const pronoun = slot.label.split("/")[0].trim();
  return `${pronoun} ${getConjugationForm(verb, slot.key, tense)}`;
}

function getConjugationChoiceOptions(verb, slot, tense = runtime.conjTense) {
  const expected = getConjugationForm(verb, slot.key, tense);

  if (tense === "perfekt") {
    const info = parsePerfektInfo(verb);
    if (info) {
      const otherAux = info.aux === "haben" ? "sein" : "haben";
      const wrongAuxForm = AUX_FORMS[otherAux][slot.key];
      const rightAuxForm = AUX_FORMS[info.aux][slot.key];
      const rawStem = verb.infinitive.replace(/en$/i, "");

      const partizipTraps = [];
      if (/^ge/i.test(info.partizip)) {
        partizipTraps.push(info.partizip.slice(2));
      } else {
        partizipTraps.push(`ge${info.partizip}`);
      }
      if (info.partizip.endsWith("en")) {
        partizipTraps.push(info.partizip.replace(/en$/, "t"));
      } else if (info.partizip.endsWith("t")) {
        partizipTraps.push(info.partizip.replace(/t$/, "en"));
      }
      partizipTraps.push(`ge${rawStem}t`, `ge${rawStem}en`);

      const wrongPersonForms = shuffleArray(
        PRONOUN_SLOTS.filter((s) => s.key !== slot.key).map(
          (s) => `${AUX_FORMS[info.aux][s.key]} ${info.partizip}`
        )
      );

      const candidates = [
        `${wrongAuxForm} ${info.partizip}`,
        wrongPersonForms[0],
        ...shuffleArray(partizipTraps).map((p) => `${rightAuxForm} ${p}`),
        ...wrongPersonForms.slice(1)
      ];

      const distractors = [];
      const seen = new Set([expected]);
      for (const candidate of candidates) {
        if (!candidate || seen.has(candidate)) continue;
        seen.add(candidate);
        distractors.push({ label: candidate, isCorrect: false });
        if (distractors.length >= 3) break;
      }
      return shuffleArray([{ label: expected, isCorrect: true }, ...distractors]);
    }
  }

  const rawStem = verb.infinitive.replace(/en$/i, "");
  const trapPool = [];

  if (verb.group === "td") {
    trapPool.push(
      `${rawStem}st`,
      `${rawStem}t`,
      `${rawStem}est`,
      `${rawStem}et`,
      `${rawStem}e`
    );
  }
  if (verb.infinitive === "kommen") {
    trapPool.push("komt", "kommst", "komme", "kommen");
  } else if (verb.infinitive === "haben") {
    trapPool.push("hast", "habt", "habst", "hat", "habe", "haben");
  } else if (verb.infinitive === "sein") {
    trapPool.push("bin", "bist", "ist", "sind", "seid");
  } else if (verb.infinitive === "heißen") {
    trapPool.push("heißst", "heiße", "heißt", "heißen");
  } else if (verb.infinitive === "sprechen" || verb.infinitive === "helfen") {
    trapPool.push(`${rawStem}st`, `${rawStem}t`, `${rawStem}e`, `${rawStem}en`);
  }

  const sameVerbForms = shuffleArray(Object.values(verb.forms));
  const genericForms = [
    `${rawStem}e`,
    `${rawStem}st`,
    `${rawStem}t`,
    `${rawStem}en`
  ];

  const distractors = [];
  const seen = new Set([expected]);
  for (const candidate of [...shuffleArray(trapPool), ...sameVerbForms, ...genericForms]) {
    if (!candidate || seen.has(candidate)) continue;
    seen.add(candidate);
    distractors.push({ label: candidate, isCorrect: false });
    if (distractors.length >= 3) break;
  }

  return shuffleArray([{ label: expected, isCorrect: true }, ...distractors]);
}

function switchGrammarSubTab(subTab) {
  runtime.grammarSubTab = subTab === "notes" ? "notes" : "drill";
  const isDrill = runtime.grammarSubTab === "drill";

  els.grammarSubDrill?.classList.toggle("is-active", isDrill);
  els.grammarSubDrill?.setAttribute("aria-pressed", String(isDrill));
  els.grammarSubNotes?.classList.toggle("is-active", !isDrill);
  els.grammarSubNotes?.setAttribute("aria-pressed", String(!isDrill));

  if (els.grammarDrillPanel) els.grammarDrillPanel.hidden = !isDrill;
  if (els.grammarNotesPanel) els.grammarNotesPanel.hidden = isDrill;

  if (!isDrill && !runtime.grammarNotesRendered) {
    renderGrammarNotes();
  }
  if (isDrill && !runtime.conjCurrent) {
    showNextConjugation();
  }
  aiTutor?.refreshContext();
}

function showNextConjugation() {
  const pool =
    runtime.conjGroup === "all"
      ? CONJUGATION_VERBS
      : CONJUGATION_VERBS.filter((verb) => verb.group === runtime.conjGroup);
  const verbs = pool.length > 0 ? pool : CONJUGATION_VERBS;
  const tense = runtime.conjTense === "perfekt" ? "perfekt" : "praesens";

  const pairs = [];
  for (const verb of verbs) {
    for (const slot of PRONOUN_SLOTS) {
      const pairKey =
        tense === "perfekt" ? `${verb.id}:perfekt:${slot.key}` : `${verb.id}:${slot.key}`;
      pairs.push({ verb, slot, pairKey });
    }
  }
  const filteredPairs =
    pairs.length > 1
      ? pairs.filter((p) => p.pairKey !== runtime.conjLastPairKey)
      : pairs;
  let totalWeight = 0;
  const weighted = filteredPairs.map((p) => {
    const w = (appState.conjMistakes[p.pairKey] || 0) > 0 ? 3 : 1;
    totalWeight += w;
    return { item: p, weight: w };
  });
  let roll = Math.random() * totalWeight;
  let picked = filteredPairs[0];
  for (const entry of weighted) {
    roll -= entry.weight;
    if (roll <= 0) {
      picked = entry.item;
      break;
    }
  }

  const { verb, slot, pairKey } = picked;
  const expected = getConjugationForm(verb, slot.key, tense);
  const options =
    runtime.conjMode === "choice"
      ? getConjugationChoiceOptions(verb, slot, tense)
      : [];

  runtime.conjLastPairKey = pairKey;
  runtime.conjCurrent = { verb, slot, tense, pairKey, expected, options };
  runtime.conjAnswered = false;

  if (els.conjCard) {
    delete els.conjCard.dataset.outcome;
    els.conjCard.dataset.gender = "neutral";
    els.conjCard.classList.remove("is-advancing");
    void els.conjCard.offsetWidth;
    els.conjCard.classList.add("is-advancing");
  }

  if (els.conjGroupLabel) {
    const tenseLabel = tense === "perfekt" ? "Perfekt" : "Präsens";
    els.conjGroupLabel.textContent = `${verb.lesson} · ${tenseLabel}`;
  }
  if (els.conjPronoun) {
    els.conjPronoun.textContent = slot.label;
  }
  if (els.conjVerb) {
    els.conjVerb.textContent = verb.infinitive;
  }
  if (els.conjTrCue) {
    els.conjTrCue.textContent = `${slot.tr} · ${verb.tr}`;
  }
  if (els.conjSpeakPrompt) {
    els.conjSpeakPrompt.hidden = !isAnySpeechAvailable();
  }

  if (els.conjFeedbackArea) els.conjFeedbackArea.hidden = true;
  if (els.conjInputGuidance) {
    els.conjInputGuidance.hidden = true;
    els.conjInputGuidance.textContent = "";
  }

  if (runtime.conjMode === "choice") {
    if (els.conjTypingArea) els.conjTypingArea.hidden = true;
    if (els.conjChoiceArea) els.conjChoiceArea.hidden = false;
    if (els.conjChoiceActions) els.conjChoiceActions.hidden = false;
    if (els.conjChoiceList) {
      els.conjChoiceList.innerHTML = "";
      options.forEach((opt, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.dataset.index = String(idx);

        const keySpan = document.createElement("span");
        keySpan.className = "choice-key";
        keySpan.textContent = String(idx + 1);

        const textSpan = document.createElement("span");
        textSpan.textContent = `${slot.label.split("/")[0].trim()} ${opt.label}`;

        btn.appendChild(keySpan);
        btn.appendChild(textSpan);
        btn.addEventListener("click", () => handleConjugationChoiceSelect(idx));
        els.conjChoiceList.appendChild(btn);
      });
    }
  } else {
    if (els.conjChoiceArea) els.conjChoiceArea.hidden = true;
    if (els.conjTypingArea) els.conjTypingArea.hidden = false;
    if (els.conjTypingActions) els.conjTypingActions.hidden = false;
    if (els.conjInput) {
      els.conjInput.value = "";
      els.conjInput.placeholder =
        tense === "perfekt" ? "Örn. habe gemacht" : "Örn. arbeitest";
      els.conjInput.disabled = false;
      if (
        !els.backupDialog?.open &&
        runtime.activeTab === "grammar" &&
        runtime.grammarSubTab === "drill"
      ) {
        window.setTimeout(() => {
          if (
            !els.backupDialog?.open &&
            runtime.activeTab === "grammar" &&
            runtime.grammarSubTab === "drill"
          ) {
            els.conjInput.focus();
          }
        }, 10);
      }
    }
  }
  aiTutor?.refreshContext();
}

function handleConjugationChoiceSelect(index) {
  if (runtime.conjAnswered || !runtime.conjCurrent) {
    return;
  }
  const chosen = runtime.conjCurrent.options[index];
  if (!chosen) {
    return;
  }

  const buttons = Array.from(
    els.conjChoiceList?.querySelectorAll(".choice-btn") || []
  );
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    const opt = runtime.conjCurrent.options[idx];
    if (opt?.isCorrect) {
      btn.classList.add("is-correct");
    } else if (idx === index && !opt?.isCorrect) {
      btn.classList.add("is-wrong");
    }
  });

  if (els.conjChoiceActions) {
    els.conjChoiceActions.hidden = true;
  }
  finalizeConjugation(chosen.isCorrect, null);
}

function evaluateConjugationInput(rawInput, verb, slot, tense = runtime.conjTense) {
  const expected = getConjugationForm(verb, slot.key, tense);
  let candidate = collapseSpaces(rawInput);

  const allowedPrefixes = slot.label
    .split("/")
    .map((part) => part.trim().toLowerCase());
  const firstSpace = candidate.indexOf(" ");
  if (firstSpace > 0) {
    const firstWord = candidate.slice(0, firstSpace).toLowerCase();
    if (allowedPrefixes.includes(firstWord)) {
      candidate = collapseSpaces(candidate.slice(firstSpace + 1));
    }
  }

  if (candidate === expected) {
    return { ok: true, tip: null };
  }
  if (candidate.toLowerCase() === expected.toLowerCase()) {
    return {
      ok: true,
      tip: "İpucu: Almancada çekimli fiiller cümle içinde küçük harfle yazılır."
    };
  }
  if (
    expected.includes("ß") &&
    !candidate.includes("ß") &&
    candidate.toLowerCase().replace(/ß/g, "ss") ===
      expected.toLowerCase().replace(/ß/g, "ss")
  ) {
    return {
      ok: false,
      tip: "İpucu: Bu fiilde \"ss\" yerine \"ß\" harfi kullanılır."
    };
  }
  return { ok: false, tip: null };
}

function handleConjugationTypingSubmit() {
  if (runtime.conjAnswered || !runtime.conjCurrent || !els.conjInput) {
    return;
  }
  const raw = collapseSpaces(els.conjInput.value);
  if (!raw) {
    if (els.conjInputGuidance) {
      els.conjInputGuidance.textContent =
        "Çekimli fiili yazın veya \"Kartı atla\" ile sıradaki soruya geçin.";
      els.conjInputGuidance.hidden = false;
    }
    els.conjInput.focus();
    return;
  }

  if (els.conjInputGuidance) {
    els.conjInputGuidance.hidden = true;
  }
  els.conjInput.disabled = true;
  if (els.conjTypingActions) {
    els.conjTypingActions.hidden = true;
  }

  const { verb, slot, tense } = runtime.conjCurrent;
  const res = evaluateConjugationInput(raw, verb, slot, tense);
  finalizeConjugation(res.ok, res.tip);
}

function finalizeConjugation(isCorrect, customTip) {
  if (!runtime.conjCurrent) {
    return;
  }
  const { verb, slot, tense, pairKey } = runtime.conjCurrent;
  const spokenTarget = getConjugationSpokenText(verb, slot, tense);

  runtime.conjAnswered = true;
  if (isCorrect) {
    if (appState.conjMistakes[pairKey]) {
      appState.conjMistakes[pairKey] -= 1;
      if (appState.conjMistakes[pairKey] <= 0) {
        delete appState.conjMistakes[pairKey];
      }
      saveState({ sync: true });
    }
  } else {
    appState.conjMistakes[pairKey] = (appState.conjMistakes[pairKey] || 0) + 1;
    saveState({ sync: true });
  }

  if (els.conjGroupLabel) {
    const tenseLabel = tense === "perfekt" ? "Perfekt" : "Präsens";
    els.conjGroupLabel.textContent = `${verb.lesson} · ${tenseLabel} · ${getVerbGroupLabel(verb.group)}`;
  }

  if (els.conjCard) {
    els.conjCard.dataset.outcome = isCorrect ? "correct" : "wrong";
  }

  if (els.conjFeedbackArea) {
    els.conjFeedbackArea.hidden = false;
  }
  if (els.conjFeedbackBanner) {
    els.conjFeedbackBanner.className = `feedback-banner ${
      isCorrect ? "is-correct" : "is-wrong"
    }`;
    els.conjFeedbackBanner.textContent = isCorrect
      ? `Doğru: ${spokenTarget}`
      : `Yanlış. Doğru cevap: ${spokenTarget}`;
  }

  const tipToShow = [customTip, verb.ruleTip].filter(Boolean).join(" ");
  if (els.conjRuleTip) {
    if (tipToShow) {
      els.conjRuleTip.textContent = tipToShow;
      els.conjRuleTip.hidden = false;
    } else {
      els.conjRuleTip.hidden = true;
    }
  }

  if (els.conjPrincipalParts) {
    if (verb.principalParts) {
      els.conjPrincipalParts.textContent = `Temel biçimler (Präsens · Präteritum · Perfekt): ${verb.principalParts}`;
      els.conjPrincipalParts.hidden = false;
    } else {
      els.conjPrincipalParts.hidden = true;
    }
  }

  if (els.conjMiniTable) {
    els.conjMiniTable.innerHTML = "";
    for (const rowSlot of PRONOUN_SLOTS) {
      const row = document.createElement("div");
      row.className =
        rowSlot.key === slot.key ? "conj-mini-row is-highlight" : "conj-mini-row";

      const pSpan = document.createElement("span");
      pSpan.className = "conj-mini-pronoun";
      pSpan.textContent = rowSlot.label;

      const fSpan = document.createElement("span");
      fSpan.className = "conj-mini-form";
      fSpan.textContent = getConjugationForm(verb, rowSlot.key, tense);

      row.appendChild(pSpan);
      row.appendChild(fSpan);
      els.conjMiniTable.appendChild(row);
    }
  }

  if (els.conjExample) {
    if (verb.example?.de) {
      els.conjExampleDe.textContent = verb.example.de;
      els.conjExampleTr.textContent = verb.example.tr || "";
      els.conjExample.hidden = false;
    } else {
      els.conjExample.hidden = true;
    }
  }

  const speechReady = isAnySpeechAvailable();
  if (els.conjSpeak) {
    els.conjSpeak.hidden = !speechReady;
  }
  if (els.conjSpeakExample) {
    els.conjSpeakExample.hidden = !speechReady;
  }
  if (appState.settings.autoSpeak) {
    speakGerman(spokenTarget);
  }

  announce(els.conjFeedbackBanner?.textContent || spokenTarget);
  aiTutor?.refreshContext();
  if (
    !els.backupDialog?.open &&
    runtime.activeTab === "grammar" &&
    runtime.grammarSubTab === "drill"
  ) {
    window.setTimeout(() => {
      if (
        !els.backupDialog?.open &&
        runtime.activeTab === "grammar" &&
        runtime.grammarSubTab === "drill"
      ) {
        els.conjNext?.focus();
      }
    }, 10);
  }
}

function isNoteStarred(noteId) {
  return Boolean(appState.starredNotes?.[noteId]);
}

function getStarredNoteCount() {
  return Object.keys(appState.starredNotes || {}).length;
}

function toggleStarredNote(noteId) {
  if (!NOTE_ID_SET.has(noteId)) {
    return;
  }
  if (!appState.starredNotes || typeof appState.starredNotes !== "object") {
    appState.starredNotes = {};
  }
  if (
    !appState.starredNotesRemovedAt ||
    typeof appState.starredNotesRemovedAt !== "object"
  ) {
    appState.starredNotesRemovedAt = {};
  }

  if (isNoteStarred(noteId)) {
    const now = Math.max(Date.now(), (appState.starredNotes[noteId] || 0) + 1);
    delete appState.starredNotes[noteId];
    appState.starredNotesRemovedAt[noteId] = now;
    announce("Not yıldızlılardan kaldırıldı.");
  } else {
    const now = Math.max(
      Date.now(),
      (appState.starredNotesRemovedAt[noteId] || 0) + 1
    );
    appState.starredNotes[noteId] = now;
    announce("Not yıldızlandı.");
  }

  saveState({ sync: true });
  renderGrammarNotes();
  aiTutor?.refreshContext();
}

function createStarSvg(filled) {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", filled ? "currentColor" : "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(svgNS, "path");
  path.setAttribute(
    "d",
    "M12 2.75l2.85 5.77 6.37.93-4.61 4.49 1.09 6.35L12 17.3l-5.7 2.99 1.09-6.35-4.61-4.49 6.37-.93L12 2.75z"
  );
  svg.appendChild(path);
  return svg;
}

function getFilteredGrammarNotes() {
  if (!runtime.grammarNoteCategory || runtime.grammarNoteCategory === "all") {
    return GRAMMAR_NOTES;
  }
  if (runtime.grammarNoteCategory === "starred") {
    return GRAMMAR_NOTES.filter((note) => isNoteStarred(note.id));
  }
  return GRAMMAR_NOTES.filter(
    (note) => note.category === runtime.grammarNoteCategory
  );
}

function renderGrammarNoteFilters() {
  if (!els.grammarNotesFilters) {
    return;
  }
  const presentCategories = new Set(
    GRAMMAR_NOTES.map((note) => note.category).filter(Boolean)
  );
  const options = GRAMMAR_NOTE_CATEGORIES.filter(
    (cat) =>
      cat.id === "all" ||
      cat.id === "starred" ||
      presentCategories.has(cat.id)
  );
  if (
    runtime.grammarNoteCategory !== "all" &&
    !options.some((opt) => opt.id === runtime.grammarNoteCategory)
  ) {
    runtime.grammarNoteCategory = "all";
  }

  const starredCount = getStarredNoteCount();
  els.grammarNotesFilters.innerHTML = "";
  for (const opt of options) {
    const btn = document.createElement("button");
    btn.type = "button";
    const isActive = runtime.grammarNoteCategory === opt.id;
    btn.className = isActive ? "filter-chip is-active" : "filter-chip";
    btn.setAttribute("aria-pressed", String(isActive));
    btn.textContent =
      opt.id === "starred" && starredCount > 0
        ? `${opt.label} (${starredCount})`
        : opt.label;
    btn.addEventListener("click", () => {
      if (runtime.grammarNoteCategory === opt.id) {
        return;
      }
      runtime.grammarNoteCategory = opt.id;
      renderGrammarNotes();
      aiTutor?.refreshContext();
    });
    els.grammarNotesFilters.appendChild(btn);
  }
}

function appendGrammarCellText(container, text) {
  const str = String(text ?? "");
  const rx = /\[\[([^\]]+)\]\]/g;
  let lastIndex = 0;
  let match;
  while ((match = rx.exec(str)) !== null) {
    if (match.index > lastIndex) {
      container.appendChild(document.createTextNode(str.slice(lastIndex, match.index)));
    }
    const mark = document.createElement("mark");
    mark.className = "grammar-change";
    mark.textContent = match[1];
    container.appendChild(mark);
    lastIndex = rx.lastIndex;
  }
  if (lastIndex < str.length) {
    container.appendChild(document.createTextNode(str.slice(lastIndex)));
  }
}

function renderGrammarNotes() {
  if (!els.grammarNotesList) {
    return;
  }
  renderGrammarNoteFilters();
  els.grammarNotesList.innerHTML = "";
  const speechReady = isAnySpeechAvailable();
  const fragment = document.createDocumentFragment();
  const visibleNotes = getFilteredGrammarNotes();

  if (visibleNotes.length === 0 && runtime.grammarNoteCategory === "starred") {
    const empty = document.createElement("div");
    empty.className = "grammar-notes-empty";

    const emptyTitle = document.createElement("p");
    emptyTitle.className = "grammar-notes-empty-title";
    emptyTitle.textContent = "Henüz yıldızlı not yok.";

    const emptyCopy = document.createElement("p");
    emptyCopy.className = "grammar-notes-empty-copy";
    emptyCopy.textContent =
      "Sık dönmek istediğiniz kuralları kartların sağ üstündeki yıldız düğmesiyle kaydedebilirsiniz.";

    const emptyBtn = document.createElement("button");
    emptyBtn.type = "button";
    emptyBtn.className = "btn-secondary grammar-notes-empty-btn";
    emptyBtn.textContent = "Tüm notları göster";
    emptyBtn.addEventListener("click", () => {
      runtime.grammarNoteCategory = "all";
      renderGrammarNotes();
      aiTutor?.refreshContext();
    });

    empty.appendChild(emptyTitle);
    empty.appendChild(emptyCopy);
    empty.appendChild(emptyBtn);
    els.grammarNotesList.appendChild(empty);
    runtime.grammarNotesRendered = true;
    return;
  }

  for (const note of visibleNotes) {
    const starred = isNoteStarred(note.id);
    const card = document.createElement("article");
    card.className = "grammar-note-card";
    card.dataset.noteId = note.id;
    if (starred) {
      card.classList.add("is-starred");
    }
    if (note.wide || (note.table?.headers?.length || 0) >= 4) {
      card.classList.add("is-wide");
    }

    const head = document.createElement("div");
    head.className = "grammar-note-head";

    const title = document.createElement("h2");
    title.className = "grammar-note-title";
    title.textContent = note.title;

    const headActions = document.createElement("div");
    headActions.className = "grammar-note-head-actions";

    const badge = document.createElement("span");
    badge.className = "grammar-note-badge";
    badge.textContent = `${note.level} · ${note.badge}`;

    const starBtn = document.createElement("button");
    starBtn.type = "button";
    starBtn.className = starred
      ? "grammar-note-star-btn is-starred"
      : "grammar-note-star-btn";
    starBtn.setAttribute("aria-pressed", String(starred));
    starBtn.title = starred ? "Yıldızı kaldır" : "Notu yıldızla";
    starBtn.setAttribute(
      "aria-label",
      starred
        ? `${note.title} notundan yıldızı kaldır`
        : `${note.title} notunu yıldızla`
    );
    starBtn.appendChild(createStarSvg(starred));
    starBtn.addEventListener("click", () => toggleStarredNote(note.id));

    headActions.appendChild(badge);
    headActions.appendChild(starBtn);
    head.appendChild(title);
    head.appendChild(headActions);
    card.appendChild(head);

    if (note.summary) {
      const summary = document.createElement("p");
      summary.className = "grammar-note-summary";
      summary.textContent = note.summary;
      card.appendChild(summary);
    }

    if (note.table && Array.isArray(note.table.rows)) {
      const wrap = document.createElement("div");
      wrap.className = "grammar-table-wrap";

      const table = document.createElement("table");
      table.className = "grammar-table";

      if (Array.isArray(note.table.headers)) {
        const thead = document.createElement("thead");
        const tr = document.createElement("tr");
        for (const hText of note.table.headers) {
          const th = document.createElement("th");
          th.scope = "col";
          th.textContent = hText;
          tr.appendChild(th);
        }
        thead.appendChild(tr);
        table.appendChild(thead);
      }

      const colCount = Math.max(1, note.table.headers?.length || 1);
      const tbody = document.createElement("tbody");
      for (const rowCells of note.table.rows) {
        const tr = document.createElement("tr");
        if (
          rowCells &&
          !Array.isArray(rowCells) &&
          typeof rowCells.section === "string"
        ) {
          tr.className = "grammar-table-section";
          const th = document.createElement("th");
          th.scope = "colgroup";
          th.colSpan = colCount;
          th.textContent = rowCells.section;
          tr.appendChild(th);
          tbody.appendChild(tr);
          continue;
        }
        for (const cellText of rowCells) {
          const td = document.createElement("td");
          appendGrammarCellText(td, cellText);
          tr.appendChild(td);
        }
        tbody.appendChild(tr);
      }
      table.appendChild(tbody);
      wrap.appendChild(table);
      card.appendChild(wrap);
    }

    if (note.tip) {
      const tip = document.createElement("p");
      tip.className = "feedback-tip";
      tip.textContent = note.tip;
      card.appendChild(tip);
    }

    if (note.example?.de) {
      const ex = document.createElement("div");
      ex.className = "feedback-example";

      const copy = document.createElement("div");
      copy.className = "example-copy";

      const exDe = document.createElement("span");
      exDe.className = "example-de";
      exDe.textContent = note.example.de;

      const exTr = document.createElement("span");
      exTr.className = "example-tr";
      exTr.textContent = note.example.tr || "";

      copy.appendChild(exDe);
      copy.appendChild(exTr);
      ex.appendChild(copy);

      if (speechReady) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "speak-btn speak-btn-sm";
        btn.title = "Örneği dinle";
        btn.setAttribute("aria-label", `${note.example.de} örneğini dinle`);
        btn.appendChild(createSpeakerSvg());
        btn.addEventListener("click", () => speakGerman(note.example.de));
        ex.appendChild(btn);
      }

      card.appendChild(ex);
    }

    fragment.appendChild(card);
  }

  els.grammarNotesList.appendChild(fragment);
  runtime.grammarNotesRendered = true;
}

/* Tab Switching & Events */

function switchTab(tabName) {
  runtime.activeTab = tabName;
  const isStudy = tabName === "study";
  const isGrammar = tabName === "grammar";
  const isDict = tabName === "dictionary";

  els.tabStudy.classList.toggle("is-active", isStudy);
  els.tabStudy.setAttribute("aria-pressed", String(isStudy));
  els.tabGrammar?.classList.toggle("is-active", isGrammar);
  els.tabGrammar?.setAttribute("aria-pressed", String(isGrammar));
  els.tabDictionary.classList.toggle("is-active", isDict);
  els.tabDictionary.setAttribute("aria-pressed", String(isDict));

  els.studyView.hidden = !isStudy;
  if (els.grammarView) els.grammarView.hidden = !isGrammar;
  els.dictionaryView.hidden = !isDict;

  closeDictExamplePopover();
  syncCardTimerState();

  if (isStudy) {
    if (!grammarRound?.isActive()) {
      const pool = getActiveStudyPool();
      const currentInPool =
        runtime.currentWord &&
        pool.some((item) => item.id === runtime.currentWord.id);
      if (
        (!runtime.currentWord && pool.length > 0) ||
        (runtime.showingDueSummary && pool.length > 0) ||
        (runtime.currentWord && !runtime.answered && !currentInPool)
      ) {
        showNextCard();
      }
    }
  } else if (isDict) {
    renderDictionary();
  } else if (isGrammar) {
    if (!runtime.grammarInitialized) {
      runtime.grammarInitialized = true;
      showNextConjugation();
    }
    if (runtime.grammarSubTab === "notes" && !runtime.grammarNotesRendered) {
      renderGrammarNotes();
    }
  }
  aiTutor?.refreshContext();
}

function buildGrammarNoteElement(note) {
  const card = document.createElement("article");
  card.className = "grammar-note-card";

  const head = document.createElement("div");
  head.className = "grammar-note-head";

  const title = document.createElement("h3");
  title.className = "grammar-note-title";
  title.textContent = note.title;

  const badge = document.createElement("span");
  badge.className = "grammar-note-badge";
  badge.textContent = `${note.level} · ${note.badge}`;

  head.append(title, badge);
  card.appendChild(head);

  if (note.summary) {
    const summary = document.createElement("p");
    summary.className = "grammar-note-summary";
    summary.textContent = note.summary;
    card.appendChild(summary);
  }

  if (note.table && Array.isArray(note.table.rows)) {
    const wrap = document.createElement("div");
    wrap.className = "grammar-table-wrap";
    const table = document.createElement("table");
    table.className = "grammar-table";
    if (Array.isArray(note.table.headers)) {
      const thead = document.createElement("thead");
      const tr = document.createElement("tr");
      for (const hText of note.table.headers) {
        const th = document.createElement("th");
        th.scope = "col";
        th.textContent = hText;
        tr.appendChild(th);
      }
      thead.appendChild(tr);
      table.appendChild(thead);
    }
    const colCount = Math.max(1, note.table.headers?.length || 1);
    const tbody = document.createElement("tbody");
    for (const rowCells of note.table.rows) {
      const tr = document.createElement("tr");
      if (rowCells && !Array.isArray(rowCells) && typeof rowCells.section === "string") {
        tr.className = "grammar-table-section";
        const th = document.createElement("th");
        th.scope = "colgroup";
        th.colSpan = colCount;
        th.textContent = rowCells.section;
        tr.appendChild(th);
        tbody.appendChild(tr);
        continue;
      }
      for (const cellText of rowCells) {
        const td = document.createElement("td");
        appendGrammarCellText(td, cellText);
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    wrap.appendChild(table);
    card.appendChild(wrap);
  }

  if (note.tip) {
    const tip = document.createElement("p");
    tip.className = "feedback-tip";
    tip.textContent = note.tip;
    card.appendChild(tip);
  }

  if (note.example?.de) {
    const ex = document.createElement("div");
    ex.className = "feedback-example";
    const copy = document.createElement("div");
    copy.className = "example-copy";
    const exDe = document.createElement("span");
    exDe.className = "example-de";
    exDe.textContent = note.example.de;
    const exTr = document.createElement("span");
    exTr.className = "example-tr";
    exTr.textContent = note.example.tr || "";
    copy.append(exDe, exTr);
    ex.appendChild(copy);
    card.appendChild(ex);
  }

  return card;
}

function openGrammarNoteModal(noteId) {
  const note = NOTE_BY_ID.get(noteId);
  if (!note || !els.grammarNoteModal || !els.grammarNoteModalBody) {
    return;
  }
  if (els.grammarNoteModalTitle) {
    els.grammarNoteModalTitle.textContent = note.title;
  }
  els.grammarNoteModalBody.replaceChildren(buildGrammarNoteElement(note));
  if (els.grammarNoteModalAll) {
    els.grammarNoteModalAll.onclick = () => {
      els.grammarNoteModal.close();
      grammarRound?.exit();
      switchTab("grammar");
      switchGrammarSubTab("notes");
      runtime.grammarNoteCategory = "all";
      renderGrammarNotes();
      const targetEl = els.grammarNotesList?.querySelector(
        `[data-note-id="${CSS.escape(noteId)}"]`
      );
      targetEl?.scrollIntoView({ behavior: "smooth", block: "center" });
    };
  }
  els.grammarNoteModal.showModal();
  syncCardTimerState();
}

function openGrammarRound({ extraMode = false } = {}) {
  if (runtime.activeTab !== "study") {
    switchTab("study");
  }
  if (els.studyCard) els.studyCard.hidden = true;
  if (els.grammarRoundCard) els.grammarRoundCard.hidden = false;
  grammarRound?.start({ extraMode });
  syncCardTimerState();
}

function exitGrammarRound() {
  if (els.grammarRoundCard) els.grammarRoundCard.hidden = true;
  if (els.studyCard) els.studyCard.hidden = false;
  updateTopControls();
  if (runtime.showingRoundSummary) {
    showRoundSummary({ dueComplete: runtime.showingDueSummary });
  } else if (!runtime.currentWord) {
    showNextCard();
  }
  syncCardTimerState();
}

function bindEvents() {
  document.addEventListener("visibilitychange", () => syncCardTimerState());
  els.backupDialog?.addEventListener("close", () => syncCardTimerState());
  els.grammarNoteModal?.addEventListener("close", () => syncCardTimerState());
  const aiDrawerEl = document.getElementById("ai-drawer");
  if (aiDrawerEl && typeof MutationObserver === "function") {
    new MutationObserver(() => syncCardTimerState()).observe(aiDrawerEl, {
      attributes: true,
      attributeFilter: ["hidden"]
    });
  }

  els.tabStudy?.addEventListener("click", () => switchTab("study"));
  els.tabGrammar?.addEventListener("click", () => switchTab("grammar"));
  els.tabDictionary?.addEventListener("click", () => switchTab("dictionary"));

  els.btnRevealHint?.addEventListener("click", () => {
    els.btnRevealHint.hidden = true;
    if (els.promptHint && els.promptHint.textContent) {
      els.promptHint.hidden = false;
    }
  });

  els.grammarSubDrill?.addEventListener("click", () =>
    switchGrammarSubTab("drill")
  );
  els.grammarSubNotes?.addEventListener("click", () =>
    switchGrammarSubTab("notes")
  );

  els.btnConjGroupToggle?.addEventListener("click", () => {
    const isCurrentlyOpen = Boolean(els.conjGroupTray && !els.conjGroupTray.hidden);
    setConjGroupShelfOpen(!isCurrentlyOpen);
  });

  for (const chip of els.grammarGroupChips) {
    chip.addEventListener("click", () => {
      runtime.conjGroup = chip.dataset.group || "all";
      syncConjGroupUI();
      setConjGroupShelfOpen(false);
      showNextConjugation();
    });
  }

  for (const btn of els.conjTenseBtns) {
    btn.addEventListener("click", () => {
      runtime.conjTense = btn.dataset.conjTense === "perfekt" ? "perfekt" : "praesens";
      for (const item of els.conjTenseBtns) {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      }
      showNextConjugation();
    });
  }

  for (const btn of els.conjModeBtns) {
    btn.addEventListener("click", () => {
      runtime.conjMode = btn.dataset.conjMode === "typing" ? "typing" : "choice";
      for (const item of els.conjModeBtns) {
        const active = item === btn;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      }
      showNextConjugation();
    });
  }

  els.conjCheck?.addEventListener("click", handleConjugationTypingSubmit);
  els.conjSkipChoice?.addEventListener("click", () => {
    maybeAutoCloseAi();
    showNextConjugation();
  });
  els.conjSkipTyping?.addEventListener("click", () => {
    maybeAutoCloseAi();
    showNextConjugation();
  });
  els.conjNext?.addEventListener("click", () => {
    maybeAutoCloseAi();
    showNextConjugation();
  });
  els.conjSpeakPrompt?.addEventListener("click", () => {
    if (runtime.conjCurrent?.verb?.infinitive) {
      speakGerman(runtime.conjCurrent.verb.infinitive, els.conjSpeakPrompt);
    }
  });
  els.conjSpeakExample?.addEventListener("click", () => {
    if (runtime.conjCurrent?.verb?.example?.de) {
      speakGerman(runtime.conjCurrent.verb.example.de, els.conjSpeakExample);
    }
  });
  els.conjSpeak?.addEventListener("click", () => {
    if (runtime.conjCurrent) {
      speakGerman(
        getConjugationSpokenText(
          runtime.conjCurrent.verb,
          runtime.conjCurrent.slot,
          runtime.conjCurrent.tense
        ),
        els.conjSpeak
      );
    }
  });

  els.btnPracticeToggle?.addEventListener("click", () => {
    const isCurrentlyOpen = Boolean(
      els.practiceModeTray && !els.practiceModeTray.hidden
    );
    setPracticeShelfOpen(!isCurrentlyOpen);
  });

  document.addEventListener("pointerdown", (e) => {
    if (
      els.practiceModeTray &&
      !els.practiceModeTray.hidden &&
      els.practiceModeShelf &&
      e.target instanceof Node &&
      !els.practiceModeShelf.contains(e.target)
    ) {
      setPracticeShelfOpen(false);
    }
    if (
      e.target instanceof Node &&
      ((els.dictTypeTray &&
        !els.dictTypeTray.hidden &&
        els.dictTypeShelf &&
        !els.dictTypeShelf.contains(e.target)) ||
        (els.dictArticleTray &&
          !els.dictArticleTray.hidden &&
          els.dictArticleShelf &&
          !els.dictArticleShelf.contains(e.target)))
    ) {
      setDictShelfOpen(null, false);
    }
    if (
      els.conjGroupTray &&
      !els.conjGroupTray.hidden &&
      els.conjGroupShelf &&
      e.target instanceof Node &&
      !els.conjGroupShelf.contains(e.target)
    ) {
      setConjGroupShelfOpen(false);
    }
    if (
      els.dictExamplePopover &&
      !els.dictExamplePopover.hidden &&
      e.target instanceof Element &&
      !els.dictExamplePopover.contains(e.target) &&
      !e.target.closest(
        ".dict-example-trigger, .cloze-blank.is-resolved, #feedback-example-de.is-chunk-trigger"
      )
    ) {
      closeDictExamplePopover();
    }
  });

  for (const btn of els.modeBtns) {
    btn.addEventListener("click", () => {
      setPracticeShelfOpen(false);
      const wasGrammarActive = Boolean(grammarRound?.isActive());
      if (wasGrammarActive) {
        grammarRound.exit();
      }
      if (btn.dataset.mode === appState.settings.mode) {
        if (wasGrammarActive) {
          updateTopControls();
        }
        return;
      }
      if (btn.dataset.mode === "due") {
        runtime.dueInitialCount = getDueWords().length;
      }
      appState.settings.mode = btn.dataset.mode;
      runtime.vocabRetryQueue.clear();
      saveState({ sync: false, preserveTimestamp: true });
      showNextCard({ preserveWord: true });
    });
  }

  els.btnRoundContinue?.addEventListener("click", continueFromRoundSummary);
  els.btnRoundGrammar?.addEventListener("click", () => openGrammarRound());
  els.btnGrammarRound?.addEventListener("click", () => {
    if (grammarRound?.isActive()) {
      grammarRound.exit();
    } else {
      openGrammarRound();
    }
  });
  els.grammarNoteModalClose?.addEventListener("click", () =>
    els.grammarNoteModal?.close()
  );
  els.grammarNoteModalReturn?.addEventListener("click", () =>
    els.grammarNoteModal?.close()
  );
  els.grammarNoteModal?.addEventListener("click", (e) => {
    if (e.target === els.grammarNoteModal) {
      els.grammarNoteModal.close();
    }
  });
  const closeStatStreakTip = () => {
    if (!els.statStreakBox) return;
    els.statStreakBox.classList.remove("is-open");
    els.statStreakBox.setAttribute("aria-expanded", "false");
  };
  els.statStreakBox?.addEventListener("click", (e) => {
    e.stopPropagation();
    const nextOpen = !els.statStreakBox.classList.contains("is-open");
    els.statStreakBox.classList.toggle("is-open", nextOpen);
    els.statStreakBox.setAttribute("aria-expanded", String(nextOpen));
  });
  document.addEventListener("click", (e) => {
    if (
      els.statStreakBox?.classList.contains("is-open") &&
      !els.statStreakBox.contains(e.target)
    ) {
      closeStatStreakTip();
    }
  });
  els.backupDialog?.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && els.statStreakBox?.classList.contains("is-open")) {
      e.preventDefault();
      e.stopPropagation();
      closeStatStreakTip();
    }
  });
  els.backupDialog?.addEventListener("close", closeStatStreakTip);
  els.btnRoundMistakes?.addEventListener("click", () => {
    resetRoundTracker();
    appState.settings.mode = "mistakes";
    saveState({ sync: false, preserveTimestamp: true });
    maybeAutoCloseAi();
    showNextCard();
  });

  els.emptySwitchMixed?.addEventListener("click", () => {
    appState.settings.mode = "mixed";
    runtime.vocabRetryQueue.clear();
    saveState({ sync: false, preserveTimestamp: true });
    showNextCard();
  });

  els.emptyAllLessons?.addEventListener("click", () => {
    appState.settings.lesson = "all";
    runtime.vocabRetryQueue.clear();
    saveState({ sync: false, preserveTimestamp: true });
    showNextCard();
  });

  els.emptyOpenHidden?.addEventListener("click", () => {
    runtime.dictFilter = "hidden";
    runtime.dictLesson = appState.settings.lesson;
    dictLessonSelectCtrl?.setValue(runtime.dictLesson);
    syncDictFilterUI();
    setDictShelfOpen(null, false);
    switchTab("dictionary");
  });

  els.btnUndoHide?.addEventListener("click", () => {
    if (lastHiddenWordId) {
      unhideWord(lastHiddenWordId, { fromUndo: true });
    }
  });

  for (const btn of els.articleBtns) {
    btn.addEventListener("click", () => {
      if (runtime.answered) {
        return;
      }
      const clicked = btn.dataset.article;
      runtime.selectedArticle =
        runtime.selectedArticle === clicked ? null : clicked;
      for (const item of els.articleBtns) {
        const isSelected = item.dataset.article === runtime.selectedArticle;
        item.classList.toggle("is-selected", isSelected);
        item.setAttribute("aria-pressed", String(isSelected));
      }
      applyNounFieldLocks();
      if (runtime.selectedArticle && els.inputGuidance) {
        els.inputGuidance.hidden = true;
      }
    });
  }

  for (const btn of els.articleDrillBtns) {
    btn.addEventListener("click", () => {
      handleArticleDrillSelect(Number(btn.dataset.index));
    });
  }

  els.btnCheck?.addEventListener("click", handleTypingSubmit);
  els.btnSkip?.addEventListener("click", () => {
    maybeAutoCloseAi();
    showNextCard();
  });
  els.btnSkipChoice?.addEventListener("click", () => {
    maybeAutoCloseAi();
    showNextCard();
  });
  els.btnSkipArticle?.addEventListener("click", () => {
    maybeAutoCloseAi();
    showNextCard();
  });
  els.btnNext?.addEventListener("click", advanceAfterAnswer);

  els.btnSentenceCoach?.addEventListener("click", () => {
    if (!els.sentenceCoachPanel) {
      return;
    }
    const willOpen = els.sentenceCoachPanel.hidden;
    els.sentenceCoachPanel.hidden = !willOpen;
    els.btnSentenceCoach.classList.toggle("is-active", willOpen);
    els.btnSentenceCoach.setAttribute("aria-expanded", String(willOpen));
    if (willOpen) {
      els.sentenceCoachInput?.focus();
    }
  });

  els.btnArticleMnemonic?.addEventListener("click", handleArticleMnemonicClick);
  els.btnSentenceCheck?.addEventListener("click", handleSentenceCoachSubmit);
  els.sentenceCoachInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      e.stopPropagation();
      handleSentenceCoachSubmit();
    }
  });

  els.btnSpeakPrompt?.addEventListener("click", () => {
    if (!runtime.currentWord) {
      return;
    }
    const includeArt = runtime.currentQuestionType !== "articles";
    speakGerman(
      getSpokenGermanForWord(runtime.currentWord, includeArt),
      els.btnSpeakPrompt
    );
  });

  els.btnSpeakAnswer?.addEventListener("click", () => {
    if (runtime.currentWord) {
      speakGerman(
        getSpokenGermanForWord(runtime.currentWord, true),
        els.btnSpeakAnswer
      );
    }
  });

  els.btnSpeakExample?.addEventListener("click", () => {
    if (runtime.currentWord?.example?.de) {
      speakGerman(runtime.currentWord.example.de, els.btnSpeakExample);
    }
  });

  els.dictSearch?.addEventListener("input", () => {
    if (runtime.dictSearchTimer) {
      window.clearTimeout(runtime.dictSearchTimer);
    }
    const nextQuery = els.dictSearch.value;
    runtime.dictSearchTimer = window.setTimeout(() => {
      runtime.dictSearchTimer = null;
      runtime.dictQuery = nextQuery;
      runtime.dictVisibleLimit = DICT_PAGE_SIZE;
      renderDictionary();
    }, 150);
  });

  els.dictLoadMore?.addEventListener("click", () => {
    runtime.dictVisibleLimit += DICT_PAGE_SIZE;
    renderDictionary();
  });

  els.btnDictTypeToggle?.addEventListener("click", () => {
    const isCurrentlyOpen = Boolean(els.dictTypeTray && !els.dictTypeTray.hidden);
    setDictShelfOpen("type", !isCurrentlyOpen);
  });

  els.btnDictArticleToggle?.addEventListener("click", () => {
    const isCurrentlyOpen = Boolean(
      els.dictArticleTray && !els.dictArticleTray.hidden
    );
    setDictShelfOpen("article", !isCurrentlyOpen);
  });

  for (const chip of els.dictFilterChips) {
    chip.addEventListener("click", () => {
      runtime.dictFilter = chip.dataset.filter;
      runtime.dictVisibleLimit = DICT_PAGE_SIZE;
      syncDictFilterUI();
      setDictShelfOpen(null, false);
      renderDictionary();
    });
  }

  els.dictClearFilters?.addEventListener("click", () => {
    if (runtime.dictSearchTimer) {
      window.clearTimeout(runtime.dictSearchTimer);
      runtime.dictSearchTimer = null;
    }
    runtime.dictFilter = "all";
    runtime.dictLesson = "all";
    runtime.dictQuery = "";
    runtime.dictVisibleLimit = DICT_PAGE_SIZE;
    els.dictSearch.value = "";
    dictLessonSelectCtrl?.setValue("all");
    syncDictFilterUI();
    setDictShelfOpen(null, false);
    renderDictionary();
  });

  function bindClickPopoverTriggers(containerEl, selector, openFn) {
    if (!containerEl) return;

    const toggleForTarget = (target) => {
      if (!(target instanceof Element)) return;
      const trigger = target.closest(selector);
      if (!trigger) return;
      if (
        activeDictPopoverTrigger === trigger &&
        els.dictExamplePopover &&
        !els.dictExamplePopover.hidden
      ) {
        closeDictExamplePopover();
      } else {
        const word = WORD_BY_ID.get(trigger.dataset.wordId);
        if (word) {
          openFn(trigger, word);
        }
      }
    };

    containerEl.addEventListener("click", (e) => toggleForTarget(e.target));
    containerEl.addEventListener("keydown", (e) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key !== "Enter" && e.key !== " ") return;
      if (!(e.target instanceof Element)) return;
      const trigger = e.target.closest(selector);
      if (!trigger) return;
      e.preventDefault();
      e.stopPropagation();
      toggleForTarget(trigger);
    });
  }

  bindClickPopoverTriggers(
    els.dictList,
    ".dict-example-trigger",
    openDictExamplePopover
  );
  bindClickPopoverTriggers(
    els.promptTr,
    ".cloze-blank.is-resolved",
    openClozeMeaningPopover
  );
  bindClickPopoverTriggers(
    els.feedbackExample,
    "#feedback-example-de.is-chunk-trigger",
    openFeedbackChunksPopover
  );

  window.addEventListener(
    "scroll",
    () => {
      if (els.dictExamplePopover && !els.dictExamplePopover.hidden) {
        closeDictExamplePopover();
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", () => {
    if (
      activeDictPopoverTrigger &&
      els.dictExamplePopover &&
      !els.dictExamplePopover.hidden
    ) {
      positionDictExamplePopover(activeDictPopoverTrigger);
    }
  });

  document.getElementById("ai-fab")?.addEventListener("click", closeDictExamplePopover);

  els.toggleTheme?.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme, true);
    announce(
      nextTheme === "dark"
        ? "Karanlık mod etkinleştirildi."
        : "Aydınlık mod etkinleştirildi."
    );
  });

  els.openBackup?.addEventListener("click", () => {
    closeDictExamplePopover();
    if (els.backupStatus) els.backupStatus.hidden = true;
    if (els.syncStatus) els.syncStatus.hidden = true;
    switchBackupModalTab("progress");
    refreshBackupModal();
    if (typeof els.backupDialog.showModal === "function") {
      els.backupDialog.showModal();
    } else {
      els.backupDialog.setAttribute("open", "");
    }
    syncCardTimerState();
  });

  els.modalTabProgress?.addEventListener("click", () =>
    switchBackupModalTab("progress")
  );
  els.modalTabSettings?.addEventListener("click", () =>
    switchBackupModalTab("settings")
  );

  els.closeBackup?.addEventListener("click", () => {
    els.backupDialog.close();
  });

  els.backupDialog?.addEventListener("click", (e) => {
    if (e.target === els.backupDialog) {
      els.backupDialog.close();
    }
  });

  const handleRoundSizeChange = (nextVal) => {
    if (!VALID_ROUND_SIZES.includes(nextVal)) {
      return;
    }
    const prevVal = appState.settings.roundSize || "off";
    appState.settings.roundSize = nextVal;
    const keepingTimedProgress =
      (prevVal === "10" || prevVal === "20") &&
      (nextVal === "10" || nextVal === "20");
    if (!keepingTimedProgress) {
      runtime.roundAnswered = 0;
      runtime.roundCorrect = 0;
      runtime.roundMastered = 0;
      runtime.roundCorrectWordIds.clear();
      runtime.vocabRetryQueue.clear();
    }
    saveState({ sync: true });
    updateTopControls();
    if (runtime.showingRoundSummary) {
      showNextCard();
    } else {
      updateRoundProgressBar();
      if (runtime.answered && els.btnNext) {
        els.btnNext.textContent = shouldTriggerRoundSummary()
          ? "Tur özetini gör"
          : "Sonraki kart";
      }
    }
  };

  for (const btn of els.sessionRoundBtns) {
    btn.addEventListener("click", () => {
      handleRoundSizeChange(btn.dataset.round);
    });
  }

  for (const btn of els.settingsTtsBtns) {
    btn.addEventListener("click", () => {
      const nextEngine = btn.dataset.tts;
      if (!VALID_SPEECH_ENGINES.includes(nextEngine)) {
        return;
      }
      appState.settings.speechEngine = nextEngine;
      if (nextEngine === "gemini") {
        resetTtsCooldowns({ includeUnavailable: true });
      }
      saveState({ sync: true });
      refreshBackupModal();
    });
  }

  els.btnClearTtsCache?.addEventListener("click", async () => {
    await clearTtsAudioCache();
    await refreshTtsCacheMeta();
    announce("Ses önbelleği temizlendi.");
  });

  els.autoSpeakToggle?.addEventListener("change", () => {
    appState.settings.autoSpeak = Boolean(els.autoSpeakToggle.checked);
    saveState({ sync: true });
  });

  els.keepAiOpenToggle?.addEventListener("change", () => {
    appState.settings.keepAiOpen = Boolean(els.keepAiOpenToggle.checked);
    saveState({ sync: true });
  });

  els.btnSyncConnect?.addEventListener("click", () => {
    runCloudSync({
      manual: true,
      customToken: els.gistTokenInput?.value || ""
    });
  });

  els.gistTokenInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCloudSync({
        manual: true,
        customToken: els.gistTokenInput.value
      });
    }
  });

  els.btnSyncNow?.addEventListener("click", () => {
    runCloudSync({ manual: true });
  });

  els.btnSyncDisconnect?.addEventListener("click", () => {
    if (syncDebounceTimer) {
      window.clearTimeout(syncDebounceTimer);
      syncDebounceTimer = null;
    }
    clearSyncConfig();
    refreshSyncUI();
    showSyncStatus("Bulut bağlantısı kesildi. Cihazdaki yerel verileriniz korundu.");
  });

  els.btnExportJson?.addEventListener("click", exportBackupJson);
  els.btnImportJson?.addEventListener("click", () => {
    els.inputImportJson.click();
  });
  els.inputImportJson?.addEventListener("change", (e) => {
    importBackupJson(e.target.files?.[0]);
  });

  els.btnResetAsk?.addEventListener("click", () => {
    els.resetInitialRow.hidden = true;
    els.resetConfirmRow.hidden = false;
  });

  els.btnResetCancel?.addEventListener("click", () => {
    els.resetConfirmRow.hidden = true;
    els.resetInitialRow.hidden = false;
  });

  els.btnResetConfirm?.addEventListener("click", () => {
    const keptTheme = document.documentElement.dataset.theme;
    const now = Date.now();
    appState = createDefaultState();
    appState.resetAt = now;
    appState.updatedAt = now;
    runtime.sessionAnswered = 0;
    runtime.sessionStreak = 0;
    runtime.recentWordIds = [];
    runtime.missedThisSession.clear();
    resetRoundTracker();
    grammarRound?.resetSession();
    if (els.studyCard) els.studyCard.hidden = false;
    if (els.grammarRoundCard) els.grammarRoundCard.hidden = true;
    hideUndoToast();
    saveState({ sync: true, preserveTimestamp: true });
    if (VALID_THEMES.includes(keptTheme)) {
      applyTheme(keptTheme, false);
    }
    populateLessonSelects();
    refreshBackupModal();
    updateTopControls();
    showNextCard();
    if (runtime.activeTab === "dictionary") {
      renderDictionary();
    }
    if (runtime.activeTab === "grammar" && runtime.grammarSubTab === "notes") {
      renderGrammarNotes();
    } else {
      runtime.grammarNotesRendered = false;
    }
    showBackupStatus("Tüm ilerleme sıfırlandı.");
  });

  window.addEventListener("online", () => {
    if (loadSyncConfig().token) {
      runCloudSync({ manual: false });
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && navigator.onLine) {
      const cfg = loadSyncConfig();
      if (cfg.token && Date.now() - cfg.lastSyncAt > 60000) {
        runCloudSync({ manual: false });
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (els.backupDialog.open || aiTutor?.isOpen()) {
      return;
    }

    if (
      e.key === "Escape" &&
      els.practiceModeTray &&
      !els.practiceModeTray.hidden
    ) {
      e.preventDefault();
      setPracticeShelfOpen(false);
      els.btnPracticeToggle?.focus();
      return;
    }

    if (e.key === "Escape") {
      if (els.dictExamplePopover && !els.dictExamplePopover.hidden) {
        e.preventDefault();
        e.stopPropagation();
        const trigger = activeDictPopoverTrigger;
        closeDictExamplePopover();
        if (trigger?.isConnected && !trigger.hidden) {
          trigger.focus();
        }
        return;
      }
      if (els.dictTypeTray && !els.dictTypeTray.hidden) {
        e.preventDefault();
        setDictShelfOpen(null, false);
        els.btnDictTypeToggle?.focus();
        return;
      }
      if (els.dictArticleTray && !els.dictArticleTray.hidden) {
        e.preventDefault();
        setDictShelfOpen(null, false);
        els.btnDictArticleToggle?.focus();
        return;
      }
      if (els.conjGroupTray && !els.conjGroupTray.hidden) {
        e.preventDefault();
        setConjGroupShelfOpen(false);
        els.btnConjGroupToggle?.focus();
        return;
      }
    }

    if (runtime.activeTab === "grammar") {
      if (runtime.grammarSubTab !== "drill" || !runtime.conjCurrent) {
        return;
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "s") {
        e.preventDefault();
        speakGerman(
          runtime.conjAnswered
            ? getConjugationSpokenText(
                runtime.conjCurrent.verb,
                runtime.conjCurrent.slot
              )
            : runtime.conjCurrent.verb.infinitive
        );
        return;
      }

      if (
        !runtime.conjAnswered &&
        runtime.conjMode === "choice" &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !e.shiftKey &&
        ["1", "2", "3", "4"].includes(e.key)
      ) {
        e.preventDefault();
        handleConjugationChoiceSelect(Number(e.key) - 1);
        return;
      }

      if (e.key === "Enter") {
        const targetTag = e.target?.tagName;
        if (targetTag === "SELECT") {
          return;
        }
        if (
          targetTag === "BUTTON" &&
          e.target !== els.conjNext &&
          e.target !== els.conjCheck
        ) {
          return;
        }
        e.preventDefault();
        if (runtime.conjAnswered) {
          maybeAutoCloseAi();
          showNextConjugation();
        } else if (runtime.conjMode === "typing") {
          handleConjugationTypingSubmit();
        }
      }
      return;
    }

    if (runtime.activeTab !== "study" || !runtime.currentWord || grammarRound?.isActive() || els.grammarNoteModal?.open) {
      return;
    }

    if (
      e.key === "F10" &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !e.shiftKey
    ) {
      if (
        runtime.answered &&
        runtime.lastWrongSnapshot &&
        runtime.lastWrongSnapshot.wordId === runtime.currentWord.id
      ) {
        e.preventDefault();
        undoLastWrongAnswer();
      }
      return;
    }

    if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "s") {
      if (runtime.answered) {
        e.preventDefault();
        if (
          runtime.currentQuestionType === "cloze" &&
          runtime.currentCloze?.fullSentence
        ) {
          speakGerman(runtime.currentCloze.fullSentence);
        } else {
          speakGerman(getSpokenGermanForWord(runtime.currentWord, true));
        }
      } else if (runtime.currentQuestionType === "articles") {
        e.preventDefault();
        speakGerman(getSpokenGermanForWord(runtime.currentWord, false));
      }
      return;
    }

    if (
      !runtime.answered &&
      (runtime.currentQuestionType === "choice" ||
        runtime.currentQuestionType === "articles") &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.altKey &&
      !e.shiftKey &&
      ["1", "2", "3", "4"].includes(e.key)
    ) {
      e.preventDefault();
      const idx = Number(e.key) - 1;
      if (runtime.currentQuestionType === "articles") {
        handleArticleDrillSelect(idx);
      } else {
        handleChoiceSelect(idx);
      }
      return;
    }

    if (e.key === "Enter") {
      if (e.target === els.sentenceCoachInput) {
        return;
      }
      const targetTag = e.target?.tagName;
      if (targetTag === "SELECT") {
        return;
      }
      if (runtime.showingRoundSummary) {
        if (targetTag === "BUTTON" && e.target !== els.btnRoundContinue) {
          return;
        }
        e.preventDefault();
        continueFromRoundSummary();
        return;
      }
      if (
        targetTag === "BUTTON" &&
        e.target !== els.btnNext &&
        e.target !== els.btnCheck
      ) {
        return;
      }
      e.preventDefault();
      if (runtime.answered) {
        advanceAfterAnswer();
      } else if (runtime.currentQuestionType === "typing") {
        if (
          runtime.currentWord.category === "noun" &&
          document.activeElement === els.inputSingular &&
          !els.inputPlural.disabled &&
          !collapseSpaces(els.inputPlural.value)
        ) {
          els.inputPlural.focus();
          return;
        }
        handleTypingSubmit();
      } else if (runtime.currentQuestionType === "cloze") {
        handleTypingSubmit();
      }
    }
  });
}

function bindArrowTabNavigation(containerSelector, buttonSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;
  container.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    const buttons = Array.from(container.querySelectorAll(buttonSelector));
    const idx = buttons.indexOf(document.activeElement);
    if (idx < 0 || buttons.length < 2) return;
    e.preventDefault();
    const nextIdx =
      e.key === "ArrowRight"
        ? (idx + 1) % buttons.length
        : (idx - 1 + buttons.length) % buttons.length;
    buttons[nextIdx].focus();
    buttons[nextIdx].click();
  });
}

function registerServiceWorker() {
  bindArrowTabNavigation(".primary-nav", ".nav-tab");
  bindArrowTabNavigation(".grammar-subnav", ".grammar-sub-btn");
  bindArrowTabNavigation(".modal-tabs", ".modal-tab-btn");

  if (!("serviceWorker" in navigator)) {
    return;
  }
  let userTriggeredReload = false;
  let waitingWorker = null;

  const showUpdateToast = (worker) => {
    if (!worker || !els.swUpdateToast) return;
    waitingWorker = worker;
    els.swUpdateToast.hidden = false;
  };

  els.btnSwReload?.addEventListener("click", () => {
    if (!waitingWorker) return;
    userTriggeredReload = true;
    waitingWorker.postMessage({ type: "SKIP_WAITING" });
  });

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (userTriggeredReload) {
      userTriggeredReload = false;
      window.location.reload();
    }
  });

  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./sw.js")
      .then((reg) => {
        if (reg.waiting && navigator.serviceWorker.controller) {
          showUpdateToast(reg.waiting);
        }
        reg.addEventListener("updatefound", () => {
          const installing = reg.installing;
          if (!installing) return;
          installing.addEventListener("statechange", () => {
            if (
              installing.state === "installed" &&
              navigator.serviceWorker.controller
            ) {
              showUpdateToast(reg.waiting || installing);
            }
          });
        });
      })
      .catch(() => {
        // Silent fallback if SW registration fails
      });
  });
}

function buildAiScreenContext() {
  if (runtime.activeTab === "grammar") {
    if (runtime.grammarSubTab === "notes") {
      const visibleNotes = getFilteredGrammarNotes();
      const scopeLabel =
        GRAMMAR_NOTE_CATEGORIES.find((c) => c.id === runtime.grammarNoteCategory)
          ?.label || "Tümü";
      const noteSummaries =
        visibleNotes.length === 0
          ? "Henüz yıldızlı not yok."
          : visibleNotes
              .map(
                (n, idx) =>
                  `${idx + 1}. ${n.title} (${n.level} · ${n.badge}): ${n.summary}${n.tip ? ` İpucu: ${n.tip}` : ""}`
              )
              .join("\n");
      return {
        tab: "grammar",
        subTab: "notes",
        answered: true,
        label: `Gramer Notları ve Tablolar (${scopeLabel})`,
        summary: `Sekme: Çekim ve Notlar -> Gramer Notları ve Tablolar (${scopeLabel})\nEkrandaki not başlıkları:\n${noteSummaries}`
      };
    }

    const cur = runtime.conjCurrent;
    if (!cur) {
      return {
        tab: "grammar",
        subTab: "drill",
        answered: false,
        label: "Çekim Pratiği",
        summary: "Sekme: Çekim ve Notlar -> Çekim Pratiği (henüz aktif fiil yüklenmedi)."
      };
    }

    const { verb, slot, tense, expected } = cur;
    const modeLabel = runtime.conjMode === "typing" ? "Yazmalı" : "Şıklı";
    const tenseLabel = tense === "perfekt" ? "Perfekt" : "Präsens";
    const lines = [
      `Sekme: Çekim ve Notlar -> Çekim Pratiği (${tenseLabel} · ${modeLabel})`,
      `Fiil: ${verb.infinitive} (${verb.tr}) · Grup: ${getVerbGroupLabel(verb.group)}`,
      `İstenen zamir: ${slot.label} (${slot.tr})`,
      `Cevaplandı: ${runtime.conjAnswered ? "Evet" : "Hayır"}`
    ];
    if (runtime.conjAnswered) {
      if (els.conjFeedbackBanner?.textContent) {
        lines.push(`Sonuç: ${els.conjFeedbackBanner.textContent}`);
      }
      if (verb.ruleTip) lines.push(`Kural: ${verb.ruleTip}`);
      if (verb.principalParts) lines.push(`Temel biçimler: ${verb.principalParts}`);
      if (verb.example?.de) {
        lines.push(`Örnek cümle: ${verb.example.de} (${verb.example.tr || ""})`);
      }
    } else {
      lines.push(`[Gizli Çözüm Bilgisi: ${slot.label.split("/")[0].trim()} ${expected} | Kural: ${verb.ruleTip || "-"}]`);
    }

    return {
      tab: "grammar",
      subTab: "drill",
      answered: runtime.conjAnswered,
      label: `Çekim · ${slot.label.split("/")[0].trim()} ${verb.infinitive}`,
      summary: lines.join("\n")
    };
  }

  if (runtime.activeTab === "study" && grammarRound?.isActive()) {
    return {
      tab: "study",
      subTab: "grammar-round",
      answered: true,
      label: "Çalış · Günün Kural Turu",
      summary: `Sekme: Çalış -> Günün Kural Turu\nSoru: ${els.grammarPromptMain?.textContent || ""}`
    };
  }

  if (runtime.activeTab === "dictionary") {
    const query = (els.dictSearch?.value || "").trim();
    const visibleItems = Array.from(
      els.dictList?.querySelectorAll(".dict-item") || []
    )
      .slice(0, 12)
      .map((item) => {
        const de = item.querySelector(".dict-de")?.textContent?.trim() || "";
        const tr = item.querySelector(".dict-tr")?.textContent?.trim() || "";
        return de && tr ? `${de} = ${tr}` : "";
      })
      .filter(Boolean);

    return {
      tab: "dictionary",
      subTab: "dictionary",
      answered: true,
      label: query ? `Sözlük · "${query}"` : "Kelime Sözlüğü",
      summary: [
        `Sekme: Kelime Sözlüğü`,
        `Aktif filtre: ${runtime.dictFilter}${query ? ` | Arama: "${query}"` : ""}`,
        `Sayaç: ${els.dictCount?.textContent || ""}`,
        visibleItems.length > 0
          ? `Ekrandaki ilk öğeler:\n- ${visibleItems.join("\n- ")}`
          : "Eşleşen öğe görünmüyor."
      ].join("\n")
    };
  }

  if (grammarRound?.isActive()) {
    const isAnswered = grammarRound.isCurrentAnswered();
    const isSummary = Boolean(els.grammarSummaryBody && !els.grammarSummaryBody.hidden);
    if (isSummary) {
      return {
        tab: "study",
        subTab: "grammar-round",
        answered: true,
        label: "Çalış · Günün Kuralları Özeti",
        summary: `Sekme: Günün Kuralları (${els.grammarSummaryTitle?.textContent || "Tur tamamlandı"} · ${els.grammarSummaryCompare?.textContent || ""})`
      };
    }
    const ruleLabel = els.grammarRuleLabel?.textContent?.trim() || "Günün Kuralları";
    const promptText = els.grammarPromptMain?.textContent?.trim() || "";
    const trText =
      els.grammarPromptTr && !els.grammarPromptTr.hidden
        ? els.grammarPromptTr.textContent?.trim()
        : "";
    const lines = [
      `Sekme: Günün Kuralları (${ruleLabel})`,
      `Soru: ${promptText}`,
      ...(trText ? [`Anlam: ${trText}`] : []),
      `Cevaplandı: ${isAnswered ? "Evet" : "Hayır"}`
    ];
    if (isAnswered) {
      if (els.grammarFeedbackBanner?.textContent) {
        lines.push(`Sonuç: ${els.grammarFeedbackBanner.textContent}`);
      }
      if (els.grammarFullSentenceDe?.textContent) {
        lines.push(`Tam cümle: ${els.grammarFullSentenceDe.textContent}`);
      }
      if (els.grammarWhyLine && !els.grammarWhyLine.hidden && els.grammarWhyLine.textContent) {
        lines.push(`Açıklama: ${els.grammarWhyLine.textContent}`);
      }
    }
    const shortPrompt =
      promptText.length > 26 ? `${promptText.slice(0, 25)}…` : promptText || "Kural Pratiği";
    return {
      tab: "study",
      subTab: "grammar-round",
      answered: isAnswered,
      label: `Günün Kuralları · ${shortPrompt}`,
      summary: lines.join("\n")
    };
  }

  const word = runtime.currentWord;
  if (runtime.showingRoundSummary) {
    if (runtime.showingDueSummary) {
      const dueStats = normalizeDailyDueState(appState.dailyDue);
      return {
        tab: "study",
        subTab: "study",
        answered: true,
        label: "Çalış · Günün Kartları Özeti",
        summary: `Sekme: Çalış (${dueStats.answered} kartlık günlük tekrar tamamlandı · Doğru: ${dueStats.correct}/${dueStats.answered})`
      };
    }
    return {
      tab: "study",
      subTab: "study",
      answered: true,
      label: "Çalış · Tur Özeti",
      summary: `Sekme: Çalış (${runtime.roundAnswered} kartlık tur tamamlandı · Doğru: ${runtime.roundCorrect}/${runtime.roundAnswered})`
    };
  }
  if (!word) {
    return {
      tab: "study",
      subTab: "study",
      answered: false,
      label: "Çalış",
      summary: `Sekme: Çalış (aktif kart yok: ${els.emptyTitle?.textContent || "Boş"})`
    };
  }

  const dirLabel =
    runtime.currentQuestionType === "articles"
      ? "Artikel Pratiği"
      : runtime.currentQuestionType === "cloze"
        ? "Cümle İçi Boşluk"
        : "TR -> DE";
  const qLabel =
    runtime.currentQuestionType === "articles"
      ? "Artikel seçimi"
      : runtime.currentQuestionType === "cloze"
        ? "Boşluk doldurma (Cloze)"
        : runtime.currentQuestionType === "choice"
          ? "Çoktan seçmeli"
          : "Yazmalı";
  const promptText =
    runtime.currentQuestionType === "cloze" && runtime.currentCloze
      ? runtime.currentCloze.maskedSentence
      : els.promptTr?.textContent?.trim() || word.tr;
  const solutionText =
    word.category === "noun" ? formatNounSummary(word) : word.de;

  const modeTag = appState.settings.mode === "due" ? "Günün Kartları · " : "";
  const lines = [
    `Sekme: Çalış (${modeTag}${dirLabel} · ${qLabel})`,
    `Ders: ${word.lesson} | Tür: ${word.category}`,
    `Ekrandaki soru: ${promptText}`,
    `Cevaplandı: ${runtime.answered ? "Evet" : "Hayır"}`
  ];
  if (runtime.currentQuestionType === "cloze" && runtime.currentCloze) {
    lines.push(`Türkçe cümle ipucu: ${runtime.currentCloze.trCue}`);
  } else if (word.hint) {
    lines.push(`İpucu: ${word.hint}`);
  }

  if (runtime.answered) {
    if (els.feedbackBanner?.textContent) {
      lines.push(`Sonuç: ${els.feedbackBanner.textContent}`);
    }
    if (els.feedbackTip?.textContent && !els.feedbackTip.hidden) {
      lines.push(`Geri bildirim ipucu: ${els.feedbackTip.textContent}`);
    }
    lines.push(`Türkçe: ${word.tr} | Almanca: ${solutionText}`);
    if (word.note) lines.push(`Not: ${word.note}`);
    if (word.example?.de) {
      lines.push(`Örnek: ${word.example.de} (${word.example.tr || ""})`);
    }
  } else if (runtime.currentQuestionType === "cloze" && runtime.currentCloze) {
    lines.push(
      `[Gizli Çözüm Bilgisi: Boşluk="${runtime.currentCloze.target}" | Tam cümle="${runtime.currentCloze.fullSentence}" | Kelime="${solutionText}"]`
    );
  } else {
    lines.push(
      `[Gizli Çözüm Bilgisi: Türkçe="${word.tr}" | Almanca="${solutionText}"${word.note ? ` | Not="${word.note}"` : ""}]`
    );
  }

  const shortPrompt =
    promptText.length > 26 ? `${promptText.slice(0, 25)}…` : promptText;

  return {
    tab: "study",
    subTab: "study",
    answered: runtime.answered,
    label: `Çalış · ${shortPrompt}`,
    summary: lines.join("\n")
  };
}

function init() {
  try {
    applyTheme(getInitialTheme(), false);
    watchSystemTheme();
    ttsEngine.initVoiceListeners();
    populateLessonSelects();
    bindEvents();
    grammarRound = createGrammarRoundController({
      els,
      getState: () => appState,
      getLocalDateKey,
      getNotesById: () => NOTE_BY_ID,
      loadDrills: loadGrammarDrills,
      onPersist: (opts) => saveState(opts),
      onUpdateUI: () => updateTopControls(),
      onOpenNoteModal: openGrammarNoteModal,
      onExitToStudy: exitGrammarRound,
      isAiTutorOpen: () => Boolean(aiTutor?.isOpen()),
      speakText: speakGerman,
      announce
    });
    aiTutor = initAiTutor({
      getScreenContext: buildAiScreenContext,
      announce
    });
    const initialDueCount = getDueWords().length;
    if (initialDueCount > 0 && appState.settings.mode !== "mistakes") {
      appState.settings.mode = "due";
      runtime.dueInitialCount = initialDueCount;
    } else if (initialDueCount === 0 && appState.settings.mode === "due") {
      appState.settings.mode = "mixed";
    }
    showNextCard();
    registerServiceWorker();
    window.__deutschkarteReady = true;
    if (loadSyncConfig().token && navigator.onLine) {
      runCloudSync({ manual: false });
    }
  } catch (err) {
    if (els.promptTr) {
      els.promptTr.textContent = "Uygulama başlatılamadı";
    }
    if (els.promptHint) {
      els.promptHint.textContent =
        "Tarayıcı önbelleğini temizleyip sayfayı yenileyin.";
      els.promptHint.hidden = false;
    }
    console.error("DeutschKarte boot error:", err);
  }
}

init();
