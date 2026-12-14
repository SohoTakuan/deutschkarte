export const lesson11 = {
  id: "lesson_11",
  level: "A1",
  title: "Ders 11",
  subtitle: "Şehir, yol tarifi, giysi ve günlük eşyalar",
  items: [
    // İsimler (Nomen)
    {
      id: "l11_01",
      category: "noun",
      lesson: "Ders 11",
      tr: "Ağaçlı yol / Bulvar",
      article: "die",
      singular: "Allee",
      plural: "Alleen",
      example: {
        de: "Die breite Allee führt direkt bis zum Stadtpark.",
        tr: "Geniş bulvar doğrudan şehir parkına kadar uzanıyor."
      }
    },
    {
      id: "l11_02",
      category: "noun",
      lesson: "Ders 11",
      tr: "Gar / Tren istasyonu",
      article: "der",
      singular: "Bahnhof",
      plural: "Bahnhöfe",
      note: "Birleşik isim: die Bahn (demiryolu/tren) + der Hof (avlu) → çoğulda ünlü değişimi olur: der Bahnhof → die Bahnhöfe.",
      example: {
        de: "Der Zug nach München fährt pünktlich am Bahnhof ab.",
        tr: "Münih treni tam vaktinde gardan kalkıyor."
      }
    },
    {
      id: "l11_03",
      category: "noun",
      lesson: "Ders 11",
      tr: "Küçük sokak / Dar sokak",
      article: "die",
      singular: "Gasse",
      plural: "Gassen",
      example: {
        de: "In dieser alten Gasse gibt es viele kleine Cafés.",
        tr: "Bu eski küçük sokakta birçok küçük kafe var."
      }
    },
    {
      id: "l11_04",
      category: "noun",
      lesson: "Ders 11",
      tr: "Pantolon",
      article: "die",
      singular: "Hose",
      plural: "Hosen",
      example: {
        de: "Diese blaue Hose passt mir wirklich sehr gut.",
        tr: "Bu mavi pantolon bana gerçekten çok iyi uyuyor."
      }
    },
    {
      id: "l11_05",
      category: "noun",
      lesson: "Ders 11",
      tr: "Ceket / Mont",
      article: "die",
      singular: "Jacke",
      plural: "Jacken",
      example: {
        de: "Es ist heute kalt, also ziehe ich meine warme Jacke an.",
        tr: "Bugün hava soğuk, bu yüzden sıcak tutan ceketimi giyiyorum."
      }
    },
    {
      id: "l11_06",
      category: "noun",
      lesson: "Ders 11",
      tr: "Valiz / Bavul",
      article: "der",
      singular: "Koffer",
      plural: "Koffer",
      note: "Tekil ve çoğul biçimi aynıdır: der Koffer → die Koffer.",
      example: {
        de: "Mein schwerer Koffer steht schon neben der Tür.",
        tr: "Ağır valizim şimdiden kapının yanında duruyor."
      }
    },
    {
      id: "l11_07",
      category: "noun",
      lesson: "Ders 11",
      tr: "Meydan",
      article: "der",
      singular: "Platz",
      plural: "Plätze",
      note: "Çoğulda ünlü değişimi olur: der Platz → die Plätze. ('Boş yer / alan' anlamında yalnızca tekil kullanılır.)",
      example: {
        de: "Wir treffen uns heute Nachmittag auf dem großen Platz vor dem Rathaus.",
        tr: "Bugün öğleden sonra belediye binasının önündeki büyük meydanda buluşuyoruz."
      }
    },
    {
      id: "l11_08",
      category: "noun",
      lesson: "Ders 11",
      tr: "Postane",
      article: "die",
      singular: "Post",
      plural: "",
      onlySingular: true,
      note: "Yalnızca tekil kullanılır (nur Singular). 'Postane' binası ve 'posta' anlamında tekil olarak kullanılır: 'Ich gehe zur Post.'",
      example: {
        de: "Ich muss heute noch ein Paket zur Post bringen.",
        tr: "Bugün hâlâ postaneye bir paket götürmem gerekiyor."
      }
    },
    {
      id: "l11_09",
      category: "noun",
      lesson: "Ders 11",
      tr: "Şehir haritası",
      article: "der",
      singular: "Stadtplan",
      plural: "Stadtpläne",
      note: "Birleşik isim: die Stadt (şehir) + der Plan (plan/harita) → artikel ve çoğul son sözcükten gelir: der Stadtplan → die Stadtpläne.",
      example: {
        de: "Mit einem Stadtplan findest du das Museum sehr schnell.",
        tr: "Bir şehir haritasıyla müzeyi çok hızlı bulursun."
      }
    },
    {
      id: "l11_10",
      category: "noun",
      lesson: "Ders 11",
      tr: "Benzinlik / Akaryakıt istasyonu",
      article: "die",
      singular: "Tankstelle",
      plural: "Tankstellen",
      example: {
        de: "An der nächsten Tankstelle müssen wir kurz anhalten.",
        tr: "Bir sonraki benzinlikte kısaca durmamız gerekiyor."
      }
    },
    {
      id: "l11_11",
      category: "noun",
      lesson: "Ders 11",
      tr: "Yol",
      article: "der",
      singular: "Weg",
      plural: "Wege",
      note: "Büyük harfle 'der Weg' (yol) isimdir; küçük harfle 'weg' (uzakta/gitmiş) zarfı ile karıştırmayın.",
      example: {
        de: "Können Sie mir bitte den Weg zum Bahnhof zeigen?",
        tr: "Bana lütfen gara giden yolu gösterebilir misiniz?"
      }
    },

    // Fiiller (Verben)
    {
      id: "l11_12",
      category: "verb",
      lesson: "Ders 11",
      tr: "Elinde tutmak / Saklamak / Bulundurmak",
      de: "behalten",
      alt: ["etwas behalten"],
      note: "Ayrılamayan (untrennbar) ve ünlü değişimli (a → ä) fiil: behält · behielt · hat behalten. Akkusativ (-i Hâli) alır: etwas behalten (bir şeyi elinde tutmak/saklamak).",
      example: {
        de: "Du kannst den Stadtplan gern behalten, ich habe noch einen.",
        tr: "Şehir haritasını memnuniyetle elinde tutabilirsin, bende bir tane daha var."
      }
    },
    {
      id: "l11_13",
      category: "verb",
      lesson: "Ders 11",
      tr: "Satın almak",
      de: "kaufen",
      alt: ["etwas kaufen"],
      note: "Düzenli fiil: kauft · kaufte · hat gekauft. Akkusativ (-i Hâli) alır: etwas kaufen (bir şey satın almak).",
      example: {
        de: "Ich möchte mir für den Winter eine neue Jacke kaufen.",
        tr: "Kış için kendime yeni bir ceket satın almak istiyorum."
      }
    },
    {
      id: "l11_14",
      category: "verb",
      lesson: "Ders 11",
      tr: "Hediye etmek",
      de: "schenken",
      alt: ["jemandem etwas schenken"],
      note: "Düzenli fiil: schenkt · schenkte · hat geschenkt. Dativ (-e / -de / -den) + Akkusativ (-i Hâli) alır: jemandem etwas schenken (birine bir şey hediye etmek).",
      example: {
        de: "Was möchtest du deiner Schwester zum Geburtstag schenken?",
        tr: "Kız kardeşine doğum günü için ne hediye etmek istiyorsun?"
      }
    },
    {
      id: "l11_15",
      category: "verb",
      lesson: "Ders 11",
      tr: "Geri vermek / İade etmek",
      de: "zurück|geben",
      alt: ["etwas zurückgeben", "etwas zurück|geben"],
      note: "Ayrılabilen (trennbar) ve ünlü değişimli (e → i) fiil: gibt zurück · gab zurück · hat zurückgegeben. Akkusativ (-i Hâli) ve kişi belirtilirse Dativ (-e / -de / -den) alır.",
      example: {
        de: "Ich muss dir morgen endlich dein Buch zurückgeben.",
        tr: "Yarın sana sonunda kitabını geri vermem gerekiyor."
      }
    },

    // İfadeler ve Edatlar (Ausdrücke & Präpositionen)
    {
      id: "l11_16",
      category: "phrase",
      lesson: "Ders 11",
      tr: "-de, -da / Yanında (kişi, kurum, çalışma yeri)",
      de: "bei",
      hint: "Edat (kişilerde, kurumlarda ve iş yerlerinde)",
      note: "Her zaman Dativ (-e / -de / -den) ile kullanılan edattır. Kişilerin yanında/evinde ('bei Anna'), firmalarda ('bei Siemens') veya bir yerin hemen yakınında ('bei der Post') kullanılır. 'bei + dem = beim'.",
      example: {
        de: "Heute Abend essen wir alle zusammen bei meinen Eltern.",
        tr: "Bu akşam hep birlikte anne babamın yanında (evinde) yemek yiyoruz."
      }
    },
    {
      id: "l11_17",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Bir şey / Bir şeyler",
      de: "etwas",
      note: "Belgisiz zamir (Indefinitpronomen) olarak 'bir şey / bir şeyler' ('Ich möchte etwas essen.'), sıfatların önünde ise 'biraz' ('etwas müde') anlamına gelir.",
      example: {
        de: "Hast du noch etwas zu trinken für die lange Fahrt?",
        tr: "Uzun yolculuk için içecek bir şeylerin hâlâ var mı?"
      }
    }
  ]
};
