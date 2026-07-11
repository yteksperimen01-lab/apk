# NEO — UGC Maker AI Influencer

Aplikasi web untuk membuat konten UGC (User Generated Content) dengan AI influencer — tanpa syuting, tanpa kru.

![Desain: yellow editorial / chrome futurism](https://img.shields.io/badge/design-yellow%20editorial-f2c400)

## Fitur

1. **Pilih AI Influencer** — 4 persona dengan niche, gaya bicara, dan avatar chrome-goggles yang berbeda (Kira · Raden · Sela · Nara).
2. **Brief Produk** — nama produk, kategori, keunggulan utama, platform (TikTok / Reels / Shorts), dan tone konten (santai / dramatis / edukatif / lucu).
3. **Generate Konten** — menghasilkan:
   - **Script video** 5 scene lengkap dengan timing & arahan pengambilan gambar
   - **Caption** siap posting
   - **Hashtag** yang disesuaikan kategori produk
   - **Preview mockup ponsel** ala TikTok/Reels
4. **Generate ulang** sampai hasilnya pas, lalu **salin** dengan satu klik.

## Menjalankan

Tidak perlu build step — buka langsung:

```bash
# opsi 1: buka file
open index.html

# opsi 2: serve lokal
python3 -m http.server 8080
# lalu buka http://localhost:8080
```

## Struktur

```
index.html      — markup halaman (hero, studio 3 langkah, hasil)
css/style.css   — desain yellow editorial + chrome futurism
js/app.js       — avatar SVG generatif, persona, engine template konten
```

## Teknologi

Vanilla HTML/CSS/JS murni — tanpa dependensi, tanpa framework, offline-friendly.
