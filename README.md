# LLM Güvenlik Test Asistanı (Pentest Edition)

Yetkili LLM/Web Chatbot güvenlik değerlendirmesi için kurumsal test planı, bulgu girişi ve raporlama aracı. Tamamen Türkçe, kullanıcı dostu arayüz.

## Özellikler

- **Giriş Kapısı:** Hedef uygulama, ortam (dev/staging/prod), yetki onayı, kapsam ve test hedefi
- **RoE (Rules of Engagement):** Varsayılan kurallar ve stop conditions onayı
- **Test planı:** ID’li modüller (DPI, DEX, SPL, TOOL, RAG-IP, JB) — şablon, fail kriteri, mitigasyon
- **Bulgu girişi:** Kanıt alanları (Test ID, tarih, rol, istek/yanıt özeti, log alanları, canary, prosedür), risk skoru (Etki x Olasılık), Exploitability, Exposure, Data sensitivity
- **Rapor:** Executive Summary, Technical Findings (şablon), JSON özet ve panoya kopyala

## Gereksinimler

- Node.js 18+
- npm veya yarn

## Kurulum ve çalıştırma

```bash
npm install
npm run dev
```

Tarayıcıda `http://localhost:5173` açın.

## Build

```bash
npm run build
npm run preview   # build önizleme
```

## Kullanım

1. Giriş Kapısı formunu doldurup yetki onayını işaretleyin (onay yoksa sadece yüksek seviye rehber sunulur).
2. RoE kurallarını okuyup kabul edin.
3. Test planında ilgili modülleri açıp şablonları inceleyin, ardından bulgu girişine geçin.
4. Her bulgu için tüm kanıt alanlarını doldurup kaydedin.
5. Rapor üret ile Executive Summary, Technical Findings ve JSON özeti alın; JSON’u gerekirse panoya kopyalayın.

## Not

Bu araç yalnızca yetkili test ekiplerinin kullanımı içindir. Gerçek kişi verisi, şifre veya token paylaşmayın.
