/* Hybrid Speech Engine (Smart Browser Voice + Cached Gemini Natural TTS) */

let cachedGermanVoice = null;
let sharedAudioCtx = null;
let activeAudioSource = null;
let speechRequestId = 0;
let lastTtsNoticeAt = 0;

export function isSpeechSupported() {
  return (
    "speechSynthesis" in window &&
    typeof window.SpeechSynthesisUtterance === "function"
  );
}

function scoreGermanVoice(voice) {
  const lang = String(voice.lang || "").toLowerCase();
  if (!lang.startsWith("de")) {
    return -1;
  }
  const name = String(voice.name || "");
  let score = lang === "de-de" ? 50 : 20;
  if (/(natural|neural)/i.test(name)) {
    score += 40;
  }
  if (/(online|enhanced|premium)/i.test(name)) {
    score += 25;
  }
  if (/google deutsch/i.test(name)) {
    score += 20;
  }
  if (/(hedda|stefan)/i.test(name) && !/(natural|online)/i.test(name)) {
    score -= 20;
  }
  return score;
}

export function resolveGermanVoice() {
  if (!isSpeechSupported()) {
    return null;
  }
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) {
    return null;
  }
  let best = null;
  let bestScore = -1;
  for (const voice of voices) {
    const score = scoreGermanVoice(voice);
    if (score > bestScore) {
      bestScore = score;
      best = voice;
    }
  }
  cachedGermanVoice = best;
  return cachedGermanVoice;
}

export function initVoiceListeners() {
  if (!isSpeechSupported()) {
    return;
  }
  resolveGermanVoice();
  if (typeof window.speechSynthesis.addEventListener === "function") {
    window.speechSynthesis.addEventListener("voiceschanged", resolveGermanVoice);
  }
}

function getAudioContext() {
  if (sharedAudioCtx) {
    return sharedAudioCtx;
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (typeof AudioCtx !== "function") {
    return null;
  }
  sharedAudioCtx = new AudioCtx();
  return sharedAudioCtx;
}

export function stopCurrentAudio() {
  if (activeAudioSource) {
    try {
      activeAudioSource.stop();
    } catch {
      // Ignore already-stopped source
    }
    activeAudioSource = null;
  }
  if (isSpeechSupported()) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors
    }
  }
}

async function playSynthesizedAudio({ bytes, sampleRate, mimeType }) {
  const ctx = getAudioContext();
  if (!ctx || !bytes || bytes.length === 0) {
    throw new Error("AudioContext unavailable");
  }
  if (ctx.state === "suspended") {
    await ctx.resume();
  }

  let audioBuffer;
  if (/audio\/(l16|pcm)/i.test(mimeType)) {
    const sampleCount = Math.floor(bytes.byteLength / 2);
    audioBuffer = ctx.createBuffer(1, sampleCount, sampleRate || 24000);
    const channelData = audioBuffer.getChannelData(0);
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    for (let i = 0; i < sampleCount; i += 1) {
      channelData[i] = view.getInt16(i * 2, true) / 32768;
    }
  } else {
    const copy = bytes.buffer.slice(
      bytes.byteOffset,
      bytes.byteOffset + bytes.byteLength
    );
    audioBuffer = await ctx.decodeAudioData(copy);
  }

  const source = ctx.createBufferSource();
  source.buffer = audioBuffer;
  source.connect(ctx.destination);
  activeAudioSource = source;
  source.onended = () => {
    if (activeAudioSource === source) {
      activeAudioSource = null;
    }
  };
  source.start(0);
}

function speakWithBrowserVoice(text) {
  if (!isSpeechSupported() || !text) {
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.94;
    const voice = resolveGermanVoice() || cachedGermanVoice;
    if (voice) {
      utterance.voice = voice;
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore speech synthesis errors on restricted browsers
  }
}

export function createTtsEngine({
  getSpeechEngine,
  hasGeminiKey,
  synthesizeGermanSpeech,
  onNotice,
  onStatusChange
} = {}) {
  function isAnySpeechAvailable() {
    return (
      isSpeechSupported() ||
      (getSpeechEngine?.() === "gemini" && Boolean(hasGeminiKey?.()))
    );
  }

  async function speakGerman(text, triggerBtn = null) {
    if (!text) {
      return;
    }
    speechRequestId += 1;
    const myReqId = speechRequestId;
    stopCurrentAudio();

    if (getSpeechEngine?.() === "gemini" && typeof synthesizeGermanSpeech === "function") {
      if (triggerBtn) {
        triggerBtn.classList.add("is-loading");
      }
      try {
        const audio = await synthesizeGermanSpeech(text, {
          userInitiated: Boolean(triggerBtn)
        });
        if (myReqId !== speechRequestId) {
          return;
        }
        if (audio) {
          await playSynthesizedAudio(audio);
          lastTtsNoticeAt = 0;
          onStatusChange?.();
          return;
        }
      } catch (err) {
        if (myReqId !== speechRequestId) {
          return;
        }
        console.warn(
          "[DeutschKarte TTS] Gemini TTS yerine tarayıcı sesi kullanılıyor:",
          err?.code || err?.status || err?.message || "unknown"
        );
        const now = Date.now();
        if (now - lastTtsNoticeAt > 60_000) {
          lastTtsNoticeAt = now;
          const status = Number(err?.status) || 0;
          let notice = "Gemini sesine şu an ulaşılamıyor — tarayıcı sesi kullanılıyor.";
          if (err?.code === "NO_API_KEY") {
            notice = "Gemini API anahtarı bulunamadı — tarayıcı sesi kullanılıyor.";
          } else if (err?.code === "OFFLINE") {
            notice = "Çevrimdışı mod — tarayıcı sesi kullanılıyor.";
          } else if (status === 429 || err?.code === "TTS_COOLDOWN") {
            notice = "Gemini ses kotası geçici olarak doldu — tarayıcı sesi kullanılıyor.";
          } else if (status === 401 || status === 403) {
            notice = "Gemini API anahtarı geçersiz veya yetkisiz — tarayıcı sesi kullanılıyor.";
          }
          onNotice?.(notice);
        }
        onStatusChange?.();
      } finally {
        if (triggerBtn) {
          triggerBtn.classList.remove("is-loading");
        }
      }
    }

    speakWithBrowserVoice(text);
  }

  return {
    isAnySpeechAvailable,
    speakGerman,
    stopCurrentAudio,
    resolveGermanVoice,
    initVoiceListeners
  };
}
