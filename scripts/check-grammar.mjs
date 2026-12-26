import { GRAMMAR_NOTES } from "../data/grammar.js";
import {
  DRILL_EXEMPT_NOTES,
  GRAMMAR_DRILL_TIERS,
  GRAMMAR_DRILLS
} from "../data/grammar-drills.js";

const VALID_LEVELS = new Set(["A1", "A2", "B1", "B2", "C1"]);
const VALID_TYPES = new Set([
  "typing_cloze",
  "order_build",
  "choice_cloze",
  "contrast_pick"
]);
const BAD_CASE_RX =
  /\b(yalın\s+hâl|yalın\s+hal|ismin\s+-[ie]\s+hâl|-[ie]\s+hâlinde|-[ae]\s+hâli)\b/iu;

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function hasBalancedMarkers(text) {
  const s = String(text || "");
  let open = 0;
  for (let i = 0; i < s.length - 1; i += 1) {
    if (s[i] === "[" && s[i + 1] === "[") {
      open += 1;
      i += 1;
    } else if (s[i] === "]" && s[i + 1] === "]") {
      open -= 1;
      if (open < 0) return false;
      i += 1;
    }
  }
  return open === 0;
}

export function validateGrammar() {
  const errors = [];
  const noteIds = new Set();

  for (const note of GRAMMAR_NOTES) {
    if (!note.id || noteIds.has(note.id)) {
      errors.push(`[grammar] Tekrarlayan veya eksik note id: ${note.id}`);
      continue;
    }
    noteIds.add(note.id);

    if (/->/.test(note.title || "")) {
      errors.push(`[${note.id}] Başlıkta ASCII '->' kullanılmış; '→' olmalı.`);
    }
    if (/\(Dativ\s*\(/i.test(note.title || "")) {
      errors.push(`[${note.id}] Başlıkta çift parantez hatası var.`);
    }
    if (BAD_CASE_RX.test(note.title || "")) {
      errors.push(`[${note.id}] Başlıkta standart dışı Türkçe hâl adı var.`);
    }
    if (note.table && Array.isArray(note.table.rows)) {
      for (const row of note.table.rows) {
        if (Array.isArray(row)) {
          for (const cell of row) {
            if (!hasBalancedMarkers(cell)) {
              errors.push(`[${note.id}] Tablo hücresinde dengesiz [[...]] etiketi: ${cell}`);
            }
          }
        }
      }
    }
  }

  for (const id of noteIds) {
    const inDrills = Object.prototype.hasOwnProperty.call(GRAMMAR_DRILLS, id);
    const inExempt = Object.prototype.hasOwnProperty.call(DRILL_EXEMPT_NOTES, id);
    if (inDrills && inExempt) {
      errors.push(`[${id}] Hem GRAMMAR_DRILLS hem DRILL_EXEMPT_NOTES içinde yer alamaz.`);
    } else if (!inDrills && !inExempt) {
      errors.push(`[${id}] GRAMMAR_NOTES öğesi ne GRAMMAR_DRILLS ne DRILL_EXEMPT_NOTES içinde.`);
    }
  }

  for (const id of Object.keys(DRILL_EXEMPT_NOTES)) {
    if (!noteIds.has(id)) {
      errors.push(`[${id}] DRILL_EXEMPT_NOTES içinde yetim noteId.`);
    } else if (!String(DRILL_EXEMPT_NOTES[id] || "").trim()) {
      errors.push(`[${id}] DRILL_EXEMPT_NOTES gerekçesi boş olamaz.`);
    }
  }

  const seenVariantIds = new Set();
  let totalVariants = 0;

  for (const [noteId, variants] of Object.entries(GRAMMAR_DRILLS)) {
    if (!noteIds.has(noteId)) {
      errors.push(`[${noteId}] GRAMMAR_DRILLS içinde yetim noteId.`);
      continue;
    }
    if (![0, 1, 2].includes(GRAMMAR_DRILL_TIERS[noteId])) {
      errors.push(`[${noteId}] GRAMMAR_DRILL_TIERS içinde geçerli tier (0/1/2) yok.`);
    }
    if (!Array.isArray(variants) || variants.length < 2) {
      errors.push(`[${noteId}] En az 2 varyant olmalı.`);
      continue;
    }

    const hasTier2Plus = variants.some((v) => v.tier >= 2);
    if (!hasTier2Plus) {
      errors.push(`[${noteId}] Kutu 2+/lapses kilidini önlemek için en az 1 Tier 2/3 varyant zorunlu.`);
    }

    const seenCodes = new Set();
    for (const v of variants) {
      totalVariants += 1;
      if (!/^gd_[a-z0-9_]+$/.test(v.id || "")) {
        errors.push(`[${noteId}] Geçersiz drill id: ${v.id}`);
      } else if (seenVariantIds.has(v.id)) {
        errors.push(`[${noteId}] Tekrarlayan drill id: ${v.id}`);
      } else {
        seenVariantIds.add(v.id);
      }

      if (!v.code || seenCodes.has(v.code)) {
        errors.push(`[${v.id}] Eksik veya tekrarlayan variant code: ${v.code}`);
      } else {
        seenCodes.add(v.code);
      }

      if (!VALID_LEVELS.has(v.level)) {
        errors.push(`[${v.id}] Geçersiz level: ${v.level}`);
      }
      if (![1, 2, 3].includes(v.tier)) {
        errors.push(`[${v.id}] Geçersiz tier: ${v.tier}`);
      }
      if (!VALID_TYPES.has(v.type)) {
        errors.push(`[${v.id}] Geçersiz soru tipi: ${v.type}`);
      }

      if (!v.whyLine || v.whyLine.length > 120) {
        errors.push(`[${v.id}] whyLine boş veya 120 karakterden uzun (${v.whyLine?.length || 0}).`);
      }
      if (BAD_CASE_RX.test(v.whyLine || "") || BAD_CASE_RX.test(v.hint || "")) {
        errors.push(`[${v.id}] whyLine/hint standart dışı hâl etiketi içeriyor.`);
      }

      if (!String(v.echoFix || "").trim()) {
        errors.push(`[${v.id}] echoFix alanı boş.`);
      }

      if (v.hint && v.answer && String(v.answer).trim().length >= 3 && v.type !== "order_build") {
        const cleanAns = String(v.answer).trim();
        const leakRx = new RegExp(`(?<![\\p{L}\\p{N}_])${escapeRegex(cleanAns)}(?![\\p{L}\\p{N}_])`, "iu");
        if (leakRx.test(v.hint)) {
          errors.push(`[${v.id}] Hint sızıntısı: hint ("${v.hint}") cevabı ("${cleanAns}") içeriyor.`);
        }
      }

      if (v.type === "choice_cloze" || v.type === "contrast_pick") {
        if (!Array.isArray(v.choices) || v.choices.length < 2 || v.choices.length > 4) {
          errors.push(`[${v.id}] choice/contrast şıkları 2–4 adet olmalı.`);
        } else {
          const uniq = new Set(v.choices);
          if (uniq.size !== v.choices.length) {
            errors.push(`[${v.id}] Tekrarlayan şık var.`);
          }
          if (!uniq.has(v.answer)) {
            errors.push(`[${v.id}] Doğru cevap şıklar arasında yok.`);
          }
        }
      }

      if (v.type === "order_build") {
        if (!Array.isArray(v.tokens) || v.tokens.length < 3) {
          errors.push(`[${v.id}] order_build tokens yetersiz.`);
        } else if (!Array.isArray(v.acceptedOrders) || v.acceptedOrders.length === 0) {
          errors.push(`[${v.id}] order_build acceptedOrders boş.`);
        } else {
          const sortedTokens = [...v.tokens].sort().join("||");
          for (const order of v.acceptedOrders) {
            if (!Array.isArray(order) || [...order].sort().join("||") !== sortedTokens) {
              errors.push(`[${v.id}] acceptedOrders öğesi tokens permütasyonu değil.`);
            }
          }
        }
      }
    }
  }

  return {
    errors,
    noteCount: noteIds.size,
    activeRuleCount: Object.keys(GRAMMAR_DRILLS).length,
    exemptRuleCount: Object.keys(DRILL_EXEMPT_NOTES).length,
    totalVariants
  };
}
