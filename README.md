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

## Dashboard (`dashboard.html`)

Dashboard generatif dengan sidebar navigasi:

- **Text to Image** — prompt + negative prompt, **13 pilihan model AI** (FLUX.1 Pro/Dev, SD 3.5 Large, SDXL Turbo, Midjourney V7, DALL·E 3, Nano Banana, Imagen 4, Ideogram 3.0, Recraft V3, Leonardo Phoenix, Playground v3, Kandinsky 3.1), rasio 1:1 / 3:4 / 16:9 / 9:16, jumlah gambar 1–4, hasil bisa diunduh PNG.
- **Image to Video** — unggah gambar (klik/drag-drop), **12 pilihan model AI** (Kling 2.1 Master, Runway Gen-4, Veo 3, Sora, Luma Dream Machine 2, Pika 2.2, Hailuo 02, Wan 2.2, Seedance 1.0 Pro, LTX-Video 13B, Hunyuan Video, Mochi 1), 5 gerakan kamera (Zoom In/Out, Pan, Ken Burns, Handheld), durasi 3/5/8 detik — menghasilkan **file video .webm asli** (dirender via canvas + MediaRecorder) yang bisa diunduh.
- **Agent** — perintah bahasa biasa untuk generate massal, mis. *"buat 24 gambar sneakers chrome pakai nano banana rasio 9:16"* → agent memahami jumlah (**sampai 48 gambar sekaligus**), nama model, dan rasio, lalu langsung merender semuanya di chat dengan penghitung progres dan tombol **Unduh Semua**.
- **Preview & unduh** — semua hasil gambar bisa diklik untuk preview besar (lightbox) dan diunduh sebagai PNG ke HP/laptop/PC (blob download); video diunduh sebagai .webm.

> **Mode demo:** gambar dirender lokal sebagai art generatif seeded per-model, video dirender asli dari gambar unggahan. Untuk produksi, ganti isi `runT2I()`/`runI2V` di `js/dashboard.js` dengan panggilan API (fal.ai / Replicate / Higgsfield / dsb.).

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
index.html        — landing + studio UGC (hero, 3 langkah, hasil)
dashboard.html    — dashboard text-to-image & image-to-video
css/style.css     — desain yellow editorial + chrome futurism
css/dashboard.css — layout sidebar, model picker, output panel
js/app.js         — avatar SVG generatif, persona, engine template konten
js/dashboard.js   — katalog model, art generator seeded, renderer video webm
```

## Teknologi

Vanilla HTML/CSS/JS murni — tanpa dependensi, tanpa framework, offline-friendly.
