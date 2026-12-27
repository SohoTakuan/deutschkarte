export const PRONOUN_SLOTS = [
  { key: "ich", label: "ich", tr: "Ben", regularEnd: "-e" },
  { key: "du", label: "du", tr: "Sen", regularEnd: "-st" },
  { key: "er", label: "er / sie / es", tr: "O", regularEnd: "-t" },
  { key: "wir", label: "wir", tr: "Biz", regularEnd: "-en" },
  { key: "ihr", label: "ihr", tr: "Siz (samimi)", regularEnd: "-t" },
  { key: "sie", label: "sie / Sie", tr: "Onlar / Siz (resmi)", regularEnd: "-en" }
];

export const VERB_GROUPS = [
  { id: "all", label: "Tümü" },
  { id: "regular", label: "Düzenli" },
  { id: "td", label: "-t / -d (-e- kuralı)" },
  { id: "irregular", label: "Düzensiz" }
];

export const GRAMMAR_NOTE_CATEGORIES = [
  { id: "all", label: "Tümü" },
  { id: "starred", label: "Yıldızlı Notlar" },
  { id: "regular", label: "Düzenli & Çekim Kuralları" },
  { id: "irregular", label: "Düzensiz Fiiller" },
  { id: "tenses", label: "Zamanlar" },
  { id: "cases", label: "İsmin Halleri (Kasus)" },
  { id: "general", label: "Genel Kurallar" }
];

export const CONJUGATION_VERBS = [
  {
    id: "v_machen",
    infinitive: "machen",
    tr: "yapmak",
    lesson: "Ders 2",
    level: "A1",
    group: "regular",
    stem: "mach-",
    forms: {
      ich: "mache",
      du: "machst",
      er: "macht",
      wir: "machen",
      ihr: "macht",
      sie: "machen"
    },
    principalParts: "macht · machte · hat gemacht",
    ruleTip: "Düzenli fiil: köke (mach-) sırasıyla -e, -st, -t, -en, -t, -en ekleri gelir.",
    example: {
      de: "Ich mache einen Sprachkurs.",
      tr: "Dil kursuna gidiyorum."
    }
  },
  {
    id: "v_lernen",
    infinitive: "lernen",
    tr: "öğrenmek",
    lesson: "Ders 2",
    level: "A1",
    group: "regular",
    stem: "lern-",
    forms: {
      ich: "lerne",
      du: "lernst",
      er: "lernt",
      wir: "lernen",
      ihr: "lernt",
      sie: "lernen"
    },
    principalParts: "lernt · lernte · hat gelernt",
    ruleTip: "Düzenli fiil: kök lern- değişmeden standart ekleri alır.",
    example: {
      de: "Wir lernen zusammen Deutsch.",
      tr: "Birlikte Almanca öğreniyoruz."
    }
  },
  {
    id: "v_wohnen",
    infinitive: "wohnen",
    tr: "oturmak / yaşamak",
    lesson: "Ders 2",
    level: "A1",
    group: "regular",
    stem: "wohn-",
    forms: {
      ich: "wohne",
      du: "wohnst",
      er: "wohnt",
      wir: "wohnen",
      ihr: "wohnt",
      sie: "wohnen"
    },
    principalParts: "wohnt · wohnte · hat gewohnt",
    ruleTip: "Düzenli fiil: kök wohn- doğrudan standart çekim eklerini alır.",
    example: {
      de: "Ich wohne in Sevilla.",
      tr: "Sevilla'da oturuyorum."
    }
  },
  {
    id: "v_kommen",
    infinitive: "kommen",
    tr: "gelmek",
    lesson: "Ders 2",
    level: "A1",
    group: "regular",
    stem: "komm-",
    forms: {
      ich: "komme",
      du: "kommst",
      er: "kommt",
      wir: "kommen",
      ihr: "kommt",
      sie: "kommen"
    },
    principalParts: "kommt · kam · ist gekommen",
    ruleTip: "Dikkat: Şimdiki zamanda kökteki çift m korunur — er/sie/es kommt (komt değil).",
    example: {
      de: "Ich komme aus Spanien.",
      tr: "İspanya'dan geliyorum."
    }
  },
  {
    id: "v_arbeiten",
    infinitive: "arbeiten",
    tr: "çalışmak",
    lesson: "Ders 2",
    level: "A1",
    group: "td",
    stem: "arbeit-",
    forms: {
      ich: "arbeite",
      du: "arbeitest",
      er: "arbeitet",
      wir: "arbeiten",
      ihr: "arbeitet",
      sie: "arbeiten"
    },
    principalParts: "arbeitet · arbeitete · hat gearbeitet",
    ruleTip: "Kök -t ile bittiği için du (-est), er/sie/es (-et) ve ihr (-et) çekimlerinde araya -e- girer.",
    example: {
      de: "Du arbeitest heute sehr viel.",
      tr: "Bugün çok çalışıyorsun."
    }
  },
  {
    id: "v_antworten",
    infinitive: "antworten",
    tr: "cevap vermek",
    lesson: "Ders 2",
    level: "A1",
    group: "td",
    stem: "antwort-",
    forms: {
      ich: "antworte",
      du: "antwortest",
      er: "antwortet",
      wir: "antworten",
      ihr: "antwortet",
      sie: "antworten"
    },
    principalParts: "antwortet · antwortete · hat geantwortet",
    ruleTip: "Kök -t ile bittiği için du antwortest, er/sie/es antwortet ve ihr antwortet biçiminde -e- alır.",
    example: {
      de: "Er antwortet sofort auf die E-Mail.",
      tr: "E-postaya hemen cevap veriyor."
    }
  },
  {
    id: "v_finden",
    infinitive: "finden",
    tr: "bulmak",
    lesson: "Ders 2",
    level: "A1",
    group: "td",
    stem: "find-",
    forms: {
      ich: "finde",
      du: "findest",
      er: "findet",
      wir: "finden",
      ihr: "findet",
      sie: "finden"
    },
    principalParts: "findet · fand · hat gefunden",
    ruleTip: "Kök -d ile bittiği için du findest, er/sie/es findet ve ihr findet çekimlerinde araya -e- girer.",
    example: {
      de: "Findest du deinen Pass?",
      tr: "Pasaportunu bulabiliyor musun?"
    }
  },
  {
    id: "v_warten",
    infinitive: "warten",
    tr: "beklemek",
    lesson: "Ders 2",
    level: "A1",
    group: "td",
    stem: "wart-",
    forms: {
      ich: "warte",
      du: "wartest",
      er: "wartet",
      wir: "warten",
      ihr: "wartet",
      sie: "warten"
    },
    principalParts: "wartet · wartete · hat gewartet",
    ruleTip: "Kök -t ile bittiği için du wartest, er/sie/es wartet ve ihr wartet çekimlerinde araya -e- girer.",
    example: {
      de: "Ihr wartet vor dem Café.",
      tr: "Kafenin önünde bekliyorsunuz."
    }
  },
  {
    id: "v_heissen",
    infinitive: "heißen",
    tr: "adı ... olmak",
    lesson: "Ders 2",
    level: "A1",
    group: "irregular",
    stem: "heiß-",
    forms: {
      ich: "heiße",
      du: "heißt",
      er: "heißt",
      wir: "heißen",
      ihr: "heißt",
      sie: "heißen"
    },
    principalParts: "heißt · hieß · hat geheißen",
    ruleTip: "Kök -ß ile bittiği için du çekiminde ekstra -s düşer: du heißt (heißst değil).",
    example: {
      de: "Wie heißt du?",
      tr: "Adın ne?"
    }
  },
  {
    id: "v_sein",
    infinitive: "sein",
    tr: "olmak",
    lesson: "Ders 2",
    level: "A1",
    group: "irregular",
    stem: "—",
    forms: {
      ich: "bin",
      du: "bist",
      er: "ist",
      wir: "sind",
      ihr: "seid",
      sie: "sind"
    },
    principalParts: "ist · war · ist gewesen",
    ruleTip: "Tamamen düzensiz çekimlenir; kalıp olarak ezberlenir: ich bin, du bist, er/sie/es ist, wir sind, ihr seid, sie/Sie sind.",
    example: {
      de: "Wer bist du?",
      tr: "Sen kimsin?"
    }
  },
  {
    id: "v_haben",
    infinitive: "haben",
    tr: "sahip olmak",
    lesson: "Ders 2",
    level: "A1",
    group: "irregular",
    stem: "hab-",
    forms: {
      ich: "habe",
      du: "hast",
      er: "hat",
      wir: "haben",
      ihr: "habt",
      sie: "haben"
    },
    principalParts: "hat · hatte · hat gehabt",
    ruleTip: "Dikkat: du hast ve er/sie/es hat biçiminde b düşer; ancak ihr habt çekiminde b korunur (hast değil!).",
    example: {
      de: "Ich habe keine Ahnung.",
      tr: "Hiçbir fikrim yok."
    }
  },
  {
    id: "v_sprechen",
    infinitive: "sprechen",
    tr: "konuşmak",
    lesson: "Ders 2",
    level: "A1",
    group: "irregular",
    stem: "sprech- / sprich-",
    forms: {
      ich: "spreche",
      du: "sprichst",
      er: "spricht",
      wir: "sprechen",
      ihr: "sprecht",
      sie: "sprechen"
    },
    principalParts: "spricht · sprach · hat gesprochen",
    ruleTip: "Ünlü değişimi (e -> i) yalnızca du (sprichst) ve er/sie/es (spricht) çekimlerinde olur; ihr sprecht sabit kalır.",
    example: {
      de: "Sie sprechen gut Deutsch.",
      tr: "Almancayı iyi konuşuyorsunuz."
    }
  },
  {
    id: "v_helfen",
    infinitive: "helfen",
    tr: "yardım etmek",
    lesson: "Ders 2",
    level: "A1",
    group: "irregular",
    stem: "helf- / hilf-",
    forms: {
      ich: "helfe",
      du: "hilfst",
      er: "hilft",
      wir: "helfen",
      ihr: "helft",
      sie: "helfen"
    },
    principalParts: "hilft · half · hat geholfen",
    ruleTip: "Ünlü değişimi (e -> i) yalnızca du (hilfst) ve er/sie/es (hilft) çekimlerinde görülür; ihr helft değişmez.",
    example: {
      de: "Der Polizist hilft den Touristen.",
      tr: "Polis turistlere yardım ediyor."
    }
  },
  {
    id: "v_essen",
    infinitive: "essen",
    tr: "yemek yemek",
    lesson: "Ders 4",
    level: "A1",
    group: "irregular",
    stem: "ess- / iss-",
    forms: {
      ich: "esse",
      du: "isst",
      er: "isst",
      wir: "essen",
      ihr: "esst",
      sie: "essen"
    },
    principalParts: "isst · aß · hat gegessen",
    ruleTip:
      "Ünlü değişimi (e -> i) yalnızca du (isst) ve er/sie/es (isst) çekimlerinde olur; kök -ss ile bittiği için du çekiminde ek -s gelmez, ihr esst düzenli kalır.",
    example: {
      de: "Ich esse gern Pizza mit Salami.",
      tr: "Severek salamlı pizza yerim."
    }
  },
  {
    id: "v_nehmen",
    infinitive: "nehmen",
    tr: "almak",
    lesson: "Ders 4",
    level: "A1",
    group: "irregular",
    stem: "nehm- / nimm-",
    forms: {
      ich: "nehme",
      du: "nimmst",
      er: "nimmt",
      wir: "nehmen",
      ihr: "nehmt",
      sie: "nehmen"
    },
    principalParts: "nimmt · nahm · hat genommen",
    ruleTip:
      "Ünlü değişimi (e -> i) ile birlikte sonraki ünsüz de değişir (hm -> mm), ancak bu değişim yalnızca du (nimmst) ve er/sie/es (nimmt) içindir; ich nehme, ihr nehmt ve wir/sie/Sie nehmen düzenli kalır.",
    example: {
      de: "Ich nehme eine Pizza mit Thunfisch. Und was nimmst du?",
      tr: "Ton balıklı bir pizza alıyorum. Ya sen ne alıyorsun?"
    }
  },
  {
    id: "v_moechten",
    infinitive: "möchten",
    tr: "istemek (kibar)",
    lesson: "Ders 4",
    level: "A1",
    group: "irregular",
    stem: "möcht-",
    forms: {
      ich: "möchte",
      du: "möchtest",
      er: "möchte",
      wir: "möchten",
      ihr: "möchtet",
      sie: "möchten"
    },
    principalParts: "möchte · wollte · hat gewollt",
    ruleTip:
      "mögen fiilinin kibar istek biçimidir (Konjunktiv II). ich möchte ve er/sie/es möchte aynıdır (sonuna -t almaz).",
    example: {
      de: "Ich möchte bitte einen Kaffee.",
      tr: "Lütfen bir kahve istiyorum."
    }
  },
  {
    id: "v_moegen",
    infinitive: "mögen",
    tr: "sevmek / hoşlanmak",
    lesson: "Ders 4",
    level: "A1",
    group: "irregular",
    stem: "mög- / mag-",
    forms: {
      ich: "mag",
      du: "magst",
      er: "mag",
      wir: "mögen",
      ihr: "mögt",
      sie: "mögen"
    },
    principalParts: "mag · mochte · hat gemocht",
    ruleTip:
      "Modal fiiller grubundadır ancak ikinci bir mastar fiil yerine doğrudan Akkusativ (-i Hâli) nesne alır (ich mag keinen Kohlrabi). Tekilde ünlü değişir (ö → a: ich mag, du magst, er/sie/es mag), çoğulda mög- korunur (wir mögen, ihr mögt).",
    example: {
      de: "Ich mag Pizza mit Käse und Tomaten.",
      tr: "Peynirli ve domatesli pizzayı severim."
    }
  },
  {
    id: "v_koennen",
    infinitive: "können",
    tr: "yapabilmek / -ebilmek",
    lesson: "Ders 9",
    level: "A1",
    group: "irregular",
    stem: "könn- / kann-",
    forms: {
      ich: "kann",
      du: "kannst",
      er: "kann",
      wir: "können",
      ihr: "könnt",
      sie: "können"
    },
    principalParts: "kann · konnte · hat gekonnt",
    ruleTip:
      "Modal fiildir: tekilde ünlü değişir (ö → a: ich kann, du kannst, er/sie/es kann) ve 1. ile 3. tekil şahıs eksiz olarak aynıdır; çoğulda ö korunur (wir können, ihr könnt, sie/Sie können).",
    example: {
      de: "Kannst du am Montag? – Nein, am Montag kann ich nicht.",
      tr: "Pazartesi günü müsait misin? – Hayır, pazartesi yapamıyorum."
    }
  },
  {
    id: "v_muessen",
    infinitive: "müssen",
    tr: "zorunda olmak / -meli, -malı",
    lesson: "Ders 10",
    level: "A1",
    group: "irregular",
    stem: "müss- / muss-",
    forms: {
      ich: "muss",
      du: "musst",
      er: "muss",
      wir: "müssen",
      ihr: "müsst",
      sie: "müssen"
    },
    principalParts: "muss · musste · hat gemusst",
    ruleTip:
      "Modal fiildir: tekilde ünlü değişir (ü → u: ich muss, du musst, er/sie/es muss) ve 1. ile 3. tekil şahıs eksiz aynıdır; kök -ss ile bittiği için du çekiminde ek -s gelmez. Çoğulda ü korunur (wir/sie/Sie müssen, ihr müsst).",
    example: {
      de: "Ich muss morgen arbeiten. Morgen muss ich früh aufstehen.",
      tr: "Yarın çalışmak zorundayım. Yarın erken kalkmam gerekiyor."
    }
  },
  {
    id: "v_wollen",
    infinitive: "wollen",
    tr: "istemek (kesin niyet)",
    lesson: "Ders 10",
    level: "A1",
    group: "irregular",
    stem: "woll- / will-",
    forms: {
      ich: "will",
      du: "willst",
      er: "will",
      wir: "wollen",
      ihr: "wollt",
      sie: "wollen"
    },
    principalParts: "will · wollte · hat gewollt",
    ruleTip:
      "Modal fiildir: tekilde ünlü değişir (o → i: ich will, du willst, er/sie/es/man will) ve 1. ile 3. tekil şahıs eksiz olarak aynıdır; çoğulda o korunur (wir/sie/Sie wollen, ihr wollt).",
    example: {
      de: "Willst du studieren? – Nein, ich will nicht studieren!",
      tr: "Üniversite okumak istiyor musun? – Hayır, üniversite okumak istemiyorum!"
    }
  },
  {
    id: "v_wissen",
    infinitive: "wissen",
    tr: "bilmek",
    lesson: "Ders 4",
    level: "A1",
    group: "irregular",
    stem: "wiss- / weiß-",
    forms: {
      ich: "weiß",
      du: "weißt",
      er: "weiß",
      wir: "wissen",
      ihr: "wisst",
      sie: "wissen"
    },
    principalParts: "weiß · wusste · hat gewusst",
    ruleTip:
      "Tekilde kök weiß- (ß) olur ve ich weiß ile er/sie/es weiß aynıdır; çoğulda ss yazılır (wir wissen, ihr wisst).",
    example: {
      de: "Ich weiß die Antwort leider nicht.",
      tr: "Cevabı maalesef bilmiyorum."
    }
  },
  {
    id: "v_tun",
    infinitive: "tun",
    tr: "yapmak / etmek",
    lesson: "Ders 4",
    level: "A1",
    group: "irregular",
    stem: "tu-",
    forms: {
      ich: "tue",
      du: "tust",
      er: "tut",
      wir: "tun",
      ihr: "tut",
      sie: "tun"
    },
    principalParts: "tut · tat · hat getan",
    ruleTip:
      "Yalnızca ich tue biçiminde -e bulunur; diğer tüm çekimler kısadır: du tust, er/sie/es tut, wir/sie/Sie tun (tuen değil!).",
    example: {
      de: "Was tust du am Wochenende?",
      tr: "Hafta sonu ne yapıyorsun?"
    }
  },
  {
    id: "v_lesen",
    infinitive: "lesen",
    tr: "okumak",
    lesson: "Ders 6",
    level: "A1",
    group: "irregular",
    stem: "les- / lies-",
    forms: {
      ich: "lese",
      du: "liest",
      er: "liest",
      wir: "lesen",
      ihr: "lest",
      sie: "lesen"
    },
    principalParts: "liest · las · hat gelesen",
    ruleTip:
      "Ünlü değişimi (e -> ie) yalnızca du (liest) ve er/sie/es (liest) çekimlerinde olur; kök -s ile bittiği için du çekiminde ek -s gelmez, ihr lest düzenli kalır.",
    example: {
      de: "Liest du gern? – Ja, ich lese gern.",
      tr: "Okumayı sever misin? – Evet, severek okurum."
    }
  },
  {
    id: "v_fahren",
    infinitive: "fahren",
    tr: "gitmek (araçla) / sürmek",
    lesson: "Ders 8",
    level: "A1",
    group: "irregular",
    stem: "fahr- / fähr-",
    forms: {
      ich: "fahre",
      du: "fährst",
      er: "fährt",
      wir: "fahren",
      ihr: "fahrt",
      sie: "fahren"
    },
    principalParts: "fährt · fuhr · ist gefahren",
    ruleTip:
      "Ünlü değişimi (a → ä) yalnızca du (fährst) ve er/sie/es (fährt) çekimlerinde olur; ich fahre, ihr fahrt ve wir/sie/Sie fahren düzenli kalır.",
    example: {
      de: "Ich fahre nach Berlin. Und wohin fährst du, Lisa?",
      tr: "Berlin'e gidiyorum. Peki sen nereye gidiyorsun, Lisa?"
    }
  },
  {
    id: "v_schlafen",
    infinitive: "schlafen",
    tr: "uyumak",
    lesson: "Ders 8",
    level: "A1",
    group: "irregular",
    stem: "schlaf- / schläf-",
    forms: {
      ich: "schlafe",
      du: "schläfst",
      er: "schläft",
      wir: "schlafen",
      ihr: "schlaft",
      sie: "schlafen"
    },
    principalParts: "schläft · schlief · hat geschlafen",
    ruleTip:
      "Ünlü değişimi (a → ä) yalnızca du (schläfst) ve er/sie/es (schläft) çekimlerinde olur; ihr schlaft düzenli kalır.",
    example: {
      de: "Am Wochenende schläft er immer lange.",
      tr: "Hafta sonu her zaman uzun uyur."
    }
  },
  {
    id: "v_waschen",
    infinitive: "waschen",
    tr: "yıkamak",
    lesson: "Ders 8",
    level: "A1",
    group: "irregular",
    stem: "wasch- / wäsch-",
    forms: {
      ich: "wasche",
      du: "wäschst",
      er: "wäscht",
      wir: "waschen",
      ihr: "wascht",
      sie: "waschen"
    },
    principalParts: "wäscht · wusch · hat gewaschen",
    ruleTip:
      "Ünlü değişimi (a → ä) yalnızca du (wäschst) ve er/sie/es (wäscht) çekimlerinde olur; ihr wascht düzenli kalır.",
    example: {
      de: "Sie wäscht am Samstag ihre Wäsche.",
      tr: "Cumartesi günü çamaşırlarını yıkıyor."
    }
  }
];

export const GRAMMAR_NOTES = [
  {
    id: "note_regular",
    category: "regular",
    lesson: "Ders 2",
    level: "A1",
    badge: "Temel Kural",
    title: "Düzenli Fiil Çekim Ekleri (Präsens)",
    summary:
      "Fiillerin temel biçimine mastar (Infinitiv) denir ve fiil kökü + -en ekinden oluşur (ör. mach-en, lern-en, wohn-en, komm-en). Çekimde mastardaki -en atılır, yerine şahıs zamirine göre ek gelir.",
    table: {
      headers: ["Zamir", "Ek", "Örnek (machen)", "Türkçe"],
      rows: [
        ["ich", "-e", "ich mach[[e]]", "yapıyorum"],
        ["du", "-st", "du mach[[st]]", "yapıyorsun"],
        ["er / sie / es", "-t", "er mach[[t]]", "o yapıyor"],
        ["wir", "-en", "wir mach[[en]]", "yapıyoruz"],
        ["ihr", "-t", "ihr mach[[t]]", "yapıyorsunuz (samimi)"],
        ["sie / Sie", "-en", "sie / Sie mach[[en]]", "onlar yapıyor / siz yapıyorsunuz (resmi)"]
      ]
    },
    tip: "Dikkat: kommen fiilinde er/sie/es çekiminde kökteki çift m korunur: kommt (komt değil).",
    example: {
      de: "Ich mache einen Sprachkurs.",
      tr: "Dil kursuna gidiyorum."
    }
  },
  {
    id: "note_td_rule",
    category: "regular",
    lesson: "Ders 2",
    level: "A1",
    badge: "-e- Kaynaştırma",
    title: "-t veya -d ile Biten Kökler: arbeiten, antworten, finden, warten",
    summary:
      "Fiil kökü -t veya -d ile bittiğinde (ör. arbeit-, antwort-, find-, wart-), du, er/sie/es ve ihr çekimlerinde telaffuzu kolaylaştırmak için ekten önce araya bir -e- harfi girer (-est, -et, -et).",
    table: {
      headers: ["Zamir", "arbeiten", "antworten", "finden", "warten"],
      rows: [
        ["ich (-e)", "arbeite", "antworte", "finde", "warte"],
        ["du (-est)", "arbeit[[e]]st", "antwort[[e]]st", "find[[e]]st", "wart[[e]]st"],
        ["er / sie / es (-et)", "arbeit[[e]]t", "antwort[[e]]t", "find[[e]]t", "wart[[e]]t"],
        ["wir (-en)", "arbeiten", "antworten", "finden", "warten"],
        ["ihr (-et)", "arbeit[[e]]t", "antwort[[e]]t", "find[[e]]t", "wart[[e]]t"],
        ["sie / Sie (-en)", "arbeiten", "antworten", "finden", "warten"]
      ]
    },
    tip: "Özet: du -est, er/sie/es -et ve ihr -et alır; ich, wir ve sie/Sie normal ekle kalır.",
    example: {
      de: "Du arbeitest heute und er wartet im Café.",
      tr: "Bugün çalışıyorsun ve o kafede bekliyor."
    }
  },
  {
    id: "note_separable_verbs_1",
    category: "regular",
    level: "A1",
    badge: "Ayrılabilir Fiil",
    title: "Ayrılabilen Fiiller (das trennbare Verb): Yapı ve Ön Ekler",
    summary:
      "Almancada basit bir fiilin önüne bir ön ek (Präfix) getirilerek yeni anlamlı fiiller oluşturulur (fern + sehen = fernsehen, ein + kaufen = einkaufen). Ayrılabilen fiillerde (das trennbare Verb) şimdiki zamanda esas fiil çekimlenerek cümlede 2. sırada yer alır, ayrılan ön ek ise daima cümlenin en sonuna gider.",
    table: {
      headers: ["Tür / Yapı", "Ön Ek / Fiil", "Örnek Cümle (2. Sıra → Son)", "Açıklama"],
      rows: [
        { section: "Cümle İçi Konum (Präsens)" },
        ["ein + kaufen", "[[ein]]kaufen", "Lisa [[kauft]] [[ein]].", "Çekimli fiil 2. sırada, ön ek sonda."],
        ["ein + kaufen", "[[ein]]kaufen", "Lisa [[kauft]] im Supermarkt [[ein]].", "Araya yer/zaman girse de ön ek en sonda."],
        ["ein + kaufen", "[[ein]]kaufen", "Lisa [[kauft]] immer im Supermarkt [[ein]].", "Cümle ne kadar uzarsa uzasın ön ek sonda kalır."],
        ["fern + sehen", "[[fern]]sehen", "Er [[sieht]] abends gern [[fern]].", "Kökte e → ie değişimi (sieht), ön ek sonda."],
        { section: "Ön Eke Göre Ayrılma Kuralı" },
        ["Her zaman ayrılır", "[[ab-]], [[an-]], [[auf-]], [[aus-]], [[ein-]], [[mit-]], [[nach-]], [[weg-]], [[zu-]]", "aufstehen · anrufen · [[ein]]kaufen", "Ön ek vurgulu okunur (EİNkaufen)."],
        ["Asla ayrılmaz", "[[be-]], [[ent-]], [[er-]], [[ver-]], [[zer-]]", "verstehen · bezahlen · [[ver]]kaufen", "Ön ek vurgusuzdur (verKAUfen)."],
        ["İki türlü de olabilir", "[[durch-]], [[über-]], [[um-]], [[unter-]]", "anlama ve vurguya göre değişir", "Vurguluysa ayrılır, vurgusuzsa ayrılmaz."]
      ]
    },
    tip: "Telaffuz ve çalışma ipucu: 1) Ayrılabilen fiillerde vurgu daima ÖN EKTE olur ('EİNkaufen' → ayrılır); ayrılamayan fiillerde ise vurgu kökte olur ('verKAUfen' → ayrılmaz, 'Er verkauft das Auto.'). 2) Yeni bir fiil öğrenirken ayrılabilir mi yoksa ayrılamaz mı olduğunu hemen belirleyin; ayrılabilen fiilleri not alırken ön ek ile kök arasına dik çizgi koyun (auf|räumen, ein|kaufen, an|rufen).",
    example: {
      de: "Lisa kauft immer im Supermarkt ein und steht morgens um sieben Uhr auf.",
      tr: "Lisa her zaman süpermarkette alışveriş yapar ve sabahları saat yedide kalkar."
    }
  },
  {
    id: "note_separable_verbs_2",
    category: "regular",
    lesson: "Ders 12",
    level: "A1",
    badge: "Ayrılabilir Fiil",
    title: "Ayrılabilen Fiiller (2): Tek Fiilli Cümle vs. Modal Fiil ile Kullanım",
    summary:
      "ab-, an-, auf-, aus-, ein-, mit-, nach-, weg-, zu- gibi ön eklere sahip ayrılabilen fiillerde (das trennbare Verb) cümlede başka fiil yoksa çekimli kök 2. sırada, ön ek en sonda yer alır. Modal fiille (können, müssen, wollen, möchten) kullanıldığında ise ayrılabilen fiil mastar hâlde cümle sonunda kalır ve ön ek ayrılmaz.",
    table: {
      headers: ["Cümle Türü", "2. Sıra (Çekimli Fiil)", "Cümle Sonu", "Örnek Cümle"],
      rows: [
        [
          "Tek fiilli cümle (ayrılır)",
          "Çekimli kök ([[wasche]])",
          "Ayrılan ön ek ([[ab]])",
          "Ich [[wasche]] lieber [[ab]]."
        ],
        [
          "Tek fiilli cümle (ayrılır)",
          "Çekimli kök ([[hänge]])",
          "Ayrılan ön ek ([[auf]])",
          "Ich [[hänge]] die Wäsche [[auf]]."
        ],
        [
          "Modal fiilli cümle (ayrılmaz)",
          "Modal fiil ([[möchte]])",
          "Bitişik mastar ([[abwaschen]])",
          "Ich [[möchte]] lieber [[abwaschen]]."
        ],
        [
          "Modal fiilli soru (ayrılmaz)",
          "Modal fiil ([[möchtest]])",
          "Bitişik mastar ([[aufhängen]])",
          "Nico, [[möchtest]] du die Wäsche [[aufhängen]]?"
        ]
      ]
    },
    tip: "Kısa kural ve terim: das trennbare Verb = cümlede ayrılıp en sona gidebilen ön ekli fiil (ab-, an-, auf-, aus-, ein-, mit-, nach-, weg-, zu-). Cümlede modal fiil varsa 2. sırayı modal fiil alır; ayrılabilen fiil ise mastar hâlde (bölünmeden, bitişik yazılmış olarak) cümle sonuna gider: 'Ich wasche ab.' ↔ 'Ich möchte abwaschen.'",
    example: {
      de: "Nico, möchtest du die Wäsche aufhängen? Oder möchtest du lieber abwaschen? – Ich wasche lieber ab.",
      tr: "Nico, çamaşırları asmak ister misin? Yoksa bulaşık yıkamayı mı tercih edersin? – Bulaşık yıkamayı tercih ederim."
    }
  },
  {
    id: "note_sein_haben",
    category: "irregular",
    lesson: "Ders 2",
    level: "A1",
    badge: "Düzensiz",
    title: "Temel Düzensiz Fiiller: sein ve haben",
    summary:
      "Almancada en sık kullanılan iki fiil sein (olmak) ve haben (sahip olmak) düzensiz çekimlenir; ikisini tablodan bütün halinde ezberlemek gerekir.",
    table: {
      headers: ["Zamir", "sein (olmak)", "haben (sahip olmak)"],
      rows: [
        ["ich", "[[bin]]", "habe"],
        ["du", "[[bist]]", "[[hast]]"],
        ["er / sie / es", "[[ist]]", "[[hat]]"],
        ["wir", "[[sind]]", "haben"],
        ["ihr", "[[seid]]", "habt"],
        ["sie / Sie", "[[sind]]", "haben"]
      ]
    },
    tip: "Dikkat: ihr için haben çekimi hast değil, habt olur (du hast, ihr habt).",
    example: {
      de: "Du bist Emma. Ich habe keine Ahnung.",
      tr: "Sen Emma'sın. Hiçbir fikrim yok."
    }
  },
  {
    id: "note_moechten_moegen",
    category: "irregular",
    lesson: "Ders 4",
    level: "A1",
    badge: "Düzensiz",
    title: "İstek ve Beğeni Fiilleri: möchten ve mögen",
    summary:
      "mögen modal fiiller (Modalverben) grubuna girer; ancak diğer modal fiillerden (können, müssen, wollen) farklı olarak mastar hâlindeki ikinci bir fiille değil, doğrudan Akkusativ (-i Hâli) nesneyle kullanılır. Tekilde ünlü değişir (ö → a: ich mag, du magst, er/sie/es mag), çoğulda ö korunur. möchten ise mögen fiilinin kibar istek biçimidir ('isterim'); her ikisinde de 1. (ich) ve 3. tekil şahıs (er/sie/es) ek almadan aynıdır.",
    table: {
      headers: ["Zamir", "möchten (istemek)", "mögen (sevmek / hoşlanmak)"],
      rows: [
        ["ich", "möchte", "[[mag]]"],
        ["du", "möchtest", "[[mag]]st"],
        ["er / sie / es", "[[möchte]]", "[[mag]]"],
        ["wir", "möchten", "mögen"],
        ["ihr", "möchtet", "mögt"],
        ["sie / Sie", "möchten", "mögen"]
      ]
    },
    tip: "İki kural: 1) können, müssen ve wollen gibi mögen fiilinde de tekilde ünlü değişir (ö → a) ve ich ile er/sie/es biçimleri aynıdır (mag / mag; möchte / möchte — -t gelmez). 2) mögen doğrudan Akkusativ (-i Hâli) nesne alır: 'Magst du Kohlrabi? – Nein, ich mag keinen Kohlrabi.'",
    example: {
      de: "Magst du Kohlrabi? – Nein, ich mag keinen Kohlrabi, aber ich möchte bitte einen Salat.",
      tr: "Alabaş sever misin? – Hayır, alabaş sevmem, ama lütfen bir salata istiyorum."
    }
  },
  {
    id: "note_modal_koennen",
    category: "irregular",
    lesson: "Ders 9",
    level: "A1",
    badge: "Modal Fiil",
    title: "Modal Fiil Çekimi: können (yapabilmek)",
    summary:
      "können, 'modal fiiller' (Modalverben) grubuna girer ve standart fiillerden farklı çekimlenir: tekil çekimlerde kök ünlüsü çoğula göre değişir (ö → a) ve 1. (ich) ile 3. tekil şahıs (er/sie/es) hiçbir ek almadan aynı biçimde kalır.",
    table: {
      headers: ["Zamir", "können (yapabilmek)", "Çekim Özelliği"],
      rows: [
        { section: "Tekil (Singular: ö → a)" },
        ["ich", "[[kann]]", "Eksiz (3. tekil ile aynı)"],
        ["du", "[[kann]]st", "Ünlü değişimi + -st"],
        ["er / sie / es", "[[kann]]", "Eksiz (1. tekil ile aynı)"],
        { section: "Çoğul ve Resmî (Plural / Höflich: ö korunur)" },
        ["wir", "können", "Mastar ile aynı (-en)"],
        ["ihr", "könnt", "Düzenli -t eki"],
        ["sie / Sie", "können", "Mastar ile aynı (-en)"]
      ]
    },
    tip: "Özet: Tekilde ich kann, du kannst, er/sie/es kann (1. ve 3. şahıs eksiz ve aynı); çoğulda kök ünlüsü ö olarak korunur (wir/sie/Sie können, ihr könnt).",
    example: {
      de: "Kannst du am Montag? – Nein, am Montag kann ich nicht.",
      tr: "Pazartesi günü müsait misin? – Hayır, pazartesi yapamıyorum."
    }
  },
  {
    id: "note_modal_muessen_sentence",
    category: "irregular",
    lesson: "Ders 10",
    level: "A1",
    badge: "Modal Fiiller",
    title: "Modal Fiiller (das Modalverb): müssen, können ve Cümle Dizilimi",
    summary:
      "können (olanak / yetenek) ve müssen (zorunluluk) modal fiilleri (das Modalverb) cümlede çoğunlukla ikinci bir fiille birlikte kullanılır. Şimdiki zamanda modal fiil çekimli olarak 2. sırada yer alır; ikinci fiil ise çekimlenmeden mastar (der Infinitiv) hâlinde cümlenin en sonuna gider.",
    table: {
      headers: ["Zamir / Yapı", "müssen (2. Sıra)", "Orta Alan", "2. Fiil (der Infinitiv — Sonda)"],
      rows: [
        { section: "müssen Çekimi (Tekil: ü → u) ve Cümle Dizilimi" },
        ["ich", "[[muss]]", "morgen", "[[arbeiten]]."],
        ["du", "[[musst]]", "morgen", "[[arbeiten]]."],
        ["er / sie / es", "[[muss]]", "morgen", "[[arbeiten]]."],
        ["wir", "müssen", "morgen", "[[arbeiten]]."],
        ["ihr", "müsst", "morgen", "[[arbeiten]]."],
        ["sie / Sie", "müssen", "morgen", "[[arbeiten]]."],
        { section: "Devrik Sıralama (Vurgu Başta) ve Anlam Farkı" },
        ["Zaman başta", "Morgen [[muss]] ich", "—", "[[arbeiten]]. (modal 2. sırada, mastar sonda)"],
        ["Yalın eylem", "Ich stehe", "—", "auf. (modal fiil yok)"],
        ["können (olanak / yetenek)", "Ich [[kann]]", "—", "[[aufstehen]]. (kalkabilecek durumdayım)"],
        ["müssen (zorunluluk)", "Ich [[muss]]", "—", "[[aufstehen]]. (kalkmak mecburiyetindeyim)"]
      ]
    },
    tip: "Dil bilgisi terimleri ve kural: 1) das Modalverb = ikinci bir fiile olanak (können) veya zorunluluk (müssen) anlamı katan, 2. sırada çekimlenen fiil; tekilde 1. (ich muss) ve 3. şahıs (er/sie/es muss) eksiz ve aynıdır. 2) der Infinitiv = fiilin sözlükteki çekimlenmemiş temel biçimi (genellikle -(e)n ile biter) ve daima cümle sonunda durur. 3) Öge sırası değişse bile ('Morgen muss ich arbeiten.') modal fiil 2. sıradan, mastar sondan ayrılmaz; ayrılabilen fiiller mastar hâlinde bitişik kalır (aufstehen).",
    example: {
      de: "Ich kann aufstehen, aber morgen muss ich früh arbeiten.",
      tr: "Kalkabilecek durumdayım, ama yarın erken çalışmak zorundayım."
    }
  },
  {
    id: "note_modal_wollen",
    category: "irregular",
    lesson: "Ders 10",
    level: "A1",
    badge: "Modal Fiil",
    title: "Modal Fiil Çekimi: wollen (istemek / niyet)",
    summary:
      "wollen, bir isteği veya kesin niyeti ifade eden modal fiildir (das Modalverb). Diğer modal fiillerin çoğunda olduğu gibi tekil çekimlerde kök ünlüsü değişir (o → i) ve 1. (ich) ile 3. tekil şahıs (er/sie/es/man) eksiz olarak aynıdır.",
    table: {
      headers: ["Zamir", "wollen (istemek)", "Çekim Özelliği"],
      rows: [
        { section: "Tekil (Singular: o → i)" },
        ["ich", "[[will]]", "Eksiz (3. tekil ile aynı)"],
        ["du", "[[will]]st", "Ünlü değişimi + -st"],
        ["er / sie / es / man", "[[will]]", "Eksiz (1. tekil ile aynı)"],
        { section: "Çoğul ve Resmî (Plural / Höflich: o korunur)" },
        ["wir", "wollen", "Mastar ile aynı (-en)"],
        ["ihr", "wollt", "Düzenli -t eki"],
        ["sie / Sie", "wollen", "Mastar ile aynı (-en)"]
      ]
    },
    tip: "Kullanım farkı: wollen kesin istek veya niyet bildirir ('Ich will Architekt werden.'); sipariş ve kibar ricalarda ise möchten tercih edilir ('Ich möchte einen Kaffee.'). Cümlede wollen 2. sırada çekimlenir, ikinci fiil mastar (der Infinitiv) hâlinde sona gider.",
    example: {
      de: "Willst du studieren? – Nein, ich will nicht studieren!",
      tr: "Üniversite okumak istiyor musun? – Hayır, üniversite okumak istemiyorum!"
    }
  },
  {
    id: "note_modal_meanings",
    category: "irregular",
    lesson: "Ders 10",
    level: "A1",
    badge: "Modal Anlam",
    title: "Modal Fiiller: Anlam Karşılaştırması (können, müssen, wollen, möchten)",
    summary:
      "Aynı temel eylem (ör. studieren) farklı modal fiillerle bambaşka bir anlam kazanır: können yetenek/olanak, müssen zorunluluk, wollen güçlü istek/niyet, möchten (mögen fiilinin özel biçimi) ise daha kibar bir dilek ifade eder.",
    table: {
      headers: ["Modal Fiil", "Anlam / Vurgu", "Tekil Özelliği (1. = 3. Şahıs)", "Örnek (Nico … studieren.)"],
      rows: [
        ["können", "Yetenek / olanak", "ö → a (ich/er [[kann]])", "Nico [[kann]] studieren. (olanağı ve yeteneği var)"],
        ["müssen", "Gereklilik / mecburiyet", "ü → u (ich/er [[muss]])", "Nico [[muss]] studieren. (zorunluluk / baskı var)"],
        ["wollen", "Güçlü istek / somut niyet", "o → i (ich/er [[will]])", "Nico [[will]] studieren. (kesin planı/isteği var)"],
        ["möchten (mögen)", "Kibar dilek / temenni", "Özel biçim (ich/er [[möchte]])", "Nico [[möchte]] studieren. (kibar dilek)"]
      ]
    },
    tip: "wollen vs. möchten farkı: İkisi de istenen bir şeyi anlatır, ancak 'Ich möchte …' kibar bir dilektir; 'Ich will …' daha güçlü, kararlı ve somuttur. möchten, mögen fiilinin özel biçimi olduğu için farklı çekimlenir (ich möchte, du möchtest, er/sie/es möchte, wir/sie/Sie möchten, ihr möchtet), fakat burada da 1. ve 3. tekil şahıs aynıdır.",
    example: {
      de: "Nico kann studieren, aber er will nicht — er möchte lieber arbeiten.",
      tr: "Nico üniversite okuyabilir ama istemiyor — daha çok çalışmayı arzu ediyor."
    }
  },
  {
    id: "note_wissen_tun",
    category: "irregular",
    lesson: "Ders 4",
    level: "A1",
    badge: "Düzensiz",
    title: "Özel Düzensiz Fiiller: wissen ve tun",
    summary:
      "wissen (bir bilgiyi/gerçeği bilmek) tekil çekimlerde kök değiştirir (ich/er weiß). tun (yapmak / etmek) fiilinde ise yalnızca ich tue biçiminde -e- kalır; diğer çekimler kısadır.",
    table: {
      headers: ["Zamir", "wissen (bilmek)", "tun (yapmak / etmek)"],
      rows: [
        ["ich", "[[weiß]]", "tue"],
        ["du", "[[weiß]]t", "tust"],
        ["er / sie / es", "[[weiß]]", "tut"],
        ["wir", "wissen", "[[tun]]"],
        ["ihr", "wisst", "tut"],
        ["sie / Sie", "wissen", "[[tun]]"]
      ]
    },
    tip: "Dikkat: wissen tekilde ß ile (weiß, weißt), çoğulda ss ile (wissen, wisst) yazılır; tun için wir/sie/Sie tun (tuen değil!).",
    example: {
      de: "Ich weiß es nicht. Was tust du heute?",
      tr: "Bilmiyorum. Bugün ne yapıyorsun?"
    }
  },
  {
    id: "note_vowel_change_e_i",
    category: "irregular",
    lesson: "Ders 4",
    level: "A1",
    badge: "Ünlü Değişimi",
    title: "Ünlü Değişimi (e → i): essen, nehmen ve sprechen",
    summary:
      "Bazı düzensiz fiillerde fiil kökündeki e ünlüsü yalnızca 2. (du) ve 3. tekil şahıslarda (er/sie/es) i'ye dönüşür; ich, wir, ihr ve sie/Sie çekimleri düzenli kalır. nehmen fiilinde ünlü değişimine ek olarak sonraki harf de değişir (hm → mm).",
    table: {
      headers: [
        "Zamir",
        "essen (yemek yemek)",
        "nehmen (almak)",
        "sprechen (konuşmak)"
      ],
      rows: [
        ["ich", "ich esse", "ich nehme", "ich spreche"],
        ["du", "du [[i]]sst", "du n[[imm]]st", "du spr[[i]]chst"],
        [
          "er / sie / es",
          "er/sie/es [[i]]sst",
          "er/sie/es n[[imm]]t",
          "er/sie/es spr[[i]]cht"
        ],
        ["wir", "wir essen", "wir nehmen", "wir sprechen"],
        ["ihr", "ihr esst", "ihr nehmt", "ihr sprecht"],
        ["sie / Sie", "sie / Sie essen", "sie / Sie nehmen", "sie / Sie sprechen"]
      ]
    },
    tip: "Dikkat: Ünlü değişimi (e → i) yalnızca du ve er/sie/es çekimlerinde olur; ihr çekiminde kök asla değişmez (ihr esst, ihr nehmt, ihr sprecht). Ayrıca essen kökünde -ss bulunduğu için du isst şeklinde ek -s gelmez.",
    example: {
      de: "Welche Sprachen sprichst du? – Ich spreche Deutsch und Englisch. Was isst du gern?",
      tr: "Hangi dilleri konuşuyorsun? – Almanca ve İngilizce konuşuyorum. Ne yemeyi seversin?"
    }
  },
  {
    id: "note_vowel_change_e_ie",
    category: "irregular",
    lesson: "Ders 6",
    level: "A1",
    badge: "Ünlü Değişimi",
    title: "Ünlü Değişimi (e → ie): lesen",
    summary:
      "Bazı güçlü fiillerde fiil kökündeki e harfi yalnızca 2. (du) ve 3. tekil şahıslarda (er/sie/es) uzun i sesi veren ie'ye dönüşür. ich, wir, ihr ve sie/Sie çekimleri düzenli kalır. lesen fiilinin kökü -s ile bittiği için du çekiminde fazladan -s eklenmez (du liest).",
    table: {
      headers: ["Zamir", "lesen (okumak)", "Değişim", "Türkçe"],
      rows: [
        ["ich", "ich lese", "Düzenli (-e)", "okuyorum"],
        ["du", "du l[[ie]]st", "e → ie (ek -s düşer)", "okuyorsun"],
        ["er / sie / es", "er/sie/es l[[ie]]st", "e → ie", "o okuyor"],
        ["wir", "wir lesen", "Düzenli (-en)", "okuyoruz"],
        ["ihr", "ihr lest", "Düzenli (-t)", "okuyorsunuz (samimi)"],
        ["sie / Sie", "sie / Sie lesen", "Düzenli (-en)", "onlar okuyor / siz okuyorsunuz (resmi)"]
      ]
    },
    tip: "Dikkat: ie birleşimi Almancada uzun 'i' gibi okunur (liest ≈ list). du ve er/sie/es biçimleri aynıdır (liest); ihr çekiminde ünlü değişmez (ihr lest).",
    example: {
      de: "Liest du gern? – Ja, ich lese abends gern ein Buch.",
      tr: "Okumayı sever misin? – Evet, akşamları severek kitap okurum."
    }
  },
  {
    id: "note_vowel_change_a_ae",
    category: "irregular",
    lesson: "Ders 8",
    level: "A1",
    badge: "Ünlü Değişimi",
    title: "Ünlü Değişimi (a → ä): fahren, schlafen, waschen ve an|fangen",
    summary:
      "Bazı düzensiz fiillerde fiil kökündeki a ünlüsü şimdiki zamanda (Präsens) yalnızca 2. (du) ve 3. tekil şahıslarda (er/sie/es) ä'ye dönüşür; ich, wir, ihr ve sie/Sie çekimleri düzenli kalır. an|fangen fiili hem a → ä değişimine uğrar hem de ayrılabilen bir fiildir (ön ek cümle sonuna gider).",
    table: {
      headers: ["Zamir", "fahren (gitmek)", "schlafen (uyumak)", "waschen (yıkamak)", "an|fangen (başlamak)"],
      rows: [
        ["ich", "fahre", "schlafe", "wasche", "fange [[an]]"],
        ["du", "f[[ä]]hrst", "schl[[ä]]fst", "w[[ä]]schst", "f[[ä]]ngst [[an]]"],
        ["er / sie / es", "f[[ä]]hrt", "schl[[ä]]ft", "w[[ä]]scht", "f[[ä]]ngt [[an]]"],
        ["wir", "fahren", "schlafen", "waschen", "fangen [[an]]"],
        ["ihr", "fahrt", "schlaft", "wascht", "fangt [[an]]"],
        ["sie / Sie", "fahren", "schlafen", "waschen", "fangen [[an]]"]
      ]
    },
    tip: "Dikkat: 1) Ünlü değişimi (a → ä) yalnızca du ve er/sie/es çekimlerinde olur; ihr çekiminde kök asla değişmez (ihr fahrt, ihr schlaft, ihr wascht, ihr fangt an). 2) an|fangen ayrılabilen fiildir: çekimli kök 2. sırada, 'an' ön eki cümlenin en sonunda durur ('Wann fängt der Film an? – Der Film fängt um 15:00 Uhr an. Die Kinderfilme fangen immer um 15:00 Uhr an.').",
    example: {
      de: "Ich fahre nach Berlin. Und wohin fährst du, Lisa? – Der Film fängt um 15:00 Uhr an.",
      tr: "Berlin'e gidiyorum. Peki sen nereye gidiyorsun, Lisa? – Film saat 15.00'te başlıyor."
    }
  },
  {
    id: "note_stem_change",
    category: "irregular",
    lesson: "Ders 2",
    level: "A1",
    badge: "Kök & Zaman",
    title: "Ünlü Değişimi (e → i) ve -ß Kuralı",
    summary:
      "Bazı güçlü fiillerde (sprechen, helfen) şimdiki zamanda yalnızca du ve er/sie/es çekimlerinde kökteki e harfi i olur. Kökü -ß ile biten heißen fiilinde ise du çekiminde ekstra -s yazılmaz.",
    table: {
      headers: ["Mastar", "du / er-sie-es", "ihr", "3 Temel Biçim (Präsens · Präteritum · Perfekt)"],
      rows: [
        ["sprechen", "spr[[i]]chst / spr[[i]]cht", "sprecht", "spricht · sprach · hat gesprochen"],
        ["helfen", "h[[i]]lfst / h[[i]]lft", "helft", "hilft · half · hat geholfen"],
        ["heißen", "hei[[ßt]] / heißt", "heißt", "heißt · hieß · hat geheißen"]
      ]
    },
    tip: "Dikkat: heißen fiilinin geçmiş zamanı (Präteritum) hieß olur; heißt ise isim değil şimdiki zaman çekimidir.",
    example: {
      de: "Wie heißt du? Sie sprechen gut Deutsch.",
      tr: "Adın ne? Almancayı iyi konuşuyorsunuz."
    }
  },
  {
    id: "note_praeteritum_sein",
    category: "tenses",
    level: "A1",
    badge: "Präteritum",
    title: "Geçmiş Zaman (Präteritum): sein",
    summary:
      "das Präsens (şimdiki zaman) şu anki durumları, das Präteritum (geçmiş zaman) ise geçmişteki olay ve durumları anlatır. Präteritum çoğunlukla yazı dilinde kullanılır; ancak sein ve haben konuşma dilinde de çok sık Präteritum ile kullanılır.",
    table: {
      headers: ["Zamir", "Präsens (Şimdiki)", "Präteritum (Geçmiş)"],
      rows: [
        ["ich", "bin", "[[war]]"],
        ["du", "bist", "warst"],
        ["er / sie / es", "ist", "[[war]]"],
        ["wir", "sind", "waren"],
        ["ihr", "seid", "wart"],
        ["sie / Sie", "sind", "waren"]
      ]
    },
    tip: "İpucu: Präteritum'da ich ve er/sie/es çekimleri eksiz ve aynıdır (ich war, er/sie/es war); diğerleri war- köküne standart -st, -en, -t eklerini alır.",
    example: {
      de: "Jetzt bin ich in Deutschland. Letztes Jahr war ich in Spanien.",
      tr: "Şimdi Almanya'dayım. Geçen yıl İspanya'daydım."
    }
  },
  {
    id: "note_praeteritum_haben",
    category: "tenses",
    lesson: "Ders 9",
    level: "A1",
    badge: "Präteritum",
    title: "Geçmiş Zaman (Präteritum): haben",
    summary:
      "das Präsens (şimdiki zaman) mevcut durumları, das Präteritum (geçmiş zaman) ise geçmişte gerçekleşmiş olay ve durumları ifade eder. sein gibi haben fiilinin Präteritum biçimi (hatte) de günlük konuşma dilinde çok sık kullanılır (ör. geç kalma nedeni bildirirken).",
    table: {
      headers: ["Zamir", "Präsens (Şimdiki)", "Präteritum (Geçmiş)"],
      rows: [
        ["ich", "habe", "[[hatte]]"],
        ["du", "hast", "[[hatt]]est"],
        ["er / sie / es", "hat", "[[hatte]]"],
        ["wir", "haben", "[[hatt]]en"],
        ["ihr", "habt", "[[hatt]]et"],
        ["sie / Sie", "haben", "[[hatt]]en"]
      ]
    },
    tip: "İpucu: Präteritum'da 1. (ich hatte) ve 3. tekil şahıs (er/sie/es hatte) aynıdır; kök hatt- olur ve ekler -e, -est, -e, -en, -et, -en şeklinde gelir. Karşılaştırma: 'Mein Auto hat (jetzt) eine Panne.' (Präsens) → 'Mein Auto hatte (gestern) eine Panne.' (Präteritum).",
    example: {
      de: "Tut mir leid, mein Auto hatte gestern eine Panne und der Bus hatte Verspätung.",
      tr: "Üzgünüm, arabam dün arızalandı ve otobüs gecikti."
    }
  },
  {
    id: "note_perfekt_overview",
    category: "tenses",
    lesson: "Ders 11",
    level: "A1",
    badge: "Geçmiş Zaman",
    title: "Geçmiş Zaman (das Perfekt): haben / sein + Partizip II",
    summary:
      "Günlük konuşmada geçmiş zaman için en sık das Perfekt kullanılır. Çekimli yardımcı fiil (haben veya sein) cümlenin 2. pozisyonuna gelir, fiilin Partizip II biçimi ise cümlenin en sonuna (Satzklammer) yerleşir.",
    table: {
      headers: [
        "Grup / Kural",
        "Yardımcı Fiil",
        "Örnek Cümle (Perfekt)",
        "Partizip II Biçimi"
      ],
      rows: [
        { section: "Yardımcı Fiil Seçimi: haben vs. sein" },
        [
          "Çoğu fiil (eylem / durum)",
          "[[haben]]",
          "Ich [[habe]] gestern eine Jacke [[gekauft]].",
          "kaufen → [[gekauft]]"
        ],
        [
          "Hareket / yer değiştirme",
          "[[sein]]",
          "Wir [[sind]] mit der U-Bahn [[gefahren]].",
          "fahren → [[gefahren]]"
        ],
        [
          "Durum değişikliği / sein / bleiben",
          "[[sein]]",
          "Der Zug [[ist]] pünktlich [[angekommen]].",
          "an|kommen → [[angekommen]]"
        ],
        { section: "Partizip II Kuruluş Kuralları" },
        [
          "Düzenli fiil (ge- … -t)",
          "haben",
          "Sie [[hat]] heute viel [[gearbeitet]].",
          "arbeiten → [[gearbeitet]]"
        ],
        [
          "Güçlü / düzensiz fiil (ge- … -en)",
          "haben / sein",
          "Er [[hat]] einen Brief [[geschrieben]].",
          "sehen → [[gesehen]], sprechen → [[gesprochen]]"
        ],
        [
          "Karma (Mischverb: ge- … -t + kök)",
          "haben",
          "Sie [[hat]] Blumen [[gebracht]].",
          "bringen → [[gebracht]], wissen → [[gewusst]]"
        ],
        [
          "-ieren ile bitenler (ge- yok)",
          "haben",
          "Er [[hat]] Informatik [[studiert]].",
          "studieren → [[studiert]]"
        ],
        [
          "Ayrılabilen fiil (ön ek + ge-)",
          "haben / sein",
          "Ich [[habe]] das Buch [[zurückgegeben]].",
          "zurück|geben → zurück[[ge]]geben"
        ],
        [
          "Ayrılamayan fiil (be-, ver-, er-…)",
          "haben",
          "Wir [[haben]] alles [[verstanden]].",
          "verstehen → [[verstanden]] (ge- yok)"
        ]
      ]
    },
    tip:
      "Kısa kural: 1) Yer değiştiren hareket fiilleri (gehen, fahren, kommen, fliegen, umsteigen) ile sein, bleiben, werden fiilleri 'sein' alır; diğer tüm fiillerin büyük çoğunluğu 'haben' alır. 2) Ayrılamayan ön eklerde (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) ve '-ieren' fiillerinde 'ge-' eki gelmez.",
    example: {
      de: "Gestern bin ich zum Bahnhof gefahren und habe dort meine Fahrkarte gekauft.",
      tr: "Dün gara gittim ve orada biletimi satın aldım."
    }
  },
  {
    id: "note_perfekt_haben",
    category: "tenses",
    lesson: "Ders 14",
    level: "A1",
    badge: "Geçmiş Zaman",
    title: "Perfekt (1): haben Yardımcı Fiili ve Cümle Dizilimi",
    summary:
      "Konuşma dilinde geçmişteki eylemler çoğunlukla das Perfekt ile anlatılır. İki parçadan oluşur: 2. pozisyonda şimdiki zamandaki gibi çekimlenen yardımcı fiil (çoğunlukla haben), cümlenin en sonunda ise değişmeyen (şahsa göre çekimlenmeyen) Partizip II biçimi yer alır.",
    table: {
      headers: [
        "Cümle Türü",
        "1. Pozisyon",
        "2. Poz. (haben — çekimli)",
        "Orta + Son (Partizip II)"
      ],
      rows: [
        [
          "Bildirme (Zaman başta)",
          "Gestern",
          "[[haben]]",
          "wir eine Wanderung [[gemacht]]."
        ],
        [
          "W-Sorusu",
          "Was",
          "[[habt]]",
          "ihr gestern [[gemacht]]?"
        ],
        [
          "Bildirme (Özne başta)",
          "Wir",
          "[[haben]]",
          "eine Wanderung [[gemacht]]."
        ]
      ]
    },
    tip: "Dil bilgisi terimi — das Perfekt: Geçmişi ifade eden, çekimli yardımcı fiil (haben veya sein) + Partizip II ile kurulan fiil zamanıdır. Partizip II fiillerin çoğu 'ge-' ön ekiyle başlar ve cümle sonunda şahsa göre değişmeden (çekimsiz) kalır.",
    example: {
      de: "Was habt ihr gestern gemacht? – Gestern haben wir eine Wanderung gemacht.",
      tr: "Dün ne yaptınız? – Dün bir doğa yürüyüşü yaptık."
    }
  },
  {
    id: "note_perfekt_sein",
    category: "tenses",
    lesson: "Ders 14",
    level: "A1",
    badge: "Geçmiş Zaman",
    title: "Perfekt (2): sein Yardımcı Fiili (Hareket, Durum Değişikliği ve İstisnalar)",
    summary:
      "Perfekt geçmiş zaman çoğunlukla haben ile kurulur; ancak belirli bir yönde hareket/yer değişikliği bildiren fiiller, durum değişikliği veya kontrol edilemeyen bir olayı anlatan fiiller ile sein, bleiben ve werden fiilleri sein yardımcı fiiliyle kurulur. Diğer tüm fiiller (özellikle Akkusativ (-i Hâli) nesne alabilenler) haben alır.",
    table: {
      headers: [
        "Grup / Kural",
        "Örnek Fiiller",
        "Yardımcı Fiil",
        "Örnek Cümle (Perfekt)"
      ],
      rows: [
        { section: "sein Yardımcı Fiili Alan Fiiller" },
        [
          "Hareket / yer değişikliği",
          "gehen, fahren, fliegen, schwimmen, reisen",
          "[[sein]]",
          "Wir [[sind]] im See [[geschwommen]]."
        ],
        [
          "Durum değişikliği / kendiliğinden olan olay",
          "ein|schlafen, auf|wachen, passieren",
          "[[sein]]",
          "Ich [[bin]] spät [[eingeschlafen]] und erst um 11 Uhr [[aufgewacht]]."
        ],
        [
          "Üç özel fiil (sein · bleiben · werden)",
          "sein, bleiben, werden",
          "[[sein]]",
          "Wir [[sind]] drei Tage [[geblieben]]. · Das Wetter [[ist]] schlechter [[geworden]]."
        ],
        { section: "haben Yardımcı Fiili Alan Fiiller" },
        [
          "Diğer tüm fiiller (özellikle Akkusativ (-i Hâli) nesne alanlar)",
          "machen, kaufen, essen, trinken …",
          "[[haben]]",
          "Wir [[haben]] einen Spaziergang [[gemacht]]."
        ]
      ]
    },
    tip: "Kısa not: 'sein' fiilinin Perfekt biçimi 'ist gewesen'dir ('Wir sind in der Nähe von Hamburg gewesen.'); ancak günlük konuşmada 'sein' için neredeyse her zaman Präteritum ('Wir waren ...') tercih edilir. Akkusativ (-i Hâli) nesne alan fiiller kural olarak 'haben' ile kurulur.",
    example: {
      de: "Wir sind drei Tage bei meinem Onkel geblieben, sind im See geschwommen und haben einen Spaziergang gemacht.",
      tr: "Üç gün amcamda kaldık, gölde yüzdük ve bir yürüyüş yaptık."
    }
  },
  {
    id: "note_partizip2_regular",
    category: "tenses",
    lesson: "Ders 14",
    level: "A1",
    badge: "Partizip II",
    title: "Partizip II (1): Düzenli Fiiller (ge- … -t ve ge- Almayanlar)",
    summary:
      "Düzenli fiillerde Partizip II kural olarak 'ge- + fiil kökü + -t' biçiminde kurulur. Kökü -t, -d veya telaffuzu zor bir ünsüz kümesiyle biten fiillerde araya '-e-' girer (-et). '-ieren' ile biten ve ayrılamayan ön ekli (be-, ent-, er-, ver-, zer-) fiillerde ise 'ge-' ön eki kullanılmaz.",
    table: {
      headers: ["Grup / Kural", "Mastar (Infinitiv)", "Yapı", "Partizip II"],
      rows: [
        { section: "Standart Düzenli Fiiller (ge- + kök + -t)" },
        ["Standart kural", "machen", "ge- + mach + -t", "[[ge]]mach[[t]]"],
        [
          "Standart kural",
          "frühstücken",
          "ge- + frühstück + -t",
          "[[ge]]frühstück[[t]]"
        ],
        ["Standart kural", "kochen", "ge- + koch + -t", "[[ge]]koch[[t]]"],
        {
          section:
            "Kökü -t, -d veya Ünsüz Kümesiyle Bitenler (ge- + kök + -et)"
        },
        [
          "-t ile biten kök",
          "arbeiten",
          "ge- + arbeit + -et",
          "[[ge]]arbeit[[et]]"
        ],
        [
          "Ünsüz kümesi (-fn)",
          "öffnen",
          "ge- + öffn + -et",
          "[[ge]]öffn[[et]]"
        ],
        {
          section:
            "ge- Ön Eki Almayan Düzenli Fiiller (-ieren ve Ayrılamayan Ön Ekler)"
        },
        [
          "-ieren fiili",
          "fotografieren",
          "fotografier + -t",
          "fotografier[[t]] (ge- yok)"
        ],
        [
          "-ieren fiili",
          "reservieren",
          "reservier + -t",
          "reservier[[t]] (ge- yok)"
        ],
        [
          "Ayrılamayan ön ek (be-)",
          "besuchen",
          "besuch + -t",
          "besuch[[t]] (ge- yok)"
        ]
      ]
    },
    tip: "Dil bilgisi terimi — das Partizip II: Fiilden türetilen ve sıfat gibi de kullanılabilen özel biçimdir; özellikle Perfekt geçmiş zamanda yardımcı fiille birlikte kullanılır. Ayrılamayan ön ekler (be-, emp-, ent-, er-, ge-, miss-, ver-, zer-) ve '-ieren' fiilleri asla 'ge-' almaz.",
    example: {
      de: "Gestern habe ich lange gearbeitet, gekocht, viel fotografiert und meine Freunde besucht.",
      tr: "Dün uzun süre çalıştım, yemek pişirdim, çok fotoğraf çektim ve arkadaşlarımı ziyaret ettim."
    }
  },
  {
    id: "note_partizip2_irregular",
    category: "tenses",
    lesson: "Ders 14",
    level: "A1",
    badge: "Partizip II",
    title: "Partizip II (2): Düzensiz Fiiller (ge- … -en, Kök Değişimi ve İstisnalar)",
    summary:
      "Çoğu düzensiz fiilde Partizip II yine 'ge-' ile başlar ancak '-t' yerine çoğunlukla '-en' ile biter ve fiil kökündeki ünlü sıkça değişir. Kesin bir ünlü değişim kuralı olmadığı için bu biçimler tek tek ezberlenmelidir. Ayrılamayan ön ekli düzensiz fiiller ise (be-, ver- …) 'ge-' almaz.",
    table: {
      headers: [
        "Grup / Özellik",
        "Mastar (Infinitiv)",
        "Yapı / Değişim",
        "Partizip II"
      ],
      rows: [
        { section: "Standart Düzensiz Fiiller (ge- + kök + -en)" },
        ["Kök aynı", "fahren", "ge- + fahr + -en", "[[ge]]fahr[[en]]"],
        ["ie → o", "fliegen", "ge- + flog + -en", "[[ge]]fl[[o]]g[[en]]"],
        ["i → u", "singen", "ge- + sung + -en", "[[ge]]s[[u]]ng[[en]]"],
        ["ei → ie", "bleiben", "ge- + blieb + -en", "[[ge]]bl[[ie]]b[[en]]"],
        { section: "Ayrılamayan Ön Ekli Düzensiz Fiiller (ge- Yok)" },
        ["be- (i → o)", "beginnen", "begonn + -en", "beg[[o]]nn[[en]] (ge- yok)"],
        ["ver- (kök aynı)", "vergessen", "vergess + -en", "vergess[[en]] (ge- yok)"],
        ["ver- (ie → o)", "verlieren", "verlor + -en", "verl[[o]]r[[en]] (ge- yok)"],
        { section: "Özel Değişim Gösteren Sık Fiiller" },
        ["Araya -g- girer", "essen", "ge- + gess + -en", "[[geg]]ess[[en]]"],
        ["Kök tamamen değişir", "gehen", "ge- + gang + -en", "[[ge]]g[[ang]][[en]]"],
        ["Karma (kök + -t)", "wissen", "ge- + wuss + -t", "[[ge]]w[[u]]ss[[t]]"],
        ["ver- + kök değişimi", "verstehen", "verstand + -en", "verst[[and]][[en]] (ge- yok)"]
      ]
    },
    tip: "Dil bilgisi terimleri — regelmäßig (düzenli): Sabit bir kurala göre oluşan biçimler (machen → gemacht). unregelmäßig (düzensiz): Genel bir kurala uymayan, kök değişimi veya özel son ek gösteren ve tek tek öğrenilmesi gereken biçimler (fliegen → geflogen, essen → gegessen, wissen → gewusst).",
    example: {
      de: "Wir sind nach Spanien geflogen, sind fünf Tage geblieben, haben gut gegessen und viel gesungen.",
      tr: "İspanya'ya uçtuk, beş gün kaldık, güzel yemek yedik ve çok şarkı söyledik."
    }
  },
  {
    id: "note_partizip2_separable",
    category: "tenses",
    lesson: "Ders 14",
    level: "A1",
    badge: "Partizip II",
    title: "Partizip II (3): Ayrılabilen Fiiller (Ön Ek + ge- + Kök)",
    summary:
      "Ayrılabilen (trennbar) fiillerin Partizip II biçiminde '-ge-' eki başa değil, ayrılabilir ön ek ile fiil kökünün arasına girer. Düzenli ayrılabilen fiiller '-t', düzensiz ayrılabilen fiiller ise çoğunlukla '-en' (ve varsa kök değişimi) ile biter.",
    table: {
      headers: [
        "Tür",
        "Mastar (Ayrılabilen)",
        "Yapı (Ön Ek + ge- + Kök)",
        "Partizip II"
      ],
      rows: [
        { section: "Düzenli Ayrılabilen Fiiller (ön ek + ge- + kök + -t)" },
        ["Düzenli", "auf|räumen", "auf + ge- + räum + -t", "auf[[ge]]räum[[t]]"],
        ["Düzenli", "ein|kaufen", "ein + ge- + kauf + -t", "ein[[ge]]kauf[[t]]"],
        { section: "Düzensiz Ayrılabilen Fiiller (ön ek + ge- + kök + -en)" },
        ["Düzensiz", "fern|sehen", "fern + ge- + seh + -en", "fern[[ge]]seh[[en]]"],
        ["Düzensiz (ei → ie)", "mit|schreiben", "mit + ge- + schrieb + -en", "mit[[ge]]schr[[ie]]b[[en]]"]
      ]
    },
    tip: "Kısa kural: Ayrılabilen fiillerde (auf|, ein|, mit|, fern|, ab|, an|, aus|, weg|, zurück|) 'ge-' daima ön ek ile kök arasına girer ve tek sözcük olarak bitişik yazılır (aufgeräumt, eingekauft, ferngesehen). İstisna: Kökün kendisi ayrılamayan ön ekli ('zurück|bekommen → zurückbekommen') veya '-ieren' ile bitiyorsa 'ge-' hiç gelmez.",
    example: {
      de: "Gestern habe ich mein Zimmer aufgeräumt, eingekauft, im Kurs mitgeschrieben und am Abend ferngesehen.",
      tr: "Dün odamı topladım, alışveriş yaptım, kursta not aldım ve akşam televizyon izledim."
    }
  },
  {
    id: "note_praeteritum_vs_perfekt",
    category: "tenses",
    lesson: "Ders 14",
    level: "A1",
    badge: "Karşılaştırma",
    title: "Geçmiş Zaman Seçimi: Präteritum mu, Perfekt mi?",
    summary:
      "Geçmişteki bir eylemi anlatırken hem Präteritum hem de Perfekt dilbilgisel olarak doğrudur; ancak kullanım alanları farklıdır. Yazı dilinde Präteritum, konuşma dilinde ise Perfekt öne çıkar — tek önemli istisna: sein, haben ve modal fiiller konuşma dilinde de neredeyse her zaman Präteritum ile kullanılır.",
    table: {
      headers: ["Zaman", "Nerede Kullanılır?", "Önemli Fiil Kuralı", "Örnek"],
      rows: [
        [
          "[[Präteritum]]",
          "Yazı dili: gazete haberleri, kitaplar, edebî metinler",
          "[[sein]], [[haben]] ve [[modal fiiller]] konuşma dilinde de Präteritum alır.",
          "Ich [[war]] im Urlaub und [[hatte]] viel Zeit. · Wir [[wollten]] ans Meer fahren."
        ],
        [
          "[[Perfekt]]",
          "Konuşma dili ve resmî olmayan yazışmalar (kişisel e-posta, mesaj)",
          "Çoğu eylem fiili konuşmada Perfekt alır; sein, haben ve modal fiillerde nadirdir.",
          "Gestern [[haben]] wir eine Wanderung [[gemacht]] und viel [[fotografiert]]."
        ]
      ]
    },
    tip: "Pratik konuşma kuralı: Günlük konuşmada 'sein (war)', 'haben (hatte)' ve modal fiiller (konnte, musste, wollte) için Präteritum; diğer tüm eylem fiilleri (gemacht, gekauft, gefahren) için Perfekt kullan.",
    example: {
      de: "Ich war am Wochenende am Meer, hatte tolles Wetter und habe viele Fotos gemacht.",
      tr: "Hafta sonu deniz kenarındaydım, harika hava vardı ve çok fotoğraf çektim."
    }
  },
  {
    id: "note_nominativ_akkusativ",
    category: "cases",
    level: "A1",
    badge: "Kasus Mantığı",
    title: "İsmin 3 Temel Hâli: Nominativ (Yalın), Akkusativ (-i Hâli) ve Dativ (-e / -de / -den)",
    summary:
      "Almancada bir ismin cümledeki görevine göre (özne mi, doğrudan etkilenen nesne mi, yoksa yönelinen kişi/yer/edat sonrası mı?) artikeli şekil değiştirir. Bu üç temel hâlin (der Kasus) mantığını soruları üzerinden kavramak cümle kurmanın temelidir.",
    table: {
      headers: ["Hâl (Kasus)", "Soru", "Ne Zaman Kullanılır?", "Örnek"],
      rows: [
        [
          "[[Nominativ]] (Yalın)",
          "Kim? / Ne? (Wer? / Was?)",
          "İşi yapan özne veya sein ('Bu bir ...dır') ile tanıtım yapılırken; artikel sözlükteki Nominativ (Yalın) biçiminde kalır.",
          "[[Der]] Stift ist neu. · Das ist [[ein]] Auto."
        ],
        [
          "[[Akkusativ]] (-i Hâli)",
          "Kimi? / Neyi? (Wen? / Was?)",
          "Fiilden doğrudan etkilenen nesnede (haben, kaufen, sehen, essen, trinken, nehmen, lesen, schreiben) veya für, ohne, gegen, durch edatlarından sonra.",
          "Ich kaufe [[den]] Stift. · Ich habe [[einen]] Hund."
        ],
        [
          "[[Dativ]] (-e / -de / -den)",
          "Kime? / Nerede? / Neyle? (Wem? / Wo? / Womit?)",
          "Yönelinen kişide (helfen, danken, folgen, geben, gehören fiilleriyle), Dativ edatlarından (aus, bei, mit, nach, seit, von, zu) ve sabit yer (Wo?) bildiren in, auf, an edatlarından sonra.",
          "Ich helfe [[dem]] Mann. · Ich komme aus [[der]] Türkei. · Ich fahre mit [[dem]] Auto."
        ]
      ]
    },
    tip: "Kritik tuzak: 'sein' (olmak) fiili asla Akkusativ almaz, daima Nominativ alır ('Das ist ein Tisch', 'einen' değil!). Kısa özet anahtarı: Nominativ = işi yapan özne · Akkusativ = işten etkilenen nesne · Dativ = yönelinen kişi, sabit yer veya mit/aus/von/zu sonrası.",
    example: {
      de: "Der Mann kauft einen Stift und hilft dem Kind. Ich komme aus der Türkei.",
      tr: "Adam bir kalem satın alıyor ve çocuğa yardım ediyor. Türkiye'den geliyorum."
    }
  },
  {
    id: "note_kasus_article_table",
    category: "cases",
    level: "A1",
    badge: "Master Tablo",
    title: "Artikel Dönüşüm Tablosu: Nominativ (Yalın) · Akkusativ (-i Hâli) · Dativ (-e / -de / -den)",
    summary:
      "Belirli (der, das, die) ve belirsiz (ein, eine) artikellerin Nominativ, Akkusativ ve Dativ hâllerindeki tüm biçimleri tek tabloda aşağıdadır. Yalnızca değişen biçimler vurgulanmıştır.",
    table: {
      headers: ["Cinsiyet / Tür", "Nominativ (Yalın)", "Akkusativ (-i Hâli)", "Dativ (-e / -de / -den)"],
      rows: [
        { section: "Belirli Artikel (der / das / die)" },
        ["Eril", "der", "[[den]]", "[[dem]]"],
        ["Nötr", "das", "das", "[[dem]]"],
        ["Dişil", "die", "die", "[[der]]"],
        ["Çoğul", "die", "die", "[[den]] (+ isme [[-n]])"],
        { section: "Belirsiz Artikel (ein / eine)" },
        ["Eril", "ein", "[[einen]]", "[[einem]]"],
        ["Nötr", "ein", "ein", "[[einem]]"],
        ["Dişil", "eine", "eine", "[[einer]]"],
        ["Çoğul", "— (yok)", "— (yok)", "— (yok)"]
      ]
    },
    tip: "3 altın kısayol: 1) Akkusativ'de yalnızca eril değişir (der → den, ein → einen); dişil, nötr ve çoğul aynı kalır. 2) Dativ'de eril ve nötr aynı olur (dem / einem), dişil ise der / einer olur (ör. aus der Türkei — buradaki 'der' eril değil, dişil Dativ'dir). 3) Dativ çoğulda isim sonuna -n eklenir (mit den Kindern), ancak çoğulu zaten -n veya -s ile biten kelimelere eklenmez (mit den Frauen, mit den Autos).",
    example: {
      de: "Ich sehe den Mann, spreche mit einer Frau und fahre mit dem Auto.",
      tr: "Adamı görüyorum, bir kadınla konuşuyorum ve arabayla gidiyorum."
    }
  },
  {
    id: "note_nominativ_akkusativ_focus",
    category: "cases",
    lesson: "Ders 12",
    wide: true,
    level: "A1",
    badge: "Nominativ & Akkusativ",
    title: "Nominativ (Yalın) ve Akkusativ (-i Hâli): Cümle İşlevi, Fiiller ve Terimler",
    summary:
      "Cümlenin öznesi (das Subjekt) her zaman Nominativ (Yalın) hâldedir; sein gibi fiillerde cümlede ikinci bir Nominativ (Yalın) daha bulunabilir. Pek çok fiilin gerektirdiği doğrudan nesne (das Objekt) ise Akkusativ (-i Hâli) olur ve bu hâlde yalnızca eril artikel şekil değiştirir.",
    table: {
      headers: ["Konu / Cinsiyet", "Nominativ (Yalın)", "Akkusativ (-i Hâli)"],
      rows: [
        { section: "Cümle İçinde Nominativ (Yalın) ve Akkusativ (-i Hâli)" },
        [
          "Özne (das Subjekt)",
          "[[Der Mann]] sucht seinen Schlüssel.",
          "— (özne daima Nominativ)"
        ],
        [
          "sein ile ikinci Nominativ",
          "[[Der Mann]] ist [[mein Freund]].",
          "— (sein Akkusativ almaz)"
        ],
        [
          "Doğrudan nesne (das Objekt)",
          "Der Mann / Nico / Inge (özne)",
          "sucht [[seinen Schlüssel]] · öffnet [[die Tür]] · bereitet [[das Mittagessen]] vor."
        ],
        { section: "Artikeller Özeti (der / ein / kein — yalnızca eril değişir)" },
        [
          "Eril (Maskulin)",
          "der / ein / kein",
          "[[den]] / [[einen]] / [[keinen]]"
        ],
        [
          "Dişil (Feminin)",
          "die / eine / keine",
          "die / eine / keine"
        ],
        [
          "Nötr (Neutrum)",
          "das / ein / kein",
          "das / ein / kein"
        ],
        [
          "Çoğul (Plural)",
          "die / — / keine",
          "die / — / keine"
        ],
        { section: "Dilbilgisi Terimleri (Kasus / Fälle)" },
        [
          "das Subjekt (Satzgegenstand)",
          "Cümlede eylemi yapan veya odak olan özne",
          "Daima Nominativ (Yalın) hâldedir (der/ein, die/eine, das/ein, die/-)."
        ],
        [
          "das Objekt (Satzergänzung)",
          "Eylemin hedefi olan nesne",
          "Çoğu fiilde Akkusativ (-i Hâli) olur (den/einen, die/eine, das/ein, die/-)."
        ]
      ]
    },
    tip: "Akkusativ (-i Hâli) nesne gerektiren başlıca A1 fiilleri: haben, lernen, brauchen, anrufen, essen, trinken, nehmen, suchen, kennen, machen, lieben, hassen, besuchen, besichtigen, bestellen, bekommen, mögen, putzen, kontrollieren, vorbereiten, waschen, öffnen, schließen, reparieren.",
    example: {
      de: "Der Mann ist mein Freund. Er sucht seinen Schlüssel und Nico öffnet die Tür.",
      tr: "Bu adam benim arkadaşım. Anahtarını arıyor ve Nico kapıyı açıyor."
    }
  },
  {
    id: "note_dativ_focus",
    category: "cases",
    lesson: "Ders 10",
    level: "A1",
    badge: "Dativ (-e / -de / -den)",
    title: "Dativ (-e / -de / -den): Artikeller ve Çoğul -n Kuralı",
    summary:
      "Nominativ (Yalın) ve Akkusativ (-i Hâli) dışında üçüncü temel hâl Dativ (-e / -de / -den) hâlidir. Özellikle 'Wo?' (Nerede?) sorusuna yer edatlarıyla (in, an, auf, neben, vor, hinter, über, unter, zwischen) cevap verirken kullanılır ve tüm artikeller önemli ölçüde değişir.",
    table: {
      headers: ["Cinsiyet (Nominativ (Yalın))", "Belirli Artikel (Dativ)", "Belirsiz / Artikelsiz (Dativ)"],
      rows: [
        ["Eril (der Flur)", "[[dem]] Flur", "[[einem]] Flur"],
        ["Dişil (die Cafeteria)", "[[der]] Cafeteria", "[[einer]] Cafeteria"],
        ["Nötr (das Büro)", "[[dem]] Büro", "[[einem]] Büro"],
        ["Çoğul (die Konferenzräume)", "[[den]] Konferenzräume[[n]]", "Konferenzräume[[n]]"]
      ]
    },
    tip: "Çoğul -n kuralı ve istisnası: Dativ (-e / -de / -den) çoğulda yalnızca artikel 'den' olmaz, çoğu ismin sonuna da '-n' eklenir (die Konferenzräume → in den Konferenzräumen). İstisna: Çoğul hâli zaten '-n' veya '-s' ile biten isimler (die Etagen, die Cafeterias, die Autos) ikinci bir '-n' almaz. Birleşim ipucu: in + dem = im (im Erdgeschoss).",
    example: {
      de: "Entschuldigung, wo kann ich einen Kaffee trinken? – In der Cafeteria, in der dritten Etage.",
      tr: "Affedersiniz, nerede bir kahve içebilirim? – Kafeteryada, üçüncü katta."
    }
  },
  {
    id: "note_wechselpraepositionen_dativ",
    category: "cases",
    lesson: "Ders 10",
    level: "A1",
    badge: "Çift Hâlli Edat",
    title: "Çift Hâlli Edatlar (1): Wo? + Dativ (-e / -de / -den)",
    summary:
      "Almancada hem Dativ (-e / -de / -den) hem de Akkusativ (-i Hâli) alabilen 9 çift hâlli edat (Wechselpräpositionen) vardır: in, an, unter, über, auf, vor, hinter, neben ve zwischen. Bir kişinin veya nesnenin nerede bulunduğunu ('Wo …?') söylerken bu edatlar daima Dativ (-e / -de / -den) ile kullanılır.",
    table: {
      headers: ["Edat", "Konum Anlamı", "Örnek Cümle (Wo? + Dativ (-e / -de / -den))", "Not / Kısaltma"],
      rows: [
        { section: "9 Çift Hâlli Edat (Wechselpräpositionen) — Wo? + Dativ" },
        ["[[in]]", "içinde", "Nico und Max warten [[im]] Flur.", "in + dem = [[im]] (eril/nötr)"],
        ["[[an]]", "bitişiğinde (dikey)", "Das Schild ist [[an der]] Tür.", "an + dem = [[am]] (eril/nötr)"],
        ["[[unter]]", "altında", "Das Schild ist [[unter dem]] Fenster.", "das Fenster → dem Fenster"],
        ["[[über]]", "üzerinde (temassız)", "Das Schild ist [[über der]] Tür.", "die Tür → der Tür"],
        ["[[auf]]", "üzerinde (yatay temas)", "Emma sitzt [[auf dem]] Stuhl.", "der Stuhl → dem Stuhl"],
        ["[[vor]]", "önünde", "Emma sitzt [[vor dem]] Stuhl.", "der Stuhl → dem Stuhl"],
        ["[[hinter]]", "arkasında", "Emma steht [[hinter dem]] Stuhl.", "der Stuhl → dem Stuhl"],
        ["[[neben]]", "yanında", "Emma steht [[neben dem]] Stuhl.", "der Stuhl → dem Stuhl"],
        ["[[zwischen]]", "arasında", "Emma steht [[zwischen den]] Stühle[[n]].", "Çoğul: den + isme [[-n]]"],
        { section: "in + Dativ (-e / -de / -den) ile Hızlı Örnekler (Wo?)" },
        ["Alışveriş yeri", "in + der", "[[In der]] Metzgerei. · [[In der]] Bäckerei.", "die Metzgerei · die Bäckerei"],
        ["Alışveriş yeri", "in + dem = [[im]]", "[[Im]] Supermarkt. · [[Im]] Obstgeschäft.", "der Supermarkt · das Obstgeschäft"],
        ["Pazar", "auf + dem", "[[Auf dem]] Markt.", "der Markt · Wo kauft Inge ein?"],
        ["Eril / Nötr", "in + dem = [[im]]", "[[Im]] Flur. · [[Im]] Büro.", "der Flur · das Büro"],
        ["Dişil", "in + der", "[[In der]] Cafeteria.", "die Cafeteria"],
        ["Çoğul", "in + den + -n", "[[In den]] Konferenzräume[[n]].", "die Konferenzräume"]
      ]
    },
    tip: "Kısaltmalar ve der Dativ terimi: 1) in + dem = im, an + dem = am (yalnızca eril ve nötr tekil isimlerde). 2) der Dativ: Almancadaki dört hâlden (Fälle / Kasus) biridir; belirli edatlardan sonra veya Dativ (-e / -de / -den) gerektiren fiillerde kullanılır (artikeller: dem/einem, der/einer, dem/einem, den/- ve çoğul isme -n).",
    example: {
      de: "Wo warten Nico und Max? – Im Flur. Und wo ist die Cafeteria? – In der dritten Etage.",
      tr: "Nico ve Max nerede bekliyor? – Koridorda. Peki kafeterya nerede? – Üçüncü katta."
    }
  },
  {
    id: "note_wechselpraepositionen_wo_wohin",
    category: "cases",
    lesson: "Ders 11",
    level: "A1",
    badge: "Çift Hâlli Edat",
    title: "Çift Hâlli Edatlar (2): Wo? — Dativ (-e / -de / -den) vs. Wohin? — Akkusativ (-i Hâli)",
    summary:
      "9 çift hâlli edat (in, an, unter, über, auf, vor, hinter, neben, zwischen) cümlede sorulan soruya göre iki farklı hâl alır: Sabit bir konum bildirirken ('Wo …?') Dativ (-e / -de / -den), bir yere doğru yönelme veya yerleştirme bildirirken ('Wohin …?') Akkusativ (-i Hâli) kullanılır.",
    table: {
      headers: [
        "İsim / Cinsiyet",
        "Hâl / Biçim",
        "Örnek / Karşılık",
        "Not / Dönüşüm"
      ],
      rows: [
        { section: "a) Yer Bilgisi (Wo …?) → Dativ (-e / -de / -den)" },
        [
          "der Schrank (eril)",
          "in + dem = [[im]]",
          "Das Papier ist [[im]] Schrank.",
          "der → [[dem]] (in + dem = im)"
        ],
        [
          "die Tastatur (dişil)",
          "neben + [[der]]",
          "Die Stifte sind [[neben der]] Tastatur.",
          "die → [[der]]"
        ],
        { section: "b) Yön Bilgisi (Wohin …?) → Akkusativ (-i Hâli)" },
        [
          "der Tisch (eril)",
          "auf + [[den]]",
          "Ich lege den Zettel [[auf den]] Tisch.",
          "der → [[den]]"
        ],
        [
          "das Regal (nötr)",
          "in + das = [[ins]]",
          "Ich lege das Buch [[ins]] Regal.",
          "das → [[das]] (in + das = ins)"
        ],
        { section: "Artikel Özeti: Akkusativ (-i Hâli) · Dativ (-e / -de / -den)" },
        [
          "Eril (der)",
          "Akk.: [[den]] / [[einen]]",
          "Dat.: [[dem]] / [[einem]]",
          "İki hâlde de değişir"
        ],
        [
          "Dişil (die)",
          "Akk.: die / eine",
          "Dat.: [[der]] / [[einer]]",
          "Yalnızca Dativ'de değişir"
        ],
        [
          "Nötr (das)",
          "Akk.: das / ein",
          "Dat.: [[dem]] / [[einem]]",
          "Yalnızca Dativ'de değişir"
        ],
        [
          "Çoğul (die)",
          "Akk.: die / —",
          "Dat.: [[den]] / — (+ -n)",
          "Dativ çoğulda isme -n gelir"
        ]
      ]
    },
    tip:
      "Kısaltma farkına dikkat: Yer bildirirken 'in + dem = im' (im Schrank — Dativ (-e / -de / -den)), yön bildirirken nötr isimlerde 'in + das = ins' (ins Regal — Akkusativ (-i Hâli)) kullanılır. Konum fiilleri (sein, liegen, stehen) 'Wo?' sorusunu, yerleştirme fiilleri (legen, stellen) 'Wohin?' sorusunu yanıtlar.",
    example: {
      de: "Ich lege das Buch ins Regal, und das Papier ist schon im Schrank.",
      tr: "Kitabı rafa koyuyorum, kâğıt ise şimdiden dolapta."
    }
  },
  {
    id: "note_dativ_prepositions_bei_von",
    category: "cases",
    lesson: "Ders 11",
    level: "A1",
    badge: "Dativ Edatı",
    title: "Dativ (-e / -de / -den) Edatları: bei ve in der Nähe von",
    summary:
      "Almancada 'bei' ve 'von' edatları daima Dativ (-e / -de / -den) ile kullanılır. Çalışılan şirket veya kurumu söylerken 'bei', bir yerin başka bir yerin yakınında olduğunu anlatırken 'in der Nähe von' kalıbı kullanılır. İsim artikelli ise Dativ (-e / -de / -den) biçiminde çekimlenir (bei + dem = beim, von + dem = vom).",
    table: {
      headers: [
        "Kalıp / Durum",
        "Kural",
        "Örnek Cümle",
        "Not / Kısaltma"
      ],
      rows: [
        { section: "Wo arbeiten Sie? – Ich arbeite bei … (Şirket / Kurum)" },
        [
          "Artikelsiz şirket / marka",
          "[[bei]] + kurum adı",
          "Ich arbeite [[bei]] Siemens / [[bei]] Aldi / [[bei]] Auto Müller.",
          "Özel şirket adlarında artikel kullanılmaz"
        ],
        [
          "Eril / Nötr kurum (der / das)",
          "bei + dem = [[beim]]",
          "Ich arbeite [[beim]] Bundesamt für Migration und Flüchtlinge.",
          "das Bundesamt → [[beim]] (= bei + dem)"
        ],
        [
          "Dişil kurum (die)",
          "[[bei der]]",
          "Ich arbeite [[bei der]] Post.",
          "die Post → [[bei der]] Post"
        ],
        { section: "Wo ist …? – … ist in der Nähe von … (Yakınında)" },
        [
          "Artikelsiz şehir / yer",
          "[[in der Nähe von]] + yer",
          "Potsdam ist [[in der Nähe von]] Berlin.",
          "Şehir adları artikelsiz kullanılır"
        ],
        [
          "Eril / Nötr yer (der / das)",
          "von + dem = [[vom]]",
          "Das Kino ist [[in der Nähe vom]] Bahnhof.",
          "der Bahnhof → [[vom]] (= von + dem)"
        ],
        [
          "Dişil yer (die)",
          "[[in der Nähe von der]]",
          "Das Museum ist [[in der Nähe von der]] Touristeninformation.",
          "die Touristeninformation → [[von der]]"
        ]
      ]
    },
    tip:
      "Kısaltmalar yalnızca eril (der) ve nötr (das) tekil isimlerde yapılır: bei + dem = beim, von + dem = vom. Dişil isimlerde (die → der) kısaltma yapılmaz: bei der Post, in der Nähe von der Touristeninformation.",
    example: {
      de: "Wo arbeiten Sie? – Ich arbeite bei der Post, ganz in der Nähe vom Bahnhof.",
      tr: "Nerede çalışıyorsunuz? – Postanede, garın hemen yakınında çalışıyorum."
    }
  },
  {
    id: "note_location_in_an_streets",
    category: "cases",
    lesson: "Ders 11",
    level: "A1",
    badge: "Yer Edatı",
    title: "Yer Edatları (in, an): Cadde ve Meydanda Bulunma — Dativ (-e / -de / -den)",
    summary:
      "Bir kişinin veya yerin hangi sokak, cadde ya da yolda bulunduğunu söylerken çift hâlli edatlardan 'in' + Dativ (-e / -de / -den) kullanılır ve cadde adının son bileşeninin artikeline dikkat edilir. Meydan adlarında ise 'in' yerine 'am' (= an + dem) kullanılır.",
    table: {
      headers: [
        "Son Bileşen",
        "Edat + Dativ (-e / -de / -den)",
        "Örnek Cümle",
        "Kısaltma / Not"
      ],
      rows: [
        { section: "Cadde, Bulvar, Sokak ve Yol → in + Dativ (-e / -de / -den)" },
        [
          "die Straße",
          "[[in der]]",
          "Frau Kohlhaas wohnt [[in der]] Kälberstraße 4.",
          "die Straße → [[in der]]"
        ],
        [
          "die Allee",
          "[[in der]]",
          "Jürgen Brunner wohnt [[in der]] Lindenallee 19.",
          "die Allee → [[in der]]"
        ],
        [
          "die Gasse",
          "[[in der]]",
          "Die WG ist [[in der]] Wagnergasse 136.",
          "die Gasse → [[in der]]"
        ],
        [
          "der Weg",
          "in + dem = [[im]]",
          "Selma wohnt [[im]] Wiesenweg 8.",
          "der Weg → [[im]] (= in + dem)"
        ],
        { section: "Meydan → am (= an + dem)" },
        [
          "der Platz",
          "an + dem = [[am]]",
          "Das Restaurant von Max und Tarek ist [[am]] Friedensplatz 22.",
          "der Platz → [[am]] (= an + dem)"
        ]
      ]
    },
    tip:
      "Birleşik adres adlarında artikel her zaman son sözcükten gelir: Kälberstraße (die), Lindenallee (die), Wagnergasse (die) → 'in der'; Wiesenweg (der) → 'im'; Friedensplatz (der) → 'am'. Ev numarası adresin sonuna eklenir ve 'am' / 'in der' / 'im' yapısını değiştirmez.",
    example: {
      de: "Selma wohnt im Wiesenweg 8, und das Restaurant ist am Friedensplatz 22.",
      tr: "Selma, Wiesenweg 8'de oturuyor ve restoran Friedensplatz 22'de."
    }
  },
  {
    id: "note_location_prepositions_wo_wohin",
    category: "cases",
    lesson: "Ders 11",
    level: "A1",
    badge: "Yer & Yön Edatı",
    title: "Yer ve Yön Edatları: Wo? · Wohin? (Çift Hâlli ve Sabit Hâlli Edatlar)",
    summary:
      "Yer edatı kullanırken iki soruya dikkat edilir: (1) Cümle 'Wo …?' (yer) mi yoksa 'Wohin …?' (yön) sorusunu mu yanıtlıyor? (2) Edat çift hâlli mi yoksa sabit hâlli mi? Çift hâlli edatlar (in, an, unter, über, auf, vor, hinter, neben, zwischen) yer için Dativ (-e / -de / -den), yön için Akkusativ (-i Hâli) alır. Sabit hâlli edatlar ise yön ('Wohin …?') bildirseler bile her zaman kendi sabit hâllerini korur.",
    table: {
      headers: [
        "Grup / Edat",
        "Hâl / Kısaltma",
        "Örnek Cümle",
        "İsim / Not"
      ],
      rows: [
        { section: "Çift Hâlli Edatlar: Wo? (Yer → Dativ) vs. Wohin? (Yön → Akkusativ)" },
        [
          "Wo? + Dativ (-e / -de / -den)",
          "in + dem = [[im]]",
          "Der Bahnhof ist [[im]] Zentrum.",
          "das Zentrum (nötr)"
        ],
        [
          "Wo? + Dativ (-e / -de / -den)",
          "neben + [[der]]",
          "Die Oper ist [[neben der]] Universität.",
          "die Universität (dişil)"
        ],
        [
          "Wohin? + Akkusativ (-i Hâli)",
          "in + [[die]]",
          "Ihr geht [[in die]] Goethestraße.",
          "die Goethestraße (dişil)"
        ],
        [
          "Wohin? + Akkusativ (-i Hâli)",
          "über + [[den]]",
          "Ihr geht [[über den]] Marktplatz.",
          "der Marktplatz (eril)"
        ],
        { section: "Sabit Hâlli (1): zu / bis zu + Dativ (-e / -de / -den)" },
        [
          "Eril / Nötr (der / das)",
          "zu + dem = [[zum]]",
          "Ihr geht [[zum]] Bahnhof. · Ihr geht [[zum]] Schloss.",
          "der Bahnhof · das Schloss"
        ],
        [
          "Dişil (die)",
          "zu + der = [[zur]]",
          "Ihr geht [[zur]] Touristeninformation.",
          "die Touristeninformation"
        ],
        [
          "Çoğul (die)",
          "[[zu den]] + -n",
          "Ihr geht [[zu den]] Parkplätze[[n]].",
          "die Parkplätze (Dativ çoğul -n)"
        ],
        [
          "Bitiş vurgusu: [[bis zu]]",
          "[[bis zum]] / [[bis zur]]",
          "Ihr geht geradeaus [[bis zum]] Bahnhof. Dann geht ihr links [[in die]] Hauptstraße.",
          "Mesafenin bitiş noktasını vurgular"
        ],
        { section: "Sabit Hâlli (2): an + Dativ (-e / -de / -den) + vorbei" },
        [
          "Eril / Nötr (der / das)",
          "an + dem = [[am]] … [[vorbei]]",
          "Ihr geht [[am]] Supermarkt [[vorbei]]. · Ihr geht [[am]] Theater [[vorbei]].",
          "der Supermarkt · das Theater"
        ],
        [
          "Dişil (die)",
          "[[an der]] … [[vorbei]]",
          "Ihr geht [[an der]] Sprachschule [[vorbei]].",
          "die Sprachschule"
        ],
        [
          "Çoğul (die)",
          "[[an den]] … -n [[vorbei]]",
          "Ihr geht [[an den]] Hochhäuser[[n]] [[vorbei]].",
          "die Hochhäuser (Dativ çoğul -n)"
        ],
        { section: "Sabit Hâlli (3): durch + Akkusativ (-i Hâli)" },
        [
          "Eril (der)",
          "[[durch den]]",
          "Ihr geht [[durch den]] Park.",
          "der Park → [[den]] Park"
        ],
        [
          "Dişil (die)",
          "[[durch die]]",
          "Ihr geht [[durch die]] Fußgängerzone.",
          "die Fußgängerzone"
        ],
        [
          "Nötr (das)",
          "[[durch das]]",
          "Ihr geht [[durch das]] Tor.",
          "das Tor (kısaltma: durchs)"
        ],
        [
          "Çoğul (die)",
          "[[durch die]]",
          "Ihr geht [[durch die]] Straßen.",
          "die Straßen"
        ]
      ]
    },
    tip:
      "Hızlı artikel özeti — Akkusativ (-i Hâli): den/einen, die/eine, das/ein, die/-. Dativ (-e / -de / -den): dem/einem, der/einer, dem/einem, den/- (+ çoğul isme -n). Sabit hâlli 'zu' ve 'an … vorbei' yön (Wohin?) bildirseler bile daima Dativ (-e / -de / -den) alır; 'durch' ise daima Akkusativ (-i Hâli) alır.",
    example: {
      de: "Ihr geht durch den Park, am Supermarkt vorbei und dann geradeaus bis zum Bahnhof.",
      tr: "Parkın içinden, süpermarketin yanından geçip ardından gara kadar dümdüz gidiyorsunuz."
    }
  },
  {
    id: "note_dativ_preposition_mit",
    category: "cases",
    lesson: "Ders 11",
    level: "A1",
    badge: "Dativ Edatı",
    title: "Dativ (-e / -de / -den) Edatı: mit (Ulaşım Araçları ve Vasıta)",
    summary:
      "'mit' edatı vasıta veya tarz bildirir ve ulaşım araçlarıyla birlikte sıkça kullanılır ('Wie kommst du zur Arbeit? – Ich fahre mit dem Fahrrad.'). 'mit' her zaman Dativ (-e / -de / -den) ile kullanılır.",
    table: {
      headers: [
        "Cinsiyet / Sayı",
        "Dativ (-e / -de / -den)",
        "Örnek İsimler",
        "Örnek Cümleler"
      ],
      rows: [
        { section: "mit + Dativ (-e / -de / -den) — Ulaşım Araçları" },
        [
          "Eril (der)",
          "[[mit dem]]",
          "der Bus · der Zug",
          "Ich fahre [[mit dem]] Bus. · Ich fahre [[mit dem]] Zug."
        ],
        [
          "Dişil (die)",
          "[[mit der]]",
          "die U-Bahn · die Buslinie",
          "Ich fahre [[mit der]] U-Bahn. · Ich fahre [[mit der]] Buslinie 11."
        ],
        [
          "Nötr (das)",
          "[[mit dem]]",
          "das Auto · das Fahrrad",
          "Ich fahre [[mit dem]] Auto. · Ich fahre [[mit dem]] Fahrrad."
        ],
        [
          "Çoğul (die)",
          "[[mit den]] (+ -n)",
          "die Buslinien",
          "Ich fahre [[mit den]] Buslinien 9 und 16."
        ]
      ]
    },
    tip:
      "'mit' edatının artikel kısaltması yoktur ('mit dem' bitişmez). Çoğulda Dativ (-e / -de / -den) isme '-n' eklenir; 'die Buslinien' zaten '-n' ile bittiği için ek almaz. Yürüyerek gitmek için 'mit' değil sabit 'zu Fuß gehen' kalıbı kullanılır.",
    example: {
      de: "Wie kommst du zur Arbeit? – Meistens fahre ich mit der U-Bahn oder mit dem Fahrrad.",
      tr: "İşe nasıl gidiyorsun? – Çoğunlukla metroyla veya bisikletle gidiyorum."
    }
  },
  {
    id: "note_negative_article_kein",
    category: "cases",
    level: "A1",
    badge: "Olumsuz Artikel",
    title: "Olumsuz Artikel (kein): Nominativ (Yalın) · Akkusativ (-i Hâli) · Dativ (-e / -de / -den)",
    summary:
      "kein, belirsiz artikelli (ein / eine) veya artikelsiz (çoğul ya da sayılamayan tekil) isimleri olumsuz yapar ('hiç / ... yok / ... değil'). Tekilde çekimi ein ile birebir aynıdır — sadece ein'ın başına k eklendiğini düşünün (ein → kein, einen → keinen, einem → keinem). Tek farkı, ein çoğulda yokken kein'ın çoğulda da kullanılmasıdır (keine / keinen).",
    table: {
      headers: ["Temel Artikel", "Nominativ (Yalın)", "Akkusativ (-i Hâli)", "Dativ (-e / -de / -den)"],
      rows: [
        ["Eril (der)", "kein", "[[keinen]]", "[[keinem]]"],
        ["Nötr (das)", "kein", "kein", "[[keinem]]"],
        ["Dişil (die)", "keine", "keine", "[[keiner]]"],
        ["Çoğul (die)", "keine", "keine", "[[keinen]] (+ isme [[-n]])"]
      ]
    },
    tip: "Örnekler: Das ist kein Stift (Nom.) · Ich habe keinen Stift / keine Tasche / kein Geld / keine Bücher (Akk.). Artikelsiz tekil isimlerde de gerçek artikeline göre seçilir (keinen Schinken, keine Cola, kein Bier). Belirli artikelli (der/die/das) isimler veya fiiller için kein değil, nicht kullanılır.",
    example: {
      de: "Ich habe keinen Stift, keine Tasche und kein Geld. Ich habe auch keine Bücher.",
      tr: "Hiç kalemim, çantam ve param yok. Kitabım da yok."
    }
  },
  {
    id: "note_grammar_terms",
    category: "general",
    lesson: "Ders 4",
    level: "A1",
    badge: "Terimler",
    title: "Temel Dil Bilgisi Terimleri: Nomen, Artikel ve Genus",
    summary:
      "Almanca isimlerin yapısını ve artikellerini anlamak için üç temel dil bilgisi terimi kullanılır: das Nomen (isim), der Artikel (artikel) ve das Genus (dil bilgisel cinsiyet).",
    table: {
      headers: ["Terim", "Diğer Adı / Türler", "Açıklama", "Örnek"],
      rows: [
        [
          "das Nomen",
          "das Substantiv / das Hauptwort",
          "Canlıları, eşyaları veya olguları isim olarak tanımlar; Almancada isimler daima büyük harfle başlar.",
          "das Flugzeug, die Lampe"
        ],
        [
          "der Artikel",
          "der · die · das",
          "İsimden önce gelen ve isme eşlik eden sözcüklerdir; ismin dil bilgisel cinsiyetini gösterir.",
          "der Mann, die Party, das Land"
        ],
        [
          "das Genus",
          "maskulin · feminin · neutral",
          "Her ismin belirli bir dil bilgisel cinsiyeti vardır: eril (maskulin -> der), dişil (feminin -> die), nötr (neutral -> das).",
          "der Kaffee (m) · die Lampe (f) · das Getränk (n)"
        ]
      ]
    },
    tip: "Dikkat: Almancada dil bilgisel cinsiyet (Genus) biyolojik cinsiyetten bağımsız olabilir; bu yüzden her ismi artikeliyle birlikte ezberlemek gerekir.",
    example: {
      de: "Die Lampe ist feminin, das Flugzeug ist neutral.",
      tr: "Lamba dişil (die), uçak nötr (das) cinsiyettedir."
    }
  },
  {
    id: "note_definite_article",
    category: "general",
    level: "A1",
    badge: "Belirli Artikel",
    title: "Belirli Artikel: der, die, das ve Çoğul (die)",
    summary:
      "Almancada her ismin bir dil bilgisel cinsiyeti vardır ve tekilde üç belirli artikel kullanılır: eril (der), dişil (die) ve nötr (das). Çoğulda ise cinsiyet ayrımı kalkar ve tüm isimler die belirli artikelini alır. Belirli artikel, konuşanın ve dinleyenin önceden bildiği, belli bir nesne veya kişiden bahsederken kullanılır (ör. 'Wo ist die Brille?' dendiğinde herhangi bir gözlük değil, o belirli gözlük kastedilir).",
    table: {
      headers: ["Cinsiyet (Genus)", "Tekil (Singular)", "Çoğul (Plural)", "Örnek Soru ve Cevap"],
      rows: [
        [
          "Eril (maskulin)",
          "[[der]] Stift",
          "[[die]] Stifte",
          "Wo ist [[der]] Stift? – Wo sind [[die]] Stifte?"
        ],
        [
          "Dişil (feminin)",
          "[[die]] Brille",
          "[[die]] Brillen",
          "Wo ist [[die]] Brille? – Wo sind [[die]] Brillen?"
        ],
        [
          "Nötr (neutral)",
          "[[das]] Buch",
          "[[die]] Bücher",
          "Wo ist [[das]] Buch? – Wo sind [[die]] Bücher?"
        ]
      ]
    },
    tip: "İki pratik kural: 1) Bir ismin tekil artikelini kestirmenin çoğu zaman kesin bir kuralı yoktur; bu yüzden her yeni ismi artikeli ve çoğul biçimiyle birlikte öğrenin. 2) Çoğulda cinsiyet ne olursa olsun belirli artikel her zaman 'die' olur ve fiil de çoğul çekimlenir (Wo ist das Buch? → Wo sind die Bücher?).",
    example: {
      de: "Wo ist die Brille? – Die Brille ist hier. Und wo sind die Bücher? – Die Bücher sind auf dem Tisch.",
      tr: "Gözlük nerede? – Gözlük burada. Peki kitaplar nerede? – Kitaplar masanın üzerinde."
    }
  },
  {
    id: "note_indefinite_article",
    category: "general",
    level: "A1",
    badge: "Belirsiz Artikel",
    title: "Belirsiz Artikel (ein, eine) ve Belirli–Belirsiz Farkı",
    summary:
      "Belirli bir eşya veya kişiden değil de herhangi bir nesneden ya da ilk kez bahsedilen bir şeyden söz ederken belirsiz artikel (der unbestimmte Artikel: ein / eine) kullanılır. Çoğulda ise belirsiz artikel yoktur; belirsiz çoğul isimler artikelsiz kullanılır. Kime ait olduğu veya ne olduğu her iki tarafça bilinen nesnelerde ise belirli artikel (der bestimmte Artikel: der / die / das) seçilir.",
    table: {
      headers: ["Cinsiyet / Sayı", "Belirli (der bestimmte Artikel)", "Belirsiz (der unbestimmte Artikel)", "Örnek Karşılaştırma"],
      rows: [
        ["Eril (tekil)", "[[der]] Stift", "[[ein]] Stift", "Das ist [[ein]] Stift. (herhangi bir kalem)"],
        ["Dişil (tekil)", "[[die]] Brille", "[[eine]] Brille", "Das ist [[eine]] Tasche. · Das ist [[die]] Tasche von Jenny."],
        ["Nötr (tekil)", "[[das]] Buch", "[[ein]] Buch", "Das ist [[ein]] Buch. (genel / ilk kez bahsedilen)"],
        ["Çoğul (tümü)", "[[die]] Stifte · [[die]] Brillen · [[die]] Bücher", "[[—]] Stifte · Brillen · Bücher (artikelsiz)", "Das sind [[Stifte]] / [[Bücher]]."]
      ]
    },
    tip: "Hızlı ayrım: 'Das ist eine Tasche.' (herhangi bir çanta, henüz tanınmıyor) — 'Das ist die Tasche von Jenny.' (kime ait olduğu belli, belirli çanta). Çoğulda ein/eine asla kullanılmaz.",
    example: {
      de: "Was ist das? – Das ist ein Stift. Und das ist die Tasche von Jenny.",
      tr: "Bu nedir? – Bu bir kalem. Ve bu da Jenny'nin çantası."
    }
  },
  {
    id: "note_artikel_usage",
    category: "general",
    wide: true,
    level: "A1",
    badge: "Artikel",
    title: "Artikel Ne Zaman Kullanılır? (Belirli, Belirsiz ve Artikelsiz)",
    summary:
      "Tekil ve sayılabilen isimlerin önüne neredeyse her zaman bir belirleyici (der/die/das, ein/eine, mein, kein) gelir. Sayılamayan, soyut, meslek/dil veya çoğul belirsiz isimler ise artikelsiz (Nullartikel) kullanılır.",
    table: {
      headers: ["Durum", "Ne Zaman?", "Örnek"],
      rows: [
        ["Belirli ([[der / die / das]])", "İki tarafın da bildiği, belli nesne", "[[Die]] Lampe im Wohnzimmer ist hell."],
        ["Belirsiz ([[ein / eine]])", "İlk kez bahsedilen tekil, sayılabilen", "Ich habe [[eine]] Idee. · Ich nehme [[einen]] Kaffee."],
        ["Artikelsiz ([[Nullartikel]])", "Sayılamayan içecek / madde", "Ich trinke gern [[Kaffee]] ohne [[Zucker]]."],
        ["Artikelsiz ([[Nullartikel]])", "İhtiyaç ve soyut durum (haben)", "Ich habe [[Hunger]] / [[Durst]] / [[Zeit]]."],
        ["Artikelsiz ([[Nullartikel]])", "Çoğul belirsiz isimler", "Wir machen [[Fotos]]. · Ich esse gern [[Tomaten]]."],
        ["Artikelsiz ([[Nullartikel]])", "Meslek, dil, çoğu şehir ve ülke", "Er ist [[Taxifahrer]]. · Wir lernen [[Deutsch]]. · in [[Berlin]] · aus [[Spanien]]"]
      ]
    },
    tip: "Altın kural: ein/eine'nin çoğulu yoktur; çoğulda artikel düşer (eine Tomate → Tomaten). Artikelli ülkeler (die Türkei, die Schweiz) hariç şehir ve ülkeler artikelsizdir.",
    example: {
      de: "Ich nehme einen Kaffee ohne Zucker und ein Glas Wasser.",
      tr: "Şekersiz bir kahve ve bir bardak su alıyorum."
    }
  },
  {
    id: "note_possessive_articles",
    category: "general",
    level: "A1",
    badge: "İyelik Sıfatı",
    title: "İyelik Sıfatları (der Possessivartikel): Nominativ (Yalın)",
    summary:
      "İyelik sıfatı (der Possessivartikel), bir sahipliği veya aidiyeti ifade etmek için belirli (der/die/das) ya da belirsiz (ein/eine) artikel yerine kullanılır. Nominativ (Yalın) hâlde eril (der) ve nötr (das) tekil isimlerde eksiz kalır; dişil (die) tekil isimlerde ve tüm çoğul (die) isimlerde sonuna -e eki alır.",
    table: {
      headers: ["Şahıs / Cinsiyet", "Eril & Nötr (der / das)", "Dişil & Çoğul (die)", "Örnek — Nominativ (Yalın)"],
      rows: [
        { section: "Cinsiyet ve Çoğul Kuralı (mein Örneği)" },
        ["Eril (der Föhn)", "[[mein]] Föhn", "—", "Das ist [[mein]] Föhn."],
        ["Nötr (das Zimmer)", "[[mein]] Zimmer", "—", "Das ist [[mein]] Zimmer."],
        ["Dişil (die Unterhose)", "—", "mein[[e]] Unterhose", "Das ist mein[[e]] Unterhose."],
        ["Çoğul (die Bücher)", "—", "mein[[e]] Bücher", "Das sind mein[[e]] Bücher."],
        { section: "Şahıslara Göre İyelik Sıfatları (der Possessivartikel)" },
        ["ich (ben)", "mein", "mein[[e]]", "Das ist mein[[e]] Unterhose."],
        ["du (sen)", "dein", "dein[[e]]", "Ist das dein[[e]] Unterhose?"],
        ["er / es (o — eril / nötr)", "[[sein]]", "[[seine]]", "Das ist [[sein]] Zimmer. (Sebastian)"],
        ["sie (o — dişil)", "[[ihr]]", "[[ihre]]", "Das ist [[ihr]] Zimmer. (Lisa)"],
        ["wir (biz)", "unser", "unser[[e]]", "Das ist unser Zimmer."],
        ["ihr (siz — samimi)", "euer", "[[eure]]", "Das sind [[eure]] Bücher."],
        ["sie (onlar)", "ihr", "ihr[[e]]", "Das ist ihr Zimmer."],
        ["Sie (siz — resmî)", "[[Ihr]]", "[[Ihre]]", "Ist das [[Ihr]] Föhn?"]
      ]
    },
    tip: "Kritik ayrımlar: 1) sein ve ihr farkı, nesnenin değil sahibinin cinsiyetine göre belirlenir: Sebastian (er) → 'Das ist das Zimmer von Sebastian. Das ist sein Zimmer.' · Lisa (sie) → 'Das ist das Zimmer von Lisa. Das ist ihr Zimmer.' 2) 'euer' biçimi -e eki alınca ortadaki 'e' düşer (euer → eure, 'euere' değil). 3) Resmî 'Sie' için 'Ihr(e)' her zaman büyük harfle yazılır.",
    example: {
      de: "Ist das deine Unterhose? – Nein, das ist nicht seine Unterhose, das ist meine Unterhose.",
      tr: "Bu senin külotun mu? – Hayır, bu onun külotu değil, benim külotum."
    }
  },
  {
    id: "note_possessive_articles_akkusativ",
    category: "general",
    lesson: "Ders 10",
    level: "A1",
    badge: "İyelik Sıfatı",
    title: "İyelik Sıfatları (2): Akkusativ (-i Hâli)",
    summary:
      "mögen (ich mag), lieben, brauchen, lesen, an|rufen, auf|räumen ve haben gibi Akkusativ (-i Hâli) alan fiillerden sonra iyelik sıfatı da Akkusativ (-i Hâli) biçimine girer. Tekilde son ekler belirsiz artikel (einen / eine / ein) ile aynıdır; yalnızca eril (der) isimlerde -en gelir, dişil ve çoğulda -e, nötrde eksiz kalır.",
    table: {
      headers: ["Şahıs / Örnek", "Eril (der → den)", "Dişil & Çoğul (die)", "Nötr (das)"],
      rows: [
        { section: "Belirsiz Artikel ile Karşılaştırma (Akkusativ (-i Hâli))" },
        ["der Job · die Arbeit · das Büro", "einen Job → mein[[en]] Job", "eine Arbeit → mein[[e]] Arbeit", "ein Büro → mein Büro"],
        ["Çoğul (die Kollegen)", "—", "Kollegen → mein[[e]] Kollegen", "—"],
        { section: "Şahıslara Göre Akkusativ (-i Hâli) İyelik Sıfatları" },
        ["ich (ben)", "mein[[en]]", "mein[[e]]", "mein"],
        ["du (sen)", "dein[[en]]", "dein[[e]]", "dein"],
        ["er / es (o — eril / nötr)", "sein[[en]]", "sein[[e]]", "sein"],
        ["sie (o — dişil)", "ihr[[en]]", "ihr[[e]]", "ihr"],
        ["wir (biz)", "unser[[en]]", "unser[[e]]", "unser"],
        ["ihr (siz — samimi)", "[[euren]]", "[[eure]]", "euer"],
        ["sie (onlar)", "ihr[[en]]", "ihr[[e]]", "ihr"],
        ["Sie (siz — resmî)", "Ihr[[en]]", "Ihr[[e]]", "Ihr"]
      ]
    },
    tip: "Özet kural: Nominativ (Yalın) ile Akkusativ (-i Hâli) arasında yalnızca eril tekil (der) değişir (mein → meinen, euer → euren). Dişil tekil ve tüm çoğul isimler -e alır (meine Arbeit, meine Kollegen), nötr tekil eksiz kalır (mein Büro). 'euer' biçimi ek alınca ortadaki 'e' düşer (euren / eure).",
    example: {
      de: "Ich mag meinen Job, meine Arbeit, mein Büro und meine Kollegen.",
      tr: "İşimi, çalışmamı, ofisimi ve iş arkadaşlarımı seviyorum."
    }
  },
  {
    id: "note_noun_plural",
    category: "general",
    level: "A1",
    badge: "Çoğul (Plural)",
    title: "İsimlerde Çoğul (der Singular / der Plural) ve Sözlük Kısaltmaları",
    summary:
      "Tek bir kişi ya da eşya için tekil (der Singular), iki veya daha fazlası için çoğul (der Plural) kullanılır. Almancada tek bir çoğul eki yoktur; beş temel ek (-n, -en, -e, -er, -s), eksiz çoğullar ve ünlü inceltmesi (Umlaut: ä, ö, ü) bulunur. Bu yüzden her ismi tekil artikeli ve çoğuluyla birlikte öğrenmek gerekir.",
    table: {
      headers: ["Çoğul Türü", "Sözlük Kısaltması", "Tekil → Çoğul", "Açıklama"],
      rows: [
        ["-n / -en", "Brille, [[-n]] · Zahl, [[-en]]", "die Brille → die Brille[[n]] · die Zahl → die Zahl[[en]]", "Çoğu dişil isim -n veya -en alır."],
        ["-e", "Stift, [[-e]] (m.)", "der Stift → die Stift[[e]]", "Kısa tek heceli eril/nötr isimlerde yaygındır."],
        ["-er", "Kind, [[-er]] (n.)", "das Kind → die Kind[[er]]", "Çoğunlukla nötr isimlerde görülür."],
        ["-s", "Foto, [[-s]] (n.)", "das Foto → die Foto[[s]]", "Yabancı kökenli ve ünlüyle biten kelimelerde kullanılır."],
        ["Ek almaz", "Lehrer, [[-]] (m.)", "der Lehrer → die [[Lehrer]]", "Sözcük değişmez; çoğul yalnızca 'die' artikelinden anlaşılır."],
        ["Umlaut (¨)", "Buch, [[¨-er]] · Block, [[¨-e]] · Hafen, [[¨]]", "das Buch → die B[[ü]]ch[[er]] · der Notizblock → die Notizbl[[ö]]ck[[e]] · der Flughafen → die Flugh[[ä]]fen", "Sözlükteki '¨' işareti kökteki a/o/u ünlüsünün ä/ö/ü olacağını gösterir."],
        ["Çift çoğul", "Pizza, [[-en / -s]]", "die Pizza → die Pizz[[en]] / die Pizz[[as]]", "Bazı isimlerin eş anlamlı iki geçerli çoğul biçimi vardır."]
      ]
    },
    tip: "Sözlük okuma ipucu: Sözlükte 'Stift, -e (m.)' yazıyorsa eril (der) ve çoğulu 'die Stifte'; 'Buch, ¨-er (n.)' yazıyorsa nötr (das) ve çoğulu Umlaut + -er ile 'die Bücher' demektir.",
    example: {
      de: "Das ist ein Stift. Der Stift kostet 1,50 Euro. Das sind fünf Stifte. Die Stifte kosten 7,50 Euro.",
      tr: "Bu bir kalem. Kalem 1,50 Euro. Bunlar beş kalem. Kalemler 7,50 Euro."
    }
  },
  {
    id: "note_compound_words",
    category: "general",
    wide: true,
    level: "A1",
    badge: "Sözcük Yapımı",
    title: "Birleşik Sözcükler (das Kompositum) ve Artikel Kuralı",
    summary:
      "Almancada iki veya daha fazla sözcük birleştirilerek yeni anlamlı birleşik sözcükler (das Kompositum) kurulur. Sonda yer alan temel sözcük, birleşik sözcüğün hem sözcük türünü hem de artikelini belirler; baştaki belirleyici sözcük (isim, fiil kökü veya sıfat) ise anlamı ayrıntılandırır.",
    table: {
      headers: ["Bileşenler (Belirleyici + Temel)", "Birleşik Sözcük", "Anlam & Yapı"],
      rows: [
        [
          "der Spiegel + [[der]] Schrank",
          "[[der]] Spiegelschrank",
          "Aynalı dolap (isim + isim)"
        ],
        [
          "die Küche + [[der]] Schrank",
          "[[der]] Küche[[n]]schrank",
          "Mutfak dolabı (-e sonrası -n kaynaştırma sesi)"
        ],
        [
          "das Schlafzimmer + [[der]] Schrank",
          "[[der]] Schlafzimmerschrank",
          "Yatak odası dolabı"
        ],
        [
          "die Bücher + [[der]] Schrank",
          "[[der]] Bücherschrank",
          "Kitap dolabı / kitaplık"
        ],
        [
          "schlafen + [[das]] Zimmer",
          "[[das]] Schlafzimmer",
          "Yatak odası (fiil kökü + isim)"
        ],
        [
          "tanken + [[die]] Stelle",
          "[[die]] Tankstelle",
          "Benzin istasyonu (fiil kökü + isim)"
        ],
        [
          "hoch + [[das]] Haus",
          "[[das]] Hochhaus",
          "Gökdelen (sıfat + isim)"
        ]
      ]
    },
    tip: "Altın kural: Birleşik ismin artikeli her zaman EN SONDAKİ temel sözcüğün artikelidir (die Küche + der Schrank → der Küchenschrank). İki sözcük arasında bazen -n-, -s-, -es-, -ens- veya -er- kaynaştırma sesi gelebilir; bunları ayrı kural olarak ezberlemek yerine sözcüğü bütün hâlinde öğrenmek yeterlidir.",
    example: {
      de: "Der Küchenschrank ist neu und das Schlafzimmer ist sehr ruhig.",
      tr: "Mutfak dolabı yeni ve yatak odası çok sakin."
    }
  },
  {
    id: "note_word_formation_professions",
    category: "general",
    lesson: "Ders 10",
    level: "A1",
    badge: "Sözcük Oluşumu",
    title: "Sözcük Oluşumu: Meslek Adları (Eril / Dişil ve Çoğul)",
    summary:
      "Almancada kadınlar ve erkekler için meslek adları ayrıdır. Dişil biçim çoğunlukla eril biçime -in eki getirilerek yapılır ve eril çoğulların aksine -in ile biten tüm dişil meslek adlarının çoğulu her zaman düzenlidir (-innen). Bazı mesleklerde ünlü değişimi (Umlaut) görülür veya tamamen farklı bir çift kullanılır.",
    table: {
      headers: ["Kural / Grup", "Eril (Tekil / Çoğul)", "Dişil (Tekil / Çoğul)", "Not"],
      rows: [
        { section: "Standart -in Eki (-in → -innen)" },
        ["Düzenli + -in", "der Lehrer · die Lehrer", "die Lehrer[[in]] · die Lehrer[[innen]]", "Dişil çoğul daima -innen"],
        ["Düzenli + -in", "der Ingenieur · die Ingenieure", "die Ingenieur[[in]] · die Ingenieur[[innen]]", "Eril -e, dişil -innen"],
        ["Düzenli + -in", "der Pilot · die Piloten", "die Pilot[[in]] · die Pilot[[innen]]", "Eril -en, dişil -innen"],
        ["-e ile biten (-e → -in)", "der Computerexpert[[e]] · die Computerexperten", "die Computerexpert[[in]] · die Computerexpert[[innen]]", "Sondaki -e düşer, -in gelir"],
        { section: "Umlaut (a → ä / o → ö) + -in Alanlar" },
        ["a → ä + -in", "der Arzt · die [[Ä]]rzte", "die [[Ä]]rzt[[in]] · die [[Ä]]rzt[[innen]]", "Ünlü inceltmesi (Umlaut)"],
        ["o → ö + -in", "der Koch · die K[[ö]]che", "die K[[ö]]ch[[in]] · die K[[ö]]ch[[innen]]", "Ünlü inceltmesi (Umlaut)"],
        ["a → ä + -in", "der Anwalt · die Anw[[ä]]lte", "die Anw[[ä]]lt[[in]] · die Anw[[ä]]lt[[innen]]", "Ünlü inceltmesi (Umlaut)"],
        { section: "Farklı Kurulan Çiftler ve Nötr Çoğul" },
        ["-mann ↔ -frau", "der Bankkauf[[mann]] · die Bankkauf[[männer]]", "die Bankkauf[[frau]] · die Bankkauf[[frauen]]", "Nötr çoğul: Bankkauf[[leute]]"],
        ["Farklı çift", "der Kranken[[pfleger]] · die Krankenpfleger", "die Kranken[[schwester]] · die Krankenschwestern", "Farklı sözcüklerle kurulur"]
      ]
    },
    tip: "Karma gruplar (kadın + erkek): Geleneksel olarak eril çoğul kullanılsa da günümüzde kapsayıcılık için iki biçim birlikte ('Viele Ärzte und Ärztinnen arbeiten auch nachts.') veya cinsiyetten bağımsız nötr çoğul ('Bankkaufleute arbeiten in einer Bank.') giderek daha yaygın kullanılır.",
    example: {
      de: "Viele Ärzte und Ärztinnen arbeiten auch nachts. Bankkaufleute arbeiten in einer Bank.",
      tr: "Birçok erkek ve kadın doktor geceleri de çalışır. Banka çalışanları bir bankada çalışır."
    }
  },
  {
    id: "note_adjectives_sein",
    category: "general",
    level: "A1",
    badge: "Sıfatlar",
    title: "Sıfatlar (das Adjektiv) ve sein Fiiliyle Kullanımı",
    summary:
      "Sıfatlar (das Adjektiv) bir canlıyı, nesneyi veya durumu tarif eder ve cümle başı hariç daima küçük harfle yazılır. Sıkça çekimli sein fiilinden hemen sonra gelir (Özne + sein + sıfat); bu konumda sıfat hiçbir ek almaz, yalın hâlinde kalır.",
    table: {
      headers: ["Özne", "sein (çekimli)", "Sıfat", "Zıt Anlamlı Çift"],
      rows: [
        ["Nico", "ist", "[[groß]]", "[[groß]] (uzun / büyük) ↔ [[klein]] (kısa / küçük)"],
        ["Das Auto", "ist", "[[alt]]", "[[alt]] (eski / yaşlı) ↔ [[neu]] (yeni)"],
        ["Die Wohnung", "ist", "[[billig]]", "[[billig]] (ucuz) ↔ [[teuer]] (pahalı)"],
        ["Das Haus", "ist", "[[alt]]", "Özne tekil/çoğul olsa da sıfat ek almaz"]
      ]
    },
    tip: "İki pratik kural: 1) Sıfatları zıt anlamlılarıyla birlikte öğrenmek (groß ↔ klein, alt ↔ neu, billig ↔ teuer) hafızada tutmayı kolaylaştırır. 2) sein fiilinden sonra gelen sıfat öznenin cinsiyetine veya çoğul olmasına göre değişmez (Das Auto ist neu · Die Autos sind neu).",
    example: {
      de: "Nico ist groß und Emma ist klein. Das Auto ist alt, aber das Fahrrad ist neu.",
      tr: "Nico uzun, Emma ise kısa. Araba eski ama bisiklet yeni."
    }
  },
  {
    id: "note_negation_nicht",
    category: "general",
    wide: true,
    level: "A1",
    badge: "Olumsuzluk",
    title: "Olumsuzluk: nicht (Sıfatlar, Fiiller ve kein Farkı)",
    summary:
      "Sıfatlar 'nicht' ile olumsuz hâle getirilir ve 'nicht' doğrudan olumsuzlanan sıfatın hemen önüne konur (Das Zimmer ist nicht groß.). Aynı şekilde fiilleri, zarfları ve belirli artikelli (der/die/das) isimleri de 'nicht' olumsuz yapar; belirsiz veya artikelsiz isimler için ise 'kein' kullanılır.",
    table: {
      headers: ["Olumsuzlanan Öğe", "Olumlu / Karşıt Cümle", "nicht ile Olumsuz"],
      rows: [
        [
          "Sıfat (Adjektiv)",
          "Das Zimmer ist klein.",
          "Das Zimmer ist [[nicht]] groß."
        ],
        [
          "Sıfat (Adjektiv)",
          "Das Zimmer ist dunkel.",
          "Das Zimmer ist [[nicht]] hell."
        ],
        [
          "Fiil (Verb)",
          "Ich komme heute.",
          "Ich komme heute [[nicht]]."
        ],
        [
          "Belirli artikelli isim",
          "Das ist das Auto von Lisa.",
          "Das ist [[nicht]] das Auto von Lisa."
        ]
      ]
    },
    tip: "Kısa ayrım: Sıfatları, fiilleri ve belirli artikelli (der/die/das) isimleri 'nicht' olumsuz yapar ve sıfatın hemen önüne gelir. Belirsiz (ein/eine) veya artikelsiz isimleri ise 'kein' olumsuz yapar (Das ist kein Fahrrad).",
    example: {
      de: "Das Zimmer ist nicht groß und nicht hell — es ist klein und dunkel.",
      tr: "Oda büyük ve aydınlık değil — küçük ve karanlık."
    }
  },
  {
    id: "note_negation_nicht_kein",
    category: "general",
    lesson: "Ders 12",
    wide: true,
    level: "A1",
    badge: "Olumsuzluk",
    title: "Olumsuz Yapma: nicht ve kein (Konum ve Ayrım)",
    summary:
      "'nicht' ile tek bir sözcük/sözcük grubu veya tüm cümle olumsuz yapılabilir: yalnızca belirli bir öğeyi olumsuzladığında o öğenin hemen önünde yer alır; tüm cümleyi olumsuzladığında ise çoğunlukla cümlenin olabildiğince sonuna (ikinci fiil/mastar varsa ondan hemen önce) konur. Belirsiz artikeli (ein/eine) olan veya artikelsiz isimler ise 'kein' ile olumsuz yapılır.",
    table: {
      headers: ["Durum / Kural", "Soru / Olumlu Cümle", "Olumsuz Cümle"],
      rows: [
        { section: "nicht: Sözcük veya Sözcük Grubunu Olumsuzlama (hemen önünde)" },
        [
          "Belirli artikelli isim (der / die / das)",
          "Sind das die Birnen von Klara?",
          "Nein, das sind [[nicht]] die Birnen von Klara."
        ],
        [
          "Sıfat (Adjektiv)",
          "Sind die Birnen frisch?",
          "Nein, die Birnen sind [[nicht]] frisch."
        ],
        [
          "Zarf (Adverb)",
          "Isst Inge gerne Birnen?",
          "Nein, Inge isst [[nicht]] gerne Birnen."
        ],
        { section: "nicht: Tüm Cümleyi Olumsuzlama (sona yakın / mastardan önce)" },
        [
          "Tek fiilli cümle",
          "Isst Inge die Birnen?",
          "Nein, Inge isst die Birnen [[nicht]]."
        ],
        [
          "İki fiilli / modal cümle",
          "Möchte Inge die Birnen essen?",
          "Nein, sie möchte die Birnen [[nicht]] essen."
        ],
        { section: "kein: Belirsiz Artikelli ve Artikelsiz İsimler" },
        [
          "Belirsiz artikelli isim (ein / eine)",
          "Ist das ein Apfel?",
          "Nein, das ist [[kein]] Apfel. Das ist eine Birne."
        ],
        [
          "Artikelsiz isim (çoğul / sayılamayan)",
          "Isst Inge Birnen?",
          "Nein, Inge isst [[keine]] Birnen."
        ]
      ]
    },
    tip: "Kısa kural: 'kein' sözcüğü ismin cinsiyetine ve hâline göre — Nominativ (Yalın), Akkusativ (-i Hâli), Dativ (-e / -de / -den) — form değiştirir; tekilde belirsiz artikel (ein/eine) ile aynı çekim eklerini alır, çoğulda ise 'keine' / 'keinen' olur.",
    example: {
      de: "Ist das ein Apfel? – Nein, das ist kein Apfel, und die Birnen sind nicht frisch.",
      tr: "Bu bir elma mı? – Hayır, bu bir elma değil ve armutlar taze değil."
    }
  },
  {
    id: "note_zu_adjective",
    category: "general",
    wide: true,
    level: "A1",
    badge: "Sıfatlar",
    title: "Derecelendirme: zu + Sıfat (Gereğinden Fazla)",
    summary:
      "Bir sıfatın hemen önüne 'zu' getirildiğinde bir şeyin ölçüsünün, büyüklüğünün veya yoğunluğunun uygun, yeterli ya da kabul edilebilir olmadığı anlatılır ('gereğinden fazla / aşırı ...'). Olumlu yoğunluk bildiren 'sehr' (çok) ile karıştırmayın: 'sehr groß' tarafsız/olumlu, 'zu groß' ise uyumsuzluk taşır.",
    table: {
      headers: ["Kalıp", "Örnek Cümle", "Taşıdığı Anlam"],
      rows: [
        [
          "[[zu]] + klein",
          "Das Haus ist schön, aber es ist [[zu]] klein.",
          "Gereğinden fazla küçük (ihtiyaca yetmiyor)."
        ],
        [
          "[[zu]] + groß",
          "Das Haus ist schön, aber es ist [[zu]] groß.",
          "Gereğinden fazla büyük (uygun değil)."
        ],
        [
          "[[zu]] + teuer",
          "Das Haus ist [[zu]] teuer.",
          "Ölçüsüz pahalı veya bütçe yetmiyor."
        ],
        [
          "[[sehr]] ↔ [[zu]]",
          "Die Wohnung ist [[sehr]] groß. ↔ Die Wohnung ist [[zu]] groß.",
          "sehr = çok (olumlu/tarafsız) · zu = aşırı (uygun değil)."
        ]
      ]
    },
    tip: "İki olası anlam: 'Das Haus ist zu teuer' hem (1) fiyatın ölçüsüz yüksek olduğunu hem de (2) fiyat normal olsa bile bütçenin yetmediğini anlatabilir. 'zu' her zaman sıfatın hemen önüne gelir.",
    example: {
      de: "Das Haus ist schön, aber es ist zu groß und leider zu teuer.",
      tr: "Ev güzel ama gereğinden fazla büyük ve maalesef aşırı pahalı."
    }
  },
  {
    id: "note_sentence_order",
    category: "general",
    level: "A1",
    badge: "Cümle Yapısı",
    title: "Cümle Dizilimi: Bildirme ve Soru Cümleleri",
    summary:
      "Türkçede fiil genellikle cümle sonundadır; Almancada ise çekimli fiilin yeri cümle türüne göre kesin kurallara bağlıdır. Düz bildirme cümlesinde (der Aussagesatz) ve açık uçlu W-sorusunda (die W-Frage) çekimli fiil her zaman 2. sırada, evet–hayır sorusunda (die Satzfrage) ise her zaman 1. sırada (en başta) yer alır.",
    table: {
      headers: ["Cümle Türü", "1. Sıra", "2. Sıra", "3. Sıra ve Devamı"],
      rows: [
        [
          "Bildirme (Aussagesatz)",
          "Ich (özne)",
          "[[komme]] (fiil)",
          "aus Spanien."
        ],
        [
          "Bildirme (Aussagesatz)",
          "Hamburg (özne)",
          "[[liegt]] (fiil)",
          "im Norden von Deutschland."
        ],
        [
          "Bildirme (vurgulu öge başta)",
          "Heute (zaman)",
          "[[wohne]] (fiil)",
          "ich in Berlin. (özne fiilden hemen sonra)"
        ],
        [
          "W-Sorusu (W-Frage)",
          "Woher (W-sözcüğü)",
          "[[kommst]] (fiil)",
          "du? (özne)"
        ],
        [
          "W-Sorusu (W-Frage)",
          "Wo (W-sözcüğü)",
          "[[liegt]] (fiil)",
          "Hamburg? (özne)"
        ],
        [
          "Evet–Hayır (Satzfrage)",
          "[[Kommst]] (fiil)",
          "du (özne)",
          "aus Spanien?"
        ],
        [
          "Evet–Hayır (Satzfrage)",
          "[[Ist]] (fiil)",
          "Berlin (özne)",
          "eine Stadt?"
        ]
      ]
    },
    tip: "Dönüşüm kuralı: Bir bildirme cümlesini evet–hayır sorusuna çevirmek için özne ile çekimli fiilin yerini değiştirin (Berlin ist eine Stadt. → Ist Berlin eine Stadt?). Kişi değişiyorsa fiil çekimini yeni özneye göre güncelleyin (Ich wohne in Sevilla. → Wohnst du in Sevilla?). W-sorularına (Wo, Woher, Wie, Wer, Was) asla Ja/Nein ile cevap verilmez; doğrudan istenen bilgi söylenir.",
    example: {
      de: "Woher kommst du? – Ich komme aus Spanien. Wohnst du in Sevilla? – Ja, ich wohne in Sevilla.",
      tr: "Nereden geliyorsun? – İspanya'dan geliyorum. Sevilla'da mı oturuyorsun? – Evet, Sevilla'da oturuyorum."
    }
  },
  {
    id: "note_statement_inversion",
    category: "general",
    level: "A1",
    badge: "Söz Dizimi",
    title: "Bildirme Cümlesinde Vurgu: Zaman, Yer veya Nesne Başta",
    summary:
      "Bildirme cümlesinde çekimli fiilin yeri daima 2. sıradadır; ancak 1. sırada her zaman özne olmak zorunda değildir. Zaman, yer veya nesneyi vurgulamak için cümle başına alabilirsiniz. Bu durumda fiil 2. sıradaki yerini korur, özne ise hemen fiilden sonra (3. sıraya) geçer.",
    table: {
      headers: ["1. Sıra (Tek Öge)", "2. Sıra (Fiil)", "3. Sıra", "4. Sıra ve Devamı"],
      rows: [
        ["Ich (özne)", "[[bin]]", "jetzt", "in Deutschland."],
        ["Jetzt (zaman vurgusu)", "[[bin]]", "[[ich]]", "in Deutschland."],
        ["Man (özne)", "[[isst]]", "in Frankreich", "viel Käse."],
        ["In Frankreich (yer vurgusu)", "[[isst]]", "[[man]]", "viel Käse."],
        ["Man (özne)", "[[isst]]", "in Italien", "Pizza."],
        ["In Italien (yer vurgusu)", "[[isst]]", "[[man]]", "Pizza."],
        ["Pizza (nesne vurgusu)", "[[isst]]", "[[man]]", "in Italien."]
      ]
    },
    tip: "Kritik kural: 1. sıra 'tek kelime' değil, 'tek cümle ögesi' demektir. 'In Frankreich' veya 'In Italien' iki sözcükten oluşsa da ayrılmaz tek bir yer ögesidir; ikisi birlikte 1. sırayı doldurur ve çekimli fiil hemen ardından 2. sırada gelir (In Frankreich isst man..., In Frankreich man isst değil!).",
    example: {
      de: "Ich bin jetzt in Deutschland. Jetzt bin ich in Deutschland. In Frankreich isst man viel Käse.",
      tr: "Ben şimdi Almanya'dayım. Şimdi Almanya'dayım. Fransa'da çok peynir yenir."
    }
  },
  {
    id: "note_sentence_bracket_multi_verb",
    category: "general",
    lesson: "Ders 10",
    level: "A1",
    badge: "Cümle Çerçevesi",
    title: "Cümle Yapısı: Çok Sözcüklü Yüklemler (Satzklammer)",
    summary:
      "Bir bildirim cümlesinde birden çok fiil veya ayrılan bir fiil parçası (modal fiil + mastar ya da ayrılabilen fiil) varsa: 1) Çekimli fiil daima 2. sırada durur, 2) Diğer fiil (mastar) veya ayrılan ön ek cümlenin en sonuna gider ve özneye göre hiç değişmeden hep aynı kalır.",
    table: {
      headers: ["1. Sıra", "2. Sıra (Çekimli Fiil)", "Orta Alan", "Cümle Sonu (Değişmez)"],
      rows: [
        { section: "Normal Dizilim (Özne 1. Sırada)" },
        ["Ich", "[[muss]]", "morgen", "[[arbeiten]]."],
        ["Du", "[[musst]]", "morgen", "[[arbeiten]]."],
        ["Ich", "[[stehe]]", "jetzt", "[[auf]]."],
        ["Er", "[[steht]]", "jetzt", "[[auf]]."],
        ["Ich", "[[muss]]", "jetzt", "[[aufstehen]]."],
        ["Ihr", "[[müsst]]", "jetzt", "[[aufstehen]]."],
        { section: "Devrik Dizilim (Zaman 1. Sırada — Çerçeve Değişmez)" },
        ["Morgen", "[[muss]]", "ich", "[[arbeiten]]."],
        ["Jetzt", "[[stehe]]", "ich", "[[auf]]."],
        ["Jetzt", "[[muss]]", "ich", "[[aufstehen]]."]
      ]
    },
    tip: "Altın kural (Satzklammer): Cümle ögeleri yer değiştirse de 2. sıradaki çekimli fiil ile cümle sonundaki ikinci parça yerinden oynamaz. Dikkat: Ayrılabilen fiil tek başınayken ön ek sona gider ('Ich stehe jetzt auf.'), ancak modal fiille birlikte kullanıldığında mastar hâlinde bitişik olarak sona gider ('Ich muss jetzt aufstehen.').",
    example: {
      de: "Morgen muss ich arbeiten. Jetzt stehe ich auf. Jetzt muss ich aufstehen.",
      tr: "Yarın çalışmak zorundayım. Şimdi kalkıyorum. Şimdi kalkmak zorundayım."
    }
  },
  {
    id: "note_gehen_infinitive",
    category: "general",
    lesson: "Ders 12",
    level: "A1",
    badge: "Fiil Kalıbı",
    title: "Fiil Kalıbı: gehen + Mastar (Infinitiv)",
    summary:
      "Başka bir yerde bir eylem yapmak üzere bir yerden ayrılıp gitmeyi anlatırken gehen fiili ikinci bir fiille birlikte kullanılır (arbeiten gehen, einkaufen gehen, spazieren gehen, angeln gehen, schwimmen gehen, schlafen gehen). Bu kalıpta gehen özneye göre çekimlenip 2. sırada yer alır; ikinci fiil ise mastar hâlde (Infinitiv) cümlenin en sonuna gider.",
    table: {
      headers: [
        "Sabit Kalıp",
        "1. Sıra",
        "2. Sıra (gehen)",
        "Orta Alan + Mastar (Son)"
      ],
      rows: [
        ["arbeiten gehen (işe gitmek)", "Ich", "[[gehe]]", "morgen [[arbeiten]]."],
        ["spazieren gehen (yürüyüşe çıkmak)", "Inge", "[[geht]]", "im Park [[spazieren]]."],
        ["angeln gehen (balık tutmaya gitmek)", "Wir", "[[gehen]]", "gerne [[angeln]]."],
        ["schwimmen gehen (yüzmeye gitmek)", "Ich", "[[gehe]]", "gerne [[schwimmen]]."],
        ["einkaufen gehen (alışverişe gitmek)", "Sie", "[[geht]]", "am Samstag [[einkaufen]]."],
        ["schlafen gehen (uyumaya gitmek)", "Die Kinder", "[[gehen]]", "um neun Uhr [[schlafen]]."]
      ]
    },
    tip: "Kısa kural: gehen + mastar kalıbı tıpkı modal fiiller gibi cümle çerçevesi (Satzklammer) kurar — gehen 2. sırada çekimlenir, ikinci fiil 'zu' almadan mastar hâlde en sonda durur ('Ich gehe morgen arbeiten.'). Ayrılabilen 'einkaufen' fiili mastar olduğu için bölünmez ('Wir gehen einkaufen.').",
    example: {
      de: "Gehst du gerne schwimmen? – Ja, ich gehe gerne schwimmen, und am Sonntag gehen wir angeln.",
      tr: "Yüzmeye gitmeyi sever misin? – Evet, yüzmeye gitmeyi severim; pazar günü de balık tutmaya gidiyoruz."
    }
  },
  {
    id: "note_sentence_terms",
    category: "general",
    level: "A1",
    badge: "Terimler",
    title: "Cümle Terimleri: Subjekt, Aussagesatz, W-Frage ve Satzfrage",
    summary:
      "Almanca dil bilgisi kaynaklarında ve alıştırmalarda cümlenin öznesi ile üç temel cümle türü bu dört terimle adlandırılır. Terimleri artikelleriyle bilmek, cümlede fiilin 1. sırada mı yoksa 2. sırada mı duracağını anında ayırt etmenizi sağlar.",
    table: {
      headers: ["Terim", "Türkçe / Diğer Adı", "Açıklama", "Örnek"],
      rows: [
        [
          "[[das Subjekt]]",
          "Özne (der Satzgegenstand)",
          "Cümlede eylemi yapan veya merkezde olan kişi, nesne ya da olgudur; genelde isim veya zamirdir ve fiilin çekimini belirler.",
          "[[Ich]] wohne in Sevilla. · [[Hamburg]] liegt im Norden."
        ],
        [
          "[[der Aussagesatz]]",
          "Bildirme (düz) cümlesi",
          "Bir olgu hakkında bilgi verir veya bir durumu tanımlar. Çekimli fiil daima 2. sıradadır; 1. sırada genelde özne bulunur.",
          "Berlin [[ist]] eine Stadt."
        ],
        [
          "[[die W-Frage]]",
          "W-sorusu (açık uçlu soru)",
          "Belirli bir bilgi sorar; \"Ja\" veya \"Nein\" ile cevaplanamaz. W ile başlayan soru sözcüğü 1. sırada, çekimli fiil 2. sıradadır.",
          "[[Woher]] kommst du? – Ich komme aus Spanien."
        ],
        [
          "[[die Satzfrage]]",
          "Evet–hayır sorusu (die Ja-Nein-Frage)",
          "\"Ja\" (evet) veya \"Nein\" (hayır) ile cevaplanabilir. Soru sözcüğü yoktur; çekimli fiil 1. sırada, özne 2. sıradadır.",
          "[[Kommst]] du aus Italien? – Nein, ich komme aus Spanien."
        ]
      ]
    },
    tip: "Hızlı kontrol: Cümle Wo/Woher/Wie/Wer/Was ile başlıyorsa die W-Frage (fiil 2. sırada), doğrudan çekimli fiille başlıyorsa die Satzfrage (cevap Ja/Nein), özne veya zaman/yer ögesiyle başlıyorsa der Aussagesatz (fiil 2. sırada) kurulmuştur.",
    example: {
      de: "Liegt Hamburg im Norden von Deutschland? – Ja, Hamburg liegt im Norden.",
      tr: "Hamburg Almanya'nın kuzeyinde mi bulunuyor? – Evet, Hamburg kuzeyde bulunuyor."
    }
  },
  {
    id: "note_imperativ_sie",
    category: "general",
    lesson: "Ders 11",
    level: "A1",
    badge: "Emir Kipi",
    title: "Emir Kipi (der Imperativ): Resmî Kullanım (Sie)",
    summary:
      "Emir kipi (der Imperativ) rica, talep, yön tarifi veya emir ifade eder. Birine 'Sie' ile hitap ediliyorsa resmî emir kipi kullanılır: Çekimli fiil cümlenin en başına (1. pozisyon), 'Sie' zamiri ise hemen fiilin arkasına gelir.",
    table: {
      headers: [
        "Cümle Türü",
        "1. Pozisyon",
        "2. Pozisyon",
        "Devamı / Not"
      ],
      rows: [
        { section: "Bildirme Cümlesi → Resmî Emir Cümlesi (Sie)" },
        [
          "Bildirme cümlesi",
          "Sie",
          "gehen",
          "geradeaus."
        ],
        [
          "Emir cümlesi (Imperativ)",
          "[[Gehen]]",
          "[[Sie]]",
          "geradeaus."
        ],
        [
          "Bildirme cümlesi",
          "Sie",
          "überqueren",
          "den Schillerplatz."
        ],
        [
          "Emir cümlesi (Imperativ)",
          "[[Überqueren]]",
          "[[Sie]]",
          "den Schillerplatz."
        ],
        { section: "Düzensiz İstisna: sein Fiili" },
        [
          "Bildirme cümlesi",
          "Sie",
          "sind",
          "pünktlich."
        ],
        [
          "Emir cümlesi (Imperativ)",
          "[[Seien]]",
          "[[Sie]]",
          "pünktlich! (sein → [[Seien Sie]])"
        ]
      ]
    },
    tip:
      "Dil bilgisi terimi — der Imperativ: Emir kipi, fiilin özel bir kullanım biçimidir; rica, talep, yol tarifi veya emir ifade eder. Resmî emir kipinde 'Sie' zamiri her zaman söylenir ve yazılır; 'bitte' eklenerek ifade daha nazik hâle getirilir ('Gehen Sie bitte geradeaus.').",
    example: {
      de: "Gehen Sie geradeaus, überqueren Sie den Schillerplatz und seien Sie bitte pünktlich!",
      tr: "Dümdüz gidin, Schillerplatz'ı karşıya geçin ve lütfen dakik olun!"
    }
  },
  {
    id: "note_instructions_imperativ_infinitiv",
    category: "general",
    lesson: "Ders 13",
    level: "A1",
    badge: "Talimat",
    title: "Talimatlar: Resmî Emir Kipi (Sie) ve Mastar (der Infinitiv)",
    summary:
      "Talimatları (ör. yemek tarifleri veya kullanım kılavuzları) ifade etmenin iki yaygın yolu vardır: Resmî emir kipinde çekimli fiil 1. pozisyona, 'Sie' zamiri hemen arkasına gelir. Yazılı talimatlarda ise özne çıkarılarak mastar (der Infinitiv) kullanılabilir; bu durumda fiil cümlenin en sonuna gider.",
    table: {
      headers: [
        "Kullanım",
        "1. Pozisyon / Başlangıç",
        "2. Pozisyon / Orta",
        "Son / Devamı"
      ],
      rows: [
        { section: "Resmî Emir Kipi (Sie — Fiil 1. Pozisyonda)" },
        ["Emir (Sie)", "[[Schneiden]]", "[[Sie]]", "den Käse in Würfel."],
        ["Emir (Sie)", "[[Legen]]", "[[Sie]]", "den Käse auf die Pizza."],
        ["Emir (Sie)", "[[Schieben]]", "[[Sie]]", "die Pizza in den Ofen."],
        {
          section:
            "Mastar ile Yazılı Talimat (der Infinitiv — Özne Yok, Fiil Sonda)"
        },
        ["Mastar (Infinitiv)", "Den Käse", "in Würfel", "[[schneiden]]."],
        ["Mastar (Infinitiv)", "Den Käse", "auf die Pizza", "[[legen]]."],
        ["Mastar (Infinitiv)", "Die Pizza", "in den Ofen", "[[schieben]]."]
      ]
    },
    tip: "Dil bilgisi terimi — der Infinitiv: Mastar, fiilin ek almamış ve çekimlenmemiş temel hâlidir; sözlüklerde ve kelime listelerinde bu biçimde yer alır ve Almancada genellikle -(e)n ile biter (schneiden, legen, schieben). Yemek tariflerinde öznesiz mastar kullanımı çok yaygındır.",
    example: {
      de: "Den Käse in Würfel schneiden, auf die Pizza legen und die Pizza in den Ofen schieben.",
      tr: "Peyniri küp küp doğrayın, pizzanın üzerine koyun ve pizzayı fırına sürün."
    }
  },
  {
    id: "note_pronoun_man",
    category: "general",
    level: "A1",
    badge: "Belgisiz Zamir",
    title: "Belgisiz Zamir: man (Indefinitpronomen) ve der Mann Farkı",
    summary:
      "das Indefinitpronomen (belgisiz zamir), bir eylemi tam olarak kimin veya kaç kişinin yaptığının bilinmediği ya da genel tutulduğu durumlarda kullanılır. Almancada en yaygın belgisiz zamir olan man ('insanlar / herkes / genel olarak ... yapılır'), çoğul bir grubu anlatsa bile dil bilgisi bakımından her zaman 3. tekil şahıs (er/sie/es) gibi çekimlenir.",
    table: {
      headers: ["Kullanım / Karşılaştırma", "Özellik", "Örnek Cümle", "Türkçe Anlamı"],
      rows: [
        [
          "Belirli kişi (Nico / er)",
          "3. tekil şahıs çekimi",
          "Nico / Er [[isst]] gern Gazpacho.",
          "Nico / O severek gazpaço yer."
        ],
        [
          "Genel bildirim ([[man]])",
          "Her zaman er/sie/es gibi tekil çekim",
          "[[Man]] [[isst]] in Spanien gern Gazpacho.",
          "İspanya'da severek gazpaço yenir."
        ],
        [
          "Vurgulu cümlede ([[man]])",
          "Fiil 2. sırada, man fiilden sonra 3. sırada",
          "In Deutschland [[spricht]] [[man]] Deutsch.",
          "Almanya'da Almanca konuşulur."
        ],
        [
          "[[man]] vs [[der Mann]]",
          "man: tek n, küçük harf, zamir · der Mann: çift nn, büyük harf, isim",
          "[[Man]] trinkt hier Kaffee. · [[Der Mann]] trinkt Kaffee.",
          "Burada kahve içilir. · Adam kahve içiyor."
        ]
      ]
    },
    tip: "Yazım tuzağına dikkat: Tek n ile yazılan 'man' belgisiz zamirdir (cümle başı hariç küçük harfle yazılır, artikeli yoktur). Çift nn ile yazılan 'der Mann' ise 'adam / erkek' anlamına gelen isimdir ve her zaman büyük harfle başlar. Ayrıca 'man' ile fiil hiçbir zaman çoğul çekimlenmez (man essen değil, man isst!).",
    example: {
      de: "Man isst in Spanien gern Gazpacho und in Deutschland spricht man Deutsch.",
      tr: "İspanya'da severek gazpaço yenir ve Almanya'da Almanca konuşulur."
    }
  },
  {
    id: "note_pronoun_es",
    category: "general",
    lesson: "Ders 14",
    wide: true,
    level: "A1",
    badge: "Zamir",
    title: "Zamir: es (Şahıs Zamiri ve Kişisiz Biçimsel Özne)",
    summary:
      "es şahıs zamiri iki temel işlevde kullanılır: (1) Nötr (das) bir ismin yerini tutarak cümleyi kısaltır (das Buch → es). (2) Hava durumu ve kişisiz yapılarda somut bir ismin yerini almadan cümlenin zorunlu biçimsel öznesi olur.",
    table: {
      headers: ["İşlev", "Açıklama", "Örnek Cümle", "Türkçe"],
      rows: [
        [
          "Şahıs zamiri (das → [[es]])",
          "Nötr bir ismin yerini alır",
          "Wo ist das Buch? – [[Es]] ist in der Tasche.",
          "Kitap nerede? – Çantada."
        ],
        [
          "Kişisiz hava fiilleri",
          "Somut özne olmadan biçimsel özne + 3. tekil çekim",
          "[[Es]] [[regnet]]. / [[Es]] [[schneit]].",
          "Yağmur yağıyor. / Kar yağıyor."
        ],
        [
          "Hava durumu ([[es]] + sein)",
          "Sıfatla hava veya ortam durumunu tanımlar",
          "[[Es]] [[ist]] sonnig / bewölkt / neblig.",
          "Hava güneşli / bulutlu / sisli."
        ],
        [
          "Zaman başta (devrik sıra)",
          "Vurguda [[es]] çekimli fiilden sonra 3. sıraya kayar",
          "Heute [[regnet]] [[es]] den ganzen Tag.",
          "Bugün bütün gün yağmur yağıyor."
        ]
      ]
    },
    tip: "Türkçede 'Yağmur yağıyor' veya 'Hava bulutlu' derken özne gizli kalabilir; ancak Almancada cümlede mutlaka biçimsel özne 'es' (3. tekil şahıs çekimiyle) bulunmalıdır.",
    example: {
      de: "Im Herbst ist es morgens oft neblig und es regnet viel.",
      tr: "Sonbaharda sabahları hava sık sık sisli olur ve çok yağmur yağar."
    }
  },
  {
    id: "note_wer_was",
    category: "general",
    lesson: "Ders 4",
    level: "A1",
    badge: "Soru",
    title: "Soru Sözcükleri: wer (Kişi) ve was (Nesne / Olay)",
    summary:
      "İnsanlar hakkında soru soruluyorsa wer (kim), insanlar dışındaki nesneler, kavramlar veya eylemler hakkında soru soruluyorsa was (ne) soru sözcüğü kullanılır.",
    table: {
      headers: ["Soru Sözcüğü", "Kullanım Alanı", "Örnek Soru", "Örnek Cevap"],
      rows: [
        ["wer (kim)", "İnsanlar / kişiler için", "Wer ist denn das?", "Das ist Lukas."],
        ["was (ne)", "Nesneler, kavramlar ve eylemler için", "Was machst du hier?", "Ich trinke einen Tee."]
      ]
    },
    tip: "Kısa kural: Cevapta bir kişi varsa wer, bir eşya, kavram veya eylem varsa was kullanılır.",
    example: {
      de: "Wer ist denn das? Und was ist das auf dem Tisch?",
      tr: "Bu da kim? Ve masanın üzerindeki bu şey ne?"
    }
  },
  {
    id: "note_interrogative_welch",
    category: "general",
    lesson: "Ders 12",
    level: "A1",
    badge: "Soru",
    title: "Soru Sözcükleri: welch- (Nominativ (Yalın) · Akkusativ (-i Hâli) · Dativ (-e / -de / -den))",
    summary:
      "welch- (hangi) soru sözcüğü belirli bir kişiyi ya da nesneyi sorarken veya birden fazla seçenek arasından seçim yaparken kullanılır. Bir isimden önce gelir ve Nominativ (Yalın), Akkusativ (-i Hâli) ve Dativ (-e / -de / -den) hâllerinde belirli artikellerle (der / die / das / den / dem) aynı son ekleri alır.",
    table: {
      headers: [
        "Cinsiyet / Sayı",
        "Nominativ (Yalın)",
        "Akkusativ (-i Hâli)",
        "Dativ (-e / -de / -den)",
        "Örnek Soru"
      ],
      rows: [
        [
          "Eril (der → den → dem)",
          "welch[[er]]",
          "welch[[en]]",
          "welch[[em]]",
          "[[Welcher]] Salat ist am besten? · [[Welchen]] Salat möchten Sie? · Mit [[welchem]] Bus fährst du?"
        ],
        [
          "Dişil (die → die → der)",
          "welch[[e]]",
          "welch[[e]]",
          "welch[[er]]",
          "[[Welche]] Suppe schmeckt gut? · [[Welche]] Beilage nehmen Sie? · In [[welcher]] Straße wohnst du?"
        ],
        [
          "Nötr (das → das → dem)",
          "welch[[es]]",
          "welch[[es]]",
          "welch[[em]]",
          "[[Welches]] Gericht ist vegetarisch? · [[Welches]] Menü möchten Sie? · Mit [[welchem]] Fahrrad fährst du?"
        ],
        [
          "Çoğul (die → die → den)",
          "welch[[e]]",
          "welch[[e]]",
          "welch[[en]]",
          "[[Welche]] Getränke sind kalt? · [[Welche]] Nudeln magst du? · Mit [[welchen]] Freunden gehst du?"
        ]
      ]
    },
    tip: "Kısa kural: welch- son ekleri belirli artikelle birebir eşleşir (der → welcher, den → welchen, dem → welchem, Dativ dişil der → welcher, Dativ çoğul den → welchen). Aynı ek kuralı dies- (bu) için de geçerlidir (dieser / diesen / diese / dieses / diesem).",
    example: {
      de: "Welcher Salat ist am besten? – Der Salat „Fantasia“ schmeckt sehr gut. Welchen Salat möchten Sie? – Den Salat „Fantasia“ bitte.",
      tr: "Hangi salata en iyisi? – „Fantasia“ salatası çok lezzetli. Hangi salatayı istersiniz? – Lütfen „Fantasia“ salatasını."
    }
  },
  {
    id: "note_w_fragen_declension",
    category: "general",
    lesson: "Ders 12",
    level: "A1",
    badge: "Soru",
    title: "W-Soruları: Hangileri Ek Alır? (wer / wen / wem ve welch-)",
    summary:
      "Almancada W-sorularının neredeyse tamamı (was, wo, wohin, woher, wann, wie, wie viel, wie teuer, warum) sabittir ve hiç ek almaz. A1 düzeyinde hâle göre değişen yalnızca iki W-sorusu vardır: kişi soran wer (wer / wen / wem) ve bir isimden önce gelip belirli artikellerin (der / die / das) son eklerini kopyalayan welch-.",
    table: {
      headers: ["Kategori / Hâl", "Biçim", "Örnek Soru", "Kural"],
      rows: [
        { section: "1. Kişi Sorusu: wer (Hâle Göre Değişir)" },
        ["Nominativ (Yalın)", "[[wer]] (kim?)", "[[Wer]] kommt heute?", "Özne (kişi)"],
        ["Akkusativ (-i Hâli)", "[[wen]] (kimi?)", "[[Wen]] suchst du?", "Doğrudan nesne (kişi)"],
        ["Dativ (-e / -de / -den)", "[[wem]] (kime?)", "[[Wem]] hilfst du?", "Dolaylı nesne (kişi)"],
        { section: "2. İsim Önünde: welch- (Artikel Eklerini Kopyalar)" },
        [
          "Eril (der / den / dem)",
          "welch[[er]] · welch[[en]] · welch[[em]]",
          "[[Welchen]] Tisch kaufen Sie?",
          "dies- ile aynı ekler"
        ],
        [
          "Dişil (die / die / der)",
          "welch[[e]] · welch[[e]] · welch[[er]]",
          "[[Welche]] Lampe kostet 30 Euro?",
          "dies- ile aynı ekler"
        ],
        [
          "Nötr (das / das / dem)",
          "welch[[es]] · welch[[es]] · welch[[em]]",
          "[[Welches]] Buch liest du?",
          "dies- ile aynı ekler"
        ],
        [
          "Çoğul (die / die / den)",
          "welch[[e]] · welch[[e]] · welch[[en]]",
          "Mit [[welchen]] Freunden fährst du?",
          "Dativ çoğulda isim de -n alır"
        ],
        { section: "3. Hiç Değişmeyen W-Soruları" },
        [
          "Sabit (Ek Almaz)",
          "was, wo, wohin, woher, wann, wie, wie viel, wie teuer, warum",
          "[[Was]] kostet diese Lampe?",
          "Tüm hâllerde aynı kalır"
        ]
      ]
    },
    tip: "Kısa kural: Soru sözcüğünden hemen sonra bir isim geliyorsa (welch-) belirli artikelin (der/die/das) son ekini kopyalar; aynı kural dies- (bu) için de geçerlidir (dieser/diesen/diese/dieses). Kişi sorusunda wer → wen → wem değişir. Diğer tüm W-soruları sabittir.",
    example: {
      de: "Wen suchst du? Und mit welchem Bus fährst du zur Arbeit?",
      tr: "Kimi arıyorsun? Ve işe hangi otobüsle gidiyorsun?"
    }
  },
  {
    id: "note_demonstrative_dies",
    category: "general",
    lesson: "Ders 15",
    level: "A1",
    badge: "İşaret Sıfatı",
    title: "İşaret Sıfatı: dies- (Nominativ (Yalın) · Akkusativ (-i Hâli) · Dativ (-e / -de / -den))",
    summary:
      "dies- (bu) işaret sıfatı bir şeyi işaret etmek, daha ayrıntılı belirtmek veya bir grup içinden belirli bir kişi ya da nesneyi vurgulamak için kullanılır. İsimden önce gelir ve tıpkı welch- soru sözcüğünde olduğu gibi belirli artikelin (der / die / das) son eklerini alır.",
    table: {
      headers: [
        "Cinsiyet / Sayı",
        "Nominativ (Yalın)",
        "Akkusativ (-i Hâli)",
        "Dativ (-e / -de / -den)",
        "Örnek (welch- → dies-)"
      ],
      rows: [
        [
          "Eril (der → den → dem)",
          "dies[[er]]",
          "dies[[en]]",
          "dies[[em]]",
          "Welcher Pullover ist am teuersten? – [[Dieser]] Pullover. · Welchen Pullover findest du am schönsten? – [[Diesen]] Pullover."
        ],
        [
          "Dişil (die → die → der)",
          "dies[[e]]",
          "dies[[e]]",
          "dies[[er]]",
          "Welche Hose ist am billigsten? – [[Diese]] Hose ist am billigsten. · In [[dieser]] Jacke ist es warm."
        ],
        [
          "Nötr (das → das → dem)",
          "dies[[es]]",
          "dies[[es]]",
          "dies[[em]]",
          "Welches Kleid möchten Sie? – Ich möchte [[dieses]] Kleid, bitte. · Mit [[diesem]] Hemd siehst du schick aus."
        ],
        [
          "Çoğul (die → die → den)",
          "dies[[e]]",
          "dies[[e]]",
          "dies[[en]]",
          "Welche Turnschuhe nehmen Sie? – Ich nehme [[diese]] Turnschuhe hier. · Mit [[diesen]] Schuhen laufe ich gern."
        ]
      ]
    },
    tip: "Kısa kural: welch- ile sorulan bir soruya dies- ile cevap verirken aynı son eki kullanırsın (Welcher Pullover? → Dieser Pullover · Welchen Pullover? → Diesen Pullover · Welches Kleid? → Dieses Kleid · Welche Turnschuhe? → Diese Turnschuhe).",
    example: {
      de: "Welches Kleid findest du schöner? – Dieses Kleid finde ich schön.",
      tr: "Hangi elbiseyi daha güzel buluyorsun? – Bu elbiseyi güzel buluyorum."
    }
  },
  {
    id: "note_wie_viel_price",
    category: "general",
    lesson: "Ders 13",
    level: "A1",
    badge: "Soru",
    title: "Soru Sözcükleri: wie viel ve wie teuer (Fiyat Sorma)",
    summary:
      "W sorularında soru sözcüğü 1. pozisyonda, çekimli fiil 2. pozisyonda yer alır. Tek sözcük yerine 'wie + sıfat' (wie viel, wie teuer) gibi birden fazla sözcükten oluşan soru ifadeleri de bir bütün olarak 1. pozisyonu doldurur. Fiyat sorarken 'Wie viel kosten ...?', 'Was kosten ...?' ve 'Wie teuer sind ...?' eş anlamlıdır.",
    table: {
      headers: [
        "1. Poz. (Soru İfadesi)",
        "2. Poz. (Fiil)",
        "Özne — Nominativ (Yalın)",
        "Sayı Uyumu"
      ],
      rows: [
        ["Was", "koste[[t]]", "[[das Fleisch]]?", "Tekil (Singular)"],
        ["Wie viel", "koste[[t]]", "[[das Fleisch]]?", "Tekil (Singular)"],
        ["Wie teuer", "[[ist]]", "[[das Fleisch]]?", "Tekil (Singular)"],
        ["Wie viel", "koste[[n]]", "[[die Gurken]]?", "Çoğul (Plural)"],
        ["Was", "koste[[n]]", "[[die Gurken]]?", "Çoğul (Plural)"],
        ["Wie teuer", "[[sind]]", "[[die Gurken]]?", "Çoğul (Plural)"]
      ]
    },
    tip: "Özne–fiil uyumuna dikkat: W sorularında özne fiilden sonra gelir, ancak fiil çekimini belirleyen yine öznedir. Özne tekilse (das Fleisch → kostet / ist), çoğulsa (die Gurken → kosten / sind) seçilir.",
    example: {
      de: "Wie viel kostet das Fleisch? Und wie viel kosten die Gurken?",
      tr: "Et ne kadar? Peki salatalıklar ne kadar?"
    }
  },
  {
    id: "note_wo_wohin_woher",
    category: "general",
    level: "A1",
    badge: "Yer & Yön",
    title: "Yer ve Yön Edatları: Wo (in), Wohin (nach), Woher (aus)",
    summary:
      "Artikeli olmayan şehirler ve ülkelerle konuşurken yer bildirmek için in (Wo?), gidilen yön için nach (Wohin?), gelinen yer için ise aus (Woher?) edatı kullanılır.",
    table: {
      headers: ["Soru", "Edat", "Örnek", "Türkçe"],
      rows: [
        ["[[Wo]] ...? (Nerede?)", "[[in]]", "Ich wohne [[in]] Berlin.", "Berlin'de oturuyorum."],
        ["[[Wohin]] ...? (Nereye?)", "[[nach]]", "Ich fliege [[nach]] Deutschland.", "Almanya'ya uçuyorum."],
        ["[[Woher]] ...? (Nereden?)", "[[aus]]", "Ich komme [[aus]] Spanien.", "İspanya'dan geliyorum."]
      ]
    },
    tip: "Dikkat: Bu kural artikelsiz şehir ve ülkeler içindir (Berlin, Deutschland, Spanien). Artikelli ülkelerde (ör. die Türkei, die Schweiz) farklı kullanılır: in der Türkei (nerede), in die Türkei (nereye), aus der Türkei (nereden).",
    example: {
      de: "Woher kommst du? Ich komme aus Spanien und wohne jetzt in Deutschland.",
      tr: "Nereden geliyorsun? İspanya'dan geliyorum ve şimdi Almanya'da oturuyorum."
    }
  },
  {
    id: "note_time_informal_1",
    category: "general",
    level: "A1",
    badge: "Saatler",
    title: "Saat: Resmî Olmayan Biçim (1) — Tam Saatler ve Buçuk",
    summary:
      "Almancada saatler resmî (24 saatlik) ve resmî olmayan (12 saatlik) biçimde söylenir; günlük konuşmada neredeyse her zaman resmî olmayan biçim kullanılır. Tam saatlerde 1'den 12'ye kadar sayılar söylenir ve 'Uhr' sözcüğü isteğe bağlıdır. Sabah/akşam ayrımı için zaman zarfı eklendiğinde 'Uhr' her zaman kullanılır; buçuklarda ise bir sonraki tam saate göre 'halb' denir ve 'Uhr' kullanılmaz.",
    table: {
      headers: ["Saat", "Resmî Olmayan Söyleyiş", "Kural / Zarf", "Türkçe"],
      rows: [
        { section: "Saat Başları (1–12, Uhr İsteğe Bağlı)" },
        ["01:00 / 13:00", "Es ist [[ein]] Uhr. / Es ist [[eins]].", "Uhr varsa ein, yoksa eins", "Saat bir."],
        ["02:00 / 14:00", "Es ist zwei (Uhr).", "Uhr isteğe bağlı", "Saat iki."],
        ["03:00 / 15:00", "Es ist drei (Uhr).", "Uhr isteğe bağlı", "Saat üç."],
        ["04:00 / 16:00", "Es ist vier (Uhr).", "Uhr isteğe bağlı", "Saat dört."],
        ["12:00 / 00:00", "Es ist zwölf (Uhr).", "Uhr isteğe bağlı", "Saat on iki."],
        { section: "Günün Zamanı ile Belirtme (Uhr Zorunlu)" },
        ["08:00", "Es ist acht [[Uhr morgens]].", "morgens (sabah)", "Sabah saat sekiz."],
        ["10:00", "Es ist zehn [[Uhr vormittags]].", "vormittags (öğleden önce)", "Öğleden önce saat on."],
        ["12:00", "Es ist zwölf [[Uhr mittags]].", "mittags (öğlen)", "Öğlen saat on iki."],
        ["15:00", "Es ist drei [[Uhr nachmittags]].", "nachmittags (öğleden sonra)", "Öğleden sonra saat üç."],
        ["20:00", "Es ist acht [[Uhr abends]].", "abends (akşam)", "Akşam saat sekiz."],
        ["00:00", "Es ist zwölf [[Uhr nachts]].", "nachts (gece)", "Gece saat on iki."],
        { section: "Buçuklar (halb + Sonraki Saat, Uhr Yok)" },
        ["07:30", "Es ist [[halb acht]].", "8'in yarısı (Uhr kullanılmaz)", "Saat yedi buçuk."],
        ["14:30", "Es ist [[halb drei]].", "3'ün yarısı (Uhr kullanılmaz)", "Saat iki buçuk."]
      ]
    },
    tip: "Dört kritik nokta: 1) Saat 1'de 'Uhr' varsa 'ein Uhr', yoksa 'eins' denir (Es ist ein Uhr / Es ist eins). 2) Buçuklarda Türkçenin tersine bir sonraki saat söylenir: 07:30 = 'halb acht' (sekizin yarısı), 14:30 = 'halb drei' (üçün yarısı) — ve 'halb' ile asla 'Uhr' kullanılmaz. 3) Günün zamanını belirten zarflar (morgens, vormittags, mittags, nachmittags, abends, nachts) küçük harfle yazılır ve bunlardan önce 'Uhr' her zaman söylenir. 4) Daha kibar bir soru için 'Wissen Sie, wie spät es ist?' ('Saatin kaç olduğunu biliyor musunuz?') kullanılır. Pratik ipucu: Bir saat gördüğünüzde Almancasını sesli söyleyin.",
    example: {
      de: "Wie spät ist es? – Es ist halb acht. Und der Film beginnt um acht Uhr abends.",
      tr: "Saat kaç? – Saat yedi buçuk. Ve film akşam saat sekizde başlıyor."
    }
  },
  {
    id: "note_time_informal_2",
    category: "general",
    level: "A1",
    badge: "Saatler",
    title: "Saat: Resmî Olmayan Biçim (2) — Dakikalar, Viertel, vor ve nach",
    summary:
      "Günlük konuşmada 12 saatlik dilim kullanılır ve önce dakika, sonra saat söylenir ('Es ist zwanzig (Minuten) vor sechs'). Tam saate 20 dakikaya kadar kala/geçe 'vor' ve 'nach', buçuğa 10 dakikadan az kala/geçe ise 'vor halb' ve 'nach halb' kullanılır. Çeyreklerde sayı yerine 'Viertel' (büyük harfle) söylenir; gerektiğinde günün vakti (morgens, vormittags, mittags, nachmittags, abends, nachts) eklenir.",
    table: {
      headers: ["Saat", "Resmî Olmayan Söyleyiş", "Yapı / Kural", "Türkçe"],
      rows: [
        { section: "12:00 – 13:00 Tam Saat Döngüsü" },
        ["12:00", "Es ist zwölf (Uhr).", "Tam saat (Uhr isteğe bağlı)", "Saat on iki."],
        ["12:05", "Es ist [[fünf]] (Minuten) [[nach]] zwölf.", "dakika + nach + saat", "On ikiyi beş geçiyor."],
        ["12:10", "Es ist [[zehn]] (Minuten) [[nach]] zwölf.", "dakika + nach + saat", "On ikiyi on geçiyor."],
        ["12:15", "Es ist [[Viertel nach]] zwölf.*", "15 dk yerine Viertel", "On ikiyi çeyrek geçiyor."],
        ["12:20", "Es ist [[zwanzig]] (Minuten) [[nach]] zwölf.", "dakika + nach + saat", "On ikiyi yirmi geçiyor."],
        ["12:25", "Es ist [[fünf]] (Minuten) [[vor halb eins]].", "buçuğa <10 dk kala", "On iki buçuğa beş var."],
        ["12:30", "Es ist [[halb eins]].", "halb + sonraki saat", "Saat on iki buçuk."],
        ["12:35", "Es ist [[fünf]] (Minuten) [[nach halb eins]].", "buçuğu <10 dk geçe", "On iki buçuğu beş geçiyor."],
        ["12:40", "Es ist [[zwanzig]] (Minuten) [[vor]] eins.", "dakika + vor + sonraki saat", "Bire yirmi var."],
        ["12:45", "Es ist [[Viertel vor]] eins.*", "15 dk yerine Viertel", "Bire çeyrek var."],
        ["12:50", "Es ist [[zehn]] (Minuten) [[vor]] eins.", "dakika + vor + sonraki saat", "Bire on var."],
        ["12:55", "Es ist [[fünf]] (Minuten) [[vor]] eins.", "dakika + vor + sonraki saat", "Bire beş var."],
        ["13:00", "Es ist [[ein]] Uhr. / Es ist [[eins]].**", "Uhr varsa ein, yoksa eins", "Saat bir."],
        { section: "Bölgesel Çeyrek Kullanımı (*)" },
        ["12:15", "Es ist [[viertel eins]].", "Sonraki saatin 1/4'ü", "On ikiyi çeyrek geçiyor (bölgesel)."],
        ["12:45", "Es ist [[dreiviertel eins]].", "Sonraki saatin 3/4'ü", "Bire çeyrek var (bölgesel)."]
      ]
    },
    tip: "Önemli noktalar: 1) Sıra her zaman 'önce dakika, sonra saat'tir (05:40 = Es ist zwanzig vor sechs morgens / Es ist zwanzig Minuten vor sechs). 2) (*) Almanya'nın bazı bölgelerinde (özellikle doğu ve güney) 12:15 için 'viertel eins', 12:45 için 'dreiviertel eins' ('drei viertel eins') kullanılır. 3) (**) Saat 1'de 'Uhr' kullanılıyorsa 'ein Uhr', kullanılmıyorsa 'eins' denir (Es ist eins · halb eins · Viertel vor eins). 4) Yaklaşık 1–5 dakika için 'kurz vor' (az kala) ve 'kurz nach' (az geçe) kullanılır.",
    example: {
      de: "Es ist schon zwanzig vor sechs, in fünf Minuten kommt unser Zug.",
      tr: "Saat şimdiden altıya yirmi var, beş dakika içinde trenimiz geliyor."
    }
  },
  {
    id: "note_time_formal",
    category: "general",
    level: "A1",
    badge: "Saatler",
    title: "Saatler: Resmî Kullanım (24 Saatlik Biçim)",
    summary:
      "Medya dilinde, anonslarda, çalışma saatlerinde ve resmî görüşmelerde saatler 24 saatlik dilimle söylenir. Sıra her zaman şöyledir: önce saat, ardından 'Uhr', sonra dakika ('Stunde + Uhr + Minute'). Resmî kullanımda 'halb', 'Viertel', 'vor' veya 'nach' kullanılmaz.",
    table: {
      headers: ["Saat", "Resmî Söyleyiş", "Uzun / Alternatif Biçim", "Türkçe"],
      rows: [
        ["17:40", "Es ist [[siebzehn Uhr vierzig]].", "Es ist siebzehn Uhr [[und]] vierzig [[Minuten]].", "Saat on yedi kırk."],
        ["00:00", "Es ist [[null Uhr]].", "Es ist [[vierundzwanzig Uhr]].", "Saat gece yarısı (00:00 / 24:00)."],
        ["00:15", "Es ist [[null Uhr fünfzehn]].", "— (24:15 denmez)", "Saat sıfır on beş."],
        ["01:05", "Es ist [[ein Uhr fünf]].", "Es ist ein Uhr [[und]] fünf [[Minuten]].", "Saat bir sıfır beş."],
        ["09:00", "Es ist [[neun Uhr]].", "—", "Saat dokuz."],
        ["13:30", "Es ist [[dreizehn Uhr dreißig]].", "Es ist dreizehn Uhr [[und]] dreißig [[Minuten]].", "Saat on üç otuz."]
      ]
    },
    tip: "Temel kurallar: 1) Resmî formatta önce saat, sonra 'Uhr', ardından dakika söylenir; 'Uhr' her zaman kullanılır. 2) İstenirse '... Uhr und ... Minuten' biçimi de kullanılabilir (Es ist siebzehn Uhr und vierzig Minuten). 3) Gece yarısı için hem 'Es ist null Uhr' hem de 'Es ist vierundzwanzig Uhr' geçerlidir; ancak gece yarısından sonraki dakikalarda yalnızca 'null Uhr' kullanılır (00:15 = null Uhr fünfzehn). 4) Saat 01:xx için 'Uhr' geldiğinden 'ein Uhr' denir ('eins Uhr' değil).",
    example: {
      de: "Der Zug nach Berlin fährt um siebzehn Uhr vierzig ab.",
      tr: "Berlin'e giden tren saat on yedi kırkta kalkıyor."
    }
  },
  {
    id: "note_time_prepositions",
    category: "general",
    level: "A1",
    badge: "Zaman Edatları",
    title: "Zaman Edatları: um, am, im, in, von … bis ve ab (die Präposition)",
    summary:
      "Zaman sorulurken 'Wann …?' kullanılır; cevapta saatler için 'um', günler ve günün bölümleri için 'am' (an + dem; istisna: 'in der Nacht'), aylar ve mevsimler için 'im' (in + dem), gelecekteki bir başlangıç süresi için 'in' (in 20 Minuten) kullanılır. Başlangıç–bitiş aralığı 'Von wann … bis wann …?' → 'von … bis …', yalnızca başlangıç zamanı ise 'Ab wann …?' → 'ab …' ile sorulup yanıtlanır.",
    table: {
      headers: ["Kullanım / Soru", "Edat / Sözcük", "Örnek Cümle", "Türkçe"],
      rows: [
        { section: "Wann …? — Temel Zaman Edatları" },
        ["Saatler", "[[um]]", "Ich stehe [[um]] sieben Uhr auf.", "Saat yedide kalkıyorum."],
        ["Haftanın günleri & günün bölümleri", "[[am]] (an + dem)", "Ich gehe [[am]] Freitag ins Kino. · [[am]] Morgen", "Cuma günü sinemaya gidiyorum. · sabahleyin"],
        ["Gece (tek istisna)", "[[in der]] Nacht", "[[In der]] Nacht ist es ruhig.", "Geceleyin ortalık sakin."],
        ["Aylar ve mevsimler", "[[im]] (in + dem)", "Die Party ist [[im]] August. · Ich habe [[im]] Sommer Geburtstag.", "Parti ağustosta. · Doğum günüm yazın."],
        ["Sonraki başlangıç (süre)", "[[in]] + süre", "Der Kurs beginnt [[in]] 20 Minuten. (Tagen, Wochen, Monaten, Jahren)", "Kurs 20 dakika içinde başlıyor."],
        { section: "Zaman Aralığı ve Başlangıç (Von wann … bis wann? / Ab wann?)" },
        ["Başlangıç–bitiş aralığı", "[[von]] … [[bis]] …", "Ich arbeite [[von]] Montag [[bis]] Freitag [[von]] acht [[bis]] fünf Uhr.", "Pazartesiden cumaya, 8'den 5'e kadar çalışıyorum."],
        ["Yalnızca başlangıç zamanı", "[[Ab wann]]? → [[ab]]", "[[Ab wann]] hat das Restaurant geöffnet? – [[Ab]] neun Uhr.", "Restoran ne zamandan itibaren açık? – Saat dokuzdan itibaren."],
        ["Dil bilgisi terimi", "[[die Präposition]]", "um, am, im, in, von, bis, ab, nach, vor", "Edat (sözcükler arası ilişki kurar)"],
        { section: "an + dem = am ve Cümle İçi Konum" },
        ["Kısa cevap (Wann?)", "[[an]] + [[dem]] = [[am]]", "Wann sieht Emma fern? – [[Am Freitag]].", "Emma ne zaman TV izliyor? – Cuma günü."],
        ["1. sırada (vurgulu)", "[[am]] başta", "[[Am Freitag]] sieht Emma fern.", "Cuma günü Emma TV izler (fiil 2. sırada)."],
        ["Özne + fiil sonrası", "[[am]] ortada", "Emma sieht [[am Freitag]] fern.", "Emma cuma günü TV izler."],
        ["Zarf başta + am ortada", "[[am]] özneden sonra", "Manchmal sieht Emma [[am Freitag]] fern.", "Bazen Emma cuma günü TV izler."]
      ]
    },
    tip: "Kısa özet: 'um' = saat (um 7 Uhr); 'am' (an + dem) = gün ve günün bölümleri (am Freitag, am Abend; istisna: in der Nacht); 'im' (in + dem) = ay ve mevsim (im August, im Sommer); 'in' + Dativ (-e / -de / -den) = '... süre sonra/içinde' (in 20 Minuten, in zwei Tagen). Başlangıç ve bitiş birlikteyse 'Von wann bis wann? → von … bis …', yalnızca başlangıç belirtiliyorsa 'Ab wann? → ab …' kullanılır. 'am' ile kurulan zaman ifadeleri 1. sırada (Am Freitag sieht Emma fern.) veya özne + fiilden sonra (Emma sieht am Freitag fern.) durabilir; fiil daima 2. sıradadır.",
    example: {
      de: "Von Montag bis Freitag arbeite ich von acht bis fünf Uhr, aber am Samstag hat das Café ab neun Uhr geöffnet.",
      tr: "Pazartesiden cumaya sekizden beşe kadar çalışıyorum, cumartesi günü ise kafe saat dokuzdan itibaren açık."
    }
  },
  {
    id: "note_time_seasons_months",
    category: "general",
    lesson: "Ders 14",
    level: "A1",
    badge: "Zaman İfadesi",
    title: "Zaman İfadeleri: Mevsimler ve Aylar (im = in + dem)",
    summary:
      "Bir olayın hangi mevsimde veya ayda gerçekleştiğini söylerken 'in' edatı + Dativ (-e / -de / -den) kullanılır. Tüm mevsimler ve aylar eril ('der') olduğu için 'in + dem' birleşerek her zaman 'im' biçimine dönüşür.",
    table: {
      headers: [
        "Mevsim / Ay (der)",
        "Zaman İfadesi (im)",
        "Örnek Cümle",
        "Türkçe"
      ],
      rows: [
        [
          "der Frühling",
          "[[im]] Frühling",
          "[[Im]] Frühling ist es manchmal regnerisch.",
          "İlkbaharda hava bazen yağmurlu olur."
        ],
        [
          "der Sommer",
          "[[im]] Sommer",
          "[[Im]] Sommer ist es warm und sonnig.",
          "Yazın hava sıcak ve güneşli olur."
        ],
        [
          "der Herbst",
          "[[im]] Herbst",
          "[[Im]] Herbst ist es nass und windig.",
          "Sonbaharda hava ıslak ve rüzgârlı olur."
        ],
        [
          "der Winter",
          "[[im]] Winter",
          "[[Im]] Winter ist es kalt und dunkel.",
          "Kışın hava soğuk ve karanlık olur."
        ],
        [
          "Aylar (der Dezember, der Januar …)",
          "[[im]] Dezember / [[im]] Januar",
          "[[Im]] Dezember und [[im]] Januar ist es am kältesten.",
          "Aralık ve ocak aylarında hava en soğuk olur."
        ]
      ]
    },
    tip: "Kısa kural: Tüm mevsim adları (der Frühling, der Sommer, der Herbst, der Winter) ve 12 ayın tamamı eril ('der') artikeli alır; bu nedenle Dativ (-e / -de / -den) hâlinde daima 'in + dem = im' ile kullanılır. 'Im Sommer' 1. pozisyonda olduğunda çekimli fiil hemen 2. pozisyona gelir (Im Sommer ist es warm.).",
    example: {
      de: "Im Sommer ist es warm und sonnig, aber im Dezember und im Januar ist es am kältesten.",
      tr: "Yazın hava sıcak ve güneşli olur, ama aralık ve ocak aylarında en soğuk olur."
    }
  },
  {
    id: "note_times_of_day",
    category: "general",
    level: "A1",
    badge: "Günün Zamanları",
    title: "Gün İçindeki Zamanlar ve Saat Aralıkları (am … / in der Nacht)",
    summary:
      "Almancada gün altı zaman dilimine ayrılır. İlk beş bölüm eril (der) artikel alır ve 'ne zaman?' sorusunda 'am' (an + dem) ile kullanılır; yalnızca gece (die Nacht) dişil olduğu için 'in der Nacht' şeklinde kullanılır. Küçük harfli ve -s ekli biçimleri (morgens, abends, nachts) düzenli tekrar eden alışkanlıkları anlatır.",
    table: {
      headers: ["Saat Aralığı", "İsim (Artikel)", "Ne Zaman? (Edatlı)", "Her Zaman / Zarf (-s)"],
      rows: [
        ["06:00 – 10:00", "der [[Morgen]]", "[[am]] Morgen", "[[morgens]] (sabahları)"],
        ["10:00 – 12:00", "der [[Vor]]mittag", "[[am]] Vormittag", "[[vormittags]] (öğleden önceleri)"],
        ["12:00 – 14:00", "der [[Mittag]]", "[[am]] Mittag", "[[mittags]] (öğleleri)"],
        ["14:00 – 18:00", "der [[Nach]]mittag", "[[am]] Nachmittag", "[[nachmittags]] (öğleden sonraları)"],
        ["18:00 – 22:00", "der [[Abend]]", "[[am]] Abend", "[[abends]] (akşamları)"],
        ["22:00 – 06:00", "die [[Nacht]]", "[[in der]] Nacht", "[[nachts]] (geceleri)"],
        { section: "Haftanın Günü + Günün Zamanı (Birleşik Yazım)" },
        ["Cumartesi öğleden önce", "der [[Samstagvormittag]]", "[[am]] Samstagvormittag", "samstagvormittags"],
        ["Çarşamba sabahı", "der [[Mittwochmorgen]]", "[[am]] Mittwochmorgen", "mittwochmorgens"],
        ["Perşembe öğleden sonra", "der [[Donnerstagnachmittag]]", "[[am]] Donnerstagnachmittag", "donnerstagnachmittags"]
      ]
    },
    tip: "Ön ek ipucu: 'Vor-' = önce, 'Nach-' = sonra demektir. Bu yüzden der Mittag (öğle) → der Vormittag (öğleden önce, 10:00–12:00) ve der Nachmittag (öğleden sonra, 14:00–18:00) olur. İstisna: Günün tüm bölümleri 'am' alırken yalnızca gece 'in der Nacht' (Dativ (-e / -de / -den)) olur. Haftanın günü ile günün bölümü bitişik yazılır (Samstag + Vormittag → Samstagvormittag, Mittwochmorgen, Donnerstagnachmittag) ve 'am' ile kullanılır.",
    example: {
      de: "Am Vormittag habe ich Unterricht, am Nachmittag lerne ich und in der Nacht schlafe ich.",
      tr: "Öğleden önce dersim var, öğleden sonra çalışıyorum ve geceleyin uyuyorum."
    }
  },
  {
    id: "note_ordinal_numbers_dates",
    category: "general",
    level: "A1",
    badge: "Tarihler",
    title: "Sıra Sayıları ve Tarih Söyleme (Ordinalzahlen & Datum)",
    summary:
      "Sıra sayıları bir unsurun sıradaki yerini ve takvim günlerini bildirir; rakamla yazıldığında sayının sonuna nokta konur (der 17. Januar). 1–19 arasında temel sayıya '-te', 20'den itibaren '-ste' eki eklenir (eins → erste, drei → dritte, sieben → siebte düzensizdir). Zaman edatlarıyla (am, vom, bis zum — Dativ (-e / -de / -den)) sondaki '-(s)te' eki '-(s)ten' biçimine dönüşür.",
    table: {
      headers: [
        "Sayı / Kullanım",
        "Nominativ (Yalın) (der …)",
        "Edatla / Dativ (-e / -de / -den) (am / vom …)",
        "Kural / Not"
      ],
      rows: [
        { section: "1–19 Arası (-te Eki; 1, 3, 7 Düzensiz)" },
        ["1. (eins)", "der [[ers]]te Januar", "am [[ers]]ten Januar", "Düzensiz (eins → erste)"],
        ["2. (zwei)", "der zwei[[te]] Januar", "am zwei[[ten]] Januar", "Düzenli (+ -te / -ten)"],
        ["3. (drei)", "der [[drit]]te Januar", "am [[drit]]ten Januar", "Düzensiz (drei → dritte)"],
        ["4.–6. (vier–sechs)", "der vier[[te]], fünf[[te]], sechs[[te]]", "am vier[[ten]], fünf[[ten]], sechs[[ten]]", "Düzenli (+ -te / -ten)"],
        ["7. (sieben)", "der [[sieb]]te Januar", "am [[sieb]]ten Januar", "Düzensiz (sieben → siebte)"],
        ["8. (acht)", "der ach[[te]] Januar", "am ach[[ten]] Januar", "Tek 't' (acht + -e / -en)"],
        ["9.–19. (neun–neunzehn)", "der neun[[te]] … siebzehn[[te]]", "am neun[[ten]] … siebzehn[[ten]]", "Düzenli (+ -te / -ten)"],
        { section: "20 ve Sonrası (-ste Eki — Tamamen Düzenli)" },
        ["20. (zwanzig)", "der zwanzig[[ste]] Januar", "am zwanzig[[sten]] Januar", "Düzenli (+ -ste / -sten)"],
        ["21.–24.", "der einundzwanzig[[ste]] … vierundzwanzig[[ste]]", "am einundzwanzig[[sten]] …", "Düzenli (+ -ste / -sten)"],
        ["30.–31.", "der dreißig[[ste]], einunddreißig[[ste]]", "am dreißig[[sten]], einunddreißig[[sten]]", "Düzenli (+ -ste / -sten)"],
        { section: "Tarih Söyleme ve Edat Dönüşümleri" },
        ["Bugünün tarihi", "Heute ist der [[siebzehnte]] Januar.", "Heute ist der [[siebzehnte Erste]].", "Ay adı veya büyük harfli sıra sayısı"],
        ["Belirli tarih (am)", "—", "[[Am]] siebzehn[[ten]] Januar fahre ich nach Berlin.", "an + dem = am + -(s)ten"],
        ["Tarih aralığı (vom … bis zum)", "—", "[[Vom]] siebzehn[[ten]] [[bis zum]] fünfundzwanzig[[sten]] Januar habe ich Urlaub.", "von + dem = vom · bis + zu + dem = bis zum"]
      ]
    },
    tip: "Dört temel kural: 1) Rakamla tarih yazarken sayıdan sonra mutlaka nokta konur (der 17. Januar). 2) 1–19 arası '-te', 20+ '-ste' alır; yalnızca 1 (erste), 3 (dritte), 7 (siebte) düzensizdir ve 8 tek 't' ile yazılır (achte). 3) 'Heute ist der ...' kalıbı Nominativ (Yalın) olduğu için '-te / -ste' ile biter; ay yerine sıra sayısı söylenirse büyük harfle yazılır (der siebzehnte Erste). 4) Zaman edatlarıyla (am, vom, bis zum) Dativ (-e / -de / -den) oluşur ve son ek daima '-ten / -sten' olur (von → vom, bis → bis zum).",
    example: {
      de: "Heute ist der siebzehnte Januar. Vom siebzehnten bis zum fünfundzwanzigsten Januar habe ich Urlaub.",
      tr: "Bugün 17 Ocak. 17 Ocaktan 25 Ocağa kadar tatilim var."
    }
  },
  {
    id: "note_time_dies_naechst",
    category: "general",
    lesson: "Ders 9",
    level: "A1",
    badge: "Zaman İfadeleri",
    title: "Zaman Bildirimleri: dies- ve nächst- (Akkusativ (-i Hâli))",
    summary:
      "Zaman bildirmek için dies- (bu) ve nächst- (gelecek / önümüzdeki) sözcüklerini der Monat, die Woche, das Jahr, der Montag gibi zaman isimleriyle edatsız birleştirebilirsin. Bu tür edatsız zaman bildirimleri Akkusativ (-i Hâli) olur; özellikle eril (der) isimlerde son ek -en olarak değişir.",
    table: {
      headers: ["Cinsiyet (Artikel)", "dies- (bu)", "nächst- (gelecek)"],
      rows: [
        { section: "Akkusativ (-i Hâli) — Edatsız Zaman Bildirimi" },
        ["Eril (der → den)", "dies[[en]] Monat", "nächst[[en]] Monat"],
        ["Dişil (die → die)", "dies[[e]] Woche", "nächst[[e]] Woche"],
        ["Nötr (das → das)", "dies[[es]] Jahr", "nächst[[es]] Jahr"]
      ]
    },
    tip: "Dikkat: Edatsız zaman bildirimlerinde yalnızca eril (der) isimlerde ek değişir: Nominativ (Yalın) 'dieser Monat / nächster Monat' iken zaman bildiriminde Akkusativ (-i Hâli) ile 'diesen Monat / nächsten Monat / nächsten Montag' olur. Dişil (-e) ve nötr (-es) biçimler değişmez.",
    example: {
      de: "Kannst du diese Woche? – Nein, aber nächste Woche habe ich Zeit.",
      tr: "Bu hafta müsait misin? – Hayır, ama gelecek hafta zamanım var."
    }
  },
  {
    id: "note_frequency_adverbs_1",
    category: "general",
    level: "A1",
    badge: "Sıklık Zarfları",
    title: "Zarflar (das Adverb): Sıklık Belirtme (immer → nie)",
    summary:
      "Bir eylemi ne sıklıkta yaptığınızı anlatmak için zaman/sıklık zarfları (das Adverb) kullanılır. Bu zarflar cümlede çoğunlukla çekimli fiilin hemen arkasından gelir. Zarf (das Adverb), bir şeyin ne zaman, nerede veya nasıl olduğunu açıklayarak cümledeki fiili, sıfatı ya da tüm cümleyi niteler ve çekimlenmez.",
    table: {
      headers: ["Sıklık (Azalan Sıra)", "Zarf (das Adverb)", "Türkçe", "Örnek Cümle"],
      rows: [
        ["%100", "[[immer]]", "her zaman", "Emma macht [[immer]] die Hausaufgaben."],
        ["~%90", "[[fast immer]]", "hemen hemen her zaman", "Ich komme [[fast immer]] pünktlich."],
        ["~%70", "[[oft]]", "sıklıkla / sık sık", "Wir essen [[oft]] zusammen."],
        ["~%40", "[[manchmal]]", "bazen", "Ich gehe [[manchmal]] ins Café."],
        ["~%20", "[[selten]]", "nadiren", "Er sieht [[selten]] fern."],
        ["~%5", "[[fast nie]]", "neredeyse hiç", "Sie trinkt [[fast nie]] Kaffee."],
        ["%0", "[[nie]]", "asla / hiçbir zaman", "Lotte macht [[nie]] die Hausaufgaben."]
      ]
    },
    tip: "Konum ve terim kuralı: 1) Sıklık zarfları düz cümlede genelde çekimli fiilden hemen sonra gelir (Emma macht immer die Hausaufgaben.). 2) 'nie' zaten olumsuz anlam taşır; bu yüzden cümlede ayrıca 'nicht' veya 'kein' kullanılmaz ('Lotte macht nie die Hausaufgaben.', 'nicht nie' değil!). 3) Zarflar (das Adverb) sıfatların aksine isimden önce çekim eki almaz.",
    example: {
      de: "Emma macht immer die Hausaufgaben, aber Lotte macht nie die Hausaufgaben.",
      tr: "Emma ödevlerini her zaman yapar, ama Lotte ödevlerini hiçbir zaman yapmaz."
    }
  },
  {
    id: "note_frequency_adverbs_2",
    category: "general",
    lesson: "Ders 12",
    level: "A1",
    badge: "Sıklık Zarfları",
    title: "Zarflar: Sıklık (2) — Genişletilmiş Basamak ve Cümle Başı Vurgusu",
    summary:
      "Sıklık zarfları (nie/niemals → selten → manchmal → regelmäßig → oft/häufig → immer/ständig) bir eylemin ne sıklıkta yapıldığını artan derecede gösterir. Çoğunlukla çekimli fiilden hemen sonra yer alırlar; ancak özellikle vurgulamak istediğinde zarfı cümlenin başına (1. sıraya) alabilirsin — bu durumda çekimli fiil 2. sırada kalır, özne 3. sıraya geçer.",
    table: {
      headers: [
        "Basamak / Konum",
        "1. Sıra / Zarf",
        "2. Sıra (Fiil / Anlam)",
        "Devamı / Örnek Cümle"
      ],
      rows: [
        { section: "Artan Sıklık Basamağı (0 → %100)" },
        ["1. En düşük (%0)", "[[nie]] / [[niemals]]", "asla / hiçbir zaman", "Du räumst [[nie]] dein Zimmer auf."],
        ["2. Düşük", "[[selten]]", "nadiren", "Er spült [[selten]] das Geschirr."],
        ["3. Orta", "[[manchmal]]", "bazen", "Wir saugen [[manchmal]] abends."],
        ["4. Düzenli", "[[regelmäßig]]", "düzenli olarak", "Sie putzen [[regelmäßig]] die Küche."],
        ["5. Yüksek", "[[oft]] / [[häufig]]", "sık sık / sıklıkla", "Ich wasche [[häufig]] die Wäsche."],
        ["6. En yüksek (%100)", "[[immer]] / [[ständig]]", "her zaman / sürekli", "Ich muss [[immer]] dein dreckiges Geschirr spülen."],
        { section: "Vurgu İçin Cümle Başına Alma (Inversion)" },
        ["Normal dizilim", "Du", "[[räumst]]", "[[nie]] dein Zimmer auf."],
        ["Vurgulu (zarf başta)", "[[Nie]]", "[[räumst]]", "[[du]] dein Zimmer auf!"],
        ["Normal dizilim", "Ich", "[[muss]]", "[[immer]] dein dreckiges Geschirr spülen."],
        ["Vurgulu (zarf başta)", "[[Immer]]", "[[muss]]", "[[ich]] dein dreckiges Geschirr spülen!"]
      ]
    },
    tip: "İki temel nokta: 1) Eş anlamlı çiftler birbirinin yerine kullanılabilir: nie ≈ niemals (daha vurgulu), oft ≈ häufig, immer ≈ ständig (süreklilik / sitem tonu). 2) Sıklık zarfı 1. sıraya geldiğinde çekimli fiil kesinlikle 2. sırada kalır ve özne fiilden sonraya kayar ('Nie räumst du...' — 'Nie du räumst...' yanlıştır!).",
    example: {
      de: "Nie räumst du dein Zimmer auf! Und immer muss ich dein dreckiges Geschirr spülen!",
      tr: "Odanı asla toplamıyorsun! Ve her zaman senin kirli bulaşıklarını ben yıkamak zorunda kalıyorum!"
    }
  },
  {
    id: "note_sequence_adverbs",
    category: "general",
    level: "A1",
    badge: "Sıralama Zarfları",
    title: "Zarflar (das Adverb): Sıralama (zuerst, dann, danach)",
    summary:
      "Bir işi veya olayları hangi sırada yaptığınızı anlatmak için zuerst (ilk önce), dann ve danach (sonra / ardından) zaman zarfları kullanılır. Bu zarflar genellikle cümlenin başında (1. sırada), çekimli fiilden hemen önce yer alır; çekimli fiil 2. sıradaki yerini korur, özne ise fiilden sonra (3. sıraya) geçer.",
    table: {
      headers: ["Sıra", "Zarf (1. Sıra)", "Örnek Cümle (Fiil 2. Sırada)", "Türkçe"],
      rows: [
        [
          "1. adım",
          "[[zuerst]] (ilk önce)",
          "[[Zuerst]] [[sehen]] Nico und Emma fern.",
          "İlk önce Nico ve Emma televizyon izliyorlar."
        ],
        [
          "2. adım",
          "[[dann]] / [[danach]] (sonra)",
          "[[Dann]] / [[Danach]] [[essen]] Nico und Emma Eis.",
          "Sonra / Ardından Nico ve Emma dondurma yiyorlar."
        ],
        [
          "3. adım",
          "[[dann]] / [[danach]] (ardından)",
          "[[Dann]] / [[Danach]] [[spielen]] sie zusammen.",
          "Sonra / Ardından birlikte oynuyorlar."
        ]
      ]
    },
    tip: "İki temel nokta: 1) 'dann' ve 'danach' aynı anlama gelir; hangisini kullandığınız fark etmez, anlatımda tekrar düşmemek için dönüşümlü kullanabilirsiniz. 2) Bu zarflar 1. sırayı doldurduğu için çekimli fiil hemen ardından 2. sırada gelir, özne ise 3. sıraya kayar ('Zuerst sehen Nico und Emma fern.', 'Zuerst Nico und Emma sehen...' değil!).",
    example: {
      de: "Zuerst sehen Nico und Emma fern. Dann essen sie Eis. Danach spielen sie zusammen.",
      tr: "İlk önce Nico ve Emma televizyon izliyorlar. Sonra dondurma yiyorlar. Ardından birlikte oynuyorlar."
    }
  },
  {
    id: "note_comparison_degrees_1",
    category: "general",
    lesson: "Ders 12",
    level: "A1",
    badge: "Üstünlük Dereceleri",
    title: "Üstünlük Dereceleri (1): Positiv, Komparativ, Superlativ (gern · gut · viel)",
    summary:
      "Sıfatlar ve bazı zarflar canlıları veya nesneleri karşılaştırmak için üç dereceye ayrılır: temel biçim (der Positiv), üstünlük derecesi (der Komparativ) ve en üstünlük derecesi (der Superlativ). Temel A1 sözcüklerinden gern, gut ve viel tamamen düzensiz çekimlenir.",
    table: {
      headers: [
        "Derece / Sözcük",
        "Düzey",
        "Biçimler (Positiv → Komparativ → Superlativ)",
        "Örnek Cümle"
      ],
      rows: [
        { section: "Üç Derece ve Kullanım Farkı" },
        [
          "der Positiv (Temel biçim)",
          "+",
          "Özelliği yalın olarak tanımlar (ör. gut)",
          "Der Kaffee in der Cafeteria schmeckt [[gut]]."
        ],
        [
          "der Komparativ (Üstünlük)",
          "++",
          "İki şeyi kıyaslayıp farkı belirtir (ör. besser)",
          "Aber im Café „Zum Glück“ schmeckt der Kaffee [[besser]]."
        ],
        [
          "der Superlativ (En üstünlük)",
          "+++",
          "Özelliğin en üst düzeyini belirtir (ör. am besten)",
          "Im Restaurant von Max und Tarek schmeckt der Kaffee [[am besten]]."
        ],
        { section: "Düzensiz Üstünlük Dereceleri (gern · gut · viel)" },
        [
          "gern (severek)",
          "+ · ++ · +++",
          "gern → [[lieber]] → [[am liebsten]]",
          "Ich esse [[gern]] Tomatensuppe, [[lieber]] Nudeln und [[am liebsten]] Pizza."
        ],
        [
          "gut (iyi)",
          "+ · ++ · +++",
          "gut → [[besser]] → [[am besten]]",
          "Der Kaffee schmeckt [[gut]], dort [[besser]] und hier [[am besten]]."
        ],
        [
          "viel (çok)",
          "+ · ++ · +++",
          "viel → [[mehr]] → [[am meisten]]",
          "Ich trinke [[viel]] Wasser, noch [[mehr]] Tee und [[am meisten]] Kaffee."
        ]
      ]
    },
    tip: "Dil bilgisi terimleri: der Positiv (temel biçim: gut), der Komparativ (üstünlük derecesi: besser), der Superlativ (en üstünlük derecesi: am besten). Dikkat: gern, gut ve viel düzenli '-er / am -sten' kuralına uymaz; kökleri değişir. İki öğeyi tek cümlede kıyaslarken Komparativ + als kullanılır (ör. 'Ich esse Nudeln lieber als Suppe.').",
    example: {
      de: "Ich esse gern Tomatensuppe, aber ich esse lieber Nudeln. Und am liebsten esse ich Pizza.",
      tr: "Domates çorbasını severek yerim, ama makarnayı daha severek yerim. En severek ise pizza yerim."
    }
  },
  {
    id: "note_comparison_degrees_2",
    category: "general",
    lesson: "Ders 14",
    level: "A1",
    badge: "Üstünlük Dereceleri",
    title: "Üstünlük Dereceleri (2): Düzenli Kuruluş (-er / am …-sten), Umlaut ve -esten",
    summary:
      "Düzenli sıfatlarda üstünlük derecesi (Komparativ) 'temel form + -er', en üstünlük derecesi (Superlativ) 'am + temel form + -sten' ile kurulur. a, o, u ünlülü birçok tek heceli sıfat (ve gesund) umlaut alır; -t, -d, -s, -z, -ß, -sch veya -x ile bitenler ise kolay telaffuz için en üstünlükte '-esten' eki alır.",
    table: {
      headers: [
        "Grup / Kural",
        "Positiv (Temel)",
        "Komparativ (+ -er)",
        "Superlativ (am …-(e)sten)"
      ],
      rows: [
        { section: "Düzenli Üstünlük Dereceleri (-er / am …-sten)" },
        ["Standart kural", "schwer", "schwer[[er]]", "am schwer[[sten]]"],
        ["Standart kural", "schön", "schön[[er]]", "am schön[[sten]]"],
        { section: "Umlaut Alanlar (a → ä, o → ö, u → ü — Tek Heceliler ve gesund)" },
        ["a → ä", "warm", "w[[ä]]rm[[er]]", "am w[[ä]]rm[[sten]]"],
        ["u → ü (iki heceli istisna)", "gesund", "ges[[ü]]nd[[er]]", "am ges[[ü]]nd[[esten]]"],
        { section: "-esten Alanlar (-t, -d, -s, -z, -ß, -sch, -x ile Bitenler)" },
        ["-t + Umlaut", "kalt", "k[[ä]]lt[[er]]", "am k[[ä]]lt[[esten]]"],
        ["-ß ile biten", "heiß", "heiß[[er]]", "am heiß[[esten]]"]
      ]
    },
    tip: "Kısa kural: 1) Düzenli kuruluş: schwer → schwerer → am schwersten. 2) a, o, u ünlülü tek heceli pek çok sıfat (warm, kalt, alt, jung, groß, kurz) ve iki heceli 'gesund' umlaut alır. 3) Kökü -t, -d, -s, -z, -ß, -sch, -x ile bitenlerde Superlativ telaffuz kolaylığı için '-esten' olur (am kältesten, am heißesten). 4) gut/gern/viel düzensizdir (besser, lieber, mehr).",
    example: {
      de: "Die Tasche ist schwer, Nicos Tasche ist schwerer und der Koffer ist am schwersten.",
      tr: "Çanta ağır, Nico'nun çantası daha ağır ve valiz en ağır."
    }
  },
  {
    id: "note_comparison_wie_als",
    category: "general",
    lesson: "Ders 12",
    level: "A1",
    badge: "Karşılaştırma",
    title: "Karşılaştırma: wie ve als (Eşitlik ve Eşitsizlik)",
    summary:
      "İki canlıyı veya nesneyi kıyaslarken eşitlik için (genau)so + temel biçim (der Positiv) + wie, fark / eşitsizlik için üstünlük derecesi (der Komparativ) + als kullanılır. Eşitsizlik ayrıca nicht so + temel biçim + wie yapısıyla da ifade edilebilir.",
    table: {
      headers: ["Durum", "Kalıp", "Kullanım", "Örnek Cümle"],
      rows: [
        [
          "Eşitlik (=)",
          "[[so]] + Positiv + [[wie]]",
          "İki şeyin aynı düzeyde olduğunu bildirir",
          "Sebastian kocht [[so]] gut [[wie]] Lisa."
        ],
        [
          "Vurgulu eşitlik (=)",
          "[[genauso]] + Positiv + [[wie]]",
          "Eşitliği vurgular ('tıpkı ... kadar')",
          "Max arbeitet [[genauso]] viel [[wie]] Tarek. · Nina ist [[genauso]] groß [[wie]] Nico."
        ],
        [
          "Eşitsizlik (≠)",
          "Komparativ + [[als]]",
          "Üstünlük derecesiyle fark bildirir",
          "Tarek kocht [[besser als]] Sebastian. · Nico ist [[größer als]] Lisa. · Nico ist [[kleiner als]] Sebastian."
        ],
        [
          "Olumsuz eşitsizlik (≠)",
          "[[nicht so]] + Positiv + [[wie]]",
          "'... kadar ... değil' anlamı verir",
          "Lisa schläft [[nicht so]] viel [[wie]] Emma. · Lisa ist [[nicht so]] groß [[wie]] Nico."
        ]
      ]
    },
    tip: "Altın kural: Temel biçim (der Positiv) daima 'wie' ile, üstünlük derecesi (der Komparativ) ise daima 'als' ile eşleşir ('besser wie' yanlıştır — doğrusu 'besser als'!). 'nicht so ... wie' yapısında sıfat veya zarf temel biçimde kalır, Komparativ yapılmaz.",
    example: {
      de: "Max arbeitet genauso viel wie Tarek, aber Tarek kocht besser als Sebastian.",
      tr: "Max, Tarek kadar çok çalışıyor ama Tarek, Sebastian'dan daha iyi yemek pişiriyor."
    }
  }
];
