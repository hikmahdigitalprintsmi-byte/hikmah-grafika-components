# Website Hikmah Grafika (Hybrid Google Sites + Cloudflare Pages)

Source code komponen modular untuk company profile **Hikmah Grafika** (Percetakan, Digital Printing & Advertising).

---

## Fitur & Komponen

- **A. Hero Section** (`/components/hero/`): Headline utama, deskripsi singkat, CTA konsultasi WhatsApp, dan visual studio percetakan `.webp`.
- **B. Services Section** (`/components/services/`): 7 layanan utama (*Banner & Spanduk, Stiker & Label, Kartu Nama, Brosur & Flyer, Undangan, Digital Printing, Advertising*).
- **C. Product Catalog** (`/components/catalog/`): Katalog produk dengan filter kategori interaktif, gambar WebP *lazy-loaded*, spesifikasi ringkas, dan CTA WhatsApp per produk.
- **D. Portfolio Gallery** (`/components/portfolio/`): Galeri hasil karya responsif dengan filter kategori dan *lightbox modal* ringan.
- **Preview Center** (`/index.html`) & **Iframe Embed Tester** (`/preview/embed-tester.html`): Alat bantu untuk melihat komponen dan menguji tampilan Desktop, Tablet, serta Mobile sebelum di-embed.

---

## Design System

- **Primary Orange (Aksen)**: `#F47721`
- **Dark**: `#202020`
- **White**: `#FFFFFF`
- **Light Gray**: `#F5F5F5`
- **CSS Namespace**: `.hg-*` dan `--hg-*` untuk mencegah konflik gaya saat di-embed.

---

## Struktur Direktori

```text
├── index.html                  # Component Preview Center
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Design tokens warna, tipografi, spacing
│   │   ├── base.css            # Scoped reset, container, tombol CTA
│   │   └── animations.css      # Animasi reveal halus
│   ├── js/
│   │   ├── main.js             # Konfigurasi WhatsApp & IntersectionObserver
│   │   ├── catalog.js          # Filter & render Product Catalog
│   │   └── portfolio.js        # Filter & lightbox Portfolio Gallery
│   ├── data/
│   │   ├── products.js         # Data katalog produk
│   │   └── portfolio.js        # Data galeri portofolio
│   └── images/                 # Aset gambar teroptimasi (.webp)
├── components/
│   ├── hero/                   # Standalone Hero Section
│   ├── services/               # Standalone Services Section
│   ├── catalog/                # Standalone Product Catalog
│   └── portfolio/              # Standalone Portfolio Gallery
├── preview/
│   └── embed-tester.html       # Simulator iframe Desktop/Tablet/Mobile
└── docs/
    ├── CLOUDFLARE_DEPLOY.md    # Panduan deployment Cloudflare Pages
    └── GOOGLE_SITES_GUIDE.md   # Panduan integrasi Google Sites
```

---

## Menjalankan Preview Lokal

Anda dapat membuka `index.html` langsung di browser atau menjalankan server statis lokal:

```bash
python -m http.server 8123 --bind 127.0.0.1
```

Lalu buka `http://127.0.0.1:8123/` di browser.

---

## Cara Mengelola Konten

1. **Mengubah Nomor WhatsApp**:
   Edit `whatsappNumber` pada [assets/js/main.js](assets/js/main.js) (saat ini terpasang: `6281285962802`).
2. **Menambah / Mengubah Produk**:
   Edit array `window.HG_PRODUCTS` pada [assets/data/products.js](assets/data/products.js).
3. **Menambah / Mengubah Portofolio**:
   Edit array `window.HG_PORTFOLIO` pada [assets/data/portfolio.js](assets/data/portfolio.js).

---

## Panduan Deployment & Integrasi

- Deployment ke Cloudflare Pages: [docs/CLOUDFLARE_DEPLOY.md](docs/CLOUDFLARE_DEPLOY.md)
- Integrasi Embed URL ke Google Sites: [docs/GOOGLE_SITES_GUIDE.md](docs/GOOGLE_SITES_GUIDE.md)
