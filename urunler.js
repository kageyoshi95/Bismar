// =====================================================
//  BURASI SENİN DÜZENLEYECEĞİN YER
//  Yeni ürün eklemek için bir { ... }, bloğunu kopyalayıp
//  yapıştırman yeterli. Virgülleri silme!
// =====================================================

window.AYARLAR = {
  marka: "BISMAR",
  altYazi: "Sportswear",
  slogan: "Sade çizgiler. Güçlü duruş.",
  // Sipariş butonu bu numaraya gider (başında + ve boşluk olmadan)
  whatsapp: "905000000000",
  instagram: "https://instagram.com/",
  eposta: "info@ornek.com"
};

window.URUNLER = [
  {
    ad: "Su İtici Tech Pantolon",
    kategori: "Pantolon",
    fiyat: "450 ₺",
    renk: "#4b5a43",            // foto yoksa kartta bu renk görünür
    foto: "",                   // örn: "foto/pantolon-zeytin.jpg"
    aciklama: "Hafif, su itici kumaş. Paçada lastik ve ayarlanabilir bağcık.",
    ozellikler: ["%95 polyester, %5 likra", "Su itici yüzey", "Ayarlanabilir paça", "Cepli"],
    bedenler: ["S", "M", "L", "XL", "2XL"],
    paket: "Pakette 5 adet (beden başına 1)"
  },
  {
    ad: "Eşofman Takımı",
    kategori: "Takım",
    fiyat: "780 ₺",
    renk: "#2a3a55",
    foto: "",
    aciklama: "Günlük kullanım için rahat kesim, iki parça takım.",
    ozellikler: ["Pamuk karışımı kumaş", "Fermuarlı üst", "Lastikli paça"],
    bedenler: ["S", "M", "L", "XL"],
    paket: "Pakette 4 adet"
  },
  {
    ad: "Kapüşonlu Sweatshirt",
    kategori: "Üst",
    fiyat: "380 ₺",
    renk: "#3a3f4a",
    foto: "",
    aciklama: "İçi hafif yumuşak, bol kesim kapüşonlu sweatshirt.",
    ozellikler: ["Yumuşak iç yüzey", "Kanguru cep", "Bol kesim"],
    bedenler: ["S", "M", "L", "XL"],
    paket: "Pakette 4 adet"
  },
  {
    ad: "Rüzgarlık Ceket",
    kategori: "Üst",
    fiyat: "520 ₺",
    renk: "#1f2d44",
    foto: "",
    aciklama: "Hafif ve katlanabilir rüzgarlık, spor ve günlük kullanım için.",
    ozellikler: ["Rüzgar kesici", "Kapüşonlu", "Fermuarlı cepler"],
    bedenler: ["M", "L", "XL"],
    paket: "Pakette 3 adet"
  },
  {
    ad: "Spor Şort",
    kategori: "Şort",
    fiyat: "220 ₺",
    renk: "#5a5147",
    foto: "",
    aciklama: "Hızlı kuruyan, hafif kumaş spor şort.",
    ozellikler: ["Hızlı kuruyan kumaş", "Cepli", "Bel lastikli"],
    bedenler: ["S", "M", "L", "XL"],
    paket: "Pakette 4 adet"
  },
  {
    ad: "Basic Tişört",
    kategori: "Üst",
    fiyat: "150 ₺",
    renk: "#6b7280",
    foto: "",
    aciklama: "Pamuklu, sade çizgili günlük tişört.",
    ozellikler: ["%100 pamuk", "Bisiklet yaka", "Regular kesim"],
    bedenler: ["S", "M", "L", "XL", "2XL"],
    paket: "Pakette 5 adet"
  }
];
