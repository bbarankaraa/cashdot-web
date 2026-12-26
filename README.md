# Cashdot: tanıtım sitesi

Next.js 15, TypeScript ve Framer Motion. Uygulamanın kendisi yandaki `../cashdot` klasöründe.

```bash
npm install
npm run dev      # http://localhost:3000 (İngilizce), diğer diller /tr, /de, /es, /fr
npm run build    # yayın için derleme
```

- `src/config/site.ts`: site adresi, App Store bağlantısı, iletişim ve gizlilik adresleri. `appStoreUrl` boşken düğmeler "Yakında App Store'da" yazar, boş iletişim ve gizlilik bağlantıları görünmez.
- `src/config/content/`: bütün yazılar ve fiyatlar, dil başına bir dosya. Almanca, İspanyolca ve Fransızca sayfalar İngilizce ekran kayıtlarını kullanır, çünkü uygulama İngilizce ve Türkçe.
- `public/media/en` ve `public/media/tr`: uygulamadan alınmış ekran kayıtları (`.mp4`) ve ilk kareleri (`.jpg`). Yenisini aynı adla koyman yeterli. `add.jpg` ve `calendar.jpg` girişteki canlandırmada "önce" ve "sonra" olarak da kullanılır.
- `src/components/BackTapDemo.tsx`: girişteki arkaya dokunma canlandırması. Bu bir ekran kaydı değil, kodla çizilir.
- `src/components/Language.tsx`: bayraklı dil menüsü ve ziyaretçiye kendi dilinde çıkan "devam edelim mi?" sorusu. Ülke Vercel'in bağlantı bilgisinden gelir; yerelde saat dilimi ve tarayıcı diline bakılır. Seçim tarayıcıda hatırlanır.
