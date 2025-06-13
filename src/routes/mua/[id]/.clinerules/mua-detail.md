# Rencana Desain Halaman Detail MUA

## 1. Header Profil MUA

**Tujuan:**  
Menampilkan informasi utama MUA secara ringkas dan menarik.

**Komponen:**  
- Shadcn Card  
- Foto profil MUA (Avatar)  
- Nama lengkap  
- Kota/domisili  
- Rating rata-rata  
- Badge “Terverifikasi” (jika premium/verified)  
- Tombol “Hubungi” atau “Booking Sekarang”

---

## 2. Deskripsi & Bio

**Tujuan:**  
Memberikan gambaran singkat tentang MUA, pengalaman, dan keahlian.

**Komponen:**  
- Shadcn Card  
- Judul: “Tentang Saya”  
- Paragraf bio/deskripsi singkat  
- Daftar layanan utama (misal: Bridal, Event, Photoshoot)

---

## 3. Portofolio

**Tujuan:**  
Menampilkan hasil karya terbaik MUA untuk meyakinkan calon klien.

**Komponen:**  
- Shadcn Card  
- Judul: “Portofolio”  
- Grid foto portofolio (gallery, bisa klik untuk perbesar)  
- Keterangan singkat pada tiap foto (opsional)

---

## 4. Daftar Layanan & Harga

**Tujuan:**  
Memudahkan pengguna melihat layanan yang ditawarkan beserta harga.

**Komponen:**  
- Shadcn Card  
- Judul: “Layanan & Harga”  
- Tabel atau daftar layanan (nama layanan, deskripsi singkat, harga)  
- Badge “Promo” jika ada diskon/penawaran khusus

---

## 5. Ulasan & Testimoni

**Tujuan:**  
Menampilkan review dari klien sebelumnya untuk membangun kepercayaan.

**Komponen:**  
- Shadcn Card  
- Judul: “Ulasan Klien”  
- List ulasan (nama klien, rating bintang, komentar)  
- Tombol “Lihat Semua Ulasan” jika ulasan banyak

---

## 6. Call to Action (CTA)

**Tujuan:**  
Mendorong pengguna untuk menghubungi atau melakukan booking.

**Komponen:**  
- Shadcn Alert atau Card  
- Pesan ajakan (“Tertarik dengan layanan ini? Hubungi MUA sekarang!”)  
- Tombol “Chat via WhatsApp” atau “Booking Sekarang”

---

## 7. Info Tambahan

**Tujuan:**  
Memberikan informasi pelengkap jika ada.

**Komponen:**  
- Shadcn Card  
- Lokasi (Google Maps embed atau link)  
- Media sosial (Instagram, TikTok, dsb)  
- Info ketersediaan/jadwal (opsional)

---

## Layout Responsif

**Mobile:**  
- Stack vertikal, foto dan info utama di atas  
- Portofolio dan layanan di bawah  
- CTA selalu mudah diakses

**Desktop:**  
- Grid 2 kolom:  
  - Kiri: Profil, bio, portofolio  
  - Kanan: Layanan, harga, ulasan, CTA  
- Portofolio bisa tampil grid lebih lebar

---

## Saran Komponen Shadcn UI

- **Profil & Bio:** `Card`, `Avatar`, `Badge`, `Button`
- **Portofolio:** `Card`, `Image`, `Dialog` (untuk preview foto)
- **Layanan & Harga:** `Card`, `Table`, `Badge`
- **Ulasan:** `Card`, `Rating`, `List`
- **CTA:** `Alert`, `Button`
- **Info Tambahan:** `Card`, `Link`, `Map`

---

## Catatan

- Semua teks, label, dan instruksi harus dalam Bahasa Indonesia yang jelas dan mudah dipahami.
- Gunakan Tailwind CSS v4.x untuk styling dan pastikan aksesibilitas (a11y) terjaga.
- Selalu gunakan komponen Shadcn UI sesuai dokumentasi resmi.
- Data diambil dari Supabase, handle error dan loading state dengan baik.
- Optimalkan untuk performa dan tampilan mobile terlebih dahulu (mobile-first).
