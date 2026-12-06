# IbnuTech — Katalog Produk Laptop Gaming

Aplikasi web satu halaman (*single-page catalog*) untuk **IbnuTech**, toko UMKM fiktif penjual laptop gaming. Proyek ini dibuat untuk memenuhi tugas mata kuliah **Cloud Computing** dengan fokus pada arsitektur *cloud-native* sederhana, keamanan kredensial sisi server, serta kemudahan *continuous deployment* di **Vercel (Hobby)** dan **Supabase (Postgres)**.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS + Font Geist (`geist/font/sans` / `next/font/local`)
- **Database:** Supabase PostgreSQL (`@supabase/supabase-js` + proteksi `server-only`)
- **Deployment:** Vercel (paket Hobby)

## Fitur Utama

1. **Katalog Dinamis (`force-dynamic`):** Menampilkan daftar laptop gaming terbaru dari database Supabase beserta format harga Rupiah (`Intl.NumberFormat('id-ID')`), jumlah produk, dan tampilan kosong (*empty state*) yang rapi.
2. **Tambah Produk (Server Action):** Formulir input produk baru dengan validasi penuh di sisi server dan pembaruan daftar otomatis via `revalidatePath('/')`.
3. **Keamanan Kredensial:** Koneksi database hanya berjalan di sisi server menggunakan `SUPABASE_SERVICE_ROLE_KEY` di dalam modul berproteksi `server-only`, dengan Row Level Security (RLS) aktif pada tabel `products`.
4. **Health Check Endpoint (`/health`):** Memeriksa koneksi nyata ke tabel `products` di database dan mengembalikan status JSON HTTP `200` (`connected`) atau `503` (`disconnected`) tanpa membocorkan detail kredensial/URL.

---

## Struktur Proyek

```text
ibnutech/
├── app/
│   ├── actions.ts          # Server Action validasi & simpan produk baru
│   ├── globals.css         # Konfigurasi dasar Tailwind CSS
│   ├── health/
│   │   └── route.ts        # Endpoint GET /health untuk cek koneksi DB
│   ├── layout.tsx          # Root layout & konfigurasi font Geist
│   └── page.tsx            # Halaman utama katalog (force-dynamic)
├── components/
│   ├── Footer.tsx          # Footer identitas mahasiswa & informasi tugas
│   ├── ProductForm.tsx     # Komponen formulir tambah produk (Client Component)
│   └── ProductList.tsx     # Komponen daftar produk (Server Component)
├── lib/
│   ├── constants.ts        # Konstanta NAMA MAHASISWA & NIM (mudah diganti)
│   ├── format.ts           # Helper format mata uang Rupiah (id-ID)
│   └── supabase.ts         # Helper koneksi Supabase khusus server (server-only)
├── supabase/
│   └── schema.sql          # DDL tabel products, aktivasi RLS, & 5 data awal
├── .env.example            # Contoh nama environment variable tanpa kredensial asli
└── README.md               # Dokumentasi proyek & panduan deploy
```

> **Catatan Identitas Mahasiswa:** Buka file `lib/constants.ts` lalu ubah nilai `STUDENT_NAME` dan `STUDENT_NIM` sesuai nama dan NIM Anda sebelum melakukan *commit* ke GitHub.

---

## Daftar Environment Variable

Aplikasi membutuhkan dua *environment variable* berikut (sesuai penamaan standar integrasi **Supabase di Vercel Marketplace**):

| Nama Variabel | Sisi Akses | Keterangan |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_SUPABASE_URL` | Server (`lib/supabase.ts`) | URL proyek Supabase Anda (contoh: `https://xxxx.supabase.co`). |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-only** (Rahasia) | *Service Role Secret Key* Supabase untuk akses tabel dengan RLS dari sisi server. Jangan pernah diekspos ke klien. |

---

## Cara Menjalankan `schema.sql` di Supabase

1. Masuk ke [Supabase Dashboard](https://supabase.com/dashboard) dan buat proyek baru (atau gunakan proyek yang dibuat otomatis dari Vercel Marketplace/Storage).
2. Buka menu **SQL Editor** di bilah kiri, lalu klik **New query**.
3. Salin seluruh isi file `supabase/schema.sql`, tempel ke editor, lalu klik **Run**.
4. Pastikan tabel `products` beserta 5 laptop gaming awal berhasil dibuat di menu **Table Editor** dan status **RLS Enabled** aktif.

---

## Cara Menjalankan secara Lokal

1. Masuk ke direktori proyek dan instal dependensi:
   ```bash
   npm install
   ```
2. Salin `.env.example` menjadi `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   *(Di Windows PowerShell: `Copy-Item .env.example .env.local`)*
3. Isi nilai `NEXT_PUBLIC_SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` di `.env.local` (lihat di **Supabase Dashboard -> Project Settings -> API**).
4. Jalankan server pengembangan:
   ```bash
   npm run dev
   ```
5. Buka `http://localhost:3000` untuk melihat katalog dan `http://localhost:3000/health` untuk mengecek status koneksi database.

---

## Langkah Deploy ke Vercel (Paket Hobby)

1. **Push ke GitHub:**
   Buat repositori baru di GitHub, lalu unggah kode proyek ini ke branch `main` (file `.env*` lokal otomatis dikecualikan oleh `.gitignore`).
2. **Import Proyek di Vercel:**
   - Masuk ke [Vercel Dashboard](https://vercel.com/dashboard) -> klik **Add New... -> Project**.
   - Pilih repositori GitHub `ibnutech` lalu klik **Import**.
3. **Hubungkan Supabase dari Vercel Marketplace / Storage:**
   - Sebelum atau sesudah deploy awal, buka tab **Storage** (atau **Integrations / Marketplace**) pada proyek Vercel Anda, pilih **Supabase**, lalu hubungkan ke proyek Vercel ini.
   - Integrasi Supabase di Vercel Marketplace akan otomatis menambahkan variabel `NEXT_PUBLIC_SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` ke pengaturan **Environment Variables** proyek Vercel Anda (untuk lingkungan *Production*, *Preview*, dan *Development*).
   - *(Alternatif manual)*: Anda juga dapat mengisi `NEXT_PUBLIC_SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` secara manual di **Project Settings -> Environment Variables**.
4. **Jalankan Skema Database:**
   Buka dashboard Supabase yang terhubung, jalankan isi `supabase/schema.sql` pada **SQL Editor** (cukup sekali saja).
5. **Alur Git & Continuous Deployment:**
   - Setiap *push* atau *merge* ke branch **`main`** akan memicu **Production Deployment** secara otomatis di domain utama `*.vercel.app`.
   - Setiap *push* ke **branch lain** (misalnya `feat/update-katalog`) atau pembuatan *Pull Request* akan otomatis membuat **Preview Deployment** dengan URL unik tersendiri untuk pengujian sebelum digabung ke `main`.
   - Data produk tersimpan permanen di Supabase PostgreSQL sehingga **tetap ada meskipun aplikasi di-deploy ulang**.
6. **Verifikasi Hasil Deploy:**
   - Buka `https://nama-proyek-anda.vercel.app` dan coba tambahkan 1 produk baru.
   - Buka `https://nama-proyek-anda.vercel.app/health` dan pastikan mengembalikan HTTP `200` dengan `"status": "ok"` dan `"database": "connected"`.
