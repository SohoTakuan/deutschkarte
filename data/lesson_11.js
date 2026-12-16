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
    },

    // İsimler (Nomen) — Şehir ve Yol Tarifi
    {
      id: "l11_18",
      category: "noun",
      lesson: "Ders 11",
      tr: "Trafik lambası",
      article: "die",
      singular: "Ampel",
      plural: "Ampeln",
      example: {
        de: "An der nächsten Ampel musst du nach rechts abbiegen.",
        tr: "Bir sonraki trafik lambasında sağa dönmen gerekiyor."
      }
    },
    {
      id: "l11_19",
      category: "noun",
      lesson: "Ders 11",
      tr: "Otoban / Otoyol",
      article: "die",
      singular: "Autobahn",
      plural: "Autobahnen",
      note: "Birleşik isim: das Auto (araba) + die Bahn (yol/hat) → artikel son sözcükten (die) gelir.",
      example: {
        de: "Auf der Autobahn fahren die Autos sehr schnell.",
        tr: "Otobanda arabalar çok hızlı gidiyor."
      }
    },
    {
      id: "l11_20",
      category: "noun",
      lesson: "Ders 11",
      tr: "Köprü",
      article: "die",
      singular: "Brücke",
      plural: "Brücken",
      example: {
        de: "Wir gehen zu Fuß über die alte Brücke.",
        tr: "Eski köprünün üzerinden yürüyerek geçiyoruz."
      }
    },
    {
      id: "l11_21",
      category: "noun",
      lesson: "Ders 11",
      tr: "Köşe",
      article: "die",
      singular: "Ecke",
      plural: "Ecken",
      note: "Sık kalıp: 'an der Ecke' (köşede), 'um die Ecke' (köşeyi dönünce / hemen köşede).",
      example: {
        de: "Die kleine Bäckerei liegt direkt an der Ecke.",
        tr: "Küçük fırın tam köşede yer alıyor."
      }
    },
    {
      id: "l11_22",
      category: "noun",
      lesson: "Ders 11",
      tr: "Son / Bitiş",
      article: "das",
      singular: "Ende",
      plural: "Enden",
      note: "Sık kalıp: 'am Ende der Straße' (sokağın sonunda).",
      example: {
        de: "Am Ende der Straße sehen Sie sofort den Bahnhof.",
        tr: "Sokağın sonunda hemen garı göreceksiniz."
      }
    },
    {
      id: "l11_23",
      category: "noun",
      lesson: "Ders 11",
      tr: "Nehir / Irmak",
      article: "der",
      singular: "Fluss",
      plural: "Flüsse",
      note: "Çoğulda ünlü değişimi olur: der Fluss → die Flüsse.",
      example: {
        de: "Durch unsere Stadt fließt ein breiter Fluss.",
        tr: "Şehrimizin içinden geniş bir nehir akıyor."
      }
    },
    {
      id: "l11_24",
      category: "noun",
      lesson: "Ders 11",
      tr: "Trafiğe kapalı alan / Yaya bölgesi",
      article: "die",
      singular: "Fußgängerzone",
      plural: "Fußgängerzonen",
      note: "Birleşik isim: der Fußgänger (yaya) + die Zone (bölge) → artikel son sözcükten (die) gelir.",
      example: {
        de: "In der Fußgängerzone dürfen keine Autos fahren.",
        tr: "Trafiğe kapalı alanda araba kullanılamaz."
      }
    },
    {
      id: "l11_25",
      category: "noun",
      lesson: "Ders 11",
      tr: "Durak (otobüs / tramvay)",
      article: "die",
      singular: "Haltestelle",
      plural: "Haltestellen",
      example: {
        de: "Der Bus hält direkt vor der Haltestelle am Marktplatz.",
        tr: "Otobüs tam pazar meydanındaki durağın önünde duruyor."
      }
    },
    {
      id: "l11_26",
      category: "noun",
      lesson: "Ders 11",
      tr: "Kilise",
      article: "die",
      singular: "Kirche",
      plural: "Kirchen",
      example: {
        de: "Die alte Kirche im Zentrum ist über fünfhundert Jahre alt.",
        tr: "Merkezdeki eski kilise beş yüz yıldan daha yaşlı."
      }
    },
    {
      id: "l11_27",
      category: "noun",
      lesson: "Ders 11",
      tr: "Kavşak / Dörtyol ağzı",
      article: "die",
      singular: "Kreuzung",
      plural: "Kreuzungen",
      note: "'-ung' ile biten tüm isimlerin artikeli 'die'dir ve çoğulu '-ungen' olur.",
      example: {
        de: "Gehen Sie an der großen Kreuzung einfach geradeaus weiter.",
        tr: "Büyük kavşakta doğrudan dümdüz devam edin."
      }
    },
    {
      id: "l11_28",
      category: "noun",
      lesson: "Ders 11",
      tr: "Dükkân / Mağaza",
      article: "der",
      singular: "Laden",
      plural: "Läden",
      note: "Çoğulda ünlü değişimi olur: der Laden → die Läden.",
      example: {
        de: "Dieser kleine Laden verkauft frisches Obst und Gemüse.",
        tr: "Bu küçük dükkân taze meyve ve sebze satıyor."
      }
    },
    {
      id: "l11_29",
      category: "noun",
      lesson: "Ders 11",
      tr: "Park",
      article: "der",
      singular: "Park",
      plural: "Parks",
      note: "Çoğulda '-s' eki alır: der Park → die Parks.",
      example: {
        de: "Am Sonntag spazieren viele Familien durch den Park.",
        tr: "Pazar günü birçok aile parkın içinden yürüyüş yapıyor."
      }
    },
    {
      id: "l11_30",
      category: "noun",
      lesson: "Ders 11",
      tr: "Katlı otopark / Kapalı otopark",
      article: "das",
      singular: "Parkhaus",
      plural: "Parkhäuser",
      note: "Birleşik isim: parken (park etmek) + das Haus (ev/bina) → çoğulda ünlü değişimi olur: das Parkhaus → die Parkhäuser.",
      example: {
        de: "Im Zentrum stellen wir unser Auto meistens im Parkhaus ab.",
        tr: "Merkezde arabamızı çoğunlukla kapalı otoparka bırakıyoruz."
      }
    },
    {
      id: "l11_31",
      category: "noun",
      lesson: "Ders 11",
      tr: "Park yeri / Otopark alanı",
      article: "der",
      singular: "Parkplatz",
      plural: "Parkplätze",
      note: "Birleşik isim: parken + der Platz → çoğulda ünlü değişimi olur: der Parkplatz → die Parkplätze.",
      example: {
        de: "Vor dem Supermarkt gibt es zum Glück noch einen freien Parkplatz.",
        tr: "Süpermarketin önünde neyse ki hâlâ boş bir park yeri var."
      }
    },
    {
      id: "l11_32",
      category: "noun",
      lesson: "Ders 11",
      tr: "Belediye binası",
      article: "das",
      singular: "Rathaus",
      plural: "Rathäuser",
      note: "Birleşik isim: der Rat (meclis/danışma) + das Haus (bina) → das Rathaus → die Rathäuser.",
      example: {
        de: "Das historische Rathaus steht direkt am großen Marktplatz.",
        tr: "Tarihî belediye binası tam büyük pazar meydanında bulunuyor."
      }
    },

    // Fiiller (Verben) — Yön ve Hareket
    {
      id: "l11_33",
      category: "verb",
      lesson: "Ders 11",
      tr: "Boyunca yürümek / Boyunca gitmek",
      de: "entlang|gehen",
      note: "Ayrılabilen (trennbar) fiil: geht entlang · ging entlang · ist entlanggegangen (hareket fiili olduğu için Perfekt 'sein' ile yapılır). Cadde/nehir adı genellikle önce gelir ve Akkusativ (-i Hâli) alır: 'die Straße entlanggehen'.",
      example: {
        de: "Du musst einfach diese lange Straße entlanggehen.",
        tr: "Sadece bu uzun cadde boyunca yürümen gerekiyor."
      }
    },
    {
      id: "l11_34",
      category: "verb",
      lesson: "Ders 11",
      tr: "Park etmek",
      de: "parken",
      note: "Düzenli fiil: parkt · parkte · hat geparkt.",
      example: {
        de: "Darf man hier direkt vor der Kirche parken?",
        tr: "Burada tam kilisenin önünde park edilebilir mi?"
      }
    },
    {
      id: "l11_35",
      category: "verb",
      lesson: "Ders 11",
      tr: "Dönmek / Sapmak (sağa/sola bir sokağa)",
      de: "biegen",
      alt: ["in eine Straße biegen", "rechts/links in eine Straße biegen"],
      note: "Düzensiz fiil: biegt · bog · hat/ist gebogen (yön değiştirme anlamında Perfekt genellikle 'sein' ile de kullanılır). Kalıp: 'rechts/links in eine Straße biegen' (sağa/sola bir sokağa dönmek; 'in' yön bildirdiği için Akkusativ (-i Hâli) alır).",
      example: {
        de: "An der Ampel müssen Sie links in die kleine Straße biegen.",
        tr: "Trafik lambasında sola, küçük sokağa dönmeniz gerekiyor."
      }
    },
    {
      id: "l11_36",
      category: "verb",
      lesson: "Ders 11",
      tr: "Karşıya geçmek / Karşıdan karşıya geçmek",
      de: "überqueren",
      note: "Ayrılamayan (untrennbar) fiil: überquert · überquerte · hat überquert (Partizip II'de 'ge-' gelmez). Akkusativ (-i Hâli) alır: eine Straße / einen Platz überqueren.",
      example: {
        de: "Bitte warten Sie bei Rot, bevor Sie die Straße überqueren.",
        tr: "Lütfen karşıya geçmeden önce kırmızı ışıkta bekleyin."
      }
    },
    {
      id: "l11_37",
      category: "verb",
      lesson: "Ders 11",
      tr: "Yanından geçmek / Önünden geçmek",
      de: "vorbei|gehen",
      note: "Ayrılabilen (trennbar) fiil: geht vorbei · ging vorbei · ist vorbeigegangen. Genellikle 'an + Dativ (-e / -de / -den)' ile kullanılır: 'an der Post vorbeigehen' (postanenin yanından geçmek).",
      example: {
        de: "Sie müssen zuerst an der Apotheke vorbeigehen.",
        tr: "Önce eczanenin yanından geçmeniz gerekiyor."
      }
    },
    {
      id: "l11_38",
      category: "verb",
      lesson: "Ders 11",
      tr: "Yürüyerek gitmek / Yayan gitmek",
      de: "zu Fuß gehen",
      note: "'gehen' düzensiz hareket fiilidir: geht · ging · ist gegangen. Sabit kalıp: 'zu Fuß' (yayan / yürüyerek).",
      example: {
        de: "Der Bahnhof ist ganz nah, also können wir einfach zu Fuß gehen.",
        tr: "Gar çok yakın, bu yüzden rahatça yürüyerek gidebiliriz."
      }
    },

    // İfadeler, Zarflar, Sıfatlar ve Edatlar
    {
      id: "l11_39",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Sol tarafta",
      de: "auf der linken Seite",
      note: "'auf' konum bildirdiği için Dativ (-e / -de / -den) alır: die linke Seite → auf der linken Seite.",
      example: {
        de: "Das Rathaus liegt gleich dort auf der linken Seite.",
        tr: "Belediye binası hemen orada sol tarafta yer alıyor."
      }
    },
    {
      id: "l11_40",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Sağ tarafta",
      de: "auf der rechten Seite",
      note: "'auf' konum bildirdiği için Dativ (-e / -de / -den) alır: die rechte Seite → auf der rechten Seite.",
      example: {
        de: "Nach der Brücke sehen Sie das Museum auf der rechten Seite.",
        tr: "Köprüden sonra müzeyi sağ tarafta göreceksiniz."
      }
    },
    {
      id: "l11_41",
      category: "phrase",
      lesson: "Ders 11",
      tr: "... -e / -a kadar (mesafe / hedef)",
      de: "bis zu",
      alt: ["bis zum", "bis zur"],
      note: "Daima Dativ (-e / -de / -den) ile kullanılır: bis zu + dem = 'bis zum' (bis zum Bahnhof), bis zu + der = 'bis zur' (bis zur Kreuzung).",
      example: {
        de: "Gehen Sie geradeaus bis zu der großen Kreuzung dort vorn.",
        tr: "İlerideki büyük kavşağa kadar dümdüz gidin."
      }
    },
    {
      id: "l11_42",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Oraya",
      de: "dorthin",
      note: "'dort' (orada — konum) ile 'dorthin' (oraya — yön) farkına dikkat edin.",
      example: {
        de: "Der Weg zum Park ist einfach, ich gehe gern dorthin.",
        tr: "Parka giden yol kolay, oraya severek gidiyorum."
      }
    },
    {
      id: "l11_43",
      category: "phrase",
      lesson: "Ders 11",
      tr: "İçinden / Boyunca (edat)",
      de: "durch",
      note: "Her zaman Akkusativ (-i Hâli) ile kullanılan edattır: durch den Park (parkın içinden), durch die Stadt (şehrin içinden). 'durch + das = durchs'.",
      example: {
        de: "Wir spazieren jeden Morgen durch den kleinen Stadtpark.",
        tr: "Her sabah küçük şehir parkının içinden yürüyüş yapıyoruz."
      }
    },
    {
      id: "l11_44",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Dümdüz / Dosdoğru / Direkt",
      de: "geradeaus",
      example: {
        de: "Gehen Sie hier immer geradeaus bis zur Ampel.",
        tr: "Buradan trafik lambasına kadar hep dümdüz gidin."
      }
    },
    {
      id: "l11_45",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Yakın",
      de: "nah",
      alt: ["nahe"],
      note: "Düzensiz karşılaştırma biçimleri: nah · näher · am nächsten. Zıt anlamlısı: weit (uzak).",
      example: {
        de: "Die Bushaltestelle ist zum Glück sehr nah bei unserer Wohnung.",
        tr: "Otobüs durağı neyse ki dairemize çok yakın."
      }
    },
    {
      id: "l11_46",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Uzak",
      de: "weit",
      note: "Karşılaştırma biçimleri: weit · weiter · am weitesten. Sık soru: 'Ist es weit bis zum Bahnhof?' (Gara kadar uzak mı?).",
      example: {
        de: "Vom Hotel bis zum Flughafen ist es leider ziemlich weit.",
        tr: "Otelden havalimanına kadar ne yazık ki oldukça uzak."
      }
    },
    {
      id: "l11_47",
      category: "phrase",
      lesson: "Ders 11",
      tr: "-e / -a (yönelme edatı)",
      de: "zu",
      hint: "Kişilere, kurumlara ve yerlere yönelme edatı",
      note: "Her zaman Dativ (-e / -de / -den) ile kullanılan yönelme edatıdır: zu + dem = 'zum' (zum Bahnhof, zum Arzt), zu + der = 'zur' (zur Post, zur Arbeit). Sıfat önündeki 'zu' (aşırı/fazla) zarfı ile karıştırmayın.",
      example: {
        de: "Ich fahre am Nachmittag mit dem Bus zu meiner Tante.",
        tr: "Öğleden sonra otobüsle teyzeme/halama gidiyorum."
      }
    },

    // İsimler (Nomen) — Toplu Taşıma ve Yolculuk
    {
      id: "l11_48",
      category: "noun",
      lesson: "Ders 11",
      tr: "Tren / Demiryolu / Raylı sistem",
      article: "die",
      singular: "Bahn",
      plural: "Bahnen",
      example: {
        de: "Ich fahre jeden Morgen mit der Bahn zur Arbeit.",
        tr: "Her sabah işe trenle gidiyorum."
      }
    },
    {
      id: "l11_49",
      category: "noun",
      lesson: "Ders 11",
      tr: "Otobüs hattı",
      article: "die",
      singular: "Buslinie",
      plural: "Buslinien",
      note: "Birleşik isim: der Bus (otobüs) + die Linie (hat) → artikel son sözcükten (die) gelir.",
      example: {
        de: "Welche Buslinie fährt direkt bis zum Hauptbahnhof?",
        tr: "Hangi otobüs hattı doğrudan ana gara kadar gidiyor?"
      }
    },
    {
      id: "l11_50",
      category: "noun",
      lesson: "Ders 11",
      tr: "Şoför / Sürücü (erkek)",
      article: "der",
      singular: "Fahrer",
      plural: "Fahrer",
      note: "Tekil ve çoğul biçimi aynıdır: der Fahrer → die Fahrer.",
      example: {
        de: "Der Fahrer öffnet an der Haltestelle beide Türen.",
        tr: "Şoför (erkek) durakta her iki kapıyı açıyor."
      }
    },
    {
      id: "l11_51",
      category: "noun",
      lesson: "Ders 11",
      tr: "Şoför / Sürücü (kadın)",
      article: "die",
      singular: "Fahrerin",
      plural: "Fahrerinnen",
      note: "'-in → -innen' çoğul eki alır: die Fahrerin → die Fahrerinnen.",
      example: {
        de: "Die Fahrerin erklärt dem Touristen freundlich den Weg.",
        tr: "Şoför (kadın) turiste nazikçe yolu tarif ediyor."
      }
    },
    {
      id: "l11_52",
      category: "noun",
      lesson: "Ders 11",
      tr: "Bilet (ulaşım bileti)",
      article: "die",
      singular: "Fahrkarte",
      plural: "Fahrkarten",
      note: "Birleşik isim: fahren (gitmek/sürmek) + die Karte (kart/bilet) → artikel son sözcükten (die) gelir.",
      example: {
        de: "Du musst vor der Fahrt am Automaten eine Fahrkarte kaufen.",
        tr: "Yolculuktan önce otomattan bir bilet satın alman gerekiyor."
      }
    },
    {
      id: "l11_53",
      category: "noun",
      lesson: "Ders 11",
      tr: "Sefer tarifesi / Hareket saatleri",
      article: "der",
      singular: "Fahrplan",
      plural: "Fahrpläne",
      note: "Birleşik isim: fahren + der Plan → çoğulda ünlü değişimi olur: der Fahrplan → die Fahrpläne.",
      example: {
        de: "Laut dem Fahrplan kommt der nächste Bus in fünf Minuten.",
        tr: "Sefer tarifesine göre bir sonraki otobüs beş dakika içinde geliyor."
      }
    },
    {
      id: "l11_54",
      category: "noun",
      lesson: "Ders 11",
      tr: "Yolculuk / Sürüş (araçla)",
      article: "die",
      singular: "Fahrt",
      plural: "Fahrten",
      example: {
        de: "Die Fahrt von Köln nach Frankfurt dauert nur eine Stunde.",
        tr: "Köln'den Frankfurt'a yolculuk yalnızca bir saat sürüyor."
      }
    },
    {
      id: "l11_55",
      category: "noun",
      lesson: "Ders 11",
      tr: "Hat (otobüs / metro / tramvay) / Çizgi",
      article: "die",
      singular: "Linie",
      plural: "Linien",
      example: {
        de: "Nehmen Sie am besten die Linie 4 bis zum Rathaus.",
        tr: "En iyisi belediye binasına kadar 4 numaralı hattı kullanın."
      }
    },
    {
      id: "l11_56",
      category: "noun",
      lesson: "Ders 11",
      tr: "Motosiklet",
      article: "das",
      singular: "Motorrad",
      plural: "Motorräder",
      note: "Birleşik isim: der Motor + das Rad (tekerlek) → artikel ve çoğul son sözcükten gelir: das Motorrad → die Motorräder.",
      example: {
        de: "Im Sommer fährt mein Onkel sehr gern mit seinem Motorrad.",
        tr: "Yazın amcam/dayım motosikletiyle gezmeyi çok seviyor."
      }
    },
    {
      id: "l11_57",
      category: "noun",
      lesson: "Ders 11",
      tr: "Geriye kalan / Kalan kısım",
      article: "der",
      singular: "Rest",
      plural: "Reste",
      example: {
        de: "Den Rest des Weges können wir bequem zu Fuß gehen.",
        tr: "Yolun geriye kalan kısmını rahatça yürüyerek gidebiliriz."
      }
    },
    {
      id: "l11_58",
      category: "noun",
      lesson: "Ders 11",
      tr: "Yön / İstikamet",
      article: "die",
      singular: "Richtung",
      plural: "Richtungen",
      note: "'-ung' ile biten tüm isimlerin artikeli 'die'dir ve çoğulu '-ungen' olur.",
      example: {
        de: "Entschuldigung, fährt diese Straßenbahn in Richtung Hauptbahnhof?",
        tr: "Affedersiniz, bu tramvay ana gar yönüne mi gidiyor?"
      }
    },
    {
      id: "l11_59",
      category: "noun",
      lesson: "Ders 11",
      tr: "Tramvay",
      article: "die",
      singular: "Straßenbahn",
      plural: "Straßenbahnen",
      note: "Birleşik isim: die Straße + die Bahn → artikel son sözcükten (die) gelir.",
      example: {
        de: "Die Straßenbahn hält direkt vor unserer Sprachschule.",
        tr: "Tramvay tam dil okulumuzun önünde duruyor."
      }
    },
    {
      id: "l11_60",
      category: "noun",
      lesson: "Ders 11",
      tr: "Metro",
      article: "die",
      singular: "U-Bahn",
      plural: "U-Bahnen",
      note: "'Untergrundbahn' sözcüğünün kısaltmasıdır; 'U-' büyük harfle ve kısa çizgiyle yazılır.",
      example: {
        de: "In der Großstadt ist man mit der U-Bahn oft am schnellsten.",
        tr: "Büyük şehirde metroyla çoğu zaman en hızlı şekilde gidilir."
      }
    },

    // Fiiller (Verben) — Toplu Taşıma ve Yolculuk
    {
      id: "l11_61",
      category: "verb",
      lesson: "Ders 11",
      tr: "Varmak / Ulaşmak / Gelmek (hedefe)",
      de: "an|kommen",
      note: "Ayrılabilen (trennbar) fiil: kommt an · kam an · ist angekommen (Perfekt 'sein' ile yapılır). Yer belirtirken 'in + Dativ (-e / -de / -den)' veya 'am Bahnhof' kullanılır.",
      example: {
        de: "Der Zug aus Hamburg soll pünktlich um zehn Uhr ankommen.",
        tr: "Hamburg'dan gelen trenin tam saat onda varması gerekiyor."
      }
    },
    {
      id: "l11_62",
      category: "verb",
      lesson: "Ders 11",
      tr: "Sürmek (zaman almak)",
      de: "dauern",
      note: "Düzenli fiil: dauert · dauerte · hat gedauert. Genellikle 3. tekil şahısta kullanılır: 'Wie lange dauert die Fahrt?'",
      example: {
        de: "Die Busfahrt zum Flughafen kann im Stau eine Stunde dauern.",
        tr: "Havalimanına otobüs yolculuğu trafik sıkışıklığında bir saat sürebilir."
      }
    },
    {
      id: "l11_63",
      category: "verb",
      lesson: "Ders 11",
      tr: "Aktarma yapmak (araç değiştirmek)",
      de: "um|steigen",
      note: "Ayrılabilen (trennbar) fiil: steigt um · stieg um · ist umgestiegen (Perfekt 'sein' ile yapılır). Örnek: 'Am Hauptbahnhof müssen Sie umsteigen.'",
      example: {
        de: "Am Alexanderplatz müssen wir in die U-Bahn umsteigen.",
        tr: "Alexanderplatz'da metroya aktarma yapmamız gerekiyor."
      }
    },

    // İfadeler, Zarflar ve Soru Kalıpları — Ulaşım
    {
      id: "l11_64",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Gidiş-geliş / Gidiş dönüş",
      de: "hin und zurück",
      note: "Bilet alırken sık kullanılan sabit kalıp: 'Einmal Berlin, hin und zurück, bitte.' (Lütfen bir Berlin gidiş-dönüş.)",
      example: {
        de: "Ich möchte bitte eine Fahrkarte nach Bonn, hin und zurück.",
        tr: "Lütfen Bonn'a bir gidiş-dönüş bileti istiyorum."
      }
    },
    {
      id: "l11_65",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Umarım / İnşallah",
      de: "hoffentlich",
      note: "Zarf olduğu için cümle başına gelirse fiil hemen arkasından (2. pozisyonda) gelir: 'Hoffentlich kommt der Bus pünktlich.'",
      example: {
        de: "Hoffentlich hat unser Zug heute keine Verspätung.",
        tr: "Umarım bugün trenimizin gecikmesi olmaz."
      }
    },
    {
      id: "l11_66",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Ne kadar süre / Ne zamandır",
      de: "wie lange",
      note: "Süre sormak için kullanılır: 'Wie lange dauert die Fahrt?' (Yolculuk ne kadar sürüyor?) · 'Wie lange wohnen Sie schon hier?' (Ne zamandır burada oturuyorsunuz?).",
      example: {
        de: "Entschuldigung, wie lange dauert die Fahrt mit der Straßenbahn?",
        tr: "Affedersiniz, tramvayla yolculuk ne kadar sürüyor?"
      }
    },

    // İsimler (Nomen) — Ofis, Yazışma ve Trafik
    {
      id: "l11_67",
      category: "noun",
      lesson: "Ders 11",
      tr: "Ekran / Monitör",
      article: "der",
      singular: "Bildschirm",
      plural: "Bildschirme",
      note: "Birleşik isim: das Bild (görüntü) + der Schirm (siper/ekran) → artikel son sözcükten (der) gelir.",
      example: {
        de: "Der große Bildschirm steht direkt auf meinem Schreibtisch.",
        tr: "Büyük ekran tam çalışma masamın üzerinde duruyor."
      }
    },
    {
      id: "l11_68",
      category: "noun",
      lesson: "Ders 11",
      tr: "Mektup",
      article: "der",
      singular: "Brief",
      plural: "Briefe",
      example: {
        de: "Ich muss heute noch einen wichtigen Brief zur Post bringen.",
        tr: "Bugün hâlâ postaneye önemli bir mektup götürmem gerekiyor."
      }
    },
    {
      id: "l11_69",
      category: "noun",
      lesson: "Ders 11",
      tr: "Yazıcı",
      article: "der",
      singular: "Drucker",
      plural: "Drucker",
      note: "Tekil ve çoğul biçimi aynıdır: der Drucker → die Drucker.",
      example: {
        de: "Unser Drucker im Büro hat leider kein Papier mehr.",
        tr: "Ofisteki yazıcımızın ne yazık ki artık kâğıdı kalmadı."
      }
    },
    {
      id: "l11_70",
      category: "noun",
      lesson: "Ders 11",
      tr: "Dosya / Telli dosya",
      article: "der",
      singular: "Hefter",
      plural: "Hefter",
      note: "Tekil ve çoğul biçimi aynıdır: der Hefter → die Hefter.",
      example: {
        de: "Alle wichtigen Unterlagen liegen ordentlich in diesem blauen Hefter.",
        tr: "Tüm önemli belgeler düzenli bir şekilde bu mavi dosyanın içinde duruyor."
      }
    },
    {
      id: "l11_71",
      category: "noun",
      lesson: "Ders 11",
      tr: "Delik",
      article: "das",
      singular: "Loch",
      plural: "Löcher",
      note: "Çoğulda ünlü değişimi ve '-er' eki alır: das Loch → die Löcher.",
      example: {
        de: "Mein alter Pullover hat leider ein kleines Loch am Ärmel.",
        tr: "Eski kazağımın ne yazık ki kolunda küçük bir delik var."
      }
    },
    {
      id: "l11_72",
      category: "noun",
      lesson: "Ders 11",
      tr: "Delgeç",
      article: "der",
      singular: "Locher",
      plural: "Locher",
      note: "Tekil ve çoğul biçimi aynıdır: der Locher → die Locher.",
      example: {
        de: "Kannst du mir bitte kurz den Locher geben?",
        tr: "Bana lütfen kısaca delgeci verebilir misin?"
      }
    },
    {
      id: "l11_73",
      category: "noun",
      lesson: "Ders 11",
      tr: "Fare (bilgisayar faresi / hayvan)",
      article: "die",
      singular: "Maus",
      plural: "Mäuse",
      note: "Çoğulda ünlü değişimi olur: die Maus → die Mäuse.",
      example: {
        de: "Die Maus von meinem Computer funktioniert heute nicht richtig.",
        tr: "Bilgisayarımın faresi bugün düzgün çalışmıyor."
      }
    },
    {
      id: "l11_74",
      category: "noun",
      lesson: "Ders 11",
      tr: "Yapışkanlı not kâğıdı",
      article: "das",
      singular: "Post-it",
      plural: "Post-its",
      note: "Yabancı kökenli marka adı olduğu için çoğulda '-s' alır: das Post-it → die Post-its.",
      example: {
        de: "Ich schreibe deine Telefonnummer schnell auf ein gelbes Post-it.",
        tr: "Telefon numaranı hızlıca sarı bir yapışkanlı not kâğıdına yazıyorum."
      }
    },
    {
      id: "l11_75",
      category: "noun",
      lesson: "Ders 11",
      tr: "Kaşe / Damga / Mühür",
      article: "der",
      singular: "Stempel",
      plural: "Stempel",
      note: "Tekil ve çoğul biçimi aynıdır: der Stempel → die Stempel.",
      example: {
        de: "Für dieses Formular brauchen wir noch einen offiziellen Stempel.",
        tr: "Bu form için hâlâ resmî bir kaşeye ihtiyacımız var."
      }
    },
    {
      id: "l11_76",
      category: "noun",
      lesson: "Ders 11",
      tr: "Zımba / Zımba makinesi",
      article: "der",
      singular: "Tacker",
      plural: "Tacker",
      note: "Tekil ve çoğul biçimi aynıdır: der Tacker → die Tacker.",
      example: {
        de: "Der Tacker liegt rechts neben dem Bildschirm.",
        tr: "Zımba ekranın hemen sağ yanında duruyor."
      }
    },
    {
      id: "l11_77",
      category: "noun",
      lesson: "Ders 11",
      tr: "Klavye",
      article: "die",
      singular: "Tastatur",
      plural: "Tastaturen",
      example: {
        de: "Mit einer neuen Tastatur kann ich viel schneller schreiben.",
        tr: "Yeni bir klavyeyle çok daha hızlı yazabiliyorum."
      }
    },
    {
      id: "l11_78",
      category: "noun",
      lesson: "Ders 11",
      tr: "Turizm danışma bürosu",
      article: "die",
      singular: "Touristeninformation",
      plural: "Touristeninformationen",
      note: "'-ion' ile biten tüm isimlerin artikeli 'die'dir ve çoğulu '-ionen' olur.",
      example: {
        de: "In der Touristeninformation bekommen Sie einen kostenlosen Stadtplan.",
        tr: "Turizm danışma bürosunda ücretsiz bir şehir haritası alabilirsiniz."
      }
    },
    {
      id: "l11_79",
      category: "noun",
      lesson: "Ders 11",
      tr: "Trafik",
      article: "der",
      singular: "Verkehr",
      plural: "",
      onlySingular: true,
      note: "Yalnızca tekil kullanılır (nur Singular): der Verkehr.",
      example: {
        de: "Am Montagmorgen ist der Verkehr im Stadtzentrum sehr stark.",
        tr: "Pazartesi sabahı şehir merkezinde trafik çok yoğun oluyor."
      }
    },

    // İfadeler, Zarflar ve Sıfatlar
    {
      id: "l11_80",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Bu olamaz.",
      de: "Das kann nicht sein.",
      example: {
        de: "Mein Koffer ist weg? Das kann nicht sein!",
        tr: "Valizim kayıp mı? Bu olamaz!"
      }
    },
    {
      id: "l11_81",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Sonunda / Nihayet",
      de: "endlich",
      example: {
        de: "Nach einer langen Fahrt sind wir endlich in München angekommen.",
        tr: "Uzun bir yolculuktan sonra sonunda Münih'e vardık."
      }
    },
    {
      id: "l11_82",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Gitmem lazım. / Kalkmam gerek.",
      de: "Ich muss los.",
      note: "Günlük konuşmada 'Ich muss jetzt losgehen / losfahren' anlamında sık kullanılan kısa kalıptır.",
      example: {
        de: "Es ist schon halb acht, ich muss los!",
        tr: "Saat yedi buçuk oldu bile, gitmem lazım!"
      }
    },
    {
      id: "l11_83",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Sevgili ... (mektup / e-posta hitabı)",
      de: "Lieber / Liebe ...",
      alt: ["Lieber ...", "Liebe ...", "Lieber/Liebe ..."],
      hint: "Mektup ve e-postalarda samimi hitap",
      note: "Erkekler için 'Lieber Paul,', kadınlar için 'Liebe Anna,', birden fazla kişi için 'Liebe Freunde,' kullanılır. Virgülden sonraki cümle küçük harfle başlar.",
      example: {
        de: "Lieber Max, vielen Dank für deinen netten Brief!",
        tr: "Sevgili Max, hoş mektubun için çok teşekkürler!"
      }
    },
    {
      id: "l11_84",
      category: "phrase",
      lesson: "Ders 11",
      tr: "Korkunç / Berbat",
      de: "schrecklich",
      note: "Karşılaştırma biçimleri: schrecklich · schrecklicher · am schrecklichsten.",
      example: {
        de: "Der Stau auf der Autobahn war heute Morgen wirklich schrecklich.",
        tr: "Otobandaki trafik sıkışıklığı bu sabah gerçekten korkunçtu."
      }
    }
  ]
};
