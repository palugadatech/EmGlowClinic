PRD — Website EmGlow Clinic Bandung
1. Overview Proyek

    Nama Klien: EmGlow Clinic Bandung

    Jenis Bisnis: Klinik Perawatan Kulit / Kecantikan

    Tujuan Website: Meningkatkan online presence, menampilkan kredibilitas layanan, fasilitas estetik, serta ulasan bintang 5 guna mengarahkan calon pasien langsung untuk melakukan booking via WhatsApp.

    Tech Stack: React.js (TypeScript) + Shadcn UI + Tailwind CSS

    Deadline: [TBD]

2. Struktur Folder & Halaman

Aplikasi akan dibangun sebagai Single Page Application (SPA) dengan pendekatan modular berbasis komponen statis (tanpa CMS) agar sangat optimal untuk kebutuhan vibe coding:
Plaintext

src/
└── components/
    ├── Hero.tsx         → Nama bisnis, informasi awal, & CTA utama
    ├── About.tsx        → Profil singkat klinik [TBD]
    ├── Services.tsx     → Daftar layanan (Facial, Salmon DNA, Botox, dll.)
    ├── Gallery.tsx      → Foto fasilitas & tempat (menggunakan dummy placeholder)
    ├── Testimonial.tsx  → Kompilasi ulasan bintang 5 asli dari Google Maps
    ├── CTA.tsx          → Ajakan bertindak & penawaran diskon via WhatsApp
    └── Footer.tsx       → Detail kontak, alamat, jam operasional, & Google Maps Embed

3. Detail Konten Per Section
Hero/

    Nama Bisnis: EmGlow Clinic Bandung

    Tagline: [TBD] (Fokus pada visualisasi klinik kecantikan premium dan tepercaya)

    CTA Button: "Hubungi Kami via WhatsApp" atau "Reservasi Treatment Sekarang" → [https://wa.me/6281214880078](https://wa.me/6281214880078)

    Visual: Menggunakan gambar dummy placeholder bertema interior klinik kecantikan yang mewah, bersih, dan higienis dengan sentuhan warna emas.

About/

    Konten: [TBD]

    Placeholder: Menampilkan pengantar profesional mengenai komitmen EmGlow Clinic dalam memberikan layanan perawatan kulit terbaik menggunakan teknologi modern, aman (no overclaim), ramah anak (kids friendly), serta didukung oleh dokter ahli yang sangat edukatif.

Services/

Menampilkan ragam perawatan premium yang tersedia berdasarkan kebutuhan pasien menggunakan layout grid card:

    Facial & Skin Cleansing: Perawatan pembersihan wajah mendalam untuk kulit bersih, cerah, dan segar.

    Salmon DNA: Treatment mutakhir untuk regenerasi sel kulit, kelembapan maksimal, dan efek awet muda (anti-aging).

    Botox & Filler: Prosedur estetika profesional untuk menyamarkan kerutan dan membentuk kontur wajah ideal.

    Slimming & Body Contour: Program perawatan pembentukan tubuh untuk mencapai berat dan siluet ideal.

    Skincare & Consultation: Layanan konsultasi edukatif bersama dokter ahli serta produk perawatan kulit orisinal berprogres cantik.

Gallery/

    Status Foto: Menyusul (menggunakan gambar dummy/placeholder terlebih dahulu).

    Layout: Grid responsif berisi minimal 6 item foto estetik.

    Kategori Foto:

        Area Ruang Tunggu yang Mewah & Cozy (Tiap Lantai)

        Ruang Konsultasi Dokter & Ruang Treatment yang Bersih

        Fasilitas Mushola Estetik

        Fasilitas Mini Slides (Area Bermain Anak)

        Free Snack & Drink Station

Testimonial/

Mengambil data riil bintang 5 terbaik dari ulasan Google Maps yang dilampirkan:
Nama Pengguna	Rating	Isi Ulasan
User 1 (5 bulan lalu)	⭐⭐⭐⭐⭐	"Senangnya treatment di sini, tidak hanya nyaman tempatnya tapi juga semua personal dari CS, Terapis, Dokter hingga security semuanya ramah 🤗 bikin betah dan balik lagi..."
User 2 (setahun lalu)	⭐⭐⭐⭐⭐	"Kemarin coba treatment di sini enak banget tempatnya ternyata. Cantik, wangi, bersih, staff & dokternya ramah banget, bener-bener helpful banget untuk yang pertama kali kesana. Rekomen sih💞..."
User 3 (setahun lalu)	⭐⭐⭐⭐⭐	"Staffnya ramah sekali, pelayanan ramah, treatment di sini nyaman sekali sampai betah ga kerasa selesai treatment sudah mau buka puasa. Terima kasih EmGlow 🩷🩷🩷"
User 4 (setahun lalu)	⭐⭐⭐⭐⭐	"Nyaman banget treatment di emglow, dari awal sampai akhir gaada yang mengecewakan, dari mulai bagian cs nya, dokter terus therapist nya baik banget sumpah dan ruang tunggu yang nyaman banget terus disediain cemilan juga dong dan di akhir treatment dikasih free minum juga. Fix ini klinik kecantikan yang rekomen banget buat kalian yang mau facial 👌"
CTA/

    Teks: "Dapatkan Kulit Glowing Impianmu Bersama EmGlow Clinic Bandung. Chat Official WhatsApp Customer Care Sekarang dan Claim Diskon Tambahan 5% - 10% untuk Treatment Pilihan Anda!"

    Button: WhatsApp → [https://wa.me/6281214880078](https://wa.me/6281214880078)

    Visual: Background kontras, elegan, menggunakan perpaduan warna aksen emas premium untuk menarik perhatian mata (high conversion rate).

Footer/

    Alamat: Komplek Ruko, Jl. Pasir Kaliki No.23 Blok F1 D-E, Kb. Jeruk, Kec. Andir, Kota Bandung, Jawa Barat 40171

    Kontak: WhatsApp (081214880078)

    Sosmed & Tautan: [TBD] untuk Instagram/Facebook, serta tombol navigasi langsung ke Google Maps ([https://maps.app.goo.gl/QERrh9ZaCQGvA4eh7](https://maps.app.goo.gl/QERrh9ZaCQGvA4eh7)).

    Fasilitas & Informasi Tambahan: Opsi layanan di tempat, perlu janji temu, menerima pembayaran kartu debit, kartu kredit, dan mobile NFC.

    Copyright: © 2026 EmGlow Clinic Bandung.

4. Fitur Teknis

    [x] Form Kontak / Booking: Ya, diintegrasikan dengan komponen interaktif berbasis Shadcn UI untuk mengumpulkan data awal pasien sebelum diarahkan ke WhatsApp.

    [x] Tombol WhatsApp Floating: Tersedia secara sticky di pojok kanan bawah seluruh halaman website.

    [x] Responsive Mobile-First: Layout dioptimalkan sepenuhnya untuk perangkat smartphone agar mempermudah proses booking order.

    [x] SEO Basic: Penerapan meta title ("EmGlow Clinic Bandung - Klinik Perawatan Kulit & Kecantikan Premium"), meta description, dan Open Graph (OG) tags.

    [x] Google Maps Embed: Integrasi peta digital interaktif langsung di bagian Footer.

    [ ] CMS: Tidak (Seluruh konten ter-manage secara statis di dalam codebase).

    [ ] Section Tambahan: Tidak ada.

5. Aset yang Dibutuhkan dari Klien

    [ ] Logo EmGlow resmi (Format PNG transparan resolusi tinggi).

    [ ] Foto asli interior ruko Paskal, ruang tunggu, mushola, mainan anak, dan ruang perawatan (minimal 6 foto untuk Gallery).

    [ ] Foto profesional dokter atau aktivitas tindakan medis (opsional untuk bagian Hero/Services).

    [ ] Narasi/Cerita singkat mengenai profil EmGlow Clinic untuk menu About (jika ingin mengganti status TBD).

6. Panduan Desain

    Referensi Website: Tidak ada (Kreativitas penuh dari developer).

    Warna Utama: Emas Premium / Gold (#D4AF37 atau sejenisnya) dikombinasikan dengan palet warna bersih seperti putih mewah (luxury white) atau krem lembut (soft cream) yang representatif untuk klinik perawatan kulit.

    Tone Desain: Elegan. Memancarkan citra premium, mewah, rapi, bersih, sangat estetik, dan profesional.

    Font: Menggunakan tipografi Sans-serif modern dan bersih yang didukung bawaan Shadcn UI (seperti Inter atau Geist) dikombinasikan dengan font Serif elegan untuk judul (Headings) guna memperkuat kesan luxury.

7. Catatan Tambahan

Berdasarkan ulasan riil dari Google Maps, keunggulan kompetitif mutlak dari klinik ini terletak pada keramahan seluruh staf (mulai dari sekuriti, CS/Front Office, Terapis, hingga Dokter yang edukatif), fasilitas penunjang (ruang tunggu nyaman per lantai, mushola estetik, cemilan & minuman gratis, serta area anak), dan skincare no overclaim. Nilai-nilai unggul ini harus tersampaikan dengan jelas lewat copywriting visual di website.