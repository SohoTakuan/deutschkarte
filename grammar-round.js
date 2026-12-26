import {
  GRAMMAR_ROUND_SIZE,
  GRAMMAR_SLOW_MS,
  buildDailyGrammarQueue,
  getWeakestGrammarNotes,
  recordGrammarReview,
  selectGrammarVariant
} from "./grammar-srs.js";
import { GRAMMAR_HISTORY_RETENTION_DAYS, sanitizeDailyGrammar, sanitizeDailyHistory, toNonNegativeInt } from "./state-utils.js";
import { damerauLevenshtein } from "./dict-search.js";

function countSpecialGermanChars(text) {
  const counts = { ä: 0, ö: 0, ü: 0, ß: 0 };
  for (const ch of String(text || "")) {
    if (ch in counts) {
      counts[ch] += 1;
    }
  }
  return counts;
}

export function isSafeMechanicalTypo(normUser, normTarget) {
  const u = String(normUser || "");
  const t = String(normTarget || "");
  if (t.length < 6 || u === t) {
    return false;
  }
  if (u.slice(-2) !== t.slice(-2)) {
    return false;
  }
  if (
    u.length === t.length &&
    t.length < 8 &&
    u[0] !== t[0] &&
    u.slice(1) === t.slice(1)
  ) {
    return false;
  }
  const uSpecial = countSpecialGermanChars(u);
  const tSpecial = countSpecialGermanChars(t);
  for (const ch of ["ä", "ö", "ü", "ß"]) {
    if (uSpecial[ch] !== tSpecial[ch]) {
      return false;
    }
  }
  return damerauLevenshtein(u, t, 1) === 1;
}

function normalizeGrammarTyping(text) {
  return String(text || "")
    .normalize("NFC")
    .replace(/\|/g, "")
    .trim()
    .replace(/[.!?]+$/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

function normalizeEchoFix(text) {
  return String(text || "")
    .normalize("NFC")
    .replace(/\|/g, "")
    .trim()
    .replace(/[.!?]+$/g, "")
    .replace(/\s+/g, " ")
    .toLowerCase();
}

export function buildCompleteSentence(variant) {
  if (!variant) return "";
  if (variant.fullSentence) {
    return String(variant.fullSentence).replace(/\s+/g, " ").trim();
  }
  if (variant.type === "typing_cloze" || variant.type === "choice_cloze") {
    const prompt = String(variant.prompt || "");
    if (prompt.includes("___")) {
      return prompt
        .replace(/___/g, variant.answer || "")
        .replace(/\s*\([^)]*\)/g, "")
        .replace(/\|/g, "")
        .replace(/\s+/g, " ")
        .replace(/\s+([.!?])/g, "$1")
        .trim();
    }
  }
  return String(variant.answer || "")
    .replace(/\|/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function createGrammarRoundController({
  els,
  getState,
  getLocalDateKey,
  getNotesById,
  loadDrills,
  onPersist,
  onUpdateUI,
  onOpenNoteModal,
  onExitToStudy,
  isAiTutorOpen,
  speakText,
  announce
}) {
  const session = {
    active: false,
    extraMode: false,
    queue: [],
    requeueQueue: [],
    firstAttemptDoneIds: new Set(),
    sessionSeenCodes: new Map(),
    failCounts: new Map(),
    currentItem: null,
    questionStartedAt: 0,
    answered: false,
    usedHint: false,
    echoTarget: "",
    echoUnlocked: true,
    step: 0,
    roundTarget: GRAMMAR_ROUND_SIZE,
    roundFirstAnswered: 0,
    roundFirstCorrect: 0,
    roundStreak: 0
  };

  let sessionToken = 0;
  let orderSelectedTokens = [];
  let orderPoolTokens = [];

  function resetSession() {
    session.active = false;
    session.extraMode = false;
    session.queue = [];
    session.requeueQueue = [];
    session.firstAttemptDoneIds.clear();
    session.sessionSeenCodes.clear();
    session.failCounts.clear();
    session.currentItem = null;
    session.questionStartedAt = 0;
    session.answered = false;
    session.usedHint = false;
    session.echoTarget = "";
    session.echoUnlocked = true;
    session.step = 0;
    session.roundFirstAnswered = 0;
    session.roundFirstCorrect = 0;
    session.roundStreak = 0;
    orderSelectedTokens = [];
    orderPoolTokens = [];
  }

  function isActive() {
    return session.active;
  }

  function isCurrentAnswered() {
    return Boolean(session.active && session.answered);
  }

  function getPendingCount() {
    if (!session.active) return 0;
    return (
      session.queue.length +
      session.requeueQueue.length +
      (session.currentItem && !session.answered ? 1 : 0)
    );
  }

  function getRetryPendingCount() {
    if (!session.active) return 0;
    return (
      session.requeueQueue.length +
      (session.currentItem?.isRetry && !session.answered ? 1 : 0)
    );
  }

  function markVariantSeen(noteId, code) {
    if (!session.sessionSeenCodes.has(noteId)) {
      session.sessionSeenCodes.set(noteId, new Set());
    }
    session.sessionSeenCodes.get(noteId).add(code);
  }

  function updateHeaderMetrics() {
    const remainingFirst = session.queue.length;
    const totalRemaining =
      remainingFirst +
      session.requeueQueue.length +
      (session.currentItem && !session.answered ? 1 : 0);
    const pct =
      session.roundFirstAnswered > 0
        ? Math.round((session.roundFirstCorrect / session.roundFirstAnswered) * 100)
        : null;

    if (els.grammarProgressFill) {
      const done = session.roundFirstAnswered;
      const ratio = session.roundTarget > 0 ? Math.min(100, (done / session.roundTarget) * 100) : 0;
      els.grammarProgressFill.style.width = `${ratio}%`;
    }
    if (els.grammarMetaRemaining) {
      els.grammarMetaRemaining.textContent = `Kalan ${totalRemaining}`;
    }
    if (els.grammarMetaAccuracy) {
      els.grammarMetaAccuracy.textContent = pct === null ? "%–" : `%${pct}`;
    }
    if (els.grammarMetaStreak) {
      els.grammarMetaStreak.textContent = `Seri ${session.roundStreak}`;
    }
    if (els.grammarMetaRetry) {
      const isRetry = Boolean(session.currentItem?.isRetry);
      els.grammarMetaRetry.hidden = !isRetry;
      if (isRetry) {
        els.grammarMetaRetry.textContent = `Telafi · ${session.requeueQueue.length + 1}`;
      }
    }
  }

  function renderOrderBuildArea(variant) {
    if (!els.grammarOrderPool || !els.grammarOrderAnswer) {
      return;
    }
    els.grammarOrderPool.replaceChildren();
    els.grammarOrderAnswer.replaceChildren();

    if (orderSelectedTokens.length === 0) {
      const placeholder = document.createElement("span");
      placeholder.className = "order-placeholder";
      placeholder.textContent = "Aşağıdaki parçalara sırayla dokun...";
      els.grammarOrderAnswer.appendChild(placeholder);
    } else {
      orderSelectedTokens.forEach((tok, idx) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "order-chip is-selected";
        chip.textContent = tok.text;
        chip.disabled = session.answered;
        chip.addEventListener("click", () => {
          if (session.answered) return;
          const [removed] = orderSelectedTokens.splice(idx, 1);
          orderPoolTokens.push(removed);
          renderOrderBuildArea(variant);
        });
        els.grammarOrderAnswer.appendChild(chip);
      });
    }

    orderPoolTokens.forEach((tok, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "order-chip";
      chip.textContent = tok.text;
      chip.disabled = session.answered;
      chip.addEventListener("click", () => {
        if (session.answered) return;
        const [picked] = orderPoolTokens.splice(idx, 1);
        orderSelectedTokens.push(picked);
        renderOrderBuildArea(variant);
      });
      els.grammarOrderPool.appendChild(chip);
    });

    if (els.grammarOrderCheck) {
      els.grammarOrderCheck.disabled =
        session.answered || orderPoolTokens.length > 0 || orderSelectedTokens.length === 0;
    }
    if (els.grammarOrderClear) {
      els.grammarOrderClear.disabled =
        session.answered || orderSelectedTokens.length === 0;
    }
  }

  function renderCurrentQuestion() {
    if (!session.currentItem) {
      showRoundSummary();
      return;
    }

    const { noteId, variant, isRetry, failCount } = session.currentItem;
    const notesById = getNotesById();
    const note = notesById.get(noteId);
    const state = getState();
    const card = state.grammarCards?.[noteId];

    session.answered = false;
    session.usedHint = false;
    session.echoTarget = "";
    session.echoUnlocked = true;
    session.questionStartedAt = Date.now();

    els.grammarActiveBody.hidden = false;
    els.grammarSummaryBody.hidden = true;
    els.grammarFeedbackArea.hidden = true;
    els.grammarRoundCard.classList.remove("is-round-summary");
    delete els.grammarRoundCard.dataset.outcome;
    els.grammarRoundCard.dataset.gender = "neutral";

    if (els.grammarRuleLabel) {
      els.grammarRuleLabel.textContent = note
        ? `${note.lesson || note.level} · ${note.badge}`
        : "Kural Pratiği";
    }
    if (els.grammarBoxLabel) {
      const box = card?.box || 1;
      els.grammarBoxLabel.textContent = `Kutu ${box}`;
    }

    if (els.grammarPromptMain) {
      els.grammarPromptMain.textContent = variant.prompt;
    }
    if (els.grammarPromptTr) {
      els.grammarPromptTr.textContent = variant.tr || "";
      els.grammarPromptTr.hidden = !variant.tr;
    }

    if (els.grammarPromptHint) {
      els.grammarPromptHint.textContent = variant.hint || "";
      els.grammarPromptHint.hidden = !isRetry || !variant.hint;
    }
    if (els.grammarBtnHint) {
      els.grammarBtnHint.hidden = isRetry || !variant.hint;
    }

    els.grammarChoiceArea.hidden = true;
    els.grammarTypingArea.hidden = true;
    els.grammarOrderArea.hidden = true;
    if (els.grammarTypingGuidance) {
      els.grammarTypingGuidance.hidden = true;
      els.grammarTypingGuidance.textContent = "";
    }

    if (variant.type === "choice_cloze" || variant.type === "contrast_pick") {
      els.grammarChoiceArea.hidden = false;
      els.grammarChoiceList.replaceChildren();
      (variant.choices || []).forEach((optText, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.dataset.value = optText;
        btn.dataset.index = String(idx);

        const keySpan = document.createElement("span");
        keySpan.className = "choice-key";
        keySpan.textContent = String(idx + 1);

        const textSpan = document.createElement("span");
        textSpan.textContent = optText;

        btn.append(keySpan, textSpan);
        btn.addEventListener("click", () => {
          if (session.answered) return;
          evaluateAnswer(optText === variant.answer, optText);
        });
        els.grammarChoiceList.appendChild(btn);
      });
    } else if (variant.type === "order_build") {
      els.grammarOrderArea.hidden = false;
      const tokens = [...(variant.tokens || [])];
      const shuffled = tokens
        .map((text, idx) => ({ text, idx, sortKey: Math.random() }))
        .sort((a, b) => a.sortKey - b.sortKey);
      if (
        shuffled.length > 1 &&
        shuffled.every((t, i) => t.text === tokens[i])
      ) {
        const first = shuffled.shift();
        shuffled.push(first);
      }
      orderPoolTokens = shuffled.map(({ text, idx }) => ({ text, idx }));
      orderSelectedTokens = [];
      renderOrderBuildArea(variant);
    } else {
      els.grammarTypingArea.hidden = false;
      if (els.grammarTypingInput) {
        els.grammarTypingInput.value = "";
        els.grammarTypingInput.disabled = false;
        window.setTimeout(() => els.grammarTypingInput?.focus(), 20);
      }
    }

    if (els.grammarUnknownBtn) {
      els.grammarUnknownBtn.hidden = false;
      els.grammarUnknownBtn.disabled = false;
    }

    if (isRetry && failCount >= 2 && note?.summary && els.grammarRetrySummary) {
      const firstSentence = String(note.summary).split(/(?<=[.!?])\s+/)[0] || note.summary;
      els.grammarRetrySummary.textContent = `Hatırlatma: ${firstSentence}`;
      els.grammarRetrySummary.hidden = false;
    } else if (els.grammarRetrySummary) {
      els.grammarRetrySummary.hidden = true;
      els.grammarRetrySummary.textContent = "";
    }

    updateHeaderMetrics();
    onUpdateUI();
  }

  function unlockNextButton(ready) {
    session.echoUnlocked = Boolean(ready);
    if (els.grammarNextBtn) {
      els.grammarNextBtn.disabled = !session.echoUnlocked;
    }
  }

  function evaluateAnswer(isCorrect, userRawAnswer, { isUnknown = false } = {}) {
    if (session.answered || !session.currentItem) {
      return;
    }
    session.answered = true;
    const elapsedMs = Math.max(0, Date.now() - session.questionStartedAt);
    const { noteId, variant, isRetry } = session.currentItem;
    const state = getState();
    const notesById = getNotesById();
    const note = notesById.get(noteId);

    const isFirstAttempt = !session.firstAttemptDoneIds.has(noteId);
    let reviewResult = null;

    if (isFirstAttempt) {
      session.firstAttemptDoneIds.add(noteId);
      const drillsData = loadDrillsSyncCache();
      const ruleTier = drillsData?.GRAMMAR_DRILL_TIERS?.[noteId] ?? 1;
      const prevCard = state.grammarCards?.[noteId];
      reviewResult = recordGrammarReview(prevCard, {
        isCorrect,
        variantCode: variant.code || variant.id,
        variantTier: variant.tier || 1,
        ruleTier,
        elapsedMs,
        missedThisSession: false,
        usedHint: session.usedHint,
        now: Date.now()
      });

      state.grammarCards = state.grammarCards || {};
      state.grammarCards[noteId] = reviewResult.card;

      const todayKey = getLocalDateKey();
      state.dailyGrammar = sanitizeDailyGrammar(state.dailyGrammar, todayKey);
      state.dailyGrammar.answered += 1;
      if (isCorrect) {
        state.dailyGrammar.correct += 1;
      }
      state.dailyGrammarHistory = sanitizeDailyHistory(
        state.dailyGrammarHistory,
        GRAMMAR_HISTORY_RETENTION_DAYS
      );
      state.dailyGrammarHistory[todayKey] = Math.max(
        (state.dailyGrammarHistory[todayKey] || 0) + 1,
        state.dailyGrammar.answered
      );

      session.roundFirstAnswered += 1;
      if (isCorrect) {
        session.roundFirstCorrect += 1;
        session.roundStreak += 1;
      } else {
        session.roundStreak = 0;
      }

      onPersist({ sync: true });
    } else if (isCorrect) {
      // Telafi dogru: sadece oturum ici seri guncellenir, kalici state'e yazilmaz
    } else {
      session.roundStreak = 0;
    }

    const activeCard = state.grammarCards?.[noteId];
    const totalLapses = toNonNegativeInt(activeCard?.lapses);

    if (variant.type === "choice_cloze" || variant.type === "contrast_pick") {
      const btns = Array.from(els.grammarChoiceList.querySelectorAll(".choice-btn"));
      for (const btn of btns) {
        btn.disabled = true;
        const val = btn.dataset.value ?? btn.textContent;
        if (val === variant.answer) {
          btn.classList.add("is-correct");
        } else if (!isCorrect && val === userRawAnswer) {
          btn.classList.add("is-wrong");
        }
      }
    } else if (variant.type === "typing_cloze" && els.grammarTypingInput) {
      els.grammarTypingInput.disabled = true;
    } else if (variant.type === "order_build") {
      renderOrderBuildArea(variant);
    }

    if (els.grammarUnknownBtn) {
      els.grammarUnknownBtn.hidden = true;
    }

    session.step += 1;
    els.grammarRoundCard.dataset.gender = "resolved";
    els.grammarRoundCard.dataset.outcome = isCorrect ? "correct" : "wrong";
    els.grammarFeedbackArea.hidden = false;

    if (els.grammarFeedbackBanner) {
      els.grammarFeedbackBanner.className = `feedback-banner ${
        isCorrect ? "is-correct" : "is-wrong"
      }`;
      els.grammarFeedbackBanner.textContent = isCorrect
        ? isRetry
          ? "Telafi tamamlandı"
          : "Doğru"
        : isUnknown
          ? "Bilmiyorum olarak işaretlendi"
          : "Yanlış";
    }

    if (!isCorrect) {
      const currentFails = (session.failCounts.get(noteId) || 0) + 1;
      session.failCounts.set(noteId, currentFails);

      const isSafetyCopyGate = currentFails >= 3;
      if (!isSafetyCopyGate) {
        session.requeueQueue.push({
          noteId,
          failedCode: variant.code || variant.id,
          failCount: currentFails,
          dueAtStep: session.step + 2
        });
      }

      if (els.grammarLapseTag) {
        if (totalLapses >= 2) {
          els.grammarLapseTag.textContent = `Bu kuralda ${totalLapses}. hatan.`;
          els.grammarLapseTag.hidden = false;
        } else {
          els.grammarLapseTag.hidden = true;
        }
      }

      if (els.grammarContrastRow) {
        els.grammarContrastRow.replaceChildren();
        const badSpan = document.createElement("span");
        badSpan.className = "contrast-bad";
        badSpan.textContent = isUnknown ? "(Boş)" : String(userRawAnswer || "(Boş)");
        const arrowSpan = document.createElement("span");
        arrowSpan.className = "contrast-arrow";
        arrowSpan.textContent = "→";
        const okSpan = document.createElement("span");
        okSpan.className = "contrast-ok";
        okSpan.textContent = variant.answer;
        els.grammarContrastRow.append(badSpan, arrowSpan, okSpan);
        els.grammarContrastRow.hidden = false;
      }

      if (els.grammarWhyLine) {
        els.grammarWhyLine.textContent = variant.whyLine || "";
        els.grammarWhyLine.hidden = !variant.whyLine;
      }

      if (els.grammarOpenNoteBtn) {
        els.grammarOpenNoteBtn.hidden = !note;
        els.grammarOpenNoteBtn.onclick = () => onOpenNoteModal?.(noteId);
      }

      const targetFix = variant.echoFix || variant.answer;
      session.echoTarget = targetFix;

      if (els.grammarEchoBox && els.grammarEchoInput && els.grammarEchoPrompt) {
        els.grammarEchoBox.hidden = false;
        els.grammarEchoPrompt.textContent = isSafetyCopyGate
          ? `3. hata — tam biçimi yazarak kilidi aç: "${targetFix}"`
          : `Doğru parçayı 1 kez yaz: "${targetFix}"`;
        els.grammarEchoInput.value = "";
        els.grammarEchoInput.placeholder = targetFix;
        unlockNextButton(false);
        window.setTimeout(() => els.grammarEchoInput?.focus(), 20);
      }
      if (els.grammarRevealRuleBtn) {
        els.grammarRevealRuleBtn.hidden = true;
      }
    } else {
      if (els.grammarLapseTag) els.grammarLapseTag.hidden = true;
      if (els.grammarContrastRow) els.grammarContrastRow.hidden = true;
      if (els.grammarEchoBox) els.grammarEchoBox.hidden = true;
      unlockNextButton(true);

      const wasWeak = totalLapses > 0 || isRetry;
      if (reviewResult?.held && reviewResult.heldReason === "slow") {
        if (els.grammarWhyLine) {
          els.grammarWhyLine.textContent =
            "Doğru ama yavaş (>15 sn) — hız kazanana kadar kutu sabit.";
          els.grammarWhyLine.hidden = false;
        }
        if (els.grammarRevealRuleBtn) els.grammarRevealRuleBtn.hidden = true;
      } else if (wasWeak && variant.whyLine) {
        if (els.grammarWhyLine) {
          els.grammarWhyLine.textContent = `Kırıldı: ${variant.whyLine}`;
          els.grammarWhyLine.hidden = false;
        }
        if (els.grammarRevealRuleBtn) els.grammarRevealRuleBtn.hidden = true;
      } else {
        if (els.grammarWhyLine) {
          els.grammarWhyLine.textContent = variant.whyLine || "";
          els.grammarWhyLine.hidden = true;
        }
        if (els.grammarRevealRuleBtn) {
          els.grammarRevealRuleBtn.hidden = !variant.whyLine;
          els.grammarRevealRuleBtn.textContent = "Kuralı göster";
        }
      }

      if (els.grammarOpenNoteBtn) {
        els.grammarOpenNoteBtn.hidden = !note;
        els.grammarOpenNoteBtn.onclick = () => onOpenNoteModal?.(noteId);
      }
    }

    const fullSentence = buildCompleteSentence(variant);
    if (els.grammarFullSentence && els.grammarFullSentenceDe && els.grammarFullSentenceTr) {
      els.grammarFullSentenceDe.textContent = fullSentence;
      els.grammarFullSentenceTr.textContent = variant.tr || "";
      els.grammarFullSentence.hidden = !fullSentence;
    }
    if (els.grammarSpeakAnswer) {
      els.grammarSpeakAnswer.hidden = !fullSentence;
      els.grammarSpeakAnswer.onclick = () =>
        speakText?.(fullSentence, els.grammarSpeakAnswer);
    }

    if (state.settings?.autoSpeak && fullSentence) {
      speakText?.(fullSentence, els.grammarSpeakAnswer);
    }

    updateHeaderMetrics();
    onUpdateUI();
    announce(isCorrect ? "Doğru cevap." : "Yanlış cevap, düzeltmeyi inceleyin.");

    if (isCorrect) {
      window.setTimeout(() => els.grammarNextBtn?.focus(), 20);
    }
  }

  let cachedDrillsModule = null;
  function loadDrillsSyncCache() {
    return cachedDrillsModule;
  }

  async function pickAndRenderNextQuestion({ token = sessionToken } = {}) {
    if (token !== sessionToken || !session.active) return;

    let drillsMod = cachedDrillsModule;
    if (!drillsMod) {
      try {
        drillsMod = await loadDrills();
        cachedDrillsModule = drillsMod;
      } catch (err) {
        console.error("Kural soruları yüklenemedi:", err);
        announce("Kural soruları yüklenemedi. Tekrar deneyin.");
        exit();
        return;
      }
    }
    if (token !== sessionToken || !session.active) return;
    const state = getState();

    // Normal kuyruk ile step-tabanlı telafi kuyruğu arasında dengeli çekim
    let nextEntry = null;
    if (
      session.requeueQueue.length > 0 &&
      (session.step >= session.requeueQueue[0].dueAtStep || session.queue.length === 0)
    ) {
      const retry = session.requeueQueue.shift();
      nextEntry = { ...retry, isRetry: true };
    } else if (session.queue.length > 0) {
      nextEntry = { noteId: session.queue.shift(), isRetry: false, failedCode: "", failCount: 0 };
    }

    if (!nextEntry) {
      session.currentItem = null;
      showRoundSummary();
      return;
    }

    const variants = drillsMod.GRAMMAR_DRILLS[nextEntry.noteId] || [];
    const ruleTier = drillsMod.GRAMMAR_DRILL_TIERS?.[nextEntry.noteId] ?? 1;
    const card = state.grammarCards?.[nextEntry.noteId];
    const variant = selectGrammarVariant(nextEntry.noteId, variants, card, {
      missedThisSession:
        nextEntry.isRetry || (session.failCounts.get(nextEntry.noteId) || 0) > 0,
      sessionSeenCodes: session.sessionSeenCodes.get(nextEntry.noteId) || null,
      failedCode: nextEntry.failedCode,
      ruleTier
    });

    if (!variant) {
      await pickAndRenderNextQuestion({ token });
      return;
    }

    markVariantSeen(nextEntry.noteId, variant.code || variant.id);
    session.currentItem = {
      noteId: nextEntry.noteId,
      variant,
      isRetry: nextEntry.isRetry,
      failCount: nextEntry.failCount
    };

    renderCurrentQuestion();
  }

  function showRoundSummary() {
    els.grammarActiveBody.hidden = true;
    els.grammarSummaryBody.hidden = false;
    els.grammarRoundCard.classList.add("is-round-summary");
    delete els.grammarRoundCard.dataset.outcome;
    els.grammarRoundCard.dataset.gender = "resolved";

    const answered = session.roundFirstAnswered;
    const correct = session.roundFirstCorrect;
    const accuracy = answered > 0 ? Math.round((correct / answered) * 100) : 0;

    const state = getState();
    const todayKey = getLocalDateKey();
    state.dailyGrammar = sanitizeDailyGrammar(state.dailyGrammar, todayKey);
    const prevAcc = state.dailyGrammar.prevAccuracy;
    if (
      answered > 0 &&
      (answered >= GRAMMAR_ROUND_SIZE ||
        state.dailyGrammar.answered >= GRAMMAR_ROUND_SIZE ||
        prevAcc === null)
    ) {
      state.dailyGrammar.prevAccuracy = accuracy;
    }
    onPersist({ sync: true });
    onUpdateUI();

    if (els.grammarSummaryHero) {
      els.grammarSummaryHero.textContent = `%${accuracy}`;
    }
    if (els.grammarSummaryTitle) {
      els.grammarSummaryTitle.textContent = `${answered} soruluk kural turu tamamlandı`;
    }
    if (els.grammarSummaryCompare) {
      if (prevAcc === null) {
        els.grammarSummaryCompare.textContent = `${correct} doğru, ${answered - correct} yanlış`;
      } else {
        const diff = accuracy - prevAcc;
        const diffLabel =
          diff > 0 ? `+${diff} puan` : diff < 0 ? `${diff} puan` : "aynı";
        els.grammarSummaryCompare.textContent = `Önceki tur %${prevAcc} → Bugün %${accuracy} (${diffLabel})`;
      }
    }

    if (els.grammarWeakList) {
      els.grammarWeakList.replaceChildren();
      const weakest = getWeakestGrammarNotes(state.grammarCards, getNotesById(), 2);
      if (weakest.length > 0) {
        const heading = document.createElement("p");
        heading.className = "grammar-weak-heading";
        heading.textContent = "En zayıf kuralların";
        els.grammarWeakList.appendChild(heading);

        for (const w of weakest) {
          const row = document.createElement("div");
          row.className = "grammar-weak-row";
          const label = document.createElement("span");
          label.className = "grammar-weak-title";
          label.textContent = `${w.title} · %${w.accuracy} (${w.correct}/${w.seen})`;
          const openBtn = document.createElement("button");
          openBtn.type = "button";
          openBtn.className = "text-action";
          openBtn.textContent = "Notu aç";
          openBtn.addEventListener("click", () => onOpenNoteModal?.(w.noteId));
          row.append(label, openBtn);
          els.grammarWeakList.appendChild(row);
        }
        els.grammarWeakList.hidden = false;
      } else {
        els.grammarWeakList.hidden = true;
      }
    }

    announce("Günün Kural Turu tamamlandı.");
  }

  async function start({ extraMode = false } = {}) {
    const token = ++sessionToken;
    let drillsMod;
    try {
      drillsMod = await loadDrills();
      cachedDrillsModule = drillsMod;
    } catch (err) {
      console.error("Kural verisi yüklenemedi:", err);
      announce("Kural verisi yüklenemedi. İnternet bağlantısını kontrol edin.");
      return;
    }
    if (token !== sessionToken) return;

    const state = getState();
    const todayKey = getLocalDateKey();
    const dailyG = sanitizeDailyGrammar(state.dailyGrammar, todayKey);
    const targetSize =
      !extraMode && dailyG.answered < GRAMMAR_ROUND_SIZE
        ? GRAMMAR_ROUND_SIZE - dailyG.answered
        : GRAMMAR_ROUND_SIZE;
    const queue = buildDailyGrammarQueue({
      drillsByNote: drillsMod.GRAMMAR_DRILLS,
      tierMap: drillsMod.GRAMMAR_DRILL_TIERS,
      grammarCards: state.grammarCards || {},
      starredNotes: state.starredNotes || {},
      roundSize: targetSize,
      now: Date.now(),
      extraMode
    });

    resetSession();
    session.active = true;
    session.extraMode = extraMode;
    session.queue = queue;
    session.roundTarget = queue.length || targetSize;

    await pickAndRenderNextQuestion({ token });
    if (token === sessionToken) {
      onUpdateUI();
    }
  }

  function exit() {
    sessionToken += 1;
    resetSession();
    onExitToStudy?.();
  }

  function bindEvents() {
    els.grammarBtnHint?.addEventListener("click", () => {
      if (!session.currentItem || session.answered) return;
      session.usedHint = true;
      if (els.grammarPromptHint) els.grammarPromptHint.hidden = false;
      els.grammarBtnHint.hidden = true;
    });

    els.grammarTypingCheck?.addEventListener("click", () => {
      if (!session.currentItem || session.answered) return;
      const val = els.grammarTypingInput?.value || "";
      const normUser = normalizeGrammarTyping(val);
      if (!normUser) return;
      const { variant } = session.currentItem;
      const accepted = [variant.answer, ...(variant.alt || [])].map(normalizeGrammarTyping);
      const isCorrect = accepted.includes(normUser);
      if (!isCorrect && accepted.some((ans) => isSafeMechanicalTypo(normUser, ans))) {
        if (els.grammarTypingGuidance) {
          els.grammarTypingGuidance.textContent =
            "Küçük bir klavye yazım hatası var — gramer doğru görünüyor, tekrar yaz.";
          els.grammarTypingGuidance.hidden = false;
        }
        els.grammarTypingInput?.focus();
        els.grammarTypingInput?.select();
        announce("Küçük klavye yazım hatası; tekrar deneyin.");
        return;
      }
      if (els.grammarTypingGuidance) {
        els.grammarTypingGuidance.hidden = true;
      }
      evaluateAnswer(isCorrect, val.trim());
    });

    els.grammarTypingInput?.addEventListener("input", () => {
      if (els.grammarTypingGuidance && !els.grammarTypingGuidance.hidden) {
        els.grammarTypingGuidance.hidden = true;
      }
    });

    els.grammarTypingInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        els.grammarTypingCheck?.click();
      }
    });

    els.grammarOrderCheck?.addEventListener("click", () => {
      if (!session.currentItem || session.answered) return;
      const { variant } = session.currentItem;
      const built = orderSelectedTokens.map((t) => t.text);
      const isMatch = (variant.acceptedOrders || []).some(
        (order) =>
          order.length === built.length &&
          order.every((tok, idx) => tok === built[idx])
      );
      evaluateAnswer(isMatch, built.join(" "));
    });

    els.grammarOrderClear?.addEventListener("click", () => {
      if (!session.currentItem || session.answered) return;
      orderPoolTokens.push(...orderSelectedTokens);
      orderSelectedTokens = [];
      renderOrderBuildArea(session.currentItem.variant);
    });

    els.grammarUnknownBtn?.addEventListener("click", () => {
      if (!session.currentItem || session.answered) return;
      evaluateAnswer(false, "", { isUnknown: true });
    });

    els.grammarEchoInput?.addEventListener("input", () => {
      if (!session.answered || session.echoUnlocked) return;
      const normVal = normalizeEchoFix(els.grammarEchoInput.value);
      const normTarget = normalizeEchoFix(session.echoTarget);
      if (normTarget && normVal === normTarget) {
        unlockNextButton(true);
      }
    });

    els.grammarEchoInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        if (session.answered && session.echoUnlocked) {
          pickAndRenderNextQuestion();
          return;
        }
        const normVal = normalizeEchoFix(els.grammarEchoInput.value);
        const normTarget = normalizeEchoFix(session.echoTarget);
        if (normTarget && normVal === normTarget) {
          unlockNextButton(true);
          pickAndRenderNextQuestion();
        }
      }
    });

    els.grammarRevealRuleBtn?.addEventListener("click", () => {
      if (!els.grammarWhyLine) return;
      const willShow = els.grammarWhyLine.hidden;
      els.grammarWhyLine.hidden = !willShow;
      els.grammarRevealRuleBtn.textContent = willShow ? "Kuralı gizle" : "Kuralı göster";
    });

    els.grammarNextBtn?.addEventListener("click", () => {
      if (!session.answered || !session.echoUnlocked) return;
      pickAndRenderNextQuestion();
    });

    els.grammarSummaryExtraBtn?.addEventListener("click", () => {
      start({ extraMode: true });
    });

    els.grammarSummaryExitBtn?.addEventListener("click", () => {
      exit();
    });

    document.addEventListener("keydown", (e) => {
      if (
        !session.active ||
        els.backupDialog?.open ||
        els.grammarNoteModal?.open ||
        isAiTutorOpen?.()
      ) {
        return;
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "s") {
        if (session.answered && session.currentItem?.variant) {
          e.preventDefault();
          const fullSentence = buildCompleteSentence(session.currentItem.variant);
          if (fullSentence) {
            speakText?.(fullSentence, els.grammarSpeakAnswer);
          }
        }
        return;
      }

      if (!session.currentItem) {
        return;
      }

      const targetTag = e.target?.tagName;
      if (
        !session.answered &&
        (session.currentItem.variant.type === "choice_cloze" ||
          session.currentItem.variant.type === "contrast_pick") &&
        !e.ctrlKey &&
        !e.metaKey &&
        !e.altKey &&
        !e.shiftKey &&
        !["INPUT", "TEXTAREA", "SELECT"].includes(targetTag) &&
        ["1", "2", "3", "4"].includes(e.key)
      ) {
        const idx = Number(e.key) - 1;
        const btns = els.grammarChoiceList?.querySelectorAll(".choice-btn");
        const targetBtn = btns?.[idx];
        if (targetBtn && !targetBtn.disabled) {
          e.preventDefault();
          targetBtn.click();
        }
        return;
      }

      if (e.key === "Enter" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (targetTag === "SELECT" || e.target === els.grammarEchoInput) {
          return;
        }
        if (targetTag === "BUTTON" && e.target !== els.grammarNextBtn) {
          return;
        }
        if (session.answered && session.echoUnlocked) {
          e.preventDefault();
          pickAndRenderNextQuestion();
        }
      }
    });
  }

  bindEvents();

  return {
    start,
    exit,
    resetSession,
    isActive,
    isCurrentAnswered,
    getPendingCount,
    getRetryPendingCount
  };
}
