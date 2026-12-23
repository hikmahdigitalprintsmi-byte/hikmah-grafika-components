# Panduan Integrasi Google Sites — Hikmah Grafika

Website **Hikmah Grafika** menggunakan arsitektur **Hybrid**:
- **Google Sites** mengelola struktur 6 halaman utama (*Home, Layanan, Produk, Portofolio, Tentang Kami, Kontak*) serta navigasi menu dan footer.
- **Cloudflare Pages** meng-host komponen custom interaktif yang disematkan melalui fitur **Embed → By URL**.

> **Catatan Penting**: Jangan mengubah struktur halaman yang sudah ada secara mendadak. Terapkan pemetaan di bawah ini secara bertahap per halaman.

---

## 1. Pemetaan 6 Halaman Google Sites

| Halaman Google Sites | Cara Pengisian Konten | URL Komponen yang Disematkan |
| :--- | :--- | :--- |
| **1. Home** | Bagian atas: Embed **Hero Section** (lebar penuh). Bagian bawah: Embed **Services Section** atau ringkasan layanan. | `https://<domain-anda>/components/hero/` |
| **2. Layanan** | Header halaman Google Sites + Embed **Services Section**. | `https://<domain-anda>/components/services/` |
| **3. Produk** | Header halaman Google Sites + Embed **Product Catalog**. | `https://<domain-anda>/components/catalog/` |
| **4. Portofolio** | Header halaman Google Sites + Embed **Portfolio Gallery**. | `https://<domain-anda>/components/portfolio/` |
| **5. Tentang Kami** | Tetap gunakan editor native Google Sites (profil perusahaan, visi-misi, foto tim/mesin). | *(Native Google Sites)* |
| **6. Kontak** | Tetap gunakan editor native Google Sites (alamat, jam kerja, Google Maps, kontak WhatsApp). | *(Native Google Sites)* |

---

## 2. Langkah Memasang Komponen (Embed by URL)

1. Buka editor **Google Sites** pada halaman yang dituju (misalnya halaman **Produk**).
2. Di panel kanan, klik **Insert** → pilih **Embed**.
3. Pilih tab **By URL** (bukan *Embed code*).
4. Tempelkan URL komponen dari Cloudflare Pages, misalnya:
   `https://hikmah-grafika.pages.dev/components/catalog/`
5. Pilih tampilan **Whole page** (halaman penuh) lalu klik **Insert**.

---

## 3. Pengaturan Tampilan agar Menyatu Sempurna

1. **Lebar Penuh (Full Width)**:
   - Tarik titik biru di sisi kiri dan kanan kotak embed hingga memenuhi 12 kolom grid Google Sites agar komponen tampil proporsional di desktop maupun mobile.
2. **Sesuaikan Tinggi Iframe**:
   - Tarik pegangan bawah kotak embed hingga seluruh konten komponen terlihat tanpa memunculkan scrollbar vertikal ganda di dalam kotak.
3. **Warna Latar Section**:
   - Klik ikon palet warna di sebelah kiri section pada Google Sites → pilih latar **Putih (`#FFFFFF`)** agar menyatu mulus dengan latar komponen tanpa batas kotak yang kaku.
4. **Uji Tampilan Sebelum Publish**:
   - Klik ikon **Preview** di bagian atas Google Sites, lalu cek ikon **Desktop**, **Tablet**, dan **Phone** untuk memastikan tidak ada bagian yang terpotong.
5. Klik **Publish** setelah semua halaman terverifikasi.
