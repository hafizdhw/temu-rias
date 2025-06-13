# Langkah 1: Registrasi Akun MUA (Step 1/2)

## 1. Header & Pengantar

**Tujuan:**  
Memperkenalkan proses pendaftaran sebagai Makeup Artist (MUA) di TemuRias dan menjelaskan manfaat utama.

**Komponen:**  
- Shadcn Card  
- Judul besar: “Daftar Sebagai Makeup Artist”  
- Paragraf pengantar:  
  - Tampil di pencarian TemuRias  
  - Dapatkan klien baru dengan mudah  
  - Gratis, tanpa biaya pendaftaran  
- Ilustrasi atau ikon relevan (opsional)

---

## 2. Formulir Registrasi Akun

**Tujuan:**  
Membuat akun user dengan role "mua" sesuai tabel `users` di database.

**Komponen:**  
- Shadcn Card  
- Input:  
  - Nama Lengkap (Input, wajib)  
  - Email (Input, wajib, validasi email unik & format)  
  - Password (Input, wajib, min 8 karakter)  
  - Konfirmasi Password (Input, wajib, harus sama dengan password)  
- Validasi:  
  - Semua field wajib diisi  
  - Email harus valid dan belum terdaftar  
  - Password minimal 8 karakter  
  - Konfirmasi password harus sama  
- Checkbox persetujuan:  
  - “Saya setuju dengan syarat & ketentuan TemuRias” (wajib dicentang)

---

## 3. Submit & Feedback

**Tujuan:**  
Mengirim data ke backend (tabel `users`), menampilkan loading, error, atau sukses.

**Komponen:**  
- Shadcn Button “Lanjutkan”  
- Loading spinner saat submit  
- Alert sukses (“Akun berhasil dibuat! Silakan lanjutkan mengisi profil MUA Anda.”)  
- Alert error jika gagal (misal: email sudah terdaftar, koneksi gagal, dll)

---

## 4. Alur Data & Validasi

- Data dikumpulkan dalam satu form state.
- Validasi di sisi klien sebelum submit.
- Submit ke Supabase via API endpoint (insert ke tabel `users` dengan role "mua").
- Handle error dan tampilkan pesan dalam Bahasa Indonesia.
- Setelah sukses, redirect ke step berikutnya (pengisian profil MUA).

---

## 5. Catatan

- Semua label, placeholder, dan pesan error/sukses WAJIB dalam Bahasa Indonesia yang jelas.
- Gunakan komponen Shadcn UI sesuai dokumentasi resmi.
- Pastikan aksesibilitas (a11y) dan mobile-first.
- Data yang dikirim ke Supabase harus sesuai schema tabel `users`:
  - `id` (otomatis)
  - `name`
  - `email`
  - `password`
  - `role` = "mua"
  - `created_at` (otomatis)

---

// End of detail
