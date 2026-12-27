import type { Content } from "./en";

export const tr: Content = {
  media: "tr",
  locale: "tr_TR",
  title: "Cashdot: iki dokunuşla harcama takibi",
  description:
    "iPhone’unun arkasına iki kez dokun, dört kısa soruyu yanıtla, harcaman kaydedilsin. Bütün ayı noktalarla gör. Üyelik yok, reklam yok, banka bağlantısı yok.",
  skip: "İçeriğe geç",
  menu: "Ana menü",
  languages: "Dil",
  ask: { question: "Türkçe devam edelim mi?", yes: "Evet" },
  nav: [
    { label: "Ay görünümü", href: "#month" },
    { label: "Özellikler", href: "#features" },
    { label: "Arkaya Dokun", href: "#back-tap" },
    { label: "Fiyatlar", href: "#pricing" },
    { label: "SSS", href: "#faq" },
  ],
  cta: { store: "App Store’dan indir", soon: "Yakında App Store’da", how: "Nasıl çalışır?" },
  hero: {
    title: "Küçük küçük harcadın.\nAy sonu şaşırdın.",
    sub: "Bir kahve, bir atıştırmalık, bir taksi. Tek tek fark etmezsin ama hepsi birikir. Cashdot’a yaz, paranın nereye gittiğini ay bitmeden gör.",
    note: "Kullanımı ücretsiz. Üyelik yok, reklam yok.",
    demo: "Gösterim: iPhone’un arkasına iki dokunuş dört soruyu açar, ardından harcama uygulamada görünür.",
    saved: "Kaydedildi",
    savedLine: "₺145,00 · Kahve",
    questions: [
      { q: "Ne harcaması yaptın?", a: "Filtre kahve" },
      { q: "Ne kadar tuttu?", a: "145" },
      { q: "Hangi kategori?", a: "Kahve" },
      { q: "Neyle ödedin?", a: "Banka kartı" },
    ],
  },
  month: {
    label: "Cashdot ne gösterir",
    dots: {
      title: ["Ayı", "nokta nokta gör"],
      text: "Her gün bir nokta. Küçük harcamalar biriktikçe o günün noktası büyür. Ayrıntısını görmek için üstüne dokun.",
      amounts: ["₺54,00", "₺499,20", "₺1.978,00"],
    },
    where: {
      title: ["Bu para", "nereye gitti?"],
      text: "Cevabı burada. Kategoriler büyükten küçüğe sıralanır ve geçen ayın aynı günüyle karşılaştırılır.",
      percent: (n: number) => `%${n}`,
      category: "eğlenceye gitti",
    },
  },
  features: {
    title: "Gerisi ayağına dolanmaz",
    pro: "Pro",
    items: [
      { clip: "add", title: "Önce tutarı yaz.", text: "Ekran açıldığında tuş takımı hazırdır. “Filtre kahve” yazınca Kahve kategorisi kendiliğinden seçilir.", align: "bottom", wide: true },
      { clip: "budget", title: "Aya bir sınır koy.", text: "Ne kaldığını ay sonunda değil, uygulamayı her açtığında gör.", align: "bottom", pro: true },
      { clip: "search", title: "Harcamanı hemen bul.", text: "Bütün aylarda başlığa ya da kategoriye göre ara.", align: "top" },
      { clip: "dark", title: "Açık ya da koyu.", text: "Sistemi izlesin ya da görünümü sen seç.", align: "top", wide: true },
    ],
    facts: [
      { title: "İki dil", text: "Uygulamayı Türkçe ya da İngilizce kullan, 20 para biriminden birini seç." },
      { title: "Kendi kategorilerin", text: "Adını koy, simgesini ve rengini seç.", pro: true },
      { title: "CSV olarak dışa aktar", text: "Harcamalarını istediğin tabloya taşı.", pro: true },
    ],
  },
  setup: {
    title: "Bir kez kur.\nSonra yalnızca dokun.",
    intro: "Arkaya Dokun, iOS’un kendi özelliği. Cashdot’a üç adımda bağlanır; uygulama da adımları gösterir.",
    steps: [
      { title: "Kestirme oluştur", text: "Kestirmeler’i aç, yeni bir kestirme oluştur ve Cashdot’un “Harcama kaydet” eylemini ekle. Alanları boş bırak." },
      { title: "Arkaya Dokun’u aç", text: "iPhone Ayarları’nda Erişilebilirlik, Dokunma, Arkaya Dokun yolunu izle." },
      { title: "Çift Dokunma’yı seç", text: "Yeni kestirmeni seç. Artık iki dokunuş soruları başlatır." },
    ],
    also: "Başka bir yol mu istersin? Siri’ye “Cashdot ile harcama kaydet” de ya da kestirmeyi Eylem düğmesine ata.",
  },
  pricing: {
    title: "Harcama kaydetmek hep ücretsiz",
    sub: "Pro, önünü görmek isteyenler için. Aylık öde ya da bir kez.",
    plans: [
      { name: "Ücretsiz", price: "₺0", period: "", features: ["Sınırsız harcama", "Arkaya Dokun ve Siri", "Nokta takvimi", "Kategori dağılımı"] },
      { name: "Pro aylık", price: "₺99", period: "ayda", features: ["Ücretsizdeki her şey", "Aylık bütçe", "Altı aylık eğilim ve ödeme dağılımı", "Kendi kategorilerin", "CSV olarak dışa aktarma"] },
      { name: "Pro ömür boyu", price: "₺999", period: "bir kez", tag: "Abonelik yok", features: ["Pro aylıktaki her şey", "Tek ödeme, yenilenmez"] },
    ],
    note: "Türkiye fiyatları. App Store, bulunduğun ülkenin fiyatını gösterir. Ödemeleri Apple alır.",
  },
  faq: {
    title: "Sorular",
    contact: "Bize yaz",
    items: [
      { q: "Cashdot bankama bağlanıyor mu?", a: "Hayır. Her harcamayı sen girersin, bu yüzden paylaşman gereken bir banka şifresi yok. Telefonun arkasına iki dokunuş işi hızlı tutar." },
      { q: "Üye olmam gerekiyor mu?", a: "Hayır. Cashdot adını, e-postanı ya da telefon numaranı istemez. Aç ve başla." },
      { q: "Hangi iPhone’larda çalışıyor?", a: "iOS 18 ya da sonrası yüklü bütün iPhone’larda." },
      { q: "Arkaya Dokun bana uymazsa?", a: "Uygulamadaki artı düğmesini kullan, Siri’ye söyle ya da aynı kestirmeyi Eylem düğmesine ata. Hepsi aynı yere kaydeder." },
      { q: "Kılıf varken çalışır mı?", a: "Çoğu kılıfla çalışır. Çok kalın bir kılıf dokunuşların algılanmasını zorlaştırabilir." },
      { q: "Aylık planı iptal edebilir miyim?", a: "Evet, App Store ayarlarından istediğin zaman. Ömür boyu seçeneği tek ödemedir ve yenilenmez." },
    ],
  },
  end: { title: "Bu ay sonu\nşaşırma.", rights: "Tüm hakları saklıdır.", privacy: "Gizlilik", contact: "İletişim", footer: "Alt menü" },
};
