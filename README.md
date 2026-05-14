# Portfolio Modern Mahasiswa (Tanpa Database)

Website portfolio modern untuk mahasiswa yang dirancang untuk personal branding, menampilkan skill, project, dan sertifikat, dengan halaman admin dashboard. 

**Versi ini sepenuhnya tidak memerlukan koneksi ke database apa pun.** Semua data disimpan *in-memory* dan dapat diedit secara manual.

## Teknologi yang Digunakan
- **Next.js 15 (App Router)**
- **Tailwind CSS + Framer Motion**
- **NextAuth.js** (Authentication Admin sederhana)
- **TypeScript**

## Cara Menjalankan Project

1. **Jalankan Development Server**
   ```bash
   npm run dev
   ```

2. **Akses Website**
   - Halaman Utama: `http://localhost:3000`
   - Admin Login: `http://localhost:3000/admin/login`

## Data Login Admin Default
*Email*: `admin@example.com`
*Password*: `admin123`

## Mengubah Data Bawaan
Karena versi ini tidak menggunakan database, seluruh data awal (Projects, Skills, dll) berada di file `lib/data.ts`.
Anda bisa langsung mengedit file tersebut untuk mengubah data secara permanen. Pengubahan melalui dashboard Admin tetap bisa dilakukan, namun akan keriset ke awal jika server di-restart (karena ini versi *in-memory array*).
