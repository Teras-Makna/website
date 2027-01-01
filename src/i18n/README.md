# Panduan Konten & Bahasa Daerah (i18n JSON)

Seluruh teks antarmuka dan konten utama **Teras Makna** dipisahkan ke berkas JSON di `src/i18n/locales/` agar mudah diedit atau disempurnakan bersama penutur asli **tanpa menyentuh kode komponen `.tsx`**.

Semua bahasa menggunakan **huruf Latin**.

## Daftar Berkas Bahasa

| Kode | Bahasa | Wilayah | Status |
| :--- | :--- | :--- | :--- |
| `id` | Bahasa Indonesia | Nasional | Utama (lengkap) |
| `jv` | Basa Jawa | Jawa | Draf (fallback ke `id`) |
| `su` | Basa Sunda | Jawa Barat | Draf (fallback ke `id`) |
| `ban` | Basa Bali | Bali | Draf (fallback ke `id`) |
| `min` | Baso Minangkabau | Sumatra | Draf (fallback ke `id`) |
| `bjn` | Basa Banjar | Kalimantan | Draf (fallback ke `id`) |
| `nij` | Basa Dayak Ngaju | Kalimantan | Draf (fallback ke `id`) |
| `bug` | Basa Ugi' (Bugis) | Sulawesi | Draf (fallback ke `id`) |
| `mak` | Basa Mangkasara' (Makassar) | Sulawesi | Draf (fallback ke `id`) |
| `abs` | Melayu Ambon | Maluku | Draf (fallback ke `id`) |

## Cara Mengubah atau Menambah Terjemahan

1. Buka berkas bahasa di `src/i18n/locales/<kode>.json`.
2. Ubah nilai teks yang diinginkan (jangan ubah nama *key* JSON).
3. Kunci yang belum diisi akan otomatis jatuh kembali (*fallback*) ke `id.json`.
4. Untuk menambah bahasa daerah baru (mis. Dayak Iban, Ternate, Toraja, Mandar, Gorontalo):
   - Salin `jv.json` menjadi `<kode-baru>.json` di `src/i18n/locales/`.
   - Tambahkan entri baru ke `SUPPORTED_LOCALES` di `src/i18n/types.ts`.
   - Daftarkan import JSON tersebut di `RAW_DICTIONARIES` di `src/i18n/LocaleProvider.tsx`.
5. Setelah semua bagian selesai ditinjau penutur asli, ubah `"status": "draft"` menjadi `"status": "complete"` pada `_meta` JSON dan di `types.ts`.
