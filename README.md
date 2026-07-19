# PT. Zada Global Asia — Company Profile Website

Website induk (parent website) untuk PT. Zada Global Asia, mengarahkan
pengunjung ke tiga website divisi: **Foto Studio**, **Photo Booth**, dan
**Yearbook**. Dibangun dengan HTML, CSS, dan JavaScript murni (tanpa
framework), dark theme, glassmorphism, dan gradient accent biru.

## Struktur Folder

```
/
├── index.html
├── assets/
│   ├── css/
│   │   ├── variables.css     # design tokens (warna, tipografi, spacing, shadow)
│   │   ├── base.css          # reset, tipografi dasar, cursor, scrollbar, focus state
│   │   ├── layout.css        # navbar, hero, grid tiap section, footer
│   │   ├── components.css    # tombol, glass card, service card, stat card, loader, dll
│   │   ├── animations.css    # scroll-reveal, blob, gradient animation
│   │   └── responsive.css    # breakpoint tablet & mobile
│   ├── js/
│   │   ├── config.js         # <-- EDIT DI SINI untuk mengganti link tiap divisi
│   │   └── main.js           # cursor, scroll progress, reveal, counter, back-to-top
│   ├── img/                  # (kosong — semua grafis memakai inline SVG agar ringan)
│   ├── icons/                # (kosong — ikon memakai inline SVG di index.html)
│   └── fonts/                # (kosong — font memakai Google Fonts CDN: Poppins & Inter)
├── components/
│   ├── navbar.js             # sticky navbar, mobile menu, active-link tracking
│   ├── footer.js             # tahun otomatis, sinkronisasi kontak dari config.js
│   └── loader.js             # loading screen aperture
└── README.md
```

## Mengubah Link Divisi

Buka **`assets/js/config.js`** dan ubah URL berikut:

```js
window.ZADA_CONFIG = {
  services: {
    studio: "https://studio.zada.id",
    photobooth: "https://photobooth.zada.id",
    yearbook: "https://yearbook.zada.id",
  },
  contact: {
    email: "hello@zada.id",
    whatsapp: "https://wa.me/6281234567890",
  },
};
```

Semua tombol "Kunjungi Website" dan link footer akan otomatis mengikuti
nilai di file ini — tidak perlu menyentuh `index.html`.

## Menjalankan Secara Lokal

Karena tidak ada proses build, cukup buka `index.html` langsung di
browser, atau jalankan static server sederhana, misalnya:

```bash
npx serve .
# atau
python3 -m http.server 8000
```

## Identitas Visual

- **Warna:** dasar navy/slate gelap (`#0f172a`, `#111827`) dengan satu
  keluarga gradient biru (`#1d4ed8 → #3b82f6 → #60a5fa`) — sengaja tidak
  memakai gradient pelangi agar terasa premium dan konsisten.
- **Tipografi:** Poppins untuk heading, Inter untuk body text.
- **Motif khas:** bentuk *aperture* (iris kamera) dipakai konsisten di
  loading screen, grafis hero, dan glow pada service card — merujuk pada
  bisnis inti perusahaan di bidang fotografi & visual.
- **Efek:** glassmorphism, glow border saat hover, animated gradient,
  blob background, scroll-reveal, dan animated counter.

## Aksesibilitas & Performa

- Semantic HTML5 (`header`, `main`, `section`, `footer`, `article`).
- Skip link ke konten utama, fokus keyboard terlihat jelas di semua
  elemen interaktif.
- Menghormati preferensi `prefers-reduced-motion` (animasi non-esensial
  dinonaktifkan otomatis).
- Semua grafis memakai inline SVG — tidak ada request gambar eksternal,
  sehingga loading tetap cepat.
- Custom cursor otomatis dinonaktifkan di perangkat sentuh.
