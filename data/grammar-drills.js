export const DRILL_EXEMPT_NOTES = {
  note_regular: "Fiil çekimi Serbest Çekim (Präsens/Perfekt) bölümünde doğrudan çalışılıyor.",
  note_td_rule: "-t / -d fiil çekim kuralı Serbest Çekim modunda doğrudan çalışılıyor.",
  note_separable_verbs_1: "Ayrılabilen fiil çekim ve cümle yapısı note_separable_verbs_2 içinde birleşik test ediliyor.",
  note_sein_haben: "sein ve haben şimdiki zaman çekimleri Serbest Çekim'de doğrudan çalışılıyor.",
  note_modal_koennen: "können çekimi ve cümle yapısı modal cümle ve anlam kuralları içinde test ediliyor.",
  note_modal_wollen: "wollen çekimi ve anlam farkı modal anlam karşılaştırmasında test ediliyor.",
  note_stem_change: "e → i ve -ß kuralı ünlü değişimi notunda ve Serbest Çekim'de kapsanıyor.",
  note_perfekt_overview: "Perfekt genel özeti haben/sein yardımcı fiilleri ve Partizip II kurallarında test ediliyor.",
  note_nominativ_akkusativ: "Hâl mantığı Nominativ/Akkusativ odak notu ve Dativ kurallarında uygulamalı test ediliyor.",
  note_wechselpraepositionen_dativ: "Çift hâlli edatların Dativ (-e / -de / -den) kullanımı Wo?/Wohin? karşılaştırmasında test ediliyor.",
  note_grammar_terms: "Salt dil bilgisi terim açıklaması (Nomen, Artikel, Genus); cümle içi kural sorusu üretmez.",
  note_definite_article: "Belirli artikel ezberi Kelime Sözlüğü ve Artikel modunda 1248 kelime üzerinden test ediliyor.",
  note_noun_plural: "Sözlük çoğul kısaltmaları; çoğul üretimi kelime kartlarında doğrudan çalışılıyor.",
  note_compound_words: "Birleşik sözcüklerin son kelime artikeli kuralı Kelime Artikel modunda çalışılıyor.",
  note_adjectives_sein: "Yüklem sıfatları A1'de çekimsiz olduğu için hata üretme olasılığı düşük.",
  note_negation_nicht: "nicht kullanımı nicht ve kein ayrımı notu içinde birlikte test ediliyor.",
  note_sentence_terms: "Salt cümle terimleri sözlüğü (Subjekt, Aussagesatz, W-Frage); aktif üretim sorusu değildir.",
  note_time_formal: "24 saatlik resmî saat okuma şeffaf olduğu için resmî olmayan saat kurallarına odaklanılıyor.",
  note_frequency_adverbs_1: "Temel sıklık zarfları genişletilmiş sıklık zarfları notu içinde kapsanıyor."
};

export const GRAMMAR_DRILL_TIERS = {
  // Tier 0: Çekirdek Ders 10–14 + Kasus / Perfekt / Satzklammer
  note_perfekt_haben: 0,
  note_perfekt_sein: 0,
  note_partizip2_regular: 0,
  note_partizip2_irregular: 0,
  note_partizip2_separable: 0,
  note_kasus_article_table: 0,
  note_nominativ_akkusativ_focus: 0,
  note_dativ_focus: 0,
  note_negative_article_kein: 0,
  note_possessive_articles_akkusativ: 0,
  note_wechselpraepositionen_wo_wohin: 0,
  note_negation_nicht_kein: 0,
  note_sentence_bracket_multi_verb: 0,
  note_statement_inversion: 0,
  note_modal_muessen_sentence: 0,
  note_separable_verbs_2: 0,

  // Tier 1: B1 aktarım değeri yüksek kurallar
  note_praeteritum_vs_perfekt: 1,
  note_praeteritum_sein: 1,
  note_praeteritum_haben: 1,
  note_modal_meanings: 1,
  note_moechten_moegen: 1,
  note_vowel_change_e_i: 1,
  note_vowel_change_e_ie: 1,
  note_vowel_change_a_ae: 1,
  note_dativ_prepositions_bei_von: 1,
  note_location_in_an_streets: 1,
  note_location_prepositions_wo_wohin: 1,
  note_dativ_preposition_mit: 1,
  note_interrogative_welch: 1,
  note_w_fragen_declension: 1,
  note_demonstrative_dies: 1,
  note_time_prepositions: 1,
  note_time_dies_naechst: 1,
  note_comparison_degrees_1: 1,
  note_comparison_degrees_2: 1,
  note_comparison_wie_als: 1,
  note_imperativ_sie: 1,

  // Tier 2: Fast-Track (ilk denemede doğruysa Kutu 3)
  note_wissen_tun: 2,
  note_indefinite_article: 2,
  note_artikel_usage: 2,
  note_possessive_articles: 2,
  note_word_formation_professions: 2,
  note_zu_adjective: 2,
  note_sentence_order: 2,
  note_gehen_infinitive: 2,
  note_instructions_imperativ_infinitiv: 2,
  note_pronoun_man: 2,
  note_pronoun_es: 2,
  note_wer_was: 2,
  note_wie_viel_price: 2,
  note_wo_wohin_woher: 2,
  note_time_informal_1: 2,
  note_time_informal_2: 2,
  note_time_seasons_months: 2,
  note_times_of_day: 2,
  note_ordinal_numbers_dates: 2,
  note_frequency_adverbs_2: 2,
  note_sequence_adverbs: 2
};

export const GRAMMAR_DRILLS = {
  note_perfekt_haben: [
    {
      id: "gd_perfekt_haben_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir ___ gestern zusammen Deutsch gelernt.",
      tr: "Dün birlikte Almanca öğrendik.",
      answer: "haben",
      hint: "Geçişli öğrenme fiili — 'biz' öznesine göre yardımcı fiil",
      whyLine: "lernen fiili Perfekt'te haben alır; wir için haben kullanılır.",
      echoFix: "haben"
    },
    {
      id: "gd_perfekt_haben_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Lukas ___ am Nachmittag einen Kaffee getrunken.",
      tr: "Lukas öğleden sonra bir kahve içti.",
      answer: "hat",
      hint: "3. tekil şahıs için Perfekt yardımcı fiili",
      whyLine: "trinken gibi eylem fiilleri haben ile kurulur; er/Lukas hat alır.",
      echoFix: "hat"
    },
    {
      id: "gd_perfekt_haben_v3",
      code: "v3",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Cümleyi Perfekt çatı kuralına göre kur:",
      tr: "Dün evde pizza yedim.",
      tokens: ["Ich", "habe", "gestern", "zu Hause", "Pizza", "gegessen."],
      acceptedOrders: [
        ["Ich", "habe", "gestern", "zu Hause", "Pizza", "gegessen."]
      ],
      answer: "Ich habe gestern zu Hause Pizza gegessen.",
      hint: "Yardımcı fiil 2. sırada, Partizip II en sonda",
      whyLine: "Perfekt'te çekimli yardımcı fiil 2. sırada, Partizip II cümle sonundadır.",
      echoFix: "habe gegessen"
    }
  ],

  note_perfekt_sein: [
    {
      id: "gd_perfekt_sein_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Am Wochenende ___ wir mit dem Zug nach Berlin gefahren.",
      tr: "Hafta sonu trenle Berlin'e gittik.",
      answer: "sind",
      hint: "Yer değiştirme fiili — 'biz' öznesine göre yardımcı fiil",
      whyLine: "fahren A noktasından B'ye hareket bildirir → wir sind gefahren.",
      echoFix: "sind"
    },
    {
      id: "gd_perfekt_sein_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Anna ___ schon früh aufgestanden.",
      tr: "Anna sabah erkenden kalktı.",
      answer: "ist",
      hint: "Durum değişikliği bildiren fiil — 3. tekil şahıs",
      whyLine: "auf|stehen uyku-uyanıklık durum değişimi bildirir → sein (ist) alır.",
      echoFix: "ist"
    },
    {
      id: "gd_perfekt_sein_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich ___ gestern den ganzen Abend zu Hause geblieben.",
      tr: "Dün bütün akşam evde kaldım.",
      answer: "bin",
      hint: "Hareket olmasa da istisna olarak bu yardımcı fiili alan fiil",
      whyLine: "bleiben ve sein hareket etmese de Perfekt'te sein alır: ich bin geblieben.",
      echoFix: "bin"
    }
  ],

  note_partizip2_regular: [
    {
      id: "gd_partizip2_reg_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich habe das neue Buch gestern ___ (kaufen).",
      tr: "Yeni kitabı dün satın aldım.",
      answer: "gekauft",
      hint: "Düzenli fiil için Partizip II biçimi",
      whyLine: "Düzenli fiillerde ge- + kök + -t kurulur: kaufen → gekauft.",
      echoFix: "gekauft"
    },
    {
      id: "gd_partizip2_reg_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Hast du die Rechnung schon ___ (bezahlen)?",
      tr: "Faturayı çoktan ödedin mi?",
      answer: "bezahlt",
      hint: "Ayrılamayan be- ön eki — başa ek gelir mi dikkat et",
      whyLine: "be- gibi ayrılamayan ön ekli fiiller ge- almaz: bezahlen → bezahlt.",
      echoFix: "bezahlt"
    },
    {
      id: "gd_partizip2_reg_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Meine Schwester hat in Izmir Medizin ___ (studieren).",
      tr: "Kız kardeşim İzmir'de tıp okudu.",
      answer: "studiert",
      hint: "-ieren ile biten fiilin Partizip II biçimi",
      whyLine: "-ieren ile biten fiiller ge- eki almaz, sadece -t ile biter: studiert.",
      echoFix: "studiert"
    }
  ],

  note_partizip2_irregular: [
    {
      id: "gd_partizip2_irr_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Hast du heute schon viel Wasser ___ (trinken)?",
      tr: "Bugün şimdiden çok su içtin mi?",
      answer: "getrunken",
      hint: "Düzensiz fiil: kök ünlüsü değişir ve -en ile biter",
      whyLine: "Düzensiz trinken fiilinin Partizip II biçimi getrunken olur (i → u).",
      echoFix: "getrunken"
    },
    {
      id: "gd_partizip2_irr_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir haben unseren Lehrer im Café ___ (treffen).",
      tr: "Öğretmenimizle kafede karşılaştık.",
      answer: "getroffen",
      hint: "Kök değişimli düzensiz Partizip II",
      whyLine: "treffen düzensiz fiildir; Partizip II'de kökü o'ya döner: getroffen.",
      echoFix: "getroffen"
    },
    {
      id: "gd_partizip2_irr_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich habe meinen Schlüssel im Park ___ (verlieren).",
      tr: "Anahtarımı parkta kaybettim.",
      answer: "verloren",
      hint: "ver- ön ekli düzensiz Partizip II",
      whyLine: "ver- ayrılamayan ön ektir; ge- almaz ve o ile biter: verloren.",
      echoFix: "verloren"
    }
  ],

  note_partizip2_separable: [
    {
      id: "gd_partizip2_sep_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir haben am Samstag im Supermarkt ___ (ein|kaufen).",
      tr: "Cumartesi günü süpermarkette alışveriş yaptık.",
      answer: "eingekauft",
      hint: "Ayrılabilen fiil: ön ek ve kök arasına ge- girer",
      whyLine: "Ayrılabilen fiillerde yapı: ön ek + ge- + kök → eingekauft.",
      echoFix: "eingekauft"
    },
    {
      id: "gd_partizip2_sep_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Der Zug ist pünktlich um acht Uhr ___ (ab|fahren).",
      tr: "Tren tam saat sekizde kalktı.",
      answer: "abgefahren",
      hint: "Ayrılabilen düzensiz hareket fiili",
      whyLine: "ab|fahren ayrılabilen + düzensizdir: ab + ge + fahren → abgefahren.",
      echoFix: "abgefahren"
    },
    {
      id: "gd_partizip2_sep_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Lukas hat heute sein Zimmer ___ (auf|räumen).",
      tr: "Lukas bugün odasını topladı.",
      answer: "aufgeräumt",
      hint: "Ayrılabilen düzenli fiil (umlaut'a dikkat)",
      whyLine: "auf|räumen ayrılabilen düzenli fiildir: auf + ge + räumt → aufgeräumt.",
      echoFix: "aufgeräumt"
    }
  ],

  note_kasus_article_table: [
    {
      id: "gd_kasus_table_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich suche ___ Schlüssel (der Schlüssel) überall.",
      tr: "Anahtarı her yerde arıyorum.",
      answer: "den",
      hint: "suchen fiilinden sonraki nesne — eril belirli artikel",
      whyLine: "suchen Akkusativ (-i Hâli) ister; eril der → den olur.",
      echoFix: "den"
    },
    {
      id: "gd_kasus_table_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Das Kind spielt mit ___ Ball (der Ball).",
      tr: "Çocuk topla oynuyor.",
      answer: "dem",
      hint: "mit edatından sonra eril belirli artikel",
      whyLine: "mit her zaman Dativ (-e / -de / -den) ister; der → dem olur.",
      echoFix: "dem"
    },
    {
      id: "gd_kasus_table_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir helfen ___ Frau (die Frau) an der Kasse.",
      tr: "Kasadaki kadına yardım ediyoruz.",
      answer: "der",
      hint: "helfen fiilinden sonra dişil belirli artikel",
      whyLine: "helfen Dativ (-e / -de / -den) ister; dişil die → der olur.",
      echoFix: "der"
    }
  ],

  note_nominativ_akkusativ_focus: [
    {
      id: "gd_nom_akk_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Das ist ___ neuer Tisch (ein Tisch).",
      tr: "Bu yeni bir masa.",
      answer: "ein",
      hint: "sein fiili ile yüklem — özne durumu",
      whyLine: "sein her zaman Nominativ (Yalın) alır; eril belirsiz artikel ein kalır.",
      echoFix: "ein"
    },
    {
      id: "gd_nom_akk_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich brauche ___ neuen Stuhl (ein Stuhl).",
      tr: "Yeni bir sandalyeye ihtiyacım var.",
      answer: "einen",
      hint: "brauchen fiilinin doğrudan nesnesi — eril belirsiz artikel",
      whyLine: "brauchen Akkusativ (-i Hâli) ister; eril ein → einen olur.",
      echoFix: "einen"
    },
    {
      id: "gd_nom_akk_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Es gibt hier ___ großen Supermarkt (ein Supermarkt).",
      tr: "Burada büyük bir süpermarket var.",
      answer: "einen",
      hint: "es gibt kalıbından sonraki eril belirsiz artikel",
      whyLine: "es gibt her zaman Akkusativ (-i Hâli) alır → einen großen Supermarkt.",
      echoFix: "einen"
    }
  ],

  note_dativ_focus: [
    {
      id: "gd_dativ_focus_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Die Jacke gefällt ___ Mann (der Mann) sehr gut.",
      tr: "Ceket adamın çok hoşuna gidiyor.",
      answer: "dem",
      hint: "gefallen fiilinden sonra eril belirli artikel",
      whyLine: "gefallen Dativ (-e / -de / -den) alır; eril der → dem olur.",
      echoFix: "dem"
    },
    {
      id: "gd_dativ_focus_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich gebe ___ Kindern (die Kinder) etwas Obst.",
      tr: "Çocuklara biraz meyve veriyorum.",
      answer: "den",
      hint: "çoğul isimden önce belirli artikel",
      whyLine: "Dativ (-e / -de / -den) çoğulda artikel die → den olur ve isim -n alır.",
      echoFix: "den"
    },
    {
      id: "gd_dativ_focus_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Die Tasche gehört ___ Kollegin (eine Kollegin).",
      tr: "Çanta bir kadın iş arkadaşına ait.",
      answer: "einer",
      hint: "gehören fiilinden sonra dişil belirsiz artikel",
      whyLine: "gehören Dativ (-e / -de / -den) ister; dişil eine → einer olur.",
      echoFix: "einer"
    }
  ],

  note_negative_article_kein: [
    {
      id: "gd_kein_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich habe heute leider ___ Zeit (die Zeit).",
      tr: "Bugün maalesef hiç vaktim yok.",
      answer: "keine",
      hint: "haben sonrası dişil olumsuz artikel",
      whyLine: "Akkusativ (-i Hâli) dişil ve çoğulda olumsuz artikel keine olur.",
      echoFix: "keine"
    },
    {
      id: "gd_kein_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Lukas hat ___ Bruder (der Bruder).",
      tr: "Lukas'ın hiç erkek kardeşi yok.",
      answer: "keinen",
      hint: "haben sonrası eril tekil olumsuz artikel",
      whyLine: "haben Akkusativ (-i Hâli) ister; eril tekilde kein → keinen olur.",
      echoFix: "keinen"
    },
    {
      id: "gd_kein_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir wohnen in ___ großen Haus (das Haus).",
      tr: "Büyük bir evde oturmuyoruz.",
      answer: "keinem",
      hint: "in + sabit yer sonrası nötr olumsuz artikel",
      whyLine: "in + yer Dativ (-e / -de / -den) alır; nötr das için keinem kullanılır.",
      echoFix: "keinem"
    }
  ],

  note_possessive_articles_akkusativ: [
    {
      id: "gd_poss_akk_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich besuche am Sonntag ___ Onkel (mein Onkel).",
      tr: "Pazar günü amcamı ziyaret ediyorum.",
      answer: "meinen",
      hint: "besuchen fiilinden sonra eril iyelik sıfatı",
      whyLine: "besuchen Akkusativ (-i Hâli) alır; eril mein → meinen olur.",
      echoFix: "meinen"
    },
    {
      id: "gd_poss_akk_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Hast du ___ Reisepass (dein Reisepass) dabei?",
      tr: "Pasaportun yanında mı?",
      answer: "deinen",
      hint: "haben sonrası eril iyelik sıfatı",
      whyLine: "haben Akkusativ (-i Hâli) ister; eril dein → deinen olur.",
      echoFix: "deinen"
    },
    {
      id: "gd_poss_akk_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Frau Weber, vergessen Sie ___ Schirm (Ihr Schirm) nicht!",
      tr: "Bayan Weber, şemsiyenizi unutmayın!",
      answer: "Ihren",
      hint: "resmî hitapta eril iyelik sıfatı (büyük harf)",
      whyLine: "vergessen Akkusativ (-i Hâli) alır; resmî eril Ihr → Ihren olur.",
      echoFix: "Ihren"
    }
  ],

  note_wechselpraepositionen_wo_wohin: [
    {
      id: "gd_wechsel_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Das Handy liegt auf ___ Tisch (der Tisch).",
      tr: "Cep telefonu masanın üstünde duruyor.",
      answer: "dem",
      hint: "Sabit konum (Wo?) — eril belirli artikel",
      whyLine: "liegen sabit konum (Wo?) bildirir → Dativ (-e / -de / -den): auf dem Tisch.",
      echoFix: "dem"
    },
    {
      id: "gd_wechsel_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich lege das Handy auf ___ Tisch (der Tisch).",
      tr: "Cep telefonunu masanın üstüne koyuyorum.",
      answer: "den",
      hint: "Yönelme/yerleştirme (Wohin?) — eril belirli artikel",
      whyLine: "legen yönelme (Wohin?) bildirir → Akkusativ (-i Hâli): auf den Tisch.",
      echoFix: "den"
    },
    {
      id: "gd_wechsel_v3",
      code: "v3",
      level: "A1",
      tier: 1,
      type: "contrast_pick",
      prompt: "Hangi cümle 'Sinemaya gidiyoruz (yönelme)' anlamındadır?",
      tr: "Yönelme (Wohin?) vs. Konum (Wo?) ayrımı",
      choices: [
        "Wir gehen ins Kino.",
        "Wir gehen im Kino.",
        "Wir sind ins Kino."
      ],
      answer: "Wir gehen ins Kino.",
      hint: "in + das birleşimi yönelmede nasıl olur?",
      whyLine: "gehen yönelme (Wohin?) → Akkusativ (-i Hâli): in das = ins Kino.",
      echoFix: "ins Kino"
    }
  ],

  note_negation_nicht_kein: [
    {
      id: "gd_nicht_kein_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "choice_cloze",
      prompt: "Ich habe heute ___ Hunger.",
      tr: "Bugün hiç aç değilim.",
      choices: ["kein", "keinen", "nicht", "keine"],
      answer: "keinen",
      hint: "der Hunger ismi artikelsiz ve eril — olumsuz hâli",
      whyLine: "İsimleri olumsuz yaparken kein kullanılır; haben + Akkusativ (-i Hâli) der → keinen.",
      echoFix: "keinen"
    },
    {
      id: "gd_nicht_kein_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Der Kaffee ist heute ___ heiß.",
      tr: "Kahve bugün sıcak değil.",
      answer: "nicht",
      hint: "Sıfatı olumsuz yapan sözcük",
      whyLine: "Sıfatları (heiß) ve fiilleri olumsuz yapmak için her zaman nicht kullanılır.",
      echoFix: "nicht"
    },
    {
      id: "gd_nicht_kein_v3",
      code: "v3",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Olumsuz cümleyi doğru sırayla kur:",
      tr: "Bugün çalışmıyorum.",
      tokens: ["Ich", "arbeite", "heute", "nicht."],
      acceptedOrders: [["Ich", "arbeite", "heute", "nicht."]],
      answer: "Ich arbeite heute nicht.",
      hint: "Tüm fiili olumsuz yaparken nicht cümlenin sonunda durur",
      whyLine: "Cümlenin tamamını/fiili olumsuz yapan nicht zaman zarfından sonra en sona gider.",
      echoFix: "heute nicht"
    }
  ],

  note_sentence_bracket_multi_verb: [
    {
      id: "gd_bracket_v1",
      code: "v1",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Cümle kıskacı (Satzklammer) kuralıyla cümleyi kur:",
      tr: "Yarın süpermarkette ekmek almak istiyorum.",
      tokens: ["Ich", "möchte", "morgen", "im Supermarkt", "Brot", "kaufen."],
      acceptedOrders: [
        ["Ich", "möchte", "morgen", "im Supermarkt", "Brot", "kaufen."]
      ],
      answer: "Ich möchte morgen im Supermarkt Brot kaufen.",
      hint: "Çekimli parça 2. sırada, mastar fiil en sonda",
      whyLine: "Çekimli fiil 2. sırada, ikinci fiil (kaufen) en sonda kıskaç oluşturur.",
      echoFix: "möchte kaufen"
    },
    {
      id: "gd_bracket_v2",
      code: "v2",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Ayrılabilen fiil kıskacıyla cümleyi kur:",
      tr: "Ders tam saat dokuzda başlıyor.",
      tokens: ["Der Kurs", "fängt", "pünktlich", "um neun Uhr", "an."],
      acceptedOrders: [
        ["Der Kurs", "fängt", "pünktlich", "um neun Uhr", "an."]
      ],
      answer: "Der Kurs fängt pünktlich um neun Uhr an.",
      hint: "Çekimli kök 2. sırada, ayrılan ön ek cümle sonunda",
      whyLine: "Ayrılabilen fiilde çekimli kök 2. sıraya, ön ek (an) cümle sonuna gider.",
      echoFix: "fängt an"
    },
    {
      id: "gd_bracket_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Er kann am Wochenende leider nicht nach Ankara ___ (fliegen).",
      tr: "Hafta sonu maalesef Ankara'ya uçamıyor.",
      answer: "fliegen",
      hint: "Modal fiil varken cümle sonundaki fiil biçimi",
      whyLine: "Modal fiil 2. sıradayken asıl fiil mastar (Infinitiv) olarak en sona gider.",
      echoFix: "fliegen"
    }
  ],

  note_statement_inversion: [
    {
      id: "gd_inversion_v1",
      code: "v1",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Zaman ifadesini başa alarak cümleyi kur:",
      tr: "Yarın kütüphanede çalışıyorum.",
      tokens: ["Morgen", "lerne", "ich", "in der Bibliothek."],
      acceptedOrders: [["Morgen", "lerne", "ich", "in der Bibliothek."]],
      answer: "Morgen lerne ich in der Bibliothek.",
      hint: "Zaman başta olsa bile çekimli fiil 2. sırada kalır",
      whyLine: "Özne dışındaki öğe başa gelirse özne 3. sıraya kayar; fiil 2. sıradadır.",
      echoFix: "lerne ich"
    },
    {
      id: "gd_inversion_v2",
      code: "v2",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Yer ifadesini vurgulayarak cümleyi kur:",
      tr: "Berlin'de bir teyzem oturuyor.",
      tokens: ["In Berlin", "wohnt", "meine Tante."],
      acceptedOrders: [["In Berlin", "wohnt", "meine Tante."]],
      answer: "In Berlin wohnt meine Tante.",
      hint: "In Berlin 1. pozisyonda — fiil hemen ardından",
      whyLine: "Bildirme cümlesinde yer başta olursa fiil yine 2., özne 3. pozisyondadır.",
      echoFix: "wohnt meine"
    },
    {
      id: "gd_inversion_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Am Montag ___ (wir / gehen) ins Büro.",
      tr: "Pazartesi günü ofise gidiyoruz.",
      answer: "gehen wir",
      hint: "Am Montag 1. sırada — fiil ve özne sırasına dikkat",
      whyLine: "Zaman başta olsa da 2. sırada çekimli fiil (gehen) gelir, ardından özne (wir).",
      echoFix: "gehen wir"
    }
  ],

  note_modal_muessen_sentence: [
    {
      id: "gd_modal_muss_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich ___ morgen sehr früh aufstehen (müssen).",
      tr: "Yarın çok erken kalkmak zorundayım.",
      answer: "muss",
      hint: "ich için müssen modal fiili çekimi",
      whyLine: "müssen modal fiilinde ich/er/sie/es biçimi ek almaz ve ü → u olur: muss.",
      echoFix: "muss"
    },
    {
      id: "gd_modal_muss_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ihr ___ das Formular heute noch abgeben (müssen).",
      tr: "Formu bugün teslim etmek zorundasınız.",
      answer: "müsst",
      hint: "ihr için müssen çekimi (umlaut korunur mu?)",
      whyLine: "Çoğul öznelerde (wir/ihr/sie) ü korunur: ihr müsst.",
      echoFix: "müsst"
    },
    {
      id: "gd_modal_muss_v3",
      code: "v3",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Modal + mastar cümlesini doğru kur:",
      tr: "Doktora gitmem gerekiyor.",
      tokens: ["Ich", "muss", "zum Arzt", "gehen."],
      acceptedOrders: [["Ich", "muss", "zum Arzt", "gehen."]],
      answer: "Ich muss zum Arzt gehen.",
      hint: "muss 2. sırada, asıl fiil mastar olarak sonda",
      whyLine: "Modal fiil 2. sıraya çekimli gelir, asıl fiil mastar hâlde sona gider.",
      echoFix: "muss gehen"
    }
  ],

  note_separable_verbs_2: [
    {
      id: "gd_sep2_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich stehe jeden Tag um sieben Uhr ___ (auf|stehen).",
      tr: "Her gün saat yedide kalkıyorum.",
      answer: "auf",
      hint: "Tek fiilli cümlede cümle sonuna giden parça",
      whyLine: "Modal fiil yokken ayrılabilen ön ek (auf) tek başına cümlenin en sonuna gider.",
      echoFix: "auf"
    },
    {
      id: "gd_sep2_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Am Wochenende muss ich leider früh ___ (auf|stehen).",
      tr: "Hafta sonu maalesef erken kalkmak zorundayım.",
      answer: "aufstehen",
      hint: "Modal fiil varken mastar biçimi ayrılır mı?",
      whyLine: "Modal fiil varsa ayrılabilen fiil BİTİŞİK mastar (aufstehen) olarak sona gider.",
      echoFix: "aufstehen"
    },
    {
      id: "gd_sep2_v3",
      code: "v3",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Ayrılabilen fiili modal olmadan sırala:",
      tr: "Odasını bugün topluyor (er).",
      tokens: ["Er", "räumt", "heute", "sein Zimmer", "auf."],
      acceptedOrders: [
        ["Er", "räumt", "heute", "sein Zimmer", "auf."],
        ["Er", "räumt", "sein Zimmer", "heute", "auf."]
      ],
      answer: "Er räumt heute sein Zimmer auf.",
      hint: "Kök 2. sırada, ön ek en sonda",
      whyLine: "Tek fiilli cümlede ayrılabilen fiil ikiye bölünür: räumt ... auf.",
      echoFix: "räumt auf"
    }
  ],

  note_praeteritum_vs_perfekt: [
    {
      id: "gd_prat_perf_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "contrast_pick",
      prompt: "Günlük Almancada 'Dün çok vaktim vardı' cümlesi için hangisi doğal standarttır?",
      tr: "haben için günlük geçmiş zaman seçimi",
      choices: [
        "Gestern hatte ich viel Zeit.",
        "Gestern habe ich viel Zeit gehabt.",
        "Gestern war ich viel Zeit."
      ],
      answer: "Gestern hatte ich viel Zeit.",
      hint: "sein ve haben günlük dilde hangi geçmiş zamanı tercih eder?",
      whyLine: "Konuşma dilinde normal fiiller Perfekt, sein/haben ise çoğunlukla Präteritum alır.",
      echoFix: "hatte"
    },
    {
      id: "gd_prat_perf_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir ___ gestern im Park, danach haben wir Kaffee getrunken (sein).",
      tr: "Dün parktaydık, sonra kahve içtik.",
      answer: "waren",
      hint: "sein fiilinin Präteritum 'wir' çekimi",
      whyLine: "Konuşmada sein için Perfekt yerine Präteritum (wir waren) kullanılır.",
      echoFix: "waren"
    },
    {
      id: "gd_prat_perf_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Am Abend ___ ich einen Film gesehen (Perfekt).",
      tr: "Akşam bir film izledim.",
      answer: "habe",
      hint: "sehen fiili için Perfekt yardımcı fiili",
      whyLine: "Normal eylem fiilleri (sehen) konuşma dilinde Perfekt ile kurulur: habe gesehen.",
      echoFix: "habe"
    }
  ],

  note_praeteritum_sein: [
    {
      id: "gd_prat_sein_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich ___ gestern den ganzen Tag im Bett (sein).",
      tr: "Dün bütün gün yataktaydım.",
      answer: "war",
      hint: "sein fiilinin Präteritum 'ich' biçimi",
      whyLine: "sein Präteritum'da ich ve er/sie/es için ek almaz: war.",
      echoFix: "war"
    },
    {
      id: "gd_prat_sein_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wo ___ du am Samstagabend (sein)?",
      tr: "Cumartesi akşamı neredeydin?",
      answer: "warst",
      hint: "sein Präteritum 'du' çekimi",
      whyLine: "sein Präteritum kök war- + du eki -st → warst.",
      echoFix: "warst"
    },
    {
      id: "gd_prat_sein_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ Sie gestern auch auf der Party, Herr Weber?",
      tr: "Bay Weber, dün siz de partide miydiniz?",
      answer: "Waren",
      hint: "Resmî 'Sie' için cümle başında sein Präteritum",
      whyLine: "Resmî Sie için sein Präteritum biçimi waren (cümle başında Waren) olur.",
      echoFix: "Waren"
    }
  ],

  note_praeteritum_haben: [
    {
      id: "gd_prat_haben_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Er ___ am Montag keine Zeit für das Treffen (haben).",
      tr: "Pazartesi buluşma için hiç vakti yoktu.",
      answer: "hatte",
      hint: "haben Präteritum 'er' çekimi",
      whyLine: "haben Präteritum kökü hatt-; er/sie/es ve ich için hatte olur.",
      echoFix: "hatte"
    },
    {
      id: "gd_prat_haben_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ ihr gestern viel Unterricht (haben)?",
      tr: "Dün çok dersiniz var mıydı?",
      answer: "Hattet",
      hint: "ihr için haben Präteritum (cümle başında)",
      whyLine: "ihr öznesi Präteritum'da -et alır: hattet (cümle başında Hattet).",
      echoFix: "Hattet"
    },
    {
      id: "gd_prat_haben_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir ___ letztes Jahr einen schönen Urlaub (haben).",
      tr: "Geçen yıl güzel bir tatilimiz vardı.",
      answer: "hatten",
      hint: "wir için haben Präteritum",
      whyLine: "wir ve sie/Sie için haben Präteritum biçimi hatten olur.",
      echoFix: "hatten"
    }
  ],

  note_modal_meanings: [
    {
      id: "gd_modal_mean_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "choice_cloze",
      prompt: "Die Ampel ist rot. Wir ___ hier warten.",
      tr: "Trafik lambası kırmızı. Burada beklemek zorundayız.",
      choices: ["wollen", "müssen", "können", "möchten"],
      answer: "müssen",
      hint: "Dıştan gelen zorunluluk/kural",
      whyLine: "Dış zorunluluk veya gereklilik için müssen (wir müssen) kullanılır.",
      echoFix: "müssen"
    },
    {
      id: "gd_modal_mean_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Lukas spricht drei Sprachen. Er ___ sehr gut Spanisch sprechen.",
      tr: "Lukas üç dil konuşuyor. Çok iyi İspanyolca konuşabiliyor.",
      answer: "kann",
      hint: "Yetenek bildiren modal fiilin 'er' çekimi",
      whyLine: "Yetenek ve beceri için können kullanılır; er/sie/es için kann.",
      echoFix: "kann"
    },
    {
      id: "gd_modal_mean_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich ___ im Sommer nach München fahren (kesin niyet/istemek).",
      tr: "Yazın Münih'e gitmek istiyorum (planım bu).",
      answer: "will",
      hint: "Kibar istek değil, kararlı istemek (wollen) — 'ich' çekimi",
      whyLine: "Kararlı plan/niyet için wollen kullanılır; ich will (möchte daha yumuşaktır).",
      echoFix: "will"
    }
  ],

  note_moechten_moegen: [
    {
      id: "gd_moegen_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "contrast_pick",
      prompt: "Kafede kibar bir sipariş vermek için hangisi doğrudur?",
      tr: "Kibar istek (möchten) vs. genel beğeni (mögen)",
      choices: [
        "Ich möchte bitte einen Tee.",
        "Ich mag bitte einen Tee.",
        "Ich möchtet bitte einen Tee."
      ],
      answer: "Ich möchte bitte einen Tee.",
      hint: "Sipariş ve anlık kibar istekte hangi biçim kullanılır?",
      whyLine: "Sipariş ve kibar istekte möchten (ich möchte) kullanılır; mögen genel beğenidir.",
      echoFix: "möchte"
    },
    {
      id: "gd_moegen_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Meine Schwester ___ gern Schokolade (mögen).",
      tr: "Kız kardeşim çikolatayı sever.",
      answer: "mag",
      hint: "Genel sevme/beğenme — 3. tekil şahıs",
      whyLine: "mögen fiilinin tekil çekimi düzensizdir: ich/er/sie/es mag.",
      echoFix: "mag"
    },
    {
      id: "gd_moegen_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ du am Abend noch etwas essen (möchten)?",
      tr: "Akşam bir şey daha yemek ister misin?",
      answer: "Möchtest",
      hint: "du öznesine göre möchten (cümle başında)",
      whyLine: "möchten fiilinde du öznesi -est alır: möchtest (cümle başında Möchtest).",
      echoFix: "Möchtest"
    }
  ],

  note_vowel_change_e_i: [
    {
      id: "gd_vowel_ei_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Was ___ (essen) du gern zum Frühstück?",
      tr: "Kahvaltıda ne yemeyi seversin?",
      answer: "isst",
      hint: "essen fiilinin 'du' çekimi (e → i ve -ß/-ss)",
      whyLine: "essen'de e → i olur; kök -ss ile bittiğinden du isst (üç s yok).",
      echoFix: "isst"
    },
    {
      id: "gd_vowel_ei_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Mein Kollege ___ (nehmen) immer den Bus zur Arbeit.",
      tr: "İş arkadaşım işe giderken her zaman otobüse biner.",
      answer: "nimmt",
      hint: "nehmen fiilinin 'er' çekimi (h düşer, m çift olur)",
      whyLine: "nehmen fiili du/er'de çift m alır ve h düşer: er nimmt.",
      echoFix: "nimmt"
    },
    {
      id: "gd_vowel_ei_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Anna ___ (sprechen) sehr deutlich Deutsch.",
      tr: "Anna çok anlaşılır Almanca konuşuyor.",
      answer: "spricht",
      hint: "sprechen fiilinin 3. tekil şahıs çekimi",
      whyLine: "sprechen'de du ve er/sie/es çekimlerinde e → i olur: spricht.",
      echoFix: "spricht"
    }
  ],

  note_vowel_change_e_ie: [
    {
      id: "gd_vowel_eie_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Er ___ (lesen) jeden Morgen die Zeitung.",
      tr: "Her sabah gazete okuyor.",
      answer: "liest",
      hint: "lesen fiilinin 'er' çekimi (e → ie)",
      whyLine: "lesen'de e → ie olur; du liest ve er/sie/es liest aynı yazılır.",
      echoFix: "liest"
    },
    {
      id: "gd_vowel_eie_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir ___ heute einen kurzen Text im Kurs (okumak).",
      tr: "Bugün kursta kısa bir metin okuyoruz.",
      answer: "lesen",
      hint: "Çoğul öznede ünlü değişimi olur mu?",
      whyLine: "Ünlü değişimi yalnız du ve er/sie/es'te olur; wir lesen değişmez.",
      echoFix: "lesen"
    },
    {
      id: "gd_vowel_eie_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ (lesen) du abends gern Romane?",
      tr: "Akşamları roman okumayı sever misin?",
      answer: "Liest",
      hint: "lesen fiilinin 'du' çekimi (cümle başında)",
      whyLine: "Kök s ile bittiğinden du ekstra s almaz: du liest (cümle başında Liest).",
      echoFix: "Liest"
    }
  ],

  note_vowel_change_a_ae: [
    {
      id: "gd_vowel_aae_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wann ___ (fahren) der nächste Zug nach Hamburg?",
      tr: "Hamburg'a bir sonraki tren ne zaman kalkıyor?",
      answer: "fährt",
      hint: "fahren 3. tekil şahıs (a → ä)",
      whyLine: "fahren'da du ve er/sie/es çekimlerinde a → ä olur: fährt.",
      echoFix: "fährt"
    },
    {
      id: "gd_vowel_aae_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wie lange ___ (schlafen) du am Sonntag?",
      tr: "Pazar günü ne kadar uyuyorsun?",
      answer: "schläfst",
      hint: "schlafen 'du' çekimi (a → ä)",
      whyLine: "schlafen'da du çekimi a → ä değişimi alır: du schläfst.",
      echoFix: "schläfst"
    },
    {
      id: "gd_vowel_aae_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Der Film ___ (an|fangen) um zwanzig Uhr an.",
      fullSentence: "Der Film fängt um zwanzig Uhr an.",
      tr: "Film saat sekizde başlıyor.",
      answer: "fängt",
      hint: "an|fangen fiilinin 'er' çekilmiş kökü",
      whyLine: "an|fangen fiilinin kökü de du/er'de a → ä olur: fängt ... an.",
      echoFix: "fängt"
    }
  ],

  note_dativ_prepositions_bei_von: [
    {
      id: "gd_bei_von_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich bin heute Nachmittag ___ (yanında) meiner Ärztin.",
      tr: "Bugün öğleden sonra doktorumun yanındayım.",
      answer: "bei",
      hint: "Kişi/kurum yanında bulunmayı anlatan Dativ edatı",
      whyLine: "Kişi veya kurumda bulunurken bei + Dativ (-e / -de / -den) kullanılır.",
      echoFix: "bei"
    },
    {
      id: "gd_bei_von_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Die Post ist ganz in der Nähe ___ Bahnhof (birleşik edat + artikel).",
      tr: "Postane tren istasyonunun çok yakınında.",
      answer: "vom",
      alt: ["von dem"],
      hint: "von + dem birleşimi (der Bahnhof)",
      whyLine: "in der Nähe von + Dativ (-e / -de / -den) alır; von + dem = vom.",
      echoFix: "vom"
    },
    {
      id: "gd_bei_von_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Lukas arbeitet ___ einer großen Firma in Stuttgart.",
      tr: "Lukas Stuttgart'ta büyük bir şirkette çalışıyor.",
      answer: "bei",
      hint: "Bir işyerinde/şirkette çalışmayı bildiren edat",
      whyLine: "Çalışılan şirket/kurum için bei + Dativ (-e / -de / -den) kullanılır.",
      echoFix: "bei"
    }
  ],

  note_location_in_an_streets: [
    {
      id: "gd_streets_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Das Café ist ___ der Goethestraße.",
      tr: "Kafe Goethe Caddesi'nde.",
      answer: "in",
      hint: "Sokak/cadde üzerinde bulunma edatı",
      whyLine: "Sokak/cadde için in + Dativ (-e / -de / -den) kullanılır (die Straße → in der).",
      echoFix: "in"
    },
    {
      id: "gd_streets_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Das Hotel liegt ___ Schillerplatz (birleşik tek sözcük).",
      tr: "Otel Schiller Meydanı'nda yer alıyor.",
      answer: "am",
      alt: ["an dem"],
      hint: "Meydan (der Platz) adları için an + dem birleşimi",
      whyLine: "Meydanlarda (der Platz) in değil an + dem = am kullanılır.",
      echoFix: "am"
    },
    {
      id: "gd_streets_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Die Buchhandlung ist ___ Hauptweg (in + dem tek sözcük).",
      tr: "Kitabevi Hauptweg üzerinde.",
      answer: "im",
      alt: ["in dem"],
      hint: "der Weg için in + dem kısaltması",
      whyLine: "der Weg erildir; cadde/yol için in + Dativ (-e / -de / -den) → in dem = im.",
      echoFix: "im"
    }
  ],

  note_location_prepositions_wo_wohin: [
    {
      id: "gd_loc_wowohin_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich muss jetzt schnell ___ Arzt gehen (zu + dem).",
      tr: "Şimdi hemen doktora gitmem gerekiyor.",
      answer: "zum",
      alt: ["zu dem"],
      hint: "Kişiye/kuruma gidiş (Wohin?) — kısaltılmış edat",
      whyLine: "Kişi/kuruma yönelmede (Wohin?) zu + Dativ (-e / -de / -den) → zu dem = zum.",
      echoFix: "zum"
    },
    {
      id: "gd_loc_wowohin_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Am Samstag gehen wir ___ Bank (zu + der).",
      tr: "Cumartesi günü bankaya gidiyoruz.",
      answer: "zur",
      alt: ["zu der"],
      hint: "dişil die Bank için zu + der kısaltması",
      whyLine: "zu her zaman Dativ (-e / -de / -den) ister; dişil zu + der = zur.",
      echoFix: "zur"
    },
    {
      id: "gd_loc_wowohin_v3",
      code: "v3",
      level: "A1",
      tier: 1,
      type: "contrast_pick",
      prompt: "'Şimdi süpermarketteyim' demek için hangisi doğrudur?",
      tr: "Kapalı mekânda bulunma (Wo?)",
      choices: [
        "Ich bin jetzt im Supermarkt.",
        "Ich bin jetzt zum Supermarkt.",
        "Ich bin jetzt in den Supermarkt."
      ],
      answer: "Ich bin jetzt im Supermarkt.",
      hint: "Sabit konumda in + dem birleşimi",
      whyLine: "İçeride bulunma (Wo?) için in + Dativ (-e / -de / -den) → im Supermarkt.",
      echoFix: "im Supermarkt"
    }
  ],

  note_dativ_preposition_mit: [
    {
      id: "gd_mit_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Fährst du morgen mit ___ (die U-Bahn) zur Uni?",
      fullSentence: "Fährst du morgen mit der U-Bahn zur Uni?",
      tr: "Yarın üniversiteye metroyla mı gidiyorsun?",
      answer: "der",
      hint: "mit edatından sonra dişil belirli artikel",
      whyLine: "mit her zaman Dativ (-e / -de / -den) alır; dişil die → der olur.",
      echoFix: "der"
    },
    {
      id: "gd_mit_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir fahren im Sommer mit ___ (das Auto) ans Meer.",
      fullSentence: "Wir fahren im Sommer mit dem Auto ans Meer.",
      tr: "Yazın arabayla denize gidiyoruz.",
      answer: "dem",
      hint: "mit edatından sonra nötr belirli artikel",
      whyLine: "mit + Dativ (-e / -de / -den): nötr das → dem Auto olur.",
      echoFix: "dem"
    },
    {
      id: "gd_mit_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich gehe heute ___ Fuß zur Arbeit.",
      tr: "Bugün işe yürüyerek gidiyorum.",
      answer: "zu",
      hint: "Yürüyerek anlamına gelen sabit kalıptaki edat (mit değil)",
      whyLine: "Araçlar mit alır ama 'yürüyerek' sabit kalıbı artikelsiz zu Fuß olur.",
      echoFix: "zu Fuß"
    }
  ],

  note_interrogative_welch: [
    {
      id: "gd_welch_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ Pullover (der Pullover) gefällt dir besser?",
      tr: "Hangi kazak daha çok hoşuna gidiyor?",
      answer: "Welcher",
      hint: "Nominativ (Yalın) özne — eril soru sözcüğü (cümle başında)",
      whyLine: "Özne Nominativ (Yalın) ve eril (der) → welcher (cümle başında Welcher).",
      echoFix: "Welcher"
    },
    {
      id: "gd_welch_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ Mantel (der Mantel) möchtest du anprobieren?",
      tr: "Hangi paltoyu denemek istersin?",
      answer: "Welchen",
      hint: "anprobieren nesnesi — eril soru sözcüğü",
      whyLine: "anprobieren Akkusativ (-i Hâli) ister; eril der → welchen (Welchen).",
      echoFix: "Welchen"
    },
    {
      id: "gd_welch_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ Hemd (das Hemd) nimmst du mit?",
      tr: "Hangi gömleği yanında götürüyorsun?",
      answer: "Welches",
      hint: "nötr das için soru sözcüğü",
      whyLine: "das Hemd nötrdür; hem Nominativ (Yalın) hem Akkusativ (-i Hâli) Welches olur.",
      echoFix: "Welches"
    }
  ],

  note_w_fragen_declension: [
    {
      id: "gd_w_decl_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "choice_cloze",
      prompt: "___ suchst du am Bahnhof?",
      tr: "İstasyonda kimi arıyorsun?",
      choices: ["Wer", "Wen", "Wem", "Was"],
      answer: "Wen",
      hint: "suchen fiili Akkusativ (-i Hâli) kişi nesnesi ister",
      whyLine: "suchen Akkusativ (-i Hâli) ister; kişi sorusu wer → Wen olur.",
      echoFix: "Wen"
    },
    {
      id: "gd_w_decl_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ hilfst du bei den Hausaufgaben?",
      tr: "Ödevlerde kime yardım ediyorsun?",
      answer: "Wem",
      hint: "helfen fiili Dativ (-e / -de / -den) kişi nesnesi ister (cümle başı)",
      whyLine: "helfen Dativ (-e / -de / -den) ister; kişi sorusu wer → Wem olur.",
      echoFix: "Wem"
    },
    {
      id: "gd_w_decl_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Mit ___ Bus (der Bus) fährst du zur Arbeit?",
      tr: "İşe hangi otobüsle gidiyorsun?",
      answer: "welchem",
      hint: "mit + Dativ (-e / -de / -den) eril soru sözcüğü",
      whyLine: "mit Dativ (-e / -de / -den) ister; der Bus → dem → welchem.",
      echoFix: "welchem"
    }
  ],

  note_demonstrative_dies: [
    {
      id: "gd_dies_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "choice_cloze",
      prompt: "Welchen Pullover findest du am schönsten? – ___ Pullover (der Pullover) finde ich am schönsten.",
      tr: "En çok hangi kazağı güzel buluyorsun? – Bu kazağı en güzel buluyorum.",
      choices: ["Dieser", "Diesen", "Dieses", "Diese"],
      answer: "Diesen",
      hint: "finden fiili Akkusativ (-i Hâli) eril nesne ister (cümle başı)",
      whyLine: "finden Akkusativ (-i Hâli) ister; der Pullover → den → Diesen.",
      echoFix: "Diesen"
    },
    {
      id: "gd_dies_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich möchte ___ Kleid (das Kleid), bitte.",
      tr: "Lütfen bu elbiseyi istiyorum.",
      answer: "dieses",
      hint: "Nötr isim önünde Akkusativ (-i Hâli) işaret sıfatı",
      whyLine: "das Kleid nötrdür; Akkusativ (-i Hâli) biçimi das → dieses olur.",
      echoFix: "dieses"
    },
    {
      id: "gd_dies_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Welcher Mantel ist am teuersten? – ___ Mantel (der Mantel) ist am teuersten.",
      tr: "Hangi palto en pahalı? – Bu palto en pahalı.",
      answer: "Dieser",
      hint: "Nominativ (Yalın) eril özne işaret sıfatı (cümle başı)",
      whyLine: "Özne Nominativ (Yalın) hâldedir; der Mantel → Dieser olur.",
      echoFix: "Dieser"
    }
  ],

  note_time_prepositions: [
    {
      id: "gd_time_prep_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Der Deutschkurs beginnt pünktlich ___ 9:00 Uhr.",
      tr: "Almanca kursu tam saat 9'da başlıyor.",
      answer: "um",
      hint: "Kesin saatler için kullanılan zaman edatı",
      whyLine: "Saat bildirimlerinde her zaman um kullanılır (um 9:00 Uhr).",
      echoFix: "um"
    },
    {
      id: "gd_time_prep_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir treffen uns ___ Freitagabend im Zentrum.",
      tr: "Cuma akşamı merkezde buluşuyoruz.",
      answer: "am",
      alt: ["an dem"],
      hint: "Günler ve günün bölümleri için edat",
      whyLine: "Haftanın günleri ve tarihler için her zaman am (an + dem) kullanılır.",
      echoFix: "am"
    },
    {
      id: "gd_time_prep_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ zwei Wochen habe ich Urlaub (2 hafta içinde/sonra).",
      tr: "İki hafta sonra iznim var.",
      answer: "In",
      hint: "Gelecekteki bir süre sonra anlamı (cümle başında)",
      whyLine: "'X süre içinde/sonra' demek için in + Dativ (-e / -de / -den) kullanılır.",
      echoFix: "In"
    }
  ],

  note_time_dies_naechst: [
    {
      id: "gd_dies_naechst_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ Monat (der Monat) fliege ich nach Frankfurt.",
      tr: "Bu ay Frankfurt'a uçuyorum.",
      answer: "Diesen",
      hint: "Edatsız zaman zarfı — eril 'dies-' (cümle başında)",
      whyLine: "Edatsız zaman ifadeleri Akkusativ (-i Hâli) alır; eril → diesen (Diesen).",
      echoFix: "Diesen"
    },
    {
      id: "gd_dies_naechst_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir besuchen unsere Großeltern ___ Woche (die Woche).",
      tr: "Gelecek hafta büyükanne ve büyükbabamızı ziyaret ediyoruz.",
      answer: "nächste",
      hint: "Edatsız zaman zarfı — dişil 'nächst-'",
      whyLine: "die Woche dişil; Akkusativ (-i Hâli) biçiminde -e alır → nächste Woche.",
      echoFix: "nächste"
    },
    {
      id: "gd_dies_naechst_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ Jahr (das Jahr) möchte ich die B1-Prüfung machen.",
      tr: "Gelecek yıl B1 sınavına girmek istiyorum.",
      answer: "Nächstes",
      hint: "Edatsız zaman zarfı — nötr 'nächst-' (cümle başında)",
      whyLine: "das Jahr nötr; Akkusativ (-i Hâli) biçimi -es ile biter → Nächstes Jahr.",
      echoFix: "Nächstes"
    }
  ],

  note_comparison_degrees_1: [
    {
      id: "gd_comp1_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich trinke ___ (gern — üstünlük/daha çok) Tee als Kaffee.",
      tr: "Kahveden çok çay içmeyi tercih ederim.",
      answer: "lieber",
      hint: "gern sözcüğünün düzensiz Komparativ biçimi",
      whyLine: "gern düzensizdir: gern → lieber → am liebsten.",
      echoFix: "lieber"
    },
    {
      id: "gd_comp1_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Im Sommer esse ich am ___ (viel — en çok) Obst.",
      tr: "Yazın en çok meyve yerim.",
      answer: "meisten",
      hint: "viel sözcüğünün Superlativ biçimi (am sonrası)",
      whyLine: "viel düzensizdir: viel → mehr → am meisten.",
      echoFix: "am meisten"
    },
    {
      id: "gd_comp1_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Dieser Kurs ist ___ (gut — daha iyi) als der alte Kurs.",
      tr: "Bu kurs eski kurstan daha iyi.",
      answer: "besser",
      hint: "gut sıfatının düzensiz Komparativ biçimi",
      whyLine: "gut düzensizdir: gut → besser → am besten.",
      echoFix: "besser"
    }
  ],

  note_comparison_degrees_2: [
    {
      id: "gd_comp2_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Mein Zimmer ist ___ (groß — daha büyük) als dein Zimmer.",
      tr: "Benim odam senin odandan daha büyük.",
      answer: "größer",
      hint: "Tek heceli a/o/u içeren sıfatta umlaut + -er",
      whyLine: "groß tek heceli olduğu için Komparativ'de umlaut alır: größer.",
      echoFix: "größer"
    },
    {
      id: "gd_comp2_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Der Winter ist am ___ (kalt — en soğuk).",
      tr: "Kış en soğuk mevsimdir.",
      answer: "kältesten",
      hint: "kalt: umlaut + -t ile bittiği için kaynaştırma -e-",
      whyLine: "-t/-d/-s ile biten sıfatlarda umlaut + -esten gelir: am kältesten.",
      echoFix: "kältesten"
    },
    {
      id: "gd_comp2_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Dieses Kleid ist ___ (teuer — daha pahalı).",
      tr: "Bu elbise daha pahalı.",
      answer: "teurer",
      hint: "-er ile biten sıfatın Komparativ biçiminde e düşer",
      whyLine: "teuer ve dunkel Komparativ'de -e- düşürür: teurer, dunkler.",
      echoFix: "teurer"
    }
  ],

  note_comparison_wie_als: [
    {
      id: "gd_wie_als_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "choice_cloze",
      prompt: "Berlin ist größer ___ München.",
      tr: "Berlin Münih'ten daha büyük.",
      choices: ["wie", "als", "so", "am"],
      answer: "als",
      hint: "Komparativ (-er) sonrası eşitsizlik kıyas bağlacı",
      whyLine: "Komparativ (fark/üstünlük) karşılaştırmasında her zaman als kullanılır.",
      echoFix: "als"
    },
    {
      id: "gd_wie_als_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Mein Bruder ist genauso groß ___ ich.",
      tr: "Erkek kardeşim benimle aynı boyda.",
      answer: "wie",
      hint: "Eşitlik karşılaştırmasında (genauso ... ) bağlaç",
      whyLine: "Positiv (eşitlik: so / genauso ...) karşılaştırmasında wie kullanılır.",
      echoFix: "wie"
    },
    {
      id: "gd_wie_als_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Heute ist es wärmer ___ gestern.",
      tr: "Bugün dünden daha sıcak.",
      answer: "als",
      hint: "wärmer sonrası bağlaç",
      whyLine: "wärmer bir Komparativ'dir → kıyas bağlacı her zaman als olur.",
      echoFix: "als"
    }
  ],

  note_imperativ_sie: [
    {
      id: "gd_imp_sie_v1",
      code: "v1",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Resmî emir cümlesi (Imperativ Sie) kur:",
      tr: "Lütfen yavaş konuşun!",
      tokens: ["Sprechen", "Sie", "bitte", "langsam!"],
      acceptedOrders: [
        ["Sprechen", "Sie", "bitte", "langsam!"]
      ],
      answer: "Sprechen Sie bitte langsam!",
      hint: "Resmî emir kipinde fiil ve Sie yer değiştirir",
      whyLine: "Resmî emirde yapı: Mastar fiil (1.) + Sie (2.) + bitte + diğer öğeler.",
      echoFix: "Sprechen Sie"
    },
    {
      id: "gd_imp_sie_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ Sie bitte pünktlich (sein — resmî emir).",
      tr: "Lütfen dakik olun!",
      answer: "Seien",
      hint: "sein fiilinin resmî emir (Sie) istisna biçimi",
      whyLine: "sein resmî emirde düzensizdir: sind değil, Seien Sie!",
      echoFix: "Seien Sie"
    },
    {
      id: "gd_imp_sie_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Füllen ___ das Formular bitte aus!",
      tr: "Lütfen formu doldurun!",
      answer: "Sie",
      hint: "Resmî emirde fiilden hemen sonra gelen zamir (büyük harf)",
      whyLine: "Resmî emir kipinde büyük harfli Sie mutlaka fiilin hemen yanında yazılır.",
      echoFix: "Sie"
    }
  ],

  note_wissen_tun: [
    {
      id: "gd_wissen_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich ___ (wissen) die Adresse leider nicht.",
      tr: "Adresi maalesef bilmiyorum.",
      answer: "weiß",
      hint: "wissen fiilinin 'ich' çekimi (e → ei, ek almaz)",
      whyLine: "wissen tekilde modal gibi ek almaz: ich weiß, du weißt, er weiß.",
      echoFix: "weiß"
    },
    {
      id: "gd_wissen_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ (wissen) du, wann der Bus kommt?",
      tr: "Otobüsün ne zaman geleceğini biliyor musun?",
      answer: "Weißt",
      hint: "wissen 'du' çekimi (cümle başında)",
      whyLine: "Kök -ß ile bittiği için du çekiminde yalnız -t eklenir: Weißt du.",
      echoFix: "Weißt"
    },
    {
      id: "gd_wissen_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Was ___ ('yapmak' fiili, wir çekimi) wir am Wochenende?",
      tr: "Hafta sonu ne yapıyoruz?",
      answer: "tun",
      hint: "'wir' öznesi çekimi (-en değil, yalnızca -n alır)",
      whyLine: "tun fiili wir ve sie/Sie çekimlerinde e almadan biter: wir tun.",
      echoFix: "tun"
    }
  ],

  note_indefinite_article: [
    {
      id: "gd_indef_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Hier steht ___ Stuhl (der Stuhl, Nominativ).",
      tr: "Burada bir sandalye duruyor.",
      answer: "ein",
      hint: "Nominativ (Yalın) eril belirsiz artikel",
      whyLine: "Nominativ (Yalın) hâlde der ve das belirsiz olarak ein alır.",
      echoFix: "ein"
    },
    {
      id: "gd_indef_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Das ist ___ gute Idee (die Idee).",
      tr: "Bu iyi bir fikir.",
      answer: "eine",
      hint: "dişil belirsiz artikel",
      whyLine: "Dişil isimler (die) belirsiz artikelde eine alır.",
      echoFix: "eine"
    },
    {
      id: "gd_indef_v3",
      code: "v3",
      level: "A1",
      tier: 1,
      type: "contrast_pick",
      prompt: "Bir nesneden ilk kez bahsederken hangisi kullanılır?",
      tr: "Belirsiz vs. belirli artikel mantığı",
      choices: [
        "Ich habe ein Fahrrad. Das Fahrrad ist neu.",
        "Ich habe das Fahrrad. Ein Fahrrad ist neu.",
        "Ich habe eine Fahrrad. Die Fahrrad ist neu."
      ],
      answer: "Ich habe ein Fahrrad. Das Fahrrad ist neu.",
      hint: "İlk kez tanıtma → tekrar anma sırası",
      whyLine: "İlk kez anılan tekil nesne belirsiz (ein), ikinci kez belirli (das) olur.",
      echoFix: "ein Fahrrad"
    }
  ],

  note_artikel_usage: [
    {
      id: "gd_art_usage_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "contrast_pick",
      prompt: "Meslek söylerken hangi cümle doğrudur?",
      tr: "sein + meslek kullanım kuralı",
      choices: [
        "Meine Mutter ist Ärztin.",
        "Meine Mutter ist eine Ärztin.",
        "Meine Mutter ist die Ärztin."
      ],
      answer: "Meine Mutter ist Ärztin.",
      hint: "sein/werden + meslek durumunda artikel gerekir mi?",
      whyLine: "Meslek adları tek başına sein/als ile kullanıldığında artikel almaz.",
      echoFix: "ist Ärztin"
    },
    {
      id: "gd_art_usage_v2",
      code: "v2",
      level: "A1",
      tier: 2,
      type: "choice_cloze",
      prompt: "Er arbeitet ___ in München.",
      tr: "Münih'te mühendis olarak çalışıyor.",
      choices: ["als Ingenieur", "als ein Ingenieur", "als der Ingenieur"],
      answer: "als Ingenieur",
      hint: "als ile meslek söylerken artikel gelir mi?",
      whyLine: "als + meslek (önünde sıfat yoksa) artikelsiz kullanılır: als Ingenieur.",
      echoFix: "als Ingenieur"
    },
    {
      id: "gd_art_usage_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich trinke morgens immer ___ Tasse Kaffee (die Tasse).",
      tr: "Sabahları her zaman bir fincan kahve içerim.",
      answer: "eine",
      hint: "Sayılabilir kap/birim (die Tasse) olunca belirsiz artikel",
      whyLine: "Sıvılar tek başına artikelsizdir ama birim/kap (die Tasse) artikel alır: eine Tasse.",
      echoFix: "eine"
    }
  ],

  note_possessive_articles: [
    {
      id: "gd_poss_nom_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Das ist ___ Schwester (ich → dişil iyelik, die Schwester).",
      tr: "Bu benim kız kardeşim.",
      answer: "meine",
      hint: "Dişil isim önünde 'benim' iyelik sıfatı",
      whyLine: "Dişil (die) ve çoğul isimlerden önce iyelik sıfatı -e alır: meine.",
      echoFix: "meine"
    },
    {
      id: "gd_poss_nom_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ist das ___ Auto (du → nötr iyelik, das Auto)?",
      tr: "Bu senin araban mı?",
      answer: "dein",
      hint: "Nötr tekil isim önünde 'senin' iyelik sıfatı",
      whyLine: "Nominativ (Yalın) eril ve nötr tekilde iyelik sıfatı ek almaz: dein Auto.",
      echoFix: "dein"
    },
    {
      id: "gd_poss_nom_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Hier sind ___ Bücher (wir → çoğul iyelik, die Bücher).",
      tr: "Bunlar bizim kitaplarımız.",
      answer: "unsere",
      hint: "'bizim' anlamına gelen iyelik sıfatının çoğul biçimi",
      whyLine: "wir → unser; çoğulda -e eki alır: unsere Bücher.",
      echoFix: "unsere"
    }
  ],

  note_word_formation_professions: [
    {
      id: "gd_prof_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Er ist Lehrer. Und seine Frau ist auch ___ .",
      tr: "O (erkek) öğretmen. Ve eşi de kadın öğretmen.",
      answer: "Lehrerin",
      hint: "Eril meslek adına eklenen dişil ek",
      whyLine: "Meslek adlarının dişil biçimi sonuna -in eklenerek yapılır: Lehrerin.",
      echoFix: "Lehrerin"
    },
    {
      id: "gd_prof_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Er ist Arzt. Seine Kollegin ist ___ .",
      tr: "O doktor. Kadın meslektaşı da kadın doktor.",
      answer: "Ärztin",
      hint: "Tek heceli a/o/u içeren meslekte umlaut + -in",
      whyLine: "Arzt, Koch, Bauer gibi sözcükler dişilde umlaut alır: Arzt → Ärztin.",
      echoFix: "Ärztin"
    },
    {
      id: "gd_prof_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Im Krankenhaus arbeiten viele ___ (die Ärztin — çoğul).",
      tr: "Hastanede pek çok kadın doktor çalışıyor.",
      answer: "Ärztinnen",
      hint: "-in ile biten dişil mesleklerin çoğul eki",
      whyLine: "-in ile biten dişil mesleklerin çoğulu her zaman -nen alır: Ärztinnen.",
      echoFix: "Ärztinnen"
    }
  ],

  note_zu_adjective: [
    {
      id: "gd_zu_adj_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Diese Wohnung ist mir leider ___ teuer.",
      tr: "Bu daire bana maalesef gereğinden fazla (aşırı) pahalı.",
      answer: "zu",
      hint: "'gereğinden fazla' anlamı veren kısa sözcük",
      whyLine: "Sıfattan önce gelen zu 'gereğinden fazla / aşırı' olumsuz derecesini verir.",
      echoFix: "zu teuer"
    },
    {
      id: "gd_zu_adj_v2",
      code: "v2",
      level: "A1",
      tier: 1,
      type: "contrast_pick",
      prompt: "Hangisi 'Çok büyük (ama sorun değil, beğendim)' değil, 'Aşırı büyük (alamam)' der?",
      tr: "sehr vs. zu farkı",
      choices: [
        "Der Tisch ist zu groß für die Küche.",
        "Der Tisch ist sehr groß und schön.",
        "Der Tisch ist groß genug."
      ],
      answer: "Der Tisch ist zu groß für die Küche.",
      hint: "Olumsuz aşırılık anlamı veren sözcük",
      whyLine: "sehr nötr/olumlu 'çok'; zu + sıfat sınırı aşan olumsuz 'fazla' demektir.",
      echoFix: "zu groß"
    },
    {
      id: "gd_zu_adj_v3",
      code: "v3",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Cümleyi doğru sırayla kur:",
      tr: "Kahve hâlâ fazla sıcak.",
      tokens: ["Der Kaffee", "ist", "noch", "zu", "heiß."],
      acceptedOrders: [["Der Kaffee", "ist", "noch", "zu", "heiß."]],
      answer: "Der Kaffee ist noch zu heiß.",
      hint: "zu her zaman doğrudan sıfatın önünde durur",
      whyLine: "zu doğrudan nitelediği sıfatın hemen solunda bulunur: noch zu heiß.",
      echoFix: "zu heiß"
    }
  ],

  note_sentence_order: [
    {
      id: "gd_order_v1",
      code: "v1",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Evet/Hayır sorusu (Satzfrage) kur:",
      tr: "Yarın okula geliyor musun?",
      tokens: ["Kommst", "du", "morgen", "in die Schule?"],
      acceptedOrders: [["Kommst", "du", "morgen", "in die Schule?"]],
      answer: "Kommst du morgen in die Schule?",
      hint: "Soru sözcüğü yoksa çekimli fiil 1. sırada başlar",
      whyLine: "Evet/Hayır sorusunda çekimli fiil 1. sıraya, özne hemen 2. sıraya gelir.",
      echoFix: "Kommst du"
    },
    {
      id: "gd_order_v2",
      code: "v2",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "W-Frage (soru sözcüklü soru) kur:",
      tr: "Bugün akşam nerede yemek yiyorsunuz?",
      tokens: ["Wo", "esst", "ihr", "heute Abend?"],
      acceptedOrders: [["Wo", "esst", "ihr", "heute Abend?"]],
      answer: "Wo esst ihr heute Abend?",
      hint: "Soru sözcüğü 1., fiil 2., özne 3. sırada",
      whyLine: "W-Frage'de soru sözcüğü 1., çekimli fiil daima 2. sırada yer alır.",
      echoFix: "Wo esst"
    },
    {
      id: "gd_order_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wann ___ (an|kommen — 3. tekil şahıs kök) der Bus?",
      tr: "Otobüs ne zaman varıyor?",
      answer: "kommt",
      hint: "Wann sorusunda 2. sıradaki çekimli fiil (ön ek yoksa soru sonunu bekle)",
      whyLine: "W-Frage'de çekimli fiil 2. sıradadır: Wann kommt der Bus an?",
      echoFix: "kommt"
    }
  ],

  note_gehen_infinitive: [
    {
      id: "gd_gehen_inf_v1",
      code: "v1",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "gehen + mastar kalıbıyla cümle kur:",
      tr: "Cumartesi günü birlikte yüzmeye gidiyoruz.",
      tokens: ["Wir", "gehen", "am Samstag", "zusammen", "schwimmen."],
      acceptedOrders: [
        ["Wir", "gehen", "am Samstag", "zusammen", "schwimmen."]
      ],
      answer: "Wir gehen am Samstag zusammen schwimmen.",
      hint: "gehen 2. sırada, ikinci eylem mastar hâlde en sonda",
      whyLine: "gehen + mastar kalıbında ikinci fiil cümle sonuna mastar (schwimmen) gider.",
      echoFix: "gehen schwimmen"
    },
    {
      id: "gd_gehen_inf_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich gehe heute Nachmittag im Zentrum ___ (alışveriş yapmak).",
      tr: "Bugün öğleden sonra merkezde alışveriş yapmaya gidiyorum.",
      answer: "einkaufen",
      hint: "gehen + mastar kalıbında ikinci eylem sonda nasıl kalır?",
      whyLine: "gehen ile kullanıldığında ayrılabilen fiil sonda bitişik mastar kalır: einkaufen.",
      echoFix: "einkaufen"
    },
    {
      id: "gd_gehen_inf_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Am Freitag ___ meine Freunde zusammen tanzen.",
      tr: "Cuma günü arkadaşlarım birlikte dans etmeye gidiyor.",
      answer: "gehen",
      hint: "Çoğul özne için hareket fiili",
      whyLine: "meine Freunde çoğuldur; 2. sırada gehen, cümle sonunda tanzen bulunur.",
      echoFix: "gehen"
    }
  ],

  note_instructions_imperativ_infinitiv: [
    {
      id: "gd_instr_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "contrast_pick",
      prompt: "Yemek tarifindeki genel talimat stili hangisidir?",
      tr: "Talimatlarda Mastar (Infinitiv) vs. Resmî Emir (Sie)",
      choices: [
        "Die Kartoffeln kochen und schälen.",
        "Kochen die Kartoffeln und schälen.",
        "Sie kochen bitte die Kartoffeln und schälen Sie."
      ],
      answer: "Die Kartoffeln kochen und schälen.",
      hint: "Tarif ve tabelalarda öznesiz mastar fiil cümlenin neresinde durur?",
      whyLine: "Talimat/tarif mastarında özne yoktur ve mastar fiil cümlenin sonundadır.",
      echoFix: "kochen"
    },
    {
      id: "gd_instr_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Den Käse in kleine Stücke ___ (doğramak).",
      tr: "Peyniri küçük parçalara doğrayın (tarif mastarı).",
      answer: "schneiden",
      hint: "Öznesiz talimatlarda sonda çıplak mastar kullanılır",
      whyLine: "Tarif ve genel talimatlarda cümle sonunda çıplak mastar kullanılır: schneiden.",
      echoFix: "schneiden"
    },
    {
      id: "gd_instr_v3",
      code: "v3",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Resmî hitaplı talimat cümlesi kur:",
      tr: "Tuzu şimdi ekleyin (Sie)!",
      tokens: ["Geben", "Sie", "jetzt", "das Salz", "dazu!"],
      acceptedOrders: [
        ["Geben", "Sie", "jetzt", "das Salz", "dazu!"],
        ["Geben", "Sie", "das Salz", "jetzt", "dazu!"]
      ],
      answer: "Geben Sie jetzt das Salz dazu!",
      hint: "Resmî talimatta fiil başta, Sie hemen yanında",
      whyLine: "Kişiye doğrudan talimatta Imperativ (Sie) kullanılır: Geben Sie ... dazu!",
      echoFix: "Geben Sie"
    }
  ],

  note_pronoun_man: [
    {
      id: "gd_man_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "choice_cloze",
      prompt: "In Deutschland ___ man am Sonntag nicht laut.",
      tr: "Almanya'da pazar günleri yüksek sesle konuşulmaz / insan gürültü yapmaz.",
      choices: ["spricht", "sprechen", "sprecht", "sprichst"],
      answer: "spricht",
      hint: "man zamiri hangi şahıs çekimini alır?",
      whyLine: "man belgisiz zamiri her zaman 3. tekil şahıs (er/sie/es) çekimi alır: spricht.",
      echoFix: "spricht"
    },
    {
      id: "gd_man_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Hier darf ___ nicht parken (genel kural — isim değil).",
      tr: "Buraya park edilemez.",
      answer: "man",
      hint: "Genel 'insan / herkes' öznesi (küçük harf, tek n)",
      whyLine: "Genel özne tek n ile küçük yazılır: man (der Mann ise erkek kişidir).",
      echoFix: "man"
    },
    {
      id: "gd_man_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Der ___ (erkek kişi) dort trägt einen grauen Mantel.",
      tr: "Oradaki adam gri bir palto giyiyor.",
      answer: "Mann",
      hint: "Artikelli isim olan 'adam' sözcüğü (yazıma dikkat)",
      whyLine: "Artikel alan isim büyük ve çift n ile yazılır: der Mann.",
      echoFix: "Mann"
    }
  ],

  note_pronoun_es: [
    {
      id: "gd_pronoun_es_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Heute regnet ___ den ganzen Tag.",
      tr: "Bugün bütün gün yağmur yağıyor.",
      answer: "es",
      hint: "Hava fiillerinde zorunlu biçimsel özne zamiri",
      whyLine: "Hava durumu fiillerinde biçimsel özne zorunludur; zaman başta ise fiil ardından gelir.",
      echoFix: "regnet es"
    },
    {
      id: "gd_pronoun_es_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wo ist das Wörterbuch? — ___ liegt auf dem Tisch.",
      tr: "Sözlük nerede? — Masanın üstünde duruyor.",
      answer: "Es",
      hint: "das Wörterbuch nötr isminin yerini alan zamir (cümle başında)",
      whyLine: "Nötr (das) bir ismin yerini tekil özne olarak her zaman es (cümle başında Es) alır.",
      echoFix: "Es liegt"
    },
    {
      id: "gd_pronoun_es_v3",
      code: "v3",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Hava durumu cümlesini doğru sırayla kur:",
      tr: "Bugün hava serin ve bulutlu.",
      tokens: ["Heute", "ist", "es", "kühl", "und", "bewölkt."],
      acceptedOrders: [["Heute", "ist", "es", "kühl", "und", "bewölkt."]],
      answer: "Heute ist es kühl und bewölkt.",
      hint: "Zaman başta; çekimli sein fiili 2., biçimsel özne 3. sırada",
      whyLine: "Hava sıfatlarında biçimsel özne + ist kullanılır; zaman başta olunca ist ardından gelir.",
      echoFix: "ist es"
    }
  ],

  note_wer_was: [
    {
      id: "gd_wer_was_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "choice_cloze",
      prompt: "___ wohnt in dieser Wohnung?",
      tr: "Bu dairede kim oturuyor?",
      choices: ["Wer", "Was", "Wie", "Wo"],
      answer: "Wer",
      hint: "Kişi soran Nominativ (Yalın) soru sözcüğü",
      whyLine: "Kişiyi sorarken wer, nesneyi/olayı sorarken was kullanılır.",
      echoFix: "Wer"
    },
    {
      id: "gd_wer_was_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ kostet ein Kilo Tomaten?",
      tr: "Bir kilo domates ne kadar tutuyor?",
      answer: "Was",
      hint: "Kişi dışındaki nesne/fiyat sorusu (cümle başında)",
      whyLine: "Kişi dışı nesne ve olaylar için Was kullanılır.",
      echoFix: "Was"
    },
    {
      id: "gd_wer_was_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wer ___ (sein) heute im Büro?",
      tr: "Bugün ofiste kim var?",
      answer: "ist",
      hint: "wer ve was soru sözcüklerinden sonra fiil çekimi",
      whyLine: "wer ve was özne olduğunda fiil her zaman 3. tekil şahıs çekilir: ist.",
      echoFix: "ist"
    }
  ],

  note_wie_viel_price: [
    {
      id: "gd_price_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wie ___ (tekil — bu kalem ne kadar?) kostet der Stift?",
      tr: "Bu kalem ne kadar?",
      answer: "viel",
      hint: "Fiyat sorma kalıbındaki tekil biçim",
      whyLine: "Fiyat sorarken değişmez kalıp wie viel (veya wie teuer) kullanılır.",
      echoFix: "viel"
    },
    {
      id: "gd_price_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wie ___ (çoğul — kaç adet) Äpfel möchten Sie?",
      tr: "Kaç tane elma istersiniz?",
      answer: "viele",
      hint: "Sayılabilir çoğul isimlerden (Äpfel) önce son ek",
      whyLine: "Sayılabilir çoğul isimlerin önünde adet sorarken wie viele (-e ekli) kullanılır.",
      echoFix: "viele"
    },
    {
      id: "gd_price_v3",
      code: "v3",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Çoğul ürünler için fiyat sorusu kur:",
      tr: "Bu iki elma ne kadar tutuyor?",
      tokens: ["Wie", "teuer", "sind", "die zwei", "Äpfel?"],
      acceptedOrders: [["Wie", "teuer", "sind", "die zwei", "Äpfel?"]],
      answer: "Wie teuer sind die zwei Äpfel?",
      hint: "Çoğulda sein fiili sind olur",
      whyLine: "wie teuer + sein kalıbında çoğul ürünler için sind kullanılır.",
      echoFix: "teuer sind"
    }
  ],

  note_wo_wohin_woher: [
    {
      id: "gd_wo_wohin_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "choice_cloze",
      prompt: "___ kommst du? — Ich komme aus der Türkei.",
      tr: "Nereden geliyorsun? — Türkiye'den geliyorum.",
      choices: ["Wo", "Wohin", "Woher", "Wann"],
      answer: "Woher",
      hint: "Köken / çıkış noktası sorusu (aus)",
      whyLine: "Çıkış/köken sorusu Woher (cevap aus); yönelme Wohin, konum Wo'dur.",
      echoFix: "Woher"
    },
    {
      id: "gd_wo_wohin_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Im Sommer fliegen wir ___ Spanien.",
      tr: "Yazın İspanya'ya uçuyoruz.",
      answer: "nach",
      hint: "Artikelsiz ülke/şehir adlarına yönelme edatı",
      whyLine: "Artikelsiz şehir ve ülkelere yönelmede (Wohin?) her zaman nach kullanılır.",
      echoFix: "nach"
    },
    {
      id: "gd_wo_wohin_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Meine Schwester lebt jetzt ___ Wien.",
      tr: "Kız kardeşim şimdi Viyana'da yaşıyor.",
      answer: "in",
      hint: "Şehir/ülke içinde bulunma (Wo?) edatı",
      whyLine: "Sabit konumda (Wo?) şehir ve artikelsiz ülkeler için in kullanılır.",
      echoFix: "in"
    }
  ],

  note_time_informal_1: [
    {
      id: "gd_time_inf1_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "contrast_pick",
      prompt: "Saat 07:30 için doğru günlük Almanca ifade hangisidir?",
      tr: "Buçuk saatlerde bir sonraki saate bakma kuralı",
      choices: [
        "Es ist halb acht.",
        "Es ist halb sieben.",
        "Es ist sieben dreißig halb."
      ],
      answer: "Es ist halb acht.",
      hint: "halb bir sonraki saatin yarısıdır",
      whyLine: "07:30 = sekize yarım var → Es ist halb acht (halb sieben = 06:30!).",
      echoFix: "halb acht"
    },
    {
      id: "gd_time_inf1_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Der Zug fährt um ___ neun (08:30).",
      tr: "Tren saat sekiz buçukta (08:30) kalkıyor.",
      answer: "halb",
      hint: "08:30 için eksik sözcük",
      whyLine: "Saat buçuklarında dakika söylemeden halb + bir sonraki saat (halb neun) denir.",
      echoFix: "halb"
    },
    {
      id: "gd_time_inf1_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Es ist ___ (09:30 — saat kısmını yaz, sayı değil).",
      tr: "Saat dokuz buçuk (09:30).",
      answer: "halb zehn",
      hint: "Dokuz buçuk = ona yarım (iki kelime)",
      whyLine: "09:30 için bir sonraki saat söylenir: halb zehn.",
      echoFix: "halb zehn"
    }
  ],

  note_time_informal_2: [
    {
      id: "gd_time_inf2_v1",
      code: "v1",
      level: "A1",
      tier: 1,
      type: "contrast_pick",
      prompt: "Saat 10:15 için günlük ifade hangisidir?",
      tr: "Çeyrek geçe / çeyrek kala ayrımı",
      choices: [
        "Es ist Viertel nach zehn.",
        "Es ist Viertel vor zehn.",
        "Es ist Viertel nach elf."
      ],
      answer: "Es ist Viertel nach zehn.",
      hint: "geçe = nach, kala = vor",
      whyLine: "10:15 = onu çeyrek geçiyor → Viertel nach zehn (Viertel büyük yazılır).",
      echoFix: "Viertel nach"
    },
    {
      id: "gd_time_inf2_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Es ist Viertel ___ acht (07:45).",
      tr: "Saat sekize çeyrek var (07:45).",
      answer: "vor",
      hint: "Saat kala anlamına gelen edat",
      whyLine: "Bir saate kala için vor kullanılır: 07:45 = Viertel vor acht.",
      echoFix: "vor"
    },
    {
      id: "gd_time_inf2_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir treffen uns um fünf ___ halb vier (15:25).",
      tr: "Saat üç buçuğa beş kala (15:25) buluşuyoruz.",
      answer: "vor",
      hint: "Buçuktan 5 dakika önce için edat",
      whyLine: "15:25, halb vier'den 5 dakika öncedir → fünf vor halb vier.",
      echoFix: "vor"
    }
  ],

  note_time_seasons_months: [
    {
      id: "gd_seasons_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ August fliegen wir nach Italien.",
      tr: "Ağustos'ta İtalya'ya uçuyoruz.",
      answer: "Im",
      alt: ["In dem"],
      hint: "Aylar için kullanılan birleşik edat (cümle başında)",
      whyLine: "Tüm aylar ve mevsimler der artikellidir → in + dem = im (cümle başında Im).",
      echoFix: "Im"
    },
    {
      id: "gd_seasons_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ Winter schneit es in den Bergen oft.",
      tr: "Kışın dağlarda sık sık kar yağar.",
      answer: "Im",
      alt: ["In dem"],
      hint: "Mevsimler için kullanılan edat (cümle başında)",
      whyLine: "Mevsimlerde (der Sommer, der Winter) her zaman im kullanılır.",
      echoFix: "Im"
    },
    {
      id: "gd_seasons_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Das Semester beginnt ___ Oktober.",
      tr: "Dönem Ekim'de başlıyor.",
      answer: "im",
      alt: ["in dem"],
      hint: "Ay adının önündeki edat",
      whyLine: "Ay adlarıyla am değil im (= in + dem) kullanılır.",
      echoFix: "im"
    }
  ],

  note_times_of_day: [
    {
      id: "gd_tod_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ Morgen trinke ich immer zuerst einen Tee.",
      tr: "Sabahları önce her zaman bir çay içerim.",
      answer: "Am",
      alt: ["An dem"],
      hint: "Günün bölümlerinin çoğunda kullanılan edat (cümle başında)",
      whyLine: "der Morgen/Abend/Nachmittag için am (= an + dem) kullanılır.",
      echoFix: "Am"
    },
    {
      id: "gd_tod_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "___ der Nacht ist die Straße sehr ruhig.",
      tr: "Geceleyin sokak çok sakin oluyor.",
      answer: "In",
      hint: "die Nacht (dişil) istisnası için edat (cümle başında)",
      whyLine: "die Nacht istisnadır: am değil in der Nacht (in + Dativ (-e / -de / -den)).",
      echoFix: "In der"
    },
    {
      id: "gd_tod_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Wir lernen ___ Abend noch eine Stunde Grammatik.",
      tr: "Akşam bir saat daha gramer çalışıyoruz.",
      answer: "am",
      alt: ["an dem"],
      hint: "der Abend için edat",
      whyLine: "der Abend erildir → am Abend (yalnızca die Nacht 'in der' alır).",
      echoFix: "am"
    }
  ],

  note_ordinal_numbers_dates: [
    {
      id: "gd_ord_v1",
      code: "v1",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich habe am ___ (3. — yazıyla) Mai Geburtstag.",
      tr: "Doğum günüm 3 Mayıs'ta.",
      answer: "dritten",
      hint: "am sonrasında 3. sayı düzensizdir",
      whyLine: "1–19 arası am + -ten alır; 3. düzensizdir: der dritte → am dritten.",
      echoFix: "dritten"
    },
    {
      id: "gd_ord_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Der Kurs beginnt am ___ (1. — yazıyla) September.",
      tr: "Kurs 1 Eylül'de başlıyor.",
      answer: "ersten",
      hint: "am sonrasında 1. sayı düzensizdir",
      whyLine: "1. düzensizdir: der erste → am + Dativ (-e / -de / -den) am ersten.",
      echoFix: "ersten"
    },
    {
      id: "gd_ord_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Am ___ (20. — yazıyla) Juni fahren wir nach Hause.",
      tr: "20 Haziran'da eve gidiyoruz.",
      answer: "zwanzigsten",
      hint: "20 ve üzeri sayılarda am sonrası ek",
      whyLine: "20 ve üzeri sıra sayıları -st- alır → am sonrası: zwanzigsten.",
      echoFix: "zwanzigsten"
    }
  ],

  note_frequency_adverbs_2: [
    {
      id: "gd_freq_v1",
      code: "v1",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Sıklık zarfını başa alıp vurgu kur:",
      tr: "Bazen hafta sonu dışarı çıkıyorum.",
      tokens: ["Manchmal", "gehe", "ich", "am Wochenende", "aus."],
      acceptedOrders: [["Manchmal", "gehe", "ich", "am Wochenende", "aus."]],
      answer: "Manchmal gehe ich am Wochenende aus.",
      hint: "Zarf 1. sıraya gelince fiil yine 2. sırada kalır",
      whyLine: "Sıklık zarfı cümle başında vurgu yaparsa çekimli fiil 2., özne 3. sıradadır.",
      echoFix: "gehe ich"
    },
    {
      id: "gd_freq_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Ich esse ___ (hiçbir zaman) Fleisch.",
      tr: "Hiçbir zaman et yemem.",
      answer: "nie",
      hint: "%0 sıklık zarfı",
      whyLine: "%0 sıklık için nie kullanılır; Almancada ikinci bir nicht eklenmez.",
      echoFix: "nie"
    },
    {
      id: "gd_freq_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Er kommt ___ (nadiren) zu spät zum Kurs.",
      tr: "Derse nadiren geç kalır.",
      answer: "selten",
      hint: "manchmal'dan daha az (%10 civarı)",
      whyLine: "Sıklık skalası: nie < selten (nadiren) < manchmal < oft < immer.",
      echoFix: "selten"
    }
  ],

  note_sequence_adverbs: [
    {
      id: "gd_seq_v1",
      code: "v1",
      level: "A1",
      tier: 2,
      type: "order_build",
      prompt: "Sıralama zarfıyla cümleyi kur:",
      tr: "Önce kahvaltı yapıyorum.",
      tokens: ["Zuerst", "mache", "ich", "das Frühstück."],
      acceptedOrders: [["Zuerst", "mache", "ich", "das Frühstück."]],
      answer: "Zuerst mache ich das Frühstück.",
      hint: "Zuerst 1. sırada → çekimli fiil hemen ardından",
      whyLine: "zuerst, dann, danach cümle başındayken fiil 2. sıraya, özne 3. sıraya geçer.",
      echoFix: "mache ich"
    },
    {
      id: "gd_seq_v2",
      code: "v2",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Zuerst trinke ich Kaffee, ___ (sonra) fahre ich zur Uni.",
      tr: "Önce kahve içiyorum, sonra üniversiteye gidiyorum.",
      answer: "dann",
      alt: ["danach"],
      hint: "İkinci adımı başlatan 4 harfli sıralama zarfı",
      whyLine: "Adımları sıralarken önce (zuerst) sonrası dann veya danach kullanılır.",
      echoFix: "dann"
    },
    {
      id: "gd_seq_v3",
      code: "v3",
      level: "A1",
      tier: 3,
      type: "typing_cloze",
      prompt: "Zuerst lesen wir den Text. ___ (Ondan sonra) beantworten wir die Fragen.",
      tr: "Önce metni okuyoruz. Ondan sonra soruları yanıtlıyoruz.",
      answer: "Danach",
      alt: ["Dann"],
      hint: "'Bunun ardından' anlamında cümle başı zarfı (d- ile)",
      whyLine: "Danach 'ondan sonra / ardından' demektir; ardından fiil 2. sıraya gelir.",
      echoFix: "Danach"
    }
  ]
};
