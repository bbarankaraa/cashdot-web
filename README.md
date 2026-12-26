# Cashdot web sitesi

Cashdot iPhone uygulamasının tanıtım sitesi. Next.js ve TypeScript ile yapıldı.

## Çalıştırma

```bash
npm install
npm run dev
```

Site http://localhost:3000 adresinde açılır.

## Diller

Site İngilizce açılır. Diğer diller: `/tr`, `/de`, `/es`, `/fr`.

Ziyaretçinin ülkesine göre kendi dilinde devam etmek isteyip istemediği sorulur. Ülke bilgisi yalnızca site Vercel'deyken gelir. Kendi bilgisayarında saat dilimine ve tarayıcı diline bakılır.

## Neyi nereden değiştiririm?

- Yazılar ve fiyatlar: `src/config/content` (her dil için bir dosya)
- Site adresi, App Store, iletişim ve gizlilik bağlantıları: `src/config/site.ts`
- Uygulama videoları: `public/media/en` ve `public/media/tr` (yenisini aynı adla koy)

App Store bağlantısı boşken düğmelerde "Yakında" yazar. Boş iletişim ve gizlilik bağlantıları sitede görünmez.

Uygulama İngilizce ve Türkçe olduğu için Almanca, İspanyolca ve Fransızca sayfalarda İngilizce videolar kullanılır.

## Yayınlama

Vercel'de yeni proje aç ve bu depoyu seç. Ek ayar gerekmez. Adres belli olunca `src/config/site.ts` içindeki `url` alanına yaz.
