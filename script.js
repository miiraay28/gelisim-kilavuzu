//GELİŞİM KILAVUZU (DOM, olaylar, RegExp, metin işleme)

//0. KAYIT İŞLEMLERİ (localStorage) 
function kayitOku(anahtar) {
  if (typeof anahtar !== "string" || anahtar === "") {
    return null;
  }
  try {
    return localStorage.getItem(anahtar);
  } catch (hata) {
    console.error("Kayıt okunamadı:", hata);
    return null;
  }
}

function kayitYaz(anahtar, deger) {
  if (typeof anahtar !== "string" || anahtar === "") {
    return false;
  }
  try {
    localStorage.setItem(anahtar, deger);
    return true;
  } catch (hata) {
    console.error("Kayıt yazılamadı:", hata);
    return false;
  }
}

function kayitSil(anahtar) {
  if (typeof anahtar !== "string" || anahtar === "") {
    return false;
  }
  try {
    localStorage.removeItem(anahtar);
    return true;
  } catch (hata) {
    console.error("Kayıt silinemedi:", hata);
    return false;
  }
}

function sayiOku(anahtar) {
  const sayi = Number(kayitOku(anahtar));
  if (Number.isNaN(sayi)) {
    return 0;
  }
  return sayi;
}

function sayiArtir(anahtar) {
  return kayitYaz(anahtar, sayiOku(anahtar) + 1);
}

// JSON ile dizi/nesne kaydetme ve okuma (localStorage sadece yazı saklar)
function jsonYaz(anahtar, veri) {                            //anahtar: kayıt adı, veri: dizi veya nesne
  return kayitYaz(anahtar, JSON.stringify(veri));            //veriyi yazıya çevirir, mevcut kayitYaz ile kaydeder; true/false döner
}

function jsonOku(anahtar) {
  const ham = kayitOku(anahtar);                             //kayıtlı yazıyı okur
  if (ham === null) {                                        //NULL KONTROLÜ: böyle bir kayıt hiç yoksa getItem null döner
    return null;
  }
  try {
    return JSON.parse(ham);                                  //yazıyı tekrar dizi/nesneye çevirir
  } catch (hata) {                                           //kayıt bozuksa (elle değiştirilmişse) JSON.parse hata verir
    console.error("Kayıt JSON olarak okunamadı:", hata);
    return null;
  }
}

//1. ORTAK YARDIMCILAR (mesaj gösterme)
// alan: mesajın yazılacağı eleman, tur: "basari" veya "hata"
// textContent kullanılır; böylece yazılan metin HTML olarak çalışmaz (güvenli).
function mesajGoster(alan, metin, tur) {
  if (!alan) {
    return false;
  }
  alan.textContent = metin;                                  //yazıyı değiştirir
  alan.classList.remove("basari", "hata");                   //eski türü siler
  if (tur === "basari" || tur === "hata") {
    alan.classList.add(tur);                                 //yeni türü ekler
    alan.style.color = tur === "basari" ? "green" : "crimson";   //CSS yokken de renk görünsün
  } else {
    alan.style.color = "";
  }
  return true;
}

// parcalar: [["yazı", true/false(kalın mı)], ...] -> içinde kalın kısım olabilen <p> üretir
function paragrafOlustur(parcalar) {
  const p = document.createElement("p");
  for (const parca of parcalar) {
    if (parca[1]) {
      const kalin = document.createElement("b");
      kalin.textContent = parca[0];
      p.appendChild(kalin);
    } else {
      p.append(parca[0]);                                    //append düz yazıyı da ekleyebilir
    }
  }
  return p;
}

//2. YAZI BOYUTU
const varsayilanYaziBoyutu = 16;
const enKucukYaziBoyutu = 12;
const enBuyukYaziBoyutu = 30;
let yaziBoyutu = varsayilanYaziBoyutu;

function yaziBoyutunuUygula() {
  document.body.style.fontSize = yaziBoyutu + "px";
}

function ayarlariUygula() {
  const kayitliBoyut = Number(kayitOku("yazi"));
  if (kayitliBoyut >= enKucukYaziBoyutu && kayitliBoyut <= enBuyukYaziBoyutu) {
    yaziBoyutu = kayitliBoyut;
  }
  yaziBoyutunuUygula();
}

function yaziBoyutunuDegistir(islem) {
  switch (islem) {
    case "buyut":
      if (yaziBoyutu < enBuyukYaziBoyutu) {
        yaziBoyutu += 2;
      }
      break;
    case "kucult":
      if (yaziBoyutu > enKucukYaziBoyutu) {
        yaziBoyutu -= 2;
      }
      break;
    case "sifirla":
      yaziBoyutu = varsayilanYaziBoyutu;
      break;
    default:
      console.error("Bilinmeyen işlem:", islem);
      return false;
  }
  kayitYaz("yazi", yaziBoyutu);
  yaziBoyutunuUygula();
  return true;
}

const yaziBuyut = () => yaziBoyutunuDegistir("buyut");
const yaziKucult = () => yaziBoyutunuDegistir("kucult");
const sifirla = () => yaziBoyutunuDegistir("sifirla");


//3. SESLİ OKUMA
function sesliOku() {
  try {
    if (!("speechSynthesis" in window)) {
      alert("Tarayıcın sesli okumayı desteklemiyor.");
      return false;
    }
    window.speechSynthesis.cancel();
    const metin = document.getElementById("icerik").innerText;
    const konusma = new SpeechSynthesisUtterance(metin);
    konusma.lang = "tr-TR";
    window.speechSynthesis.speak(konusma);
    return true;
  } catch (hata) {
    console.error("Sesli okuma hatası:", hata);
    alert("Sesli okuma şu anda çalışmıyor.");
    return false;
  }
}

function sesiDurdur() {
  try {
    window.speechSynthesis.cancel();
    return true;
  } catch (hata) {
    console.error("Ses durdurulamadı:", hata);
    return false;
  }
}

//4. SLIDER (ana sayfa)
const slaytBasliklari = ["Her öğrenme biçimi değerlidir",
                         "Okuma ve kelime çalışmaları",
                         "Sayılarla oyunlar"];
const slaytYazilari = ["Disleksi ve diskalkuli hakkında doğru bilgiye ve etkinliklere tek yerden ulaşın.",
                       "Harf, hece ve kelime etkinlikleriyle okuma becerisini destekleyin.",
                       "Sayı tanıma, karşılaştırma ve toplama alıştırmaları sizi bekliyor."];
let slaytNo = 0;

function slaytGoster() {
  const baslikAlani = document.getElementById("slaytBaslik");
  const yaziAlani = document.getElementById("slaytYazi");
  if (!baslikAlani || !yaziAlani) {
    return false;
  }
  baslikAlani.textContent = slaytBasliklari[slaytNo];        //innerHTML yerine textContent
  yaziAlani.textContent = slaytYazilari[slaytNo];
  return true;
}

function slaytDegistir(adim) {
  if (adim !== 1 && adim !== -1) {
    return false;
  }
  slaytNo += adim;
  if (slaytNo >= slaytBasliklari.length) {
    slaytNo = 0;
  } else if (slaytNo < 0) {
    slaytNo = slaytBasliklari.length - 1;
  }
  return slaytGoster();
}

const sonrakiSlayt = () => slaytDegistir(1);
const oncekiSlayt = () => slaytDegistir(-1);

//5. ETKİNLİKLER (disleksi ve diskalkuli sayfaları)
// dugme: tıklanan buton, liste: dinleyicinin bağlı olduğu <ol> (e.currentTarget)
// Doğru cevap <li data-dogru="..."> içinde, grup <ol data-grup="..."> içinde durur.
// Doğru cevapta true; yanlış cevapta veya işlem yapılamazsa false döner.
function cevapKontrol(dugme, liste) {
  if (!dugme || !liste) {
    console.error("cevapKontrol: eksik parametre");
    return false;
  }
  const satir = dugme.closest("li");                         //butonun içinde bulunduğu soru satırı
  if (!satir) {
    return false;
  }
  const dogru = satir.dataset.dogru;                         //data-dogru değeri
  const grup = liste.dataset.grup;                           //data-grup değeri
  const mesajAlani = satir.querySelector("span");
  if (!mesajAlani || mesajAlani.textContent !== "" || dogru === undefined) {
    return false;                                            //mesaj alanı yok veya soru zaten cevaplanmış
  }

  const secilenCevap = dugme.textContent.trim();
  const dogruMu = secilenCevap.toLowerCase() === dogru.toLowerCase();

  if (dogruMu) {
    mesajGoster(mesajAlani, "Harika! ✔", "basari");
  } else {
    mesajGoster(mesajAlani, "Sorun değil! Doğru cevap: " + dogru, "hata");
  }

  if (grup === "disleksi" && dogruMu) {
    sayiArtir("dogru");
  } else if (grup === "disleksi") {
    sayiArtir("yanlis");
  }
  return dogruMu;
}

// Her <ol> için tek dinleyici (event delegation): butonlara ayrı ayrı dinleyici yazılmaz.
function etkinlikleriBagla() {
  const listeler = document.querySelectorAll("ol[data-grup]");
  if (listeler.length === 0) {
    return false;
  }
  listeler.forEach(function (liste) {
    liste.addEventListener("click", function (e) {
      if (e.target.tagName === "BUTTON") {                   //tıklanan şey butonsa
        cevapKontrol(e.target, e.currentTarget);
      }
    });
  });
  return true;
}

//6. RİSK FORMU
// Model, Colab'da üretilen model.js dosyasından gelir (agacSkoru fonksiyonu).
// YANLIS_CARPANI: veri 0-1 ölçeğine düzeltildikten sonra oran aynen kullanılır.
const YANLIS_CARPANI = 1;
const modelHazir = typeof agacSkoru === "function" && YANLIS_CARPANI !== null;
const enAzSoruSayisi = 10;

function ozetiYaz() {
  const ozetAlani = document.getElementById("etkinlikOzet");
  if (!ozetAlani) {
    return false;
  }
  ozetAlani.textContent = "Disleksi etkinliklerindeki sonuçların: " + sayiOku("dogru") +
                          " doğru, " + sayiOku("yanlis") + " yanlış. (Diskalkuli hesaba katılmaz.)";
  return true;
}

function sonuclariSifirla() {
  const anahtarlar = ["dogru", "yanlis"];
  for (const anahtar of anahtarlar) {
    kayitSil(anahtar);
  }
  mesajGoster(document.getElementById("durumMesaji"), "Etkinlik sonuçları başarıyla sıfırlandı.", "basari");
  return ozetiYaz();
}

function formVerisiniOku() {
  const yas = Number(document.getElementById("yas").value.trim());   //trim: baştaki/sondaki boşluklar silinir
  const cinsiyet = document.getElementById("cinsiyet").value;
  const digerDil = document.getElementById("digerDil").value;
  return { yas, cinsiyet, digerDil };
}

// RegExp: yaş yalnızca 1 veya 2 haneli sayı olabilir (harf, nokta, eksi işareti olmaz).
const yasDeseni = /^\d{1,2}$/;

function yasGecerliMi(metin) {
  const temiz = String(metin).trim();
  return yasDeseni.test(temiz) && Number(temiz) >= 7 && Number(temiz) <= 17;
}

function formGecerliMi(veri) {
  return yasGecerliMi(veri.yas) && veri.cinsiyet !== "" && veri.digerDil !== "";
}

function ikiliyeCevir(deger, beklenenDeger) {
  if (deger === beklenenDeger) {
    return 1;
  }
  return 0;
}



function riskSinifiniBelirle(olasilik) {
  if (olasilik >= 0.5) {
    return "Yüksek";
  }
  return "Düşük";
}

// Form gönderilince çalışır. İşlem tamamlanırsa true, uyarı veya hata varsa false döner.
// Sonuç elemanları artık createElement ile JavaScript'te oluşturulur.
function riskHesapla() {
  const sonucAlani = document.getElementById("sonuc");
  const durumAlani = document.getElementById("durumMesaji");
  if (!sonucAlani) {
    return false;
  }
  sonucAlani.replaceChildren();                              //eski sonucu temizler
  try {
    const veri = formVerisiniOku();
    const toplamSoru = sayiOku("dogru") + sayiOku("yanlis");

    if (!formGecerliMi(veri)) {
      mesajGoster(durumAlani, "Lütfen tüm alanları doldur (yaş 7-17 arasında bir sayı olmalı).", "hata");
      return false;
    } else if (toplamSoru < enAzSoruSayisi) {
      mesajGoster(durumAlani, "Önce disleksi etkinliklerinde en az " + enAzSoruSayisi +
                              " soru cevapla (şu an " + toplamSoru + ").", "hata");
      return false;
    }

    const baslik = document.createElement("h3");
    baslik.textContent = "Bilgilerin alındı";
    sonucAlani.appendChild(baslik);

    if (modelHazir) {
      const yanlisOrani = sayiOku("yanlis") / toplamSoru * YANLIS_CARPANI;
      const skor = agacSkoru(ikiliyeCevir(veri.cinsiyet, "erkek"),
                             ikiliyeCevir(veri.digerDil, "evet"),
                             veri.yas,
                             yanlisOrani);
      sonucAlani.appendChild(paragrafOlustur([["Sonuç: ", false],
                                              [riskSinifiniBelirle(skor), true],
                                              [" risk göstergesi (model skoru: " + skor.toFixed(2) + ").", false]]));
    } else {
      sonucAlani.appendChild(paragrafOlustur([["Makine öğrenmesi modeli henüz bu sayfaya bağlanmadı; bu yüzden şu an bir risk sınıfı gösterilmiyor.", false]]));
    }

    sonucAlani.appendChild(paragrafOlustur([["Not: Veri seti İspanyolca konuşan katılımcılara aittir; bu yüzden sonuç Türkçe konuşan kullanıcılar için geçerli olmayabilir.", false]]));
    sonucAlani.appendChild(paragrafOlustur([["Bu bir ", false],
                                            ["kesin tanı değildir", true],
                                            [". Veri seti İspanyolca bir testle toplandığı ve etkinliklerimiz bu testle aynı olmadığı için sonuç yalnızca deneyseldir. Endişen varsa bir uzmana başvurmanı öneririz.", false]]));
    mesajGoster(durumAlani, "Değerlendirme tamamlandı.", "basari");
    return true;
  } catch (hata) {
    console.error("Risk hesaplama hatası:", hata);
    mesajGoster(durumAlani, "Hesaplama sırasında bir sorun oluştu. Lütfen sayfayı yenileyip tekrar dene.", "hata");
    return false;
  }
}

// Risk sayfasındaki olaylar: butonlar, submit, input ve change
function riskFormunuBagla() {
  const form = document.getElementById("riskFormu");
  if (!form) {
    return false;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();                                      //sayfa yenilenmesin
    riskHesapla();
  });
  document.getElementById("btnSonucSifirla").addEventListener("click", sonuclariSifirla);

  // input olayı: yaş yazılırken anında uyarı verir
  document.getElementById("yas").addEventListener("input", function (e) {
    const yasMesaj = document.getElementById("yasMesaj");
    const deger = e.target.value.trim();
    if (deger === "") {
      mesajGoster(yasMesaj, "", "");
    } else if (yasGecerliMi(deger)) {
      mesajGoster(yasMesaj, "✔", "basari");
    } else {
      mesajGoster(yasMesaj, "Yaş 7 ile 17 arasında bir sayı olmalı.", "hata");
    }
  });

  // change olayı: formda bir seçim değişince eski sonucu temizler
  form.addEventListener("change", function () {
    document.getElementById("sonuc").replaceChildren();
    mesajGoster(document.getElementById("durumMesaji"), "", "");
  });
  return true;
}

//7. GÖRÜŞ FORMU (Hakkımızda sayfası) - RegExp, trim, createElement, event delegation
const epostaDeseni = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const enAzMesajUzunlugu = 10;
const enCokMesajUzunlugu = 300;

// Görüşler bir DİZİDİR; her görüş bir NESNEDİR: { id, ad, eposta, mesaj }
const gorusAnahtari = "gorusler";                            //localStorage'daki kayıt adı
let gorusler = [];                                           //sayfa açıkken görüşleri bellekte tutan dizi

function gorusleriYukle() {
  const kayitli = jsonOku(gorusAnahtari);                    //localStorage'dan okur (yoksa null)
  if (!Array.isArray(kayitli)) {                             //null ise ya da dizi değilse (bozuk kayıt)
    return [];                                               //boş dizi döndür, kod hata vermesin
  }
  return kayitli;
}

// Bir görüş nesnesinden <li> elemanı üretir (hem sayfa açılışında hem yeni eklemede kullanılır)
function gorusSatiriOlustur(gorus) {
  const li = document.createElement("li");                   //yeni liste elemanı
  li.dataset.id = gorus.id;                                  //data-id niteliği: silerken hangi görüş olduğunu bilmek için
  const yazi = document.createElement("span");
  yazi.textContent = gorus.ad + " (" + gorus.eposta + "): " + gorus.mesaj;   //textContent: yazı HTML olarak çalışmaz (güvenli)
  const silButonu = document.createElement("button");
  silButonu.textContent = "Sil";
  silButonu.type = "button";                                 //form gönderme butonu olmasın
  silButonu.classList.add("silButonu");                      //CSS rengi ve event delegation için
  li.append(yazi, " ", silButonu);                           //üçünü li'nin içine koyar
  return li;
}

// id'si verilen görüşü diziden siler ve güncel diziyi localStorage'a yazar
function gorusSil(id) {
  if (typeof id !== "number" || Number.isNaN(id)) {          //parametre doğrulama
    return false;
  }
  gorusler = gorusler.filter((gorus) => gorus.id !== id);    //id'si farklı olanları tutar = bu id'yi dışarıda bırakır
  return jsonYaz(gorusAnahtari, gorusler);                   //değişen diziyi tekrar kaydeder; true/false döner
}

// Girişleri kontrol eder. Hata varsa hata metnini, sorun yoksa "" döndürür.
function gorusHatasiniBul(ad, eposta, mesaj) {
  if (ad.length < 2) {
    return "Ad soyad en az 2 karakter olmalı.";
  }
  if (!epostaDeseni.test(eposta) || eposta.includes("..")) {
    return "E-posta formatı hatalı.";
  }
  if (mesaj.length < enAzMesajUzunlugu) {
    return "Mesaj en az " + enAzMesajUzunlugu + " karakter olmalı.";
  }
  if (mesaj.length > enCokMesajUzunlugu) {
    return "Mesaj en fazla " + enCokMesajUzunlugu + " karakter olabilir.";
  }
  return "";
}

function gorusEkle() {
  const durum = document.getElementById("gorusDurum");
  const liste = document.getElementById("gorusListesi");
  const ad = document.getElementById("gorusAd").value.trim();
  const eposta = document.getElementById("gorusEposta").value.trim().toLowerCase();
  const mesaj = document.getElementById("gorusMesaj").value.trim();

  const hata = gorusHatasiniBul(ad, eposta, mesaj);
  if (hata !== "") {
    mesajGoster(durum, hata, "hata");
    return false;
  }

  const yeniGorus = { id: Date.now(), ad: ad, eposta: eposta, mesaj: mesaj };   //id: şu anın milisaniyesi, her görüş için farklı
  gorusler.push(yeniGorus);                                  //1) diziye ekle
  if (!jsonYaz(gorusAnahtari, gorusler)) {                   //2) localStorage'a yaz; başarısızsa
    gorusler.pop();                                          //   diziden geri al ki ekranla kayıt tutarlı kalsın
    mesajGoster(durum, "Görüş kaydedilemedi. Tarayıcı kaydı engelliyor olabilir.", "hata");
    return false;
  }
  liste.appendChild(gorusSatiriOlustur(yeniGorus));          //3) DOM'a (ekrana) ekle

  document.getElementById("gorusFormu").reset();
  mesajGoster(durum, "Görüşün kaydedildi. Teşekkürler!", "basari");
  return true;
}

function gorusFormunuBagla() {
  const form = document.getElementById("gorusFormu");
  const liste = document.getElementById("gorusListesi");
  if (!form || !liste) {                                     //bu sayfada form yoksa (diğer sayfalar) hiçbir şey yapma
    return false;
  }

  gorusler = gorusleriYukle();                               //sayfa açılınca kayıtlı görüşleri localStorage'dan al
  for (const gorus of gorusler) {
    liste.appendChild(gorusSatiriOlustur(gorus));            //her birini ekrana çiz
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();                                      //sayfa yenilenmesin
    gorusEkle();
  });

  // Event delegation: silme butonlarına ayrı ayrı değil, <ul>'ye tek dinleyici
  liste.addEventListener("click", function (e) {
    if (!e.target.classList.contains("silButonu")) {         //tıklanan şey Sil butonu değilse çık
      return;
    }
    const satir = e.target.closest("li");                    //butonun bulunduğu satır
    const id = Number(satir.dataset.id);                     //dataset değerleri yazıdır, sayıya çeviriyoruz
    if (gorusSil(id)) {
      satir.remove();                                        //önce kayıttan silindi, şimdi ekrandan da silinir
      mesajGoster(document.getElementById("gorusDurum"), "Görüş başarıyla silindi.", "basari");
    } else {
      mesajGoster(document.getElementById("gorusDurum"), "Görüş silinemedi.", "hata");
    }
  });
  return true;
}

//8. OLAYLARIN BAĞLANMASI
// Araç çubuğu butonları (her sayfada var)
function aracCubugunuBagla() {
  const butonlar = [["#btnKucult", yaziKucult],
                    ["#btnBuyut", yaziBuyut],
                    ["#btnSesliOku", sesliOku],
                    ["#btnDurdur", sesiDurdur],
                    ["#btnSifirla", sifirla]];
  for (const cift of butonlar) {
    const dugme = document.querySelector(cift[0]);
    if (dugme) {
      dugme.addEventListener("click", cift[1]);
    }
  }
  return true;
}

// Slider butonları ve klavye okları (yalnızca ana sayfa)
function slaytiBagla() {
  if (!document.getElementById("slider")) {
    return false;
  }
  document.getElementById("btnOnceki").addEventListener("click", oncekiSlayt);
  document.getElementById("btnSonraki").addEventListener("click", sonrakiSlayt);
  slaytGoster();
  return true;
}

// Klavye olayı (keydown): ← → slaytları değiştirir, Esc sesi durdurur
function klavyeyiBagla() {
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      sesiDurdur();
    } else if (document.getElementById("slider") && e.key === "ArrowRight") {
      sonrakiSlayt();
    } else if (document.getElementById("slider") && e.key === "ArrowLeft") {
      oncekiSlayt();
    }
  });
}

// Sayfa yüklenince her şeyi başlatır (eski body onload yerine)
document.addEventListener("DOMContentLoaded", function () {
  ayarlariUygula();
  aracCubugunuBagla();
  slaytiBagla();
  etkinlikleriBagla();
  riskFormunuBagla();
  gorusFormunuBagla();
  klavyeyiBagla();
  ozetiYaz();
});