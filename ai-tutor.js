import { createCustomSelect } from "./custom-select.js";
import {
  clearTtsCache,
  getCachedTtsAudio,
  getTtsCacheStats,
  putCachedTtsAudio
} from "./tts-cache.js";

export { getTtsCacheStats };

const AI_STORAGE_KEY = "deutschkarte_ai_tutor_v1";
const GEMINI_MODELS = [
  "gemini-3.8-flash",
  "gemini-3.6-flash"
];
const GEMINI_MODEL_OPTIONS = [
  { value: "gemini-3.8-flash", label: "gemini-3.8-flash (Önerilen · Yüksek kalite)" },
  { value: "gemini-3.6-flash", label: "gemini-3.6-flash (Yedek · Stabil)" }
];
const DEFAULT_MODEL = GEMINI_MODELS[0];
const MAX_HISTORY_TURNS = 6;
const MAX_PROMPT_LENGTH = 1500;
const REQUEST_TIMEOUT_MS = 15000;
const MODEL_COOLDOWN_MS = 60_000;
const MODEL_UNAVAILABLE_COOLDOWN_MS = 10 * 60_000;
const TTS_RATE_LIMIT_COOLDOWN_MS = 15_000;
const TTS_TRANSIENT_COOLDOWN_MS = 10_000;
const TTS_MANUAL_PROBE_MIN_WAIT_MS = 4_000;
const GEMINI_KEY_PATTERN = /^(?:AIza[0-9A-Za-z_-]{20,256}|AQ\.[0-9A-Za-z_.-]{20,256})$/;
const GITHUB_TOKEN_PREFIX_PATTERN = /^(ghp_|github_pat_|gho_|ghu_|ghs_|ghr_)/i;
const MAX_COACH_SENTENCE_LENGTH = 300;
const GEMINI_TTS_MODELS = [
  { id: "gemini-3.8-flash-lite-tts", verbatimPrompt: true },
  { id: "gemini-3.8-flash-tts", verbatimPrompt: true },
  { id: "gemini-2.5-flash-preview-tts", verbatimPrompt: false }
];
const DEFAULT_TTS_VOICE = "Kore";
const MAX_TTS_CACHE_ITEMS = 120;
const MAX_TTS_TEXT_LENGTH = 500;
const VALID_ERROR_TYPES = [
  "Doğru",
  "Artikel",
  "Kasus",
  "Fiil çekimi",
  "Söz dizimi",
  "Yazım",
  "Kelime kullanımı"
];
const mnemonicCache = new Map();
const ttsAudioCache = new Map();
const modelCooldownUntil = new Map();
const ttsModelCooldownUntil = new Map();
const ttsModelLastFailAt = new Map();
const ttsModelUnavailable = new Set();
let preferredModelIndex = 0;
let ttsStatusState = {
  activeModel: null,
  lastErrorCode: null,
  lastErrorMessage: "",
  updatedAt: 0
};

export function resetTtsCooldowns({ includeUnavailable = false } = {}) {
  ttsModelCooldownUntil.clear();
  ttsModelLastFailAt.clear();
  if (includeUnavailable) {
    ttsModelUnavailable.clear();
  }
  ttsStatusState = {
    ...ttsStatusState,
    lastErrorCode: null,
    lastErrorMessage: "",
    updatedAt: Date.now()
  };
}

if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
  window.addEventListener("online", () => {
    resetTtsCooldowns();
  });
}

function isValidApiKeyFormat(key) {
  if (typeof key !== "string") {
    return false;
  }
  const trimmed = key.trim();
  if (!trimmed || GITHUB_TOKEN_PREFIX_PATTERN.test(trimmed)) {
    return false;
  }
  return GEMINI_KEY_PATTERN.test(trimmed);
}

function sanitizeUpstreamError(message, apiKey) {
  let clean = String(message || "").trim();
  if (apiKey) {
    clean = clean.split(apiKey).join("[gizli]");
  }
  clean = clean.replace(/(?:AIza[A-Za-z0-9_-]{10,}|AQ\.[A-Za-z0-9_.-]{10,})/g, "[gizli]");
  if (clean.length > 180) {
    clean = `${clean.slice(0, 179)}…`;
  }
  return clean;
}

const SYSTEM_INSTRUCTION = [
  "DeutschKarte kullanıcısına Almanca sorularında doğrudan ve net Türkçe ile yardımcı ol.",
  "Rol yapma, kendini tanıtma veya emoji kullanma; kısa, samimi ve mobil ekranda rahat okunan cevaplar ver.",
  "Sana kullanıcının şu an ekranda gördüğü kart, çekim sorusu, not veya sözlük bağlamı verilir; açıklamalarını doğrudan bu anlık ekrana dayandır.",
  "Eğer bağlamda 'Cevaplandı: Hayır' yazıyorsa ve kullanıcı cevabı doğrudan istemediyse önce kısa bir ipucu ver; 'Cevaplandı: Evet' ise neden öyle olduğunu netçe açıkla.",
  "Kullanıcı bir Almanca cümle veya kelime yazdığında bunu mutlaka ekrandaki kartın Türkçe anlamı ve doğru cevabıyla karşılaştır; anlamı veya soru kelimesi (ör. Woher vs. Wie) yanlış olan bir ifadeyi asla 'Doğrusu bu' diye onaylama.",
  "Yazım hatası açıklarken kelimenin gerçek harflerini tek tek kontrol et (ör. 'kommst' kelimesinde iki 'm' vardır, iki 't' değil); yanlış harf sayısı veya uydurma yazım kuralı söyleme.",
  "Almanca kelimelerde büyük/küçük harf, ä/ö/ü/ß ve Duden yazımına uy; emin olmadığın bir bilgiyi uydurma."
].join(" ");

function parseStoredAiConfig(raw, fallbackSessionOnly) {
  if (!raw) {
    return null;
  }
  const parsed = JSON.parse(raw);
  const rawKey = typeof parsed?.apiKey === "string" ? parsed.apiKey.trim() : "";
  const apiKey = isValidApiKeyFormat(rawKey) ? rawKey : "";
  const model = GEMINI_MODELS.includes(parsed?.model) ? parsed.model : DEFAULT_MODEL;
  const sessionOnly =
    typeof parsed?.sessionOnly === "boolean" ? parsed.sessionOnly : fallbackSessionOnly;
  return { apiKey, model, sessionOnly };
}

function loadAiConfig() {
  try {
    const sessionCfg = parseStoredAiConfig(
      typeof sessionStorage !== "undefined" ? sessionStorage.getItem(AI_STORAGE_KEY) : null,
      true
    );
    const localCfg = parseStoredAiConfig(
      typeof localStorage !== "undefined" ? localStorage.getItem(AI_STORAGE_KEY) : null,
      false
    );
    if (sessionCfg && sessionCfg.apiKey) {
      return sessionCfg;
    }
    if (localCfg && localCfg.apiKey) {
      return localCfg;
    }
    if (sessionCfg) {
      return sessionCfg;
    }
    if (localCfg) {
      return localCfg;
    }
    return { apiKey: "", model: DEFAULT_MODEL, sessionOnly: true };
  } catch {
    return { apiKey: "", model: DEFAULT_MODEL, sessionOnly: true };
  }
}

function saveAiConfig(config) {
  const rawKey = typeof config.apiKey === "string" ? config.apiKey.trim() : "";
  const sessionOnly = Boolean(config.sessionOnly);
  const safe = {
    apiKey: isValidApiKeyFormat(rawKey) ? rawKey : "",
    model: GEMINI_MODELS.includes(config.model) ? config.model : DEFAULT_MODEL,
    sessionOnly
  };
  try {
    const serialized = JSON.stringify(safe);
    if (sessionOnly) {
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(AI_STORAGE_KEY, serialized);
      }
      if (typeof localStorage !== "undefined") {
        localStorage.removeItem(AI_STORAGE_KEY);
      }
    } else {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(AI_STORAGE_KEY, serialized);
      }
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.removeItem(AI_STORAGE_KEY);
      }
    }
  } catch {
    // Ignore storage quota errors
  }
  if (safe.apiKey) {
    resetTtsCooldowns({ includeUnavailable: true });
  }
  return safe;
}

function removeAiApiKey(currentModel, sessionOnly = false) {
  const safe = {
    apiKey: "",
    model: GEMINI_MODELS.includes(currentModel) ? currentModel : DEFAULT_MODEL,
    sessionOnly: Boolean(sessionOnly)
  };
  try {
    if (typeof localStorage !== "undefined") {
      localStorage.removeItem(AI_STORAGE_KEY);
    }
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.removeItem(AI_STORAGE_KEY);
    }
  } catch {
    // Ignore storage removal errors
  }
  return safe;
}

function appendInlineFormatted(parent, text) {
  const pattern = /(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match;

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
    }
    const token = match[0];
    if (token.startsWith("**") && token.endsWith("**") && token.length > 4) {
      const strong = document.createElement("strong");
      strong.textContent = token.slice(2, -2);
      parent.appendChild(strong);
    } else if (token.startsWith("*") && token.endsWith("*") && token.length > 2) {
      const em = document.createElement("em");
      em.textContent = token.slice(1, -1);
      parent.appendChild(em);
    } else if (token.startsWith("`") && token.endsWith("`") && token.length > 2) {
      const code = document.createElement("code");
      code.textContent = token.slice(1, -1);
      parent.appendChild(code);
    } else {
      parent.appendChild(document.createTextNode(token));
    }
    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < text.length) {
    parent.appendChild(document.createTextNode(text.slice(lastIndex)));
  }
}

function renderFormattedText(container, text) {
  const normalized = String(text || "").replace(/\r\n/g, "\n").trim();
  const lines = normalized.split("\n");
  lines.forEach((line, index) => {
    if (index > 0) {
      container.appendChild(document.createElement("br"));
    }
    appendInlineFormatted(container, line);
  });
}

function getQuickChipsForContext(ctx) {
  if (!ctx) {
    return ["Bu konuyu kısaca özetle", "1 örnek cümle kur"];
  }
  if (ctx.tab === "study") {
    if (ctx.answered) {
      return [
        "Burada neden böyle oldu?",
        "Artikeli veya yapıyı nasıl hatırlarım?",
        "2 kısa A1 örnek cümle ver"
      ];
    }
    return [
      "Cevabı söylemeden ipucu ver",
      "Bu kelimenin/kalıbın mantığı ne?"
    ];
  }
  if (ctx.tab === "grammar") {
    if (ctx.subTab === "notes") {
      return [
        "Bu tablodaki kuralı basitçe özetle",
        "Bana bu kuraldan 1 soru sor"
      ];
    }
    if (ctx.answered) {
      return [
        "Bu çekim neden böyle oldu?",
        "Benzer çekilen 2 fiil örneği ver"
      ];
    }
    return [
      "Cevabı söylemeden kural ipucu ver",
      "Bu fiilin kökü nasıl değişiyor?"
    ];
  }
  return [
    "Bu listedeki kelimelerden mini tekrar yap",
    "Aradaki farkı ve kullanımı açıkla"
  ];
}

async function requestSingleModel({
  model,
  apiKey,
  contents,
  systemInstruction = SYSTEM_INSTRUCTION,
  generationConfig = null
}) {
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response;
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemInstruction }]
          },
          contents,
          generationConfig: {
            temperature: 0.4,
            maxOutputTokens: 700,
            ...(generationConfig || {})
          }
        }),
        signal: controller.signal
      }
    );
  } catch (err) {
    if (err?.name === "AbortError") {
      return {
        ok: false,
        retryable: true,
        status: 0,
        error: new Error("Yanıt zaman aşımına uğradı. Lütfen tekrar deneyin.")
      };
    }
    return {
      ok: false,
      retryable: false,
      status: 0,
      error: new Error("Gemini API sunucusuna ulaşılamadı. Bağlantınızı kontrol edin.")
    };
  } finally {
    window.clearTimeout(timerId);
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    if (response.status === 400 || response.status === 401 || response.status === 403) {
      return {
        ok: false,
        retryable: false,
        status: response.status,
        error: new Error("API anahtarı geçersiz veya yetkisiz. Ayarlardan Gemini API anahtarınızı kontrol edin.")
      };
    }
    const retryable = [404, 429, 500, 502, 503, 504].includes(response.status);
    if (response.status === 429) {
      return {
        ok: false,
        retryable: true,
        status: 429,
        error: new Error(
          "Ücretsiz kullanım istek sınırına ulaşıldı. Biraz bekleyip tekrar deneyebilir veya ayarlardan diğer modeli seçebilirsiniz."
        )
      };
    }
    if (response.status === 503) {
      return {
        ok: false,
        retryable: true,
        status: 503,
        error: new Error("Gemini sunucuları şu an yoğun (503). Birkaç saniye sonra tekrar deneyin.")
      };
    }
    const apiMessage = sanitizeUpstreamError(data?.error?.message, apiKey);
    return {
      ok: false,
      retryable,
      status: response.status,
      error: new Error(
        apiMessage
          ? `Gemini hatası (${response.status}): ${apiMessage}`
          : `Gemini isteği başarısız oldu (${response.status}).`
      )
    };
  }

  const parts = data?.candidates?.[0]?.content?.parts;
  const reply = Array.isArray(parts)
    ? parts
        .filter((p) => !p?.thought && typeof p?.text === "string")
        .map((p) => p.text)
        .join("")
        .trim()
    : "";

  if (!reply) {
    return {
      ok: false,
      retryable: true,
      status: 200,
      error: new Error("Modelden boş yanıt döndü. Soruyu biraz daha net yazıp tekrar deneyin.")
    };
  }

  return { ok: true, reply };
}

function getModelCooldownRemaining(cooldownMap, model) {
  const until = cooldownMap.get(model) || 0;
  return Math.max(0, until - Date.now());
}

function markModelCooldown(cooldownMap, model, status) {
  let durationMs = 30_000;
  if (status === 404) {
    durationMs = MODEL_UNAVAILABLE_COOLDOWN_MS;
  } else if (status === 429 || status === 503) {
    durationMs = MODEL_COOLDOWN_MS;
  }
  cooldownMap.set(model, Date.now() + durationMs);
}

async function requestGeminiWithFallback({
  apiKey,
  contents,
  systemInstruction = SYSTEM_INSTRUCTION,
  generationConfig = null
}) {
  if (!navigator.onLine) {
    throw new Error("İnternet bağlantısı yok. Çevrimiçi olduğunuzda tekrar deneyin.");
  }

  const orderedModels = [];
  for (let i = 0; i < GEMINI_MODELS.length; i += 1) {
    const idx = (preferredModelIndex + i) % GEMINI_MODELS.length;
    orderedModels.push(GEMINI_MODELS[idx]);
  }

  const readyModels = [];
  const coolingModels = [];
  for (const model of orderedModels) {
    if (getModelCooldownRemaining(modelCooldownUntil, model) === 0) {
      readyModels.push(model);
    } else {
      coolingModels.push(model);
    }
  }
  coolingModels.sort(
    (a, b) => (modelCooldownUntil.get(a) || 0) - (modelCooldownUntil.get(b) || 0)
  );
  const candidates = readyModels.length > 0 ? readyModels : coolingModels;

  let lastError = null;
  for (const model of candidates) {
    const result = await requestSingleModel({
      model,
      apiKey,
      contents,
      systemInstruction,
      generationConfig
    });
    if (result.ok) {
      modelCooldownUntil.delete(model);
      preferredModelIndex = GEMINI_MODELS.indexOf(model);
      return result.reply;
    }
    lastError = result.error;
    if (!result.retryable) {
      throw lastError;
    }
    if (result.status === 429 || result.status === 503 || result.status === 404) {
      markModelCooldown(modelCooldownUntil, model, result.status);
    }
  }

  throw lastError || new Error("Gemini yanıtı alınamadı.");
}

async function requestGeminiReply({ apiKey, history, screenContext }) {
  if (!navigator.onLine) {
    throw new Error("İnternet bağlantısı yok. Çevrimiçi olduğunuzda tekrar deneyin veya üstteki düğmeyle bağlamı kopyalayın.");
  }

  const recent = history.slice(-MAX_HISTORY_TURNS);
  const contents = recent.map((msg, idx) => {
    const isLatestUser = idx === recent.length - 1 && msg.role === "user";
    const text = isLatestUser
      ? `[Anlık Ekran Bağlamı]\n${screenContext.summary}\n\n[Öğrencinin Sorusu]\n${msg.text}`
      : msg.text;
    return {
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text }]
    };
  });

  return requestGeminiWithFallback({ apiKey, contents });
}

function parseJsonReply(rawText) {
  const cleaned = String(rawText || "")
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  const tryParse = (str) => {
    const parsed = JSON.parse(str);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new Error("Invalid object");
    }
    return parsed;
  };

  try {
    return tryParse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start >= 0 && end > start) {
      try {
        return tryParse(cleaned.slice(start, end + 1));
      } catch {
        // fall through
      }
    }
    throw new Error("Yapılandırılmış yanıt okunamadı. Lütfen tekrar deneyin.");
  }
}

function requireCoachApiKey() {
  const cfg = loadAiConfig();
  if (!isValidApiKeyFormat(cfg.apiKey)) {
    const err = new Error("API anahtarı gerekli.");
    err.code = "NO_API_KEY";
    throw err;
  }
  return cfg.apiKey;
}

function formatWordForCoachPrompt(word) {
  if (!word) {
    return "";
  }
  if (word.category === "noun") {
    const art = word.onlyPlural ? "die (nur Pl.)" : word.article || "";
    const sg = word.singular || "";
    const pl = word.plural ? ` / Pl: ${word.plural}` : "";
    return `${art} ${sg}${pl} — "${word.tr}" (${word.level || "A1"})`.trim();
  }
  return `${word.de || ""} — "${word.tr}" (${word.level || "A1"})`.trim();
}

export async function evaluateUserSentence({ word, userSentence }) {
  const cleanSentence = String(userSentence || "").trim();
  if (!cleanSentence) {
    throw new Error("Lütfen kısa bir Almanca cümle yazın.");
  }
  if (cleanSentence.length > MAX_COACH_SENTENCE_LENGTH) {
    throw new Error(`Cümle en fazla ${MAX_COACH_SENTENCE_LENGTH} karakter olabilir.`);
  }

  const apiKey = requireCoachApiKey();
  const wordSummary = formatWordForCoachPrompt(word);
  const systemInstruction = [
    "Sen Türkçe konuşan öğrenciler için Duden kurallarına sıkı bağlı bir Almanca cümle değerlendiricisisin.",
    "Sadece geçerli JSON döndür; emoji veya sohbet cümlesi ekleme.",
    "Hedef kelimeyi cümlede doğal ve doğru kullanıp kullanmadığını kontrol et (büyük/küçük harf, ä/ö/ü/ß, artikel, çekim, söz dizimi).",
    "errorType alanını şu değerlerden biri yap: Doğru, Artikel, Kasus, Fiil çekimi, Söz dizimi, Yazım, Kelime kullanımı.",
    "explanationTr alanı en fazla 2 kısa, net Türkçe cümle olsun."
  ].join(" ");

  const contents = [
    {
      role: "user",
      parts: [
        {
          text: `Hedef kelime: ${wordSummary}\nÖğrencinin cümlesi: ${cleanSentence}`
        }
      ]
    }
  ];

  const rawReply = await requestGeminiWithFallback({
    apiKey,
    contents,
    systemInstruction,
    generationConfig: {
      temperature: 0.25,
      maxOutputTokens: 1024,
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          isCorrect: { type: "BOOLEAN" },
          corrected: { type: "STRING" },
          errorType: { type: "STRING" },
          explanationTr: { type: "STRING" }
        },
        required: ["isCorrect", "corrected", "errorType", "explanationTr"]
      }
    }
  });

  const parsed = parseJsonReply(rawReply);
  const isCorrect = Boolean(parsed.isCorrect);
  const rawType = String(parsed.errorType || "").trim();
  const errorType = isCorrect
    ? "Doğru"
    : VALID_ERROR_TYPES.includes(rawType) && rawType !== "Doğru"
      ? rawType
      : "Yazım";
  const corrected = String(parsed.corrected || cleanSentence).trim();
  const explanationTr = String(
    parsed.explanationTr ||
      (isCorrect
        ? "Cümle dil bilgisi ve kelime kullanımı açısından doğru."
        : "Düzeltilmiş biçimi inceleyin.")
  ).trim();

  return { isCorrect, corrected, errorType, explanationTr };
}

export async function generateArticleMnemonic({ word }) {
  if (
    !word ||
    word.category !== "noun" ||
    !["der", "die", "das"].includes(word.article)
  ) {
    throw new Error("Artikel ipucu yalnızca der/die/das artikelli isimler için üretilir.");
  }

  if (mnemonicCache.has(word.id)) {
    return mnemonicCache.get(word.id);
  }

  const apiKey = requireCoachApiKey();
  const systemInstruction = [
    "Verilen Almanca isim (article, singular, plural, Türkçe anlam) için artikel hatırlatma ipucu üret.",
    "Sadece geçerli JSON döndür; emoji veya rol yapma yok.",
    "Eğer gerçek ve güvenilir bir Duden son ek veya anlam grubu kuralı varsa (-ung/-heit/-keit/-schaft/-ion/-tät -> die; -chen/-lein/-ment/-um -> das; -er/-ig/-ling/-ismus veya gün/ay/mevsim -> der gibi) ruleTag alanına kısa Türkçe kuralı yaz (örn. '-ung son eki → die').",
    "Böyle bir genel kural yoksa sahte kural uydurma; ruleTag alanına sadece 'Çağrışım ipucu' yaz.",
    "mnemonicTr alanı 1–2 kısa, akılda kalıcı Türkçe cümle olsun."
  ].join(" ");

  const contents = [
    {
      role: "user",
      parts: [
        {
          text: `Artikel: ${word.article}\nTekil: ${word.singular || ""}\nÇoğul: ${word.plural || "-"}\nTürkçe: ${word.tr || ""}`
        }
      ]
    }
  ];

  const rawReply = await requestGeminiWithFallback({
    apiKey,
    contents,
    systemInstruction,
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: 1024,
      responseMimeType: "application/json",
      responseSchema: {
        type: "OBJECT",
        properties: {
          ruleTag: { type: "STRING" },
          mnemonicTr: { type: "STRING" }
        },
        required: ["ruleTag", "mnemonicTr"]
      }
    }
  });

  const parsed = parseJsonReply(rawReply);
  const result = {
    ruleTag: String(parsed.ruleTag || "Çağrışım ipucu").trim() || "Çağrışım ipucu",
    mnemonicTr: String(parsed.mnemonicTr || "").trim()
  };
  if (!result.mnemonicTr) {
    throw new Error("Artikel ipucu üretilemedi. Lütfen tekrar deneyin.");
  }
  mnemonicCache.set(word.id, result);
  return result;
}

function decodeBase64ToBytes(b64) {
  const binStr = window.atob(b64);
  const bytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i += 1) {
    bytes[i] = binStr.charCodeAt(i);
  }
  return bytes;
}

export function hasConfiguredGeminiKey() {
  return isValidApiKeyFormat(loadAiConfig().apiKey);
}

function rememberInMemoryTts(cacheKey, payload) {
  if (ttsAudioCache.size >= MAX_TTS_CACHE_ITEMS) {
    const oldestKey = ttsAudioCache.keys().next().value;
    if (oldestKey !== undefined) {
      ttsAudioCache.delete(oldestKey);
    }
  }
  ttsAudioCache.set(cacheKey, payload);
}

export async function clearTtsAudioCache() {
  ttsAudioCache.clear();
  await clearTtsCache();
}

export function getTtsStatusInfo() {
  const allCoolingDown = GEMINI_TTS_MODELS.every(
    (entry) => getModelCooldownRemaining(ttsModelCooldownUntil, entry.id) > 0
  );
  return {
    ...ttsStatusState,
    allCoolingDown
  };
}

function markTtsModelCooldown(model, status, retryAfterMs = 0) {
  const now = Date.now();
  ttsModelLastFailAt.set(model, now);
  let durationMs = TTS_TRANSIENT_COOLDOWN_MS;
  if (status === 404) {
    ttsModelUnavailable.add(model);
    durationMs = MODEL_UNAVAILABLE_COOLDOWN_MS;
  } else if (status === 429) {
    durationMs =
      Number.isFinite(retryAfterMs) && retryAfterMs > 0
        ? Math.min(30_000, Math.max(3_000, retryAfterMs))
        : TTS_RATE_LIMIT_COOLDOWN_MS;
  }
  ttsModelCooldownUntil.set(model, now + durationMs);
}

function buildTtsPromptText(cleanText, verbatimPrompt) {
  if (verbatimPrompt) {
    return cleanText;
  }
  return `Lies den folgenden deutschen Text natürlich, deutlich und mit passender Satzmelodie vor:\n${cleanText}`;
}

async function requestSingleTtsModel({ ttsModel, cleanText, voiceName, apiKey }) {
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  let response;
  try {
    response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(ttsModel.id)}:generateContent`,
      {
        method: "POST",
        credentials: "omit",
        cache: "no-store",
        referrerPolicy: "no-referrer",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey
        },
        body: JSON.stringify({
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: buildTtsPromptText(cleanText, ttsModel.verbatimPrompt)
                }
              ]
            }
          ],
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: { voiceName }
              }
            }
          }
        }),
        signal: controller.signal
      }
    );
  } finally {
    window.clearTimeout(timerId);
  }

  if (!response.ok) {
    const err = new Error(`TTS HTTP ${response.status}`);
    err.status = response.status;
    const retryAfterHeader = response.headers?.get?.("Retry-After");
    const retrySec = Number(retryAfterHeader);
    if (Number.isFinite(retrySec) && retrySec > 0) {
      err.retryAfterMs = retrySec * 1000;
    }
    throw err;
  }

  const data = await response.json();
  const parts = data?.candidates?.[0]?.content?.parts;
  const audioPart = Array.isArray(parts)
    ? parts.find((p) => (p?.inlineData || p?.inline_data)?.data)
    : null;
  const inlineData = audioPart?.inlineData || audioPart?.inline_data;
  if (!inlineData?.data) {
    throw new Error("TTS audio missing");
  }

  const mimeType = String(inlineData.mimeType || inlineData.mime_type || "audio/L16;rate=24000");
  const rateMatch = mimeType.match(/rate=(\d+)/i);
  const sampleRate = rateMatch ? Number(rateMatch[1]) || 24000 : 24000;
  const bytes = decodeBase64ToBytes(inlineData.data);
  return { bytes, sampleRate, mimeType };
}

export async function synthesizeGermanSpeech(
  text,
  { voiceName = DEFAULT_TTS_VOICE, userInitiated = false } = {}
) {
  const cleanText = String(text || "").trim().slice(0, MAX_TTS_TEXT_LENGTH);
  if (!cleanText) {
    return null;
  }

  const cacheKey = `${voiceName}::${cleanText}`;
  if (ttsAudioCache.has(cacheKey)) {
    return ttsAudioCache.get(cacheKey);
  }

  const persisted = await getCachedTtsAudio(cacheKey);
  if (persisted) {
    rememberInMemoryTts(cacheKey, persisted);
    return persisted;
  }

  if (!navigator.onLine) {
    const err = new Error("Çevrimdışı");
    err.code = "OFFLINE";
    throw err;
  }

  const apiKey = requireCoachApiKey();
  const readyModels = GEMINI_TTS_MODELS.filter(
    (entry) => getModelCooldownRemaining(ttsModelCooldownUntil, entry.id) === 0
  );

  let modelsToTry = readyModels;
  if (readyModels.length === 0 && userInitiated) {
    const now = Date.now();
    const probeCandidates = GEMINI_TTS_MODELS.filter(
      (entry) =>
        !ttsModelUnavailable.has(entry.id) &&
        now - (ttsModelLastFailAt.get(entry.id) || 0) >= TTS_MANUAL_PROBE_MIN_WAIT_MS
    ).sort(
      (a, b) =>
        (ttsModelCooldownUntil.get(a.id) || 0) -
        (ttsModelCooldownUntil.get(b.id) || 0)
    );
    if (probeCandidates.length > 0) {
      modelsToTry = [probeCandidates[0]];
    }
  }

  if (modelsToTry.length === 0) {
    const err = new Error("Gemini ses kotası geçici olarak beklemede.");
    err.code = "TTS_COOLDOWN";
    throw err;
  }

  let lastError = null;
  for (const ttsModel of modelsToTry) {
    try {
      const payload = await requestSingleTtsModel({
        ttsModel,
        cleanText,
        voiceName,
        apiKey
      });
      ttsModelCooldownUntil.delete(ttsModel.id);
      ttsModelLastFailAt.delete(ttsModel.id);
      ttsModelUnavailable.delete(ttsModel.id);
      ttsStatusState = {
        activeModel: ttsModel.id,
        lastErrorCode: null,
        lastErrorMessage: "",
        updatedAt: Date.now()
      };
      rememberInMemoryTts(cacheKey, payload);
      putCachedTtsAudio(cacheKey, payload).catch(() => {});
      return payload;
    } catch (err) {
      lastError = err;
      const status = Number(err?.status) || 0;
      if (status === 401 || status === 403) {
        ttsStatusState = {
          activeModel: null,
          lastErrorCode: status,
          lastErrorMessage: "API anahtarı geçersiz veya yetkisiz; tarayıcı sesi kullanılıyor.",
          updatedAt: Date.now()
        };
        throw err;
      }
      if (status === 400 || err?.message === "TTS audio missing") {
        continue;
      }
      if ([404, 429, 500, 502, 503, 504].includes(status)) {
        markTtsModelCooldown(ttsModel.id, status, err?.retryAfterMs);
        continue;
      }
      continue;
    }
  }

  const lastStatus = Number(lastError?.status) || 0;
  ttsStatusState = {
    activeModel: null,
    lastErrorCode: lastStatus || lastError?.code || "ERROR",
    lastErrorMessage:
      lastStatus === 429
        ? "Gemini ses kotası geçici olarak doldu; önbellekte olmayan kelimeler şu an tarayıcı sesiyle okunuyor."
        : "Gemini ses servisine şu an ulaşılamıyor; geçici olarak tarayıcı sesi kullanılıyor.",
    updatedAt: Date.now()
  };

  throw lastError || new Error("Gemini TTS failed");
}

export function initAiTutor({ getScreenContext, announce }) {
  const dom = {
    fab: document.getElementById("ai-fab"),
    backdrop: document.getElementById("ai-backdrop"),
    drawer: document.getElementById("ai-drawer"),
    contextLabel: document.getElementById("ai-context-label"),
    btnCopyContext: document.getElementById("ai-btn-copy-context"),
    btnClear: document.getElementById("ai-btn-clear"),
    btnSettings: document.getElementById("ai-btn-settings"),
    btnClose: document.getElementById("ai-btn-close"),
    settingsPanel: document.getElementById("ai-settings-panel"),
    apiKeyInput: document.getElementById("ai-api-key"),
    sessionOnlyCheck: document.getElementById("ai-session-only"),
    modelSelect: document.getElementById("ai-model-select"),
    btnSaveKey: document.getElementById("ai-btn-save-key"),
    btnRemoveKey: document.getElementById("ai-btn-remove-key"),
    settingsStatus: document.getElementById("ai-settings-status"),
    messages: document.getElementById("ai-messages"),
    quickChips: document.getElementById("ai-quick-chips"),
    input: document.getElementById("ai-input"),
    btnSend: document.getElementById("ai-btn-send")
  };

  if (!dom.fab || !dom.drawer || !dom.messages || !dom.input) {
    return {
      open: () => {},
      close: () => {},
      isOpen: () => false,
      refreshContext: () => {}
    };
  }

  let config = loadAiConfig();
  const initialModelIdx = GEMINI_MODELS.indexOf(config.model);
  if (initialModelIdx >= 0) {
    preferredModelIndex = initialModelIdx;
  }
  let isDrawerOpen = false;
  let settingsOpen = !config.apiKey;
  let isLoading = false;
  let statusTimer = null;
  let history = [];

  const modelSelectCtrl = dom.modelSelect
    ? createCustomSelect(dom.modelSelect, {
        ariaLabel: "Gemini modeli",
        onChange: (rawModel) => {
          const nextModel = GEMINI_MODELS.includes(rawModel)
            ? rawModel
            : DEFAULT_MODEL;
          preferredModelIndex = GEMINI_MODELS.indexOf(nextModel);
          if (config.apiKey) {
            config = saveAiConfig({
              apiKey: config.apiKey,
              model: nextModel,
              sessionOnly: config.sessionOnly
            });
            setStatus(`Model ${nextModel} olarak güncellendi.`, "ok");
          } else {
            config.model = nextModel;
          }
        }
      })
    : null;
  modelSelectCtrl?.setOptions(GEMINI_MODEL_OPTIONS);

  function setStatus(text, tone = "neutral") {
    if (!dom.settingsStatus) {
      return;
    }
    if (statusTimer) {
      window.clearTimeout(statusTimer);
      statusTimer = null;
    }
    dom.settingsStatus.textContent = text;
    dom.settingsStatus.dataset.tone = tone;
    dom.settingsStatus.hidden = !text;
    if (text && tone === "ok") {
      statusTimer = window.setTimeout(() => {
        if (dom.settingsStatus) {
          dom.settingsStatus.hidden = true;
        }
      }, 3500);
    }
  }

  function syncSettingsUI() {
    if (modelSelectCtrl) {
      modelSelectCtrl.setValue(config.model);
    }
    if (dom.sessionOnlyCheck) {
      dom.sessionOnlyCheck.checked = Boolean(config.sessionOnly);
    }
    if (dom.apiKeyInput) {
      dom.apiKeyInput.value = "";
      dom.apiKeyInput.placeholder = config.apiKey
        ? "Kayıtlı anahtar mevcut (değiştirmek için yenisini girin)"
        : "AIza... veya AQ....";
    }
    if (dom.btnRemoveKey) {
      dom.btnRemoveKey.hidden = !config.apiKey;
    }
    if (dom.settingsPanel) {
      dom.settingsPanel.hidden = !settingsOpen;
    }
    if (dom.btnSettings) {
      dom.btnSettings.classList.toggle("is-active", settingsOpen);
      dom.btnSettings.setAttribute("aria-pressed", String(settingsOpen));
    }
  }

  function refreshContext() {
    const ctx = getScreenContext();
    if (dom.contextLabel && ctx?.label) {
      dom.contextLabel.textContent = `Bağlam: ${ctx.label}`;
    }
    if (dom.quickChips) {
      dom.quickChips.innerHTML = "";
      const suggestions = getQuickChipsForContext(ctx);
      for (const promptText of suggestions) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "ai-quick-chip";
        chip.textContent = promptText;
        chip.disabled = isLoading;
        chip.addEventListener("click", () => {
          sendMessage(promptText);
        });
        dom.quickChips.appendChild(chip);
      }
    }
    if (history.length === 0) {
      renderMessages();
    }
  }

  function renderMessages() {
    if (!dom.messages) {
      return;
    }
    dom.messages.innerHTML = "";

    if (history.length === 0) {
      const ctx = getScreenContext();
      const empty = document.createElement("div");
      empty.className = "ai-welcome";

      const title = document.createElement("p");
      title.className = "ai-welcome-title";
      title.textContent = "Şu anki ekranını doğrudan görüyorum.";

      const desc = document.createElement("p");
      desc.className = "ai-welcome-desc";
      desc.textContent = config.apiKey
        ? `Aktif bağlam: ${ctx.label}. Aşağıdaki hazır sorulardan birine dokunabilir veya kendi sorunu yazabilirsin.`
        : "Sohbet için ücretsiz Gemini API anahtarını yukarıdan kaydet; istersen anahtar olmadan da kopyala düğmesiyle ekran bağlamını dışarı aktarabilirsin.";

      empty.appendChild(title);
      empty.appendChild(desc);
      dom.messages.appendChild(empty);
      return;
    }

    for (const msg of history) {
      const bubble = document.createElement("div");
      bubble.className =
        msg.role === "user"
          ? "ai-msg ai-msg-user"
          : msg.isError
            ? "ai-msg ai-msg-assistant is-error"
            : "ai-msg ai-msg-assistant";

      if (msg.role === "user") {
        bubble.textContent = msg.text;
      } else {
        renderFormattedText(bubble, msg.text);
      }
      dom.messages.appendChild(bubble);
    }

    if (isLoading) {
      const loadingBubble = document.createElement("div");
      loadingBubble.className = "ai-msg ai-msg-assistant is-loading";
      loadingBubble.textContent = "Düşünüyor...";
      dom.messages.appendChild(loadingBubble);
    }

    dom.messages.scrollTop = dom.messages.scrollHeight;
  }

  function autoResizeInput() {
    if (!dom.input) {
      return;
    }
    dom.input.style.height = "auto";
    const nextHeight = Math.min(dom.input.scrollHeight, 110);
    dom.input.style.height = `${nextHeight}px`;
  }

  function syncComposerState() {
    if (dom.btnSend) {
      dom.btnSend.disabled = isLoading;
    }
    if (dom.quickChips) {
      const chips = dom.quickChips.querySelectorAll(".ai-quick-chip");
      chips.forEach((chip) => {
        chip.disabled = isLoading;
      });
    }
  }

  async function sendMessage(rawText) {
    const text = String(rawText ?? dom.input.value).trim();
    if (!text || isLoading) {
      return;
    }

    if (text.length > MAX_PROMPT_LENGTH) {
      setStatus(`Soru en fazla ${MAX_PROMPT_LENGTH} karakter olabilir.`, "error");
      return;
    }

    if (!isValidApiKeyFormat(config.apiKey)) {
      settingsOpen = true;
      syncSettingsUI();
      setStatus("Soru göndermek için önce geçerli bir Gemini API anahtarı kaydedin.", "error");
      dom.apiKeyInput?.focus();
      return;
    }

    if (rawText === undefined) {
      dom.input.value = "";
      autoResizeInput();
    }

    const screenContext = getScreenContext();
    history.push({ role: "user", text });
    isLoading = true;
    syncComposerState();
    renderMessages();

    try {
      const reply = await requestGeminiReply({
        apiKey: config.apiKey,
        history,
        screenContext
      });
      history.push({ role: "assistant", text: reply });
    } catch (err) {
      history.push({
        role: "assistant",
        text: err?.message || "Yanıt alınamadı.",
        isError: true
      });
    } finally {
      isLoading = false;
      syncComposerState();
      renderMessages();
      if (isDrawerOpen) {
        dom.input?.focus();
      }
    }
  }

  function open() {
    if (isDrawerOpen) {
      return;
    }
    isDrawerOpen = true;
    settingsOpen = !config.apiKey;
    syncSettingsUI();
    refreshContext();
    dom.drawer.hidden = false;
    if (dom.backdrop) {
      dom.backdrop.hidden = false;
    }
    dom.fab.setAttribute("aria-expanded", "true");
    dom.fab.classList.add("is-open");

    window.setTimeout(() => {
      if (!isDrawerOpen) {
        return;
      }
      if (!config.apiKey && settingsOpen) {
        dom.apiKeyInput?.focus();
      } else {
        dom.input?.focus();
      }
    }, 20);
  }

  function close({ restoreFocus = true } = {}) {
    if (!isDrawerOpen) {
      return;
    }
    isDrawerOpen = false;
    dom.drawer.hidden = true;
    if (dom.backdrop) {
      dom.backdrop.hidden = true;
    }
    dom.fab.setAttribute("aria-expanded", "false");
    dom.fab.classList.remove("is-open");
    if (restoreFocus) {
      dom.fab.focus();
    }
  }

  dom.fab.addEventListener("click", () => {
    if (isDrawerOpen) {
      close();
    } else {
      open();
    }
  });

  dom.btnClose?.addEventListener("click", () => close());
  dom.backdrop?.addEventListener("click", () => close());

  dom.btnSettings?.addEventListener("click", () => {
    settingsOpen = !settingsOpen;
    syncSettingsUI();
    if (settingsOpen && !config.apiKey) {
      dom.apiKeyInput?.focus();
    }
  });

  dom.btnSaveKey?.addEventListener("click", () => {
    const enteredKey = dom.apiKeyInput?.value.trim() || "";
    const selectedModel = modelSelectCtrl?.getValue() || DEFAULT_MODEL;
    const sessionOnly = Boolean(dom.sessionOnlyCheck?.checked);

    if (!enteredKey && !config.apiKey) {
      setStatus("Lütfen geçerli bir Gemini API anahtarı yapıştırın.", "error");
      dom.apiKeyInput?.focus();
      return;
    }

    if (enteredKey && !isValidApiKeyFormat(enteredKey)) {
      const isGithubLike = GITHUB_TOKEN_PREFIX_PATTERN.test(enteredKey);
      setStatus(
        isGithubLike
          ? "Bu bir GitHub token'ı gibi görünüyor; buraya Google Gemini API anahtarı (AIza... veya AQ....) girin."
          : "Anahtar biçimi geçersiz: boşluksuz, 'AIza...' veya 'AQ....' ile başlayan geçerli bir Google Gemini API anahtarı girin.",
        "error"
      );
      dom.apiKeyInput?.focus();
      return;
    }

    const nextKey = enteredKey || config.apiKey;
    config = saveAiConfig({ apiKey: nextKey, model: selectedModel, sessionOnly });
    const nextIdx = GEMINI_MODELS.indexOf(config.model);
    if (nextIdx >= 0) {
      preferredModelIndex = nextIdx;
    }
    settingsOpen = false;
    syncSettingsUI();
    renderMessages();
    setStatus(
      sessionOnly
        ? "API anahtarı yalnızca bu sekme oturumuna kaydedildi."
        : "API anahtarı ve model bu cihaza kaydedildi.",
      "ok"
    );
    announce?.("Gemini API anahtarı kaydedildi.");
    dom.input?.focus();
  });

  dom.sessionOnlyCheck?.addEventListener("change", () => {
    const sessionOnly = Boolean(dom.sessionOnlyCheck.checked);
    if (config.apiKey) {
      config = saveAiConfig({
        apiKey: config.apiKey,
        model: config.model,
        sessionOnly
      });
      setStatus(
        sessionOnly
          ? "Anahtar yalnızca bu oturumda tutulacak şekilde taşındı."
          : "Anahtar bu cihazda kalıcı saklanacak şekilde güncellendi.",
        "ok"
      );
    } else {
      config.sessionOnly = sessionOnly;
    }
  });

  dom.btnRemoveKey?.addEventListener("click", () => {
    config = removeAiApiKey(config.model, config.sessionOnly);
    syncSettingsUI();
    renderMessages();
    setStatus("API anahtarı bu cihazdan silindi.", "ok");
    announce?.("Gemini API anahtarı silindi.");
  });

  dom.btnClear?.addEventListener("click", () => {
    history = [];
    renderMessages();
    announce?.("Asistan sohbeti temizlendi.");
  });

  dom.btnCopyContext?.addEventListener("click", async () => {
    const ctx = getScreenContext();
    const payload = [
      "DeutschKarte ekranımdaki şu öğeyi Duden'e göre Türkçe açıklar mısın?",
      "",
      ctx.summary
    ].join("\n");

    try {
      await navigator.clipboard.writeText(payload);
      setStatus("Ekran bağlamı panoya kopyalandı.", "ok");
      announce?.("Ekran bağlamı panoya kopyalandı.");
    } catch {
      settingsOpen = true;
      syncSettingsUI();
      setStatus("Pano izni verilemedi; HTTPS veya tarayıcı izni gerekir.", "error");
    }
  });

  dom.btnSend?.addEventListener("click", () => sendMessage());

  dom.input.addEventListener("input", autoResizeInput);
  dom.input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isDrawerOpen) {
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  });

  syncSettingsUI();
  refreshContext();

  function openSettings() {
    settingsOpen = true;
    if (!isDrawerOpen) {
      isDrawerOpen = true;
      refreshContext();
      dom.drawer.hidden = false;
      if (dom.backdrop) {
        dom.backdrop.hidden = false;
      }
      dom.fab.setAttribute("aria-expanded", "true");
      dom.fab.classList.add("is-open");
    }
    syncSettingsUI();
    window.setTimeout(() => {
      if (isDrawerOpen && settingsOpen) {
        dom.apiKeyInput?.focus();
      }
    }, 20);
  }

  return {
    open,
    openSettings,
    close,
    isOpen: () => isDrawerOpen,
    refreshContext
  };
}
