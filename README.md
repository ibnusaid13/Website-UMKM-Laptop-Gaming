# IbnuTech — Katalog Produk Laptop Gaming

Aplikasi web satu halaman (*single-page catalog*) untuk UMKM fiktif **IbnuTech**, toko spesialis laptop gaming. Proyek ini dibuat untuk memenuhi tugas individu mata kuliah **Cloud Computing** dengan memanfaatkan layanan PaaS **Vercel (Hobby)** dan database **Neon PostgreSQL** langsung dari **Vercel Marketplace / Storage**.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS + Font Geist (`geist/font/sans`) + Light/Dark Mode
- **Database:** Neon PostgreSQL (`@neondatabase/serverless` + proteksi `server-only`)
- **Deployment:** Vercel (paket Hobby) terhubung ke GitHub

## Fitur Utama

1. **Katalog Dinamis (`force-dynamic`):** Menampilkan daftar laptop gaming terbaru dari Neon Postgres, lengkap dengan format harga Rupiah (`Intl.NumberFormat('id-ID')`), chip spesifikasi otomatis, filter budget/merek, pencarian instan, dan modal *Quick View*.
2. **CRUD Produk Lengkap (Server Actions):** Tambah, Edit, dan Hapus produk (termasuk foto laptop via Upload File atau Link URL) dengan validasi penuh di sisi server dan pembaruan daftar otomatis via `revalidatePath('/')`.
3. **Inisialisasi Tabel Otomatis & Skema SQL:** Tabel `products` beserta 5 laptop gaming awal otomatis dibuat saat database Neon pertama kali terhubung (skrip SQL juga tersedia di `db/schema.sql`).
4. **Health Check Endpoint (`/health`):** Memeriksa koneksi nyata ke tabel `products` di Neon Postgres dan mengembalikan JSON HTTP `200` (`connected`) atau `503` (`disconnected`) tanpa membocorkan kredensial atau URL database.

---

## Daftar Environment Variable

Aplikasi membaca kredensial database **hanya dari sisi server** (`lib/db.ts` dengan `"server-only"`):

| Nama Variabel | Sumber | Keterangan |
| :--- | :--- | :--- |
| `DATABASE_URL` | Otomatis dari **Vercel Marketplace (Neon)** | Connection string PostgreSQL Neon (`postgresql://...`). |

*(Aplikasi juga mendukung `POSTGRES_URL` sebagai fallback bila diperlukan).*

---

## Cara Membuat Database Neon dari Dashboard Vercel (Tanpa Daftar di Aplikasi Neon Terpisah)

1. Buka [Vercel Dashboard](https://vercel.com/dashboard) lalu pilih proyek **IbnuTech** Anda.
2. Klik tab **Storage** di bagian atas halaman proyek.
3. Klik **Create Database** -> di daftar **Marketplace Database Providers**, pilih **Neon** (**Serverless Postgres**), lalu klik **Continue**.
4. Pilih paket **Free** (gratis, tidak perlu kartu kredit), pilih region terdekat (misalnya **Singapore / `sin1`**), beri nama database (misalnya `ibnutech-db`), lalu klik **Create**.
5. Pastikan database tersebut terhubung (**Connect Project**) ke proyek **IbnuTech** untuk environment **Production**, **Preview**, dan **Development**.
6. Vercel akan otomatis mengisi `DATABASE_URL` di menu **Settings -> Environment Variables**.
7. Lakukan **Redeploy** (atau *push* commit baru ke GitHub `main`). Saat halaman pertama kali dibuka, tabel `products` beserta 5 data awal laptop gaming otomatis terbuat di Neon Postgres!

---

## Cara Melihat Isi Database Neon di Dashboard Vercel

1. Di Vercel Dashboard proyek Anda, buka tab **Storage** -> klik database **Neon** Anda.
2. Klik **Open in Neon** (atau menu **Data / Tables**), lalu pilih tabel **`products`** untuk melihat seluruh produk yang tersimpan.

---

## Cara Menjalankan secara Lokal

1. Instal dependensi:
   ```bash
   npm install
   ```
2. Salin `.env.example` menjadi `.env.local` lalu isi `DATABASE_URL` (Anda bisa menyalin nilai `DATABASE_URL` dari Vercel Dashboard -> **Settings -> Environment Variables** atau menjalankan `npx vercel env pull .env.local`):
   ```powershell
   Copy-Item .env.example .env.local
   ```
3. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
4. Buka `http://localhost:3000` dan cek `http://localhost:3000/health`.
