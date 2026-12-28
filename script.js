const masallar = [
  {
    baslik: 'Keloğlan ve Dev',
    ozet: 'Keloğlan, annesiyle birlikte yoksul bir hayat sürerken çıktığı yolculukta bir devle karşılaşır. Dev onu çeşitli sorularla sınar. Keloğlan zekâsı ve verdiği cevaplarla devin beğenisini kazanır. Devden aldığı üç narla evine döner. Narların içinden çıkan değerli taşlar sayesinde annesiyle birlikte yoksulluktan kurtulur.'
  },
  {
    baslik: 'Altın Saçlı Kız',
    ozet: 'Altın saçlarıyla tanınan genç bir kız, karşılaştığı zorluklar nedeniyle hayatını değiştirecek olayların içine sürüklenir. Yaşadığı güçlükleri aşmaya çalışırken cesaretini ve sabrını korur. Masal, iyilik ve kararlılığın önemini anlatır.'
  },
  {
    baslik: 'Aslan Padişah ile Fare',
    ozet: 'Güçlü bir aslan, küçük bir fareyi yakalar ancak ona zarar vermeden serbest bırakır. Bir süre sonra aslan bir tuzağa düşer. Küçük fare, aslanın yardımına koşarak tuzağın iplerini kemirir ve onu kurtarır. Böylece en küçük canlının bile büyük bir iyilik yapabileceği anlaşılır.'
  },
  {
    baslik: 'Tombul Gözleme',
    ozet: 'Pişirilen tombul bir gözleme, yenilmek istemediği için bulunduğu yerden kaçar. Yol boyunca çeşitli hayvanlarla karşılaşır ve onlardan kurtulmaya çalışır. Ancak karşılaştığı son hayvanın kurnazlığı karşısında zor durumda kalır. Masal, kendine aşırı güvenmenin sonuçlarını anlatır.'
  },
  {
    baslik: 'Altın Top',
    ozet: 'Bir kızın çok sevdiği altın topu, oyun oynarken suya düşer. Topunu geri alabilmek için beklenmedik bir yardım kabul eder. Ancak verdiği sözü yerine getirmek istemez. Yaşanan olaylar sonucunda söz vermenin ve verilen sözde durmanın önemi ortaya çıkar.'
  },
  {
    baslik: 'Üç Turunçlar',
    ozet: 'Bir şehzade, üç sihirli turuncu bulmak için uzun bir yolculuğa çıkar. Turunçların içinden çıkan genç kızların yaşayabilmesi için su gerekir. İlk iki turuncu yanlış yerde açtığı için içlerindeki kızlar kurtulamaz. Üçüncü turuncu suyun yanında açılır. Ancak şehzadenin kavuştuğu kızın yerine başka biri geçmeye çalışır. Gerçeğin ortaya çıkmasıyla sevenler yeniden kavuşur.'
  },
  {
    baslik: 'Nardaniye Hanım',
    ozet: 'Güzelliğiyle dikkat çeken Nardaniye Hanım, kendisini kıskanan bir kadının kötülükleriyle karşılaşır. Bu nedenle evinden uzaklaşmak zorunda kalır ve çeşitli zorluklar yaşar. Karşılaştığı insanların yardımıyla yaşamını sürdürmeye çalışır. Masalda kıskançlık, iyilik ve kötülük arasındaki mücadele ön plana çıkar.'
  },
  {
    baslik: 'Zümrüdüanka Kuşu',
    ozet: 'Bir padişahın küçük oğlu, çıktığı yolculukta yeraltındaki bir dünyaya ulaşır. Burada çeşitli tehlikeleri aşarak yardıma ihtiyacı olanları kurtarır. Ancak kardeşlerinin ihaneti nedeniyle yeryüzüne dönemez. Yavrularını koruduğu Zümrüdüanka Kuşu, yaptığı iyiliğin karşılığında ona yardım eder. Şehzade, kuşun sırtında yeniden yeryüzüne ulaşır.'
  },
  {
    baslik: 'Kabak Gelin',
    ozet: 'Kabak Gelin, alışılmışın dışında özellikleri nedeniyle çevresindeki insanların dikkatini çeker. Yaşadığı olaylar sırasında karşılaştığı güçlükleri aşmaya çalışır. Masalda dış görünüşe göre karar vermemek ve insanların gerçek değerini anlamak gibi düşünceler ön plana çıkar.'
  },
  {
    baslik: 'Tuz Kadar Sevgi',
    ozet: 'Bir baba, kızlarına kendisini ne kadar sevdiklerini sorar. Küçük kızı, babasını tuz kadar sevdiğini söyler. Baba bu cevabı değersiz bularak kızına kızar. Daha sonra tuzsuz yemekler yediğinde tuzun hayatındaki önemini fark eder. Böylece kızının sözleriyle anlatmak istediği sevgiyi anlar ve ona haksızlık ettiğini kabul eder.'
  }
];
function kartlariOlustur() {
  const alan = document.getElementById("masal-kutusu");
  masallar.forEach(function(masal, i) {
    alan.innerHTML += `<article class="masal-kart">
      <div class="kapak">${masal.baslik}</div>
      <button onclick="ozetAc(${i})">Özeti Oku</button>
    </article>`;
  });
}
function ekranAc(id) {
  ["ana-ekran", "kitaplik-ekrani", "ozet-ekrani", "analiz-ekrani", "kitap-kesfet-ekrani"].forEach(function(ad) {
    document.getElementById(ad).style.display = ad === id ? "block" : "none";
  });
  window.scrollTo(0, 0);
}
function anaSayfaAc() { ekranAc("ana-ekran"); }
function kitaplikAc() { ekranAc("kitaplik-ekrani"); }
function analizAc() { ekranAc("analiz-ekrani"); }
function hakkindaAc() {
  anaSayfaAc();
  document.getElementById("hakkinda").scrollIntoView({behavior:"smooth"});
}
function hosgeldinGoster() {
  const mesaj = document.getElementById("hosgeldin-mesaji");
  mesaj.style.display = mesaj.style.display === "block" ? "none" : "block";
}
function ozetAc(i) {
  document.getElementById("ozet-basligi").textContent = masallar[i].baslik;
  document.getElementById("ozet-metni").textContent = masallar[i].ozet;
  ozetAnaliziGoster(i);
  ekranAc("ozet-ekrani");
}
function masalAra() {
  const aranan = document.getElementById("arama").value.toLocaleLowerCase("tr-TR").trim();
  let sayi = 0;
  document.querySelectorAll(".masal-kart").forEach(function(kart) {
    const ad = kart.querySelector(".kapak").textContent.toLocaleLowerCase("tr-TR");
    kart.hidden = !ad.includes(aranan);
    if (!kart.hidden) sayi++;
  });
  document.getElementById("arama-sonuc").textContent =
    !aranan ? "" : sayi ? sayi + " masal bulundu." : "Masal bulunamadı.";
}
// Colab'da hesaplanan ve JSON olarak dışa aktarılan sonuçların kopyası.
// Yerel index.html açıldığında da çalışması için burada kullanılır.
const analizSonuclari = [
  {
    "Masal": "Keloğlan ve Dev",
    "Kelime_Sayisi": 41,
    "Benzersiz_Kelime": 34,
    "Kelime_Cesitliligi": 91.89,
    "Anahtar_Kelimeler": "birlikte, keloğlan, annesiyle, kazanır, kurtulur"
  },
  {
    "Masal": "Altın Saçlı Kız",
    "Kelime_Sayisi": 28,
    "Benzersiz_Kelime": 25,
    "Kelime_Cesitliligi": 100.0,
    "Anahtar_Kelimeler": "çalışırken, değiştirecek, cesaretini, içine, kararlılığın"
  },
  {
    "Masal": "Aslan Padişah ile Fare",
    "Kelime_Sayisi": 41,
    "Benzersiz_Kelime": 28,
    "Kelime_Cesitliligi": 90.32,
    "Anahtar_Kelimeler": "küçük, aslan, yapabileceği, yardımına, iplerini"
  },
  {
    "Masal": "Tombul Gözleme",
    "Kelime_Sayisi": 34,
    "Benzersiz_Kelime": 30,
    "Kelime_Cesitliligi": 100.0,
    "Anahtar_Kelimeler": "istemediği, pişirilen, durumda, hayvanın, onlardan"
  },
  {
    "Masal": "Altın Top",
    "Kelime_Sayisi": 37,
    "Benzersiz_Kelime": 31,
    "Kelime_Cesitliligi": 100.0,
    "Anahtar_Kelimeler": "alabilmek, durmanın, geri, getirmek, istemez"
  },
  {
    "Masal": "Üç Turunçlar",
    "Kelime_Sayisi": 50,
    "Benzersiz_Kelime": 39,
    "Kelime_Cesitliligi": 95.12,
    "Anahtar_Kelimeler": "turuncu, başka, kızlar, kızların, sihirli"
  },
  {
    "Masal": "Nardaniye Hanım",
    "Kelime_Sayisi": 37,
    "Benzersiz_Kelime": 32,
    "Kelime_Cesitliligi": 100.0,
    "Anahtar_Kelimeler": "arasındaki, nardaniye, mücadele, nedenle, uzaklaşmak"
  },
  {
    "Masal": "Zümrüdüanka Kuşu",
    "Kelime_Sayisi": 40,
    "Benzersiz_Kelime": 35,
    "Kelime_Cesitliligi": 94.59,
    "Anahtar_Kelimeler": "ulaşır, yeryüzüne, dönemez, dünyaya, yeraltındaki"
  },
  {
    "Masal": "Kabak Gelin",
    "Kelime_Sayisi": 33,
    "Benzersiz_Kelime": 29,
    "Kelime_Cesitliligi": 96.67,
    "Anahtar_Kelimeler": "insanların, anlamak, kabak, gelin, vermemek"
  },
  {
    "Masal": "Tuz Kadar Sevgi",
    "Kelime_Sayisi": 45,
    "Benzersiz_Kelime": 34,
    "Kelime_Cesitliligi": 94.44,
    "Anahtar_Kelimeler": "baba, eder, babasını, kızının, hayatındaki"
  }
];
function ozetAnaliziGoster(i) {
  const sonuc = analizSonuclari.find(s => s.Masal === masallar[i].baslik);
  const alan = document.getElementById("ozet-analizi");
  alan.replaceChildren();
  if (!sonuc) return;
  const baslik = document.createElement("h3");
  baslik.textContent = "Masalın Anahtar Kelimeleri";
  alan.appendChild(baslik);
  const etiketler = document.createElement("div");
  etiketler.className = "anahtar-etiketler";
  sonuc.Anahtar_Kelimeler.split(",").forEach(k => {
    const etiket = document.createElement("span");
    etiket.className = "anahtar-etiket";
    etiket.textContent = k.trim();
    etiketler.appendChild(etiket);
  });
  alan.appendChild(etiketler);
  const bilgi = document.createElement("p");
  bilgi.textContent = sonuc.Kelime_Sayisi + " toplam kelime • " + sonuc.Benzersiz_Kelime + " benzersiz temizlenmiş kelime";
  alan.appendChild(bilgi);
  const dugme = document.createElement("button");
  dugme.textContent = "Tüm Analizleri İncele";
  dugme.type = "button";
  dugme.addEventListener("click", analizAc);
  alan.appendChild(dugme);
  const kitapBul = document.createElement("button");
  kitapBul.type = "button";
  kitapBul.textContent = "Bu Masalla İlgili Kitap Ara";
  kitapBul.addEventListener("click", () => kesfetAc(masallar[i].baslik));
  alan.appendChild(kitapBul);
}
kartlariOlustur();
// Open Library Search API — gerçek zamanlı kitap verileri
const apiOnbellek = new Map();
let apiYukleniyor = false;

function kesfetAc(masalAdi) {
  ekranAc("kitap-kesfet-ekrani");
  if (typeof masalAdi === "string" && masalAdi.trim()) {
    document.getElementById("api-arama").value = masalAdi;
    kitapAra();
  }
}

async function kitapAra() {
  if (apiYukleniyor) return;
  const arama = document.getElementById("api-arama").value.trim();
  const turkce = document.getElementById("api-turkce").checked;
  const durum = document.getElementById("api-durum");
  const alan = document.getElementById("api-sonuclar");
  const buton = document.getElementById("api-ara-buton");
  if (!arama) {
    durum.textContent = "Lütfen kitap adı veya anahtar kelime yaz.";
    return;
  }
  const onbellekAnahtari = JSON.stringify([arama.toLocaleLowerCase("tr-TR"), turkce]);
  if (apiOnbellek.has(onbellekAnahtari)) {
    kitaplariGoster(apiOnbellek.get(onbellekAnahtari));
    return;
  }
  apiYukleniyor = true;
  buton.disabled = true;
  alan.replaceChildren();
  durum.textContent = "Open Library'den kitap bilgileri alınıyor...";
  // Parametreler ve istenen JSON alanları
  const parametreler = new URLSearchParams({
    q: arama + (turkce ? " language:tur" : ""),
    fields: "key,title,author_name,first_publish_year,cover_i",
    limit: "9"
  });
  const denetleyici = new AbortController();
  const zamanAsimi = setTimeout(() => denetleyici.abort(), 15000);
  try {
    const yanit = await fetch("https://openlibrary.org/search.json?" + parametreler, {
      signal: denetleyici.signal,
      headers: { Accept: "application/json" }
    });
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    const veri = await yanit.json();
    if (!Array.isArray(veri.docs)) throw new Error("Geçersiz API yanıtı");
    apiOnbellek.set(onbellekAnahtari, veri);
    kitaplariGoster(veri);
  } catch (hata) {
    durum.textContent = "Kitap bilgileri şu anda alınamadı. İnternet bağlantını kontrol edip tekrar ara.";
    console.error("Open Library API:", hata);
  } finally {
    clearTimeout(zamanAsimi);
    apiYukleniyor = false;
    buton.disabled = false;
  }
}

function kitaplariGoster(veri) {
  const alan = document.getElementById("api-sonuclar");
  const durum = document.getElementById("api-durum");
  alan.replaceChildren();
  const kitaplar = veri.docs.slice(0,9);
  if (!kitaplar.length) {
    durum.textContent = "Kitap bulunamadı. Başka bir sözcük dene veya Türkçe filtresini kaldır.";
    return;
  }
  const adet = Number(veri.numFound ?? veri.num_found ?? kitaplar.length);
  durum.textContent = "Open Library: " + adet.toLocaleString("tr-TR") +
    " kayıt bulundu. İlk " + kitaplar.length + " kayıt gösteriliyor.";
  kitaplar.forEach(kitap => {
    const kart = document.createElement("article");
    kart.className = "api-kitap";
    const kapak = document.createElement("div");
    kapak.className = "api-kapak";
    if (Number.isInteger(kitap.cover_i) && kitap.cover_i > 0) {
      const gorsel = document.createElement("img");
      gorsel.src = "https://covers.openlibrary.org/b/id/" + kitap.cover_i + "-M.jpg?default=false";
      gorsel.alt = (kitap.title || "Kitap") + " kapak görseli";
      gorsel.loading = "lazy";
      gorsel.addEventListener("error", () => {kapak.textContent = "Kapak görseli yok";}, {once:true});
      kapak.appendChild(gorsel);
    } else {
      kapak.textContent = "Kapak görseli yok";
    }
    const baslik = document.createElement("h4");
    baslik.textContent = kitap.title || "Başlık bilgisi yok";
    const yazar = document.createElement("p");
    yazar.textContent = "Yazar: " + (Array.isArray(kitap.author_name) ? kitap.author_name.join(", ") : "Belirtilmemiş");
    const yil = document.createElement("p");
    yil.textContent = "İlk yayın yılı: " + (kitap.first_publish_year || "Belirtilmemiş");
    kart.append(kapak, baslik, yazar, yil);
    // Yalnızca güvenli Open Library eser kimliklerine bağlantı verilir.
    if (typeof kitap.key === "string" && /^(?:\/works\/)?OL\d+W$/.test(kitap.key)) {
      const baglanti = document.createElement("a");
      baglanti.className = "api-kitap-link";
      baglanti.href = "https://openlibrary.org/works/" + kitap.key.split("/").pop();
      baglanti.target = "_blank";
      baglanti.rel = "noopener noreferrer";
      baglanti.textContent = "Kitap Bilgilerini Gör";
      kart.appendChild(baglanti);
    }
    alan.appendChild(kart);
  });
}
document.getElementById("api-arama-formu").addEventListener("submit", event => {
  event.preventDefault();
  kitapAra();
});
