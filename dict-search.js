/* Ranked, Space-Insensitive & Typo-Tolerant Dictionary Search */

const wordIndexCache = new WeakMap();

const VALID_ARTICLES = new Set(["der", "die", "das"]);

const toArray = (value) => (Array.isArray(value) ? value : value ? [value] : []);

const stripSeparablePipe = (text) => String(text || "").replace(/\|/g, "");

export function normalizeSearchText(str) {
  return String(str || "")
    .toLocaleLowerCase("tr-TR")
    .replace(/ä/g, "a")
    .replace(/ö/g, "o")
    .replace(/ü/g, "u")
    .replace(/ß/g, "ss")
    .replace(/ğ/g, "g")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ç/g, "c")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function compactSearchText(normalized) {
  return String(normalized || "").replace(/\s+/g, "");
}

export function foldGermanDigraphs(text) {
  return String(text || "")
    .replace(/ae/g, "a")
    .replace(/oe/g, "o")
    .replace(/ue/g, "u");
}

function getMaxEditDistance(len) {
  if (len <= 2) {
    return 0;
  }
  if (len <= 4) {
    return 1;
  }
  if (len <= 10) {
    return 2;
  }
  return 3;
}

/**
 * Optimal String Alignment (Damerau-Levenshtein) distance with early cutoff.
 * Counts adjacent character transpositions as a single edit (e.g. ladne -> laden = 1).
 */
export function damerauLevenshtein(a, b, maxDist = 2) {
  const s = String(a || "");
  const t = String(b || "");
  const n = s.length;
  const m = t.length;

  if (s === t) {
    return 0;
  }
  if (Math.abs(n - m) > maxDist) {
    return maxDist + 1;
  }
  if (n === 0) {
    return m <= maxDist ? m : maxDist + 1;
  }
  if (m === 0) {
    return n <= maxDist ? n : maxDist + 1;
  }

  let prevPrev = new Array(m + 1);
  let prev = new Array(m + 1);
  let curr = new Array(m + 1);

  for (let j = 0; j <= m; j += 1) {
    prev[j] = j;
  }

  for (let i = 1; i <= n; i += 1) {
    curr[0] = i;
    let rowMin = curr[0];
    const sChar = s[i - 1];

    for (let j = 1; j <= m; j += 1) {
      const tChar = t[j - 1];
      const cost = sChar === tChar ? 0 : 1;
      let val = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      );

      if (
        i > 1 &&
        j > 1 &&
        sChar === t[j - 2] &&
        s[i - 2] === tChar
      ) {
        val = Math.min(val, prevPrev[j - 2] + cost);
      }

      curr[j] = val;
      if (val < rowMin) {
        rowMin = val;
      }
    }

    if (rowMin > maxDist) {
      return maxDist + 1;
    }

    const tmp = prevPrev;
    prevPrev = prev;
    prev = curr;
    curr = tmp;
  }

  return prev[m] <= maxDist ? prev[m] : maxDist + 1;
}

function makeEntry(raw) {
  const norm = normalizeSearchText(raw);
  if (!norm) {
    return null;
  }
  return {
    norm,
    compact: compactSearchText(norm),
    tokens: norm.split(" ").filter(Boolean)
  };
}

function stripParens(text) {
  return String(text || "").replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
}

function getWordSearchIndex(word) {
  if (!word || typeof word !== "object") {
    return null;
  }
  const cached = wordIndexCache.get(word);
  if (cached) {
    return cached;
  }

  const primarySeen = new Set();
  const primaries = [];
  const addPrimary = (raw) => {
    const entry = makeEntry(raw);
    if (!entry || primarySeen.has(entry.norm)) {
      return;
    }
    primarySeen.add(entry.norm);
    primaries.push(entry);
  };

  if (word.category === "noun") {
    const singulars = toArray(word.singular);
    const plurals = toArray(word.plural);
    for (const s of singulars) {
      addPrimary(s);
      if (VALID_ARTICLES.has(word.article)) {
        addPrimary(`${word.article} ${s}`);
      }
    }
    for (const p of plurals) {
      addPrimary(p);
    }
  } else {
    const deForms = [stripSeparablePipe(word.de), word.de, ...toArray(word.alt)];
    for (const form of deForms) {
      addPrimary(form);
    }
  }

  if (word.tr) {
    addPrimary(word.tr);
    addPrimary(stripParens(word.tr));
    for (const seg of String(word.tr).split(/[\/,]/)) {
      addPrimary(seg);
      addPrimary(stripParens(seg));
    }
  }

  const secondaryNorm = normalizeSearchText(
    [word.note, word.hint].filter(Boolean).join(" ")
  );
  const exampleNorm = normalizeSearchText(
    [word.example?.de, word.example?.tr].filter(Boolean).join(" ")
  );

  const index = {
    primaries,
    secondaryNorm,
    secondaryCompact: compactSearchText(secondaryNorm),
    exampleNorm,
    exampleCompact: compactSearchText(exampleNorm)
  };
  wordIndexCache.set(word, index);
  return index;
}

function buildQueryVariants(rawQuery) {
  const baseNorm = normalizeSearchText(rawQuery);
  if (!baseNorm) {
    return [];
  }
  const variants = [
    {
      norm: baseNorm,
      compact: compactSearchText(baseNorm),
      tokens: baseNorm.split(" ").filter(Boolean),
      penalty: 0
    }
  ];
  const foldedNorm = foldGermanDigraphs(baseNorm);
  if (foldedNorm !== baseNorm) {
    variants.push({
      norm: foldedNorm,
      compact: compactSearchText(foldedNorm),
      tokens: foldedNorm.split(" ").filter(Boolean),
      penalty: 2
    });
  }
  return variants;
}

function scorePrimaryEntry(entry, q) {
  const qNorm = q.norm;
  const qCompact = q.compact;
  if (!qCompact) {
    return 0;
  }

  if (entry.norm === qNorm) {
    return 1010;
  }
  if (entry.compact === qCompact) {
    return 1000;
  }

  if (entry.norm.startsWith(qNorm)) {
    return 910 - Math.min(40, entry.norm.length - qNorm.length);
  }
  if (entry.compact.startsWith(qCompact)) {
    return 900 - Math.min(40, entry.compact.length - qCompact.length);
  }

  let best = 0;

  if (q.tokens.length === 1) {
    if (entry.tokens.includes(qNorm)) {
      best = Math.max(best, 820 - Math.min(20, entry.tokens.length - 1));
    } else {
      for (const token of entry.tokens) {
        if (token.startsWith(qNorm)) {
          best = Math.max(best, 760 - Math.min(20, token.length - qNorm.length));
        }
      }
    }
  }

  if (entry.compact.includes(qCompact)) {
    best = Math.max(best, 700 - Math.min(40, entry.compact.length - qCompact.length));
  }

  if (q.tokens.length >= 2 && entry.tokens.length >= q.tokens.length) {
    let totalDist = 0;
    let allMatched = true;
    for (const qt of q.tokens) {
      let tokenBestDist = Infinity;
      for (const et of entry.tokens) {
        if (et === qt || et.startsWith(qt)) {
          tokenBestDist = 0;
          break;
        }
        if (qt.length >= 3 && Math.abs(et.length - qt.length) <= 1) {
          const d = damerauLevenshtein(qt, et, 1);
          if (d < tokenBestDist) {
            tokenBestDist = d;
          }
        }
      }
      if (tokenBestDist > 1) {
        allMatched = false;
        break;
      }
      totalDist += tokenBestDist;
    }
    if (allMatched) {
      best = Math.max(best, 620 - totalDist * 40);
    }
  }

  const maxDist = getMaxEditDistance(qCompact.length);
  if (maxDist > 0) {
    if (Math.abs(entry.compact.length - qCompact.length) <= maxDist) {
      const dist = damerauLevenshtein(qCompact, entry.compact, maxDist);
      if (dist <= maxDist) {
        best = Math.max(
          best,
          640 - dist * 55 - Math.min(20, Math.abs(entry.compact.length - qCompact.length))
        );
      }
    }

    if (q.tokens.length === 1) {
      for (const token of entry.tokens) {
        if (Math.abs(token.length - qCompact.length) <= maxDist) {
          const dist = damerauLevenshtein(qCompact, token, maxDist);
          if (dist <= maxDist) {
            best = Math.max(
              best,
              600 - dist * 55 - Math.min(15, Math.abs(token.length - qCompact.length))
            );
          }
        }
      }
    }

    if (qCompact.length >= 4 && entry.compact.length > qCompact.length) {
      const prefixMax = qCompact.length >= 6 ? 2 : 1;
      const sliceA = entry.compact.slice(0, qCompact.length);
      const sliceB = entry.compact.slice(0, qCompact.length + 1);
      const distA = damerauLevenshtein(qCompact, sliceA, prefixMax);
      const distB =
        sliceB.length > sliceA.length
          ? damerauLevenshtein(qCompact, sliceB, prefixMax)
          : prefixMax + 1;
      const prefixDist = Math.min(distA, distB);
      if (prefixDist <= prefixMax) {
        best = Math.max(best, 540 - prefixDist * 55);
      }
    }
  }

  return best;
}

export function scoreDictionaryWord(word, rawQuery) {
  const variants = buildQueryVariants(rawQuery);
  if (variants.length === 0) {
    return 1;
  }
  const index = getWordSearchIndex(word);
  if (!index) {
    return 0;
  }

  let bestScore = 0;
  for (const q of variants) {
    for (const entry of index.primaries) {
      const s = scorePrimaryEntry(entry, q);
      if (s > 0) {
        bestScore = Math.max(bestScore, s - q.penalty);
      }
    }

    if (bestScore < 300 && index.secondaryNorm) {
      if (
        index.secondaryNorm.includes(q.norm) ||
        index.secondaryCompact.includes(q.compact)
      ) {
        bestScore = Math.max(bestScore, 300 - q.penalty);
      }
    }

    if (bestScore < 150 && index.exampleNorm) {
      if (
        index.exampleNorm.includes(q.norm) ||
        index.exampleCompact.includes(q.compact)
      ) {
        bestScore = Math.max(bestScore, 150 - q.penalty);
      }
    }
  }

  return bestScore;
}

export function rankDictionaryWords(words, rawQuery) {
  if (!Array.isArray(words) || words.length === 0) {
    return [];
  }
  if (!rawQuery || !normalizeSearchText(rawQuery)) {
    return words;
  }

  const scored = [];
  for (let i = 0; i < words.length; i += 1) {
    const word = words[i];
    const score = scoreDictionaryWord(word, rawQuery);
    if (score > 0) {
      scored.push({ word, score, idx: i });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }
    return a.idx - b.idx;
  });

  return scored.map((item) => item.word);
}
