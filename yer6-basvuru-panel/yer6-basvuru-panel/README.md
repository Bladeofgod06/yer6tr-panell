# YER6 Başvuru Paneli

## Özellikler
- Oyuncu başvuru formu
- Discord OAuth ile yetkili girişi
- Discord rol ID veya manuel Discord ID ile panel yetkisi
- Onay / red sistemi
- Karar verilen başvuru tekrar değiştirilemez
- Red/onay sonrası tekrar pending olmaz
- TXAdmin bağlantısı için hazır altyapı
- Vercel deploy uyumlu

## Kurulum
```bash
npm install
npm run dev
```

## Vercel ENV
`.env.example` içindeki değerleri Vercel > Settings > Environment Variables bölümüne gir.

Kalıcı başvuru kaydı için Vercel KV/Upstash Redis kullan. KV değerleri boş kalırsa sistem sadece geçici hafıza kullanır.

## Discord ayarı
Discord Developer Portal'dan OAuth2 Redirect URL olarak şunu ekle:

`https://SENIN-SITEN.vercel.app/api/auth/discord/callback`

Yetkili rol ID'lerini `DISCORD_STAFF_ROLE_IDS` içine virgülle yaz.

## TXAdmin
TXAdmin doğrudan her kurulumda aynı API yapısını vermediği için güvenli şekilde configurable bırakıldı.
Kendi sunucunda whitelist veya admin işlem endpointini `TXADMIN_APPROVE_PATH` olarak gir.
Onay verilen başvuruda sistem bu endpointi tetikler.
