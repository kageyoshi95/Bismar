(function () {
  var A = window.AYARLAR, U = window.URUNLER;
  var $ = function (id) { return document.getElementById(id); };
  var HANGER = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7a2 2 0 1 0-2-2"/><path d="M12 7v2L3 15a1 1 0 0 0 .6 1.8h16.8A1 1 0 0 0 21 15l-9-6"/></svg>';

  function wa(mesaj) {
    return "https://wa.me/" + A.whatsapp + "?text=" + encodeURIComponent(mesaj);
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function fiyatSayi(s) {
    var m = String(s).replace(/[^\d.,]/g, "").replace(/\./g, "").replace(",", ".");
    return parseFloat(m) || 0;
  }

  // ---------- Marka bilgileri ----------
  $("marka").textContent = A.marka;
  $("altyazi").textContent = A.altYazi;
  $("slogan").textContent = A.slogan;
  $("alt-marka").textContent = "© " + new Date().getFullYear() + " " + A.marka + " " + A.altYazi;
  $("wa-genel").href = wa("Merhaba, kataloğunuzu inceledim, bilgi almak istiyorum.");
  $("wa-alt").href = wa("Merhaba, kataloğunuzu inceledim, bilgi almak istiyorum.");
  $("ig").href = A.instagram;

  // ---------- Tema ----------
  $("tema").addEventListener("click", function () {
    var r = document.documentElement;
    var yeni = r.getAttribute("data-theme") === "koyu" ? "acik" : "koyu";
    r.setAttribute("data-theme", yeni);
    try { localStorage.setItem("tema", yeni); } catch (e) {}
  });

  // ---------- Sipariş listesi (tarayıcıda saklanır) ----------
  var liste = [];
  try {
    var kayit = JSON.parse(localStorage.getItem("siparisListesi") || "[]");
    if (Array.isArray(kayit)) {
      liste = kayit.filter(function (x) {
        return x && typeof x.ad === "string" && typeof x.beden === "string" && x.adet > 0;
      }).map(function (x) { return { ad: x.ad, beden: x.beden, adet: Math.min(999, Math.floor(x.adet)) }; });
    }
  } catch (e) { liste = []; }

  function kaydet() {
    try { localStorage.setItem("siparisListesi", JSON.stringify(liste)); } catch (e) {}
    var toplam = liste.reduce(function (t, x) { return t + x.adet; }, 0);
    document.querySelectorAll("[data-sayac]").forEach(function (r) {
      r.textContent = toplam;
      r.setAttribute("data-bos", toplam ? "0" : "1");
    });
  }

  var toastZaman;
  function toast(metin) {
    var t = $("toast");
    t.textContent = metin;
    t.classList.add("goster");
    clearTimeout(toastZaman);
    toastZaman = setTimeout(function () { t.classList.remove("goster"); }, 1800);
  }

  function listeyeEkle(ad, beden, adet) {
    var var_ = liste.filter(function (x) { return x.ad === ad && x.beden === beden; })[0];
    if (var_) var_.adet = Math.min(999, var_.adet + adet);
    else liste.push({ ad: ad, beden: beden, adet: adet });
    kaydet();
  }

  // ---------- Görsel ----------
  function gorselYap(u) {
    var g = el("div", "gorsel");
    g.style.setProperty("--renk", u.renk || "#333c4d");
    if (u.foto) {
      var img = document.createElement("img");
      img.src = u.foto; img.alt = u.ad; img.loading = "lazy";
      g.appendChild(img);
    } else {
      g.innerHTML = HANGER; // sabit, güvenli ikon
    }
    return g;
  }

  // ---------- Filtre, arama, sıralama ----------
  var aktif = "Tümü", arama = "", sira = "varsayilan";
  var kategoriler = ["Tümü"];
  U.forEach(function (u) { if (kategoriler.indexOf(u.kategori) < 0) kategoriler.push(u.kategori); });
  kategoriler.forEach(function (k) {
    var b = el("button", "filtre" + (k === aktif ? " aktif" : ""), k);
    b.type = "button";
    b.addEventListener("click", function () {
      aktif = k;
      document.querySelectorAll(".filtre").forEach(function (x) { x.classList.toggle("aktif", x === b); });
      ciz();
    });
    $("filtreler").appendChild(b);
  });
  $("ara").addEventListener("input", function (e) { arama = e.target.value.toLowerCase().trim(); ciz(); });
  $("sirala").addEventListener("change", function (e) { sira = e.target.value; ciz(); });

  function ciz() {
    var kutu = $("liste");
    kutu.textContent = "";
    var sonuc = U.filter(function (u) {
      if (aktif !== "Tümü" && u.kategori !== aktif) return false;
      if (arama && (u.ad + " " + u.kategori).toLowerCase().indexOf(arama) < 0) return false;
      return true;
    });
    if (sira === "artan") sonuc = sonuc.slice().sort(function (a, b) { return fiyatSayi(a.fiyat) - fiyatSayi(b.fiyat); });
    if (sira === "azalan") sonuc = sonuc.slice().sort(function (a, b) { return fiyatSayi(b.fiyat) - fiyatSayi(a.fiyat); });

    sonuc.forEach(function (u, i) {
      var k = el("button", "kart");
      k.type = "button";
      k.style.setProperty("--i", i);
      k.appendChild(gorselYap(u));
      var b = el("div", "kart-bilgi");
      b.appendChild(el("div", "kart-kat", u.kategori));
      b.appendChild(el("div", "kart-ad", u.ad));
      b.appendChild(el("p", "fiyat", u.fiyat));
      k.appendChild(b);
      k.addEventListener("click", function () { ac(u); });
      kutu.appendChild(k);
    });
    $("bos").hidden = sonuc.length > 0;
  }

  // ---------- Detay penceresi ----------
  var dlg = $("detay"), seciliUrun = null, seciliBeden = "";
  function adetOku() {
    var n = parseInt($("d-adet").value, 10);
    if (!n || n < 1) n = 1;
    if (n > 999) n = 999;
    return n;
  }
  function ac(u) {
    seciliUrun = u;
    $("d-gorsel").textContent = "";
    $("d-gorsel").appendChild(gorselYap(u));
    $("d-kat").textContent = u.kategori;
    $("d-ad").textContent = u.ad;
    $("d-fiyat").textContent = u.fiyat;
    $("d-acik").textContent = u.aciklama || "";
    var oz = $("d-oz"); oz.textContent = "";
    (u.ozellikler || []).forEach(function (t) { oz.appendChild(el("li", null, t)); });
    var bd = $("d-bed"); bd.textContent = "";
    var bedenler = u.bedenler && u.bedenler.length ? u.bedenler : ["Tek Beden"];
    seciliBeden = bedenler[0];
    bedenler.forEach(function (t) {
      var s = el("button", "beden", t);
      s.type = "button";
      s.setAttribute("aria-pressed", t === seciliBeden ? "true" : "false");
      s.addEventListener("click", function () {
        seciliBeden = t;
        bd.querySelectorAll(".beden").forEach(function (x) { x.setAttribute("aria-pressed", x === s ? "true" : "false"); });
      });
      bd.appendChild(s);
    });
    $("d-paket").textContent = u.paket || "";
    $("d-adet").value = 1;
    $("d-wa").href = wa('Merhaba, "' + u.ad + '" ürünü için bilgi almak istiyorum.');
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
  }
  $("d-eksi").addEventListener("click", function () { $("d-adet").value = Math.max(1, adetOku() - 1); });
  $("d-arti").addEventListener("click", function () { $("d-adet").value = Math.min(999, adetOku() + 1); });
  $("d-ekle").addEventListener("click", function () {
    if (!seciliUrun) return;
    listeyeEkle(seciliUrun.ad, seciliBeden, adetOku());
    dlg.close();
    toast("Listeye eklendi");
  });
  $("kapat").addEventListener("click", function () { dlg.close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });

  // ---------- Sipariş listesi penceresi ----------
  var sdlg = $("siparis");
  function listeCiz() {
    var kutu = $("s-liste");
    kutu.textContent = "";
    var bos = liste.length === 0;
    $("s-bos").hidden = !bos;
    $("s-alt").hidden = bos;
    liste.forEach(function (x, i) {
      var satir = el("div", "s-satir");
      var sol = el("div");
      sol.appendChild(el("div", "s-ad", x.ad));
      sol.appendChild(el("div", "s-ek", "Beden: " + x.beden));
      var adet = el("div", "adet");
      var eksi = el("button", null, "−"); eksi.type = "button"; eksi.setAttribute("aria-label", "Azalt");
      var inp = document.createElement("input");
      inp.type = "number"; inp.min = 1; inp.max = 999; inp.value = x.adet; inp.setAttribute("aria-label", "Adet");
      var arti = el("button", null, "+"); arti.type = "button"; arti.setAttribute("aria-label", "Artır");
      function guncelle(n) {
        n = Math.max(1, Math.min(999, parseInt(n, 10) || 1));
        x.adet = n; inp.value = n; kaydet(); mesajYap();
      }
      eksi.addEventListener("click", function () { guncelle(x.adet - 1); });
      arti.addEventListener("click", function () { guncelle(x.adet + 1); });
      inp.addEventListener("change", function () { guncelle(inp.value); });
      adet.appendChild(eksi); adet.appendChild(inp); adet.appendChild(arti);
      var sil = el("button", "s-sil", "✕"); sil.type = "button"; sil.setAttribute("aria-label", "Listeden çıkar");
      sil.addEventListener("click", function () { liste.splice(i, 1); kaydet(); listeCiz(); });
      satir.appendChild(sol); satir.appendChild(adet); satir.appendChild(sil);
      kutu.appendChild(satir);
    });
    mesajYap();
  }
  function mesajYap() {
    var toplam = liste.reduce(function (t, x) { return t + x.adet; }, 0);
    $("s-toplam").textContent = "Toplam: " + toplam + " adet, " + liste.length + " kalem";
    var satirlar = liste.map(function (x, i) {
      return (i + 1) + ") " + x.ad + " | Beden: " + x.beden + " | Adet: " + x.adet;
    });
    var m = "Merhaba, aşağıdaki ürünleri sipariş etmek istiyorum:\n\n" + satirlar.join("\n") +
            "\n\nToplam: " + toplam + " adet. Fiyat ve teslimat için dönüş yapabilir misiniz?";
    $("s-wa").href = wa(m);
  }
  function listeAc() {
    listeCiz();
    if (sdlg.showModal) sdlg.showModal(); else sdlg.setAttribute("open", "");
  }
  $("liste-ac").addEventListener("click", listeAc);
  $("liste-ac-m").addEventListener("click", listeAc);
  $("s-kapat").addEventListener("click", function () { sdlg.close(); });
  sdlg.addEventListener("click", function (e) { if (e.target === sdlg) sdlg.close(); });
  $("s-temizle").addEventListener("click", function () { liste = []; kaydet(); listeCiz(); });

  kaydet();
  ciz();
})();
