# Panduan Deployment ke Cloudflare Pages — Hikmah Grafika

Proyek ini menggunakan HTML5, CSS3, dan Vanilla JavaScript murni tanpa *build step*, sehingga dapat langsung di-deploy ke **Cloudflare Pages** secara gratis dan cepat melalui CDN global.

---

## Opsi 1: Deploy via GitHub (Direkomendasikan)

Setiap kali Anda memperbarui katalog produk, portofolio, atau teks komponen lalu melakukan `git push`, Cloudflare Pages akan otomatis memperbarui website dan seluruh komponen yang ter-embed di Google Sites.

1. **Upload Proyek ke GitHub**
   - Buat repository baru di GitHub (misal: `hikmah-grafika-components`).
   - Push seluruh isi folder `e:\Website Hikmah` ke branch `main`.
2. **Hubungkan ke Cloudflare Pages**
   - Login ke [Cloudflare Dashboard](https://dash.cloudflare.com/) → pilih **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
   - Pilih repository `hikmah-grafika-components`.
3. **Konfigurasi Build Settings**
   - **Production branch**: `main`
   - **Framework preset**: `None`
   - **Build command**: *(kosongkan)*
   - **Build output directory**: `/` *(root)*
4. **Klik "Save and Deploy"**
   - Setelah selesai, Anda akan mendapatkan URL produksi seperti:
     `https://hikmah-grafika.pages.dev`

---

## Opsi 2: Direct Upload (Tanpa Git)

Cocok jika Anda ingin langsung mengunggah folder proyek dari komputer:

1. Buka **Cloudflare Dashboard** → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Beri nama project (misal: `hikmah-grafika`).
3. Drag & drop seluruh isi folder `e:\Website Hikmah` (pastikan `index.html`, folder `assets/`, dan `components/` ikut terunggah).
4. Klik **Deploy site**.

---

## Daftar URL Komponen Setelah Deploy

Misalkan domain Cloudflare Pages Anda adalah `https://hikmah-grafika.pages.dev`, maka URL masing-masing komponen adalah:

| Komponen | URL untuk Google Sites Embed |
| :--- | :--- |
| **Preview Center** | `https://hikmah-grafika.pages.dev/` |
| **A. Hero Section** | `https://hikmah-grafika.pages.dev/components/hero/` |
| **B. Services Section** | `https://hikmah-grafika.pages.dev/components/services/` |
| **C. Product Catalog** | `https://hikmah-grafika.pages.dev/components/catalog/` |
| **D. Portfolio Gallery** | `https://hikmah-grafika.pages.dev/components/portfolio/` |

---

## Tips Custom Domain (Opsional)

Jika ingin menggunakan subdomain khusus (misal `komponen.hikmahgrafika.com`):
1. Masuk ke project Cloudflare Pages → tab **Custom domains** → **Set up a custom domain**.
2. Masukkan subdomain yang diinginkan dan ikuti instruksi penambahan CNAME di DNS Cloudflare.
3. Pastikan SSL/TLS dalam mode **Full** atau **Full (strict)** agar iframe dapat dimuat oleh Google Sites melalui HTTPS.
