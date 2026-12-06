# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Pimpinan Yayasan & Kepala Sekolah:** Memantau kinerja multi-unit sekolah (TK/PAUD, SD, SMP, SMA), kesiapan rapor, kepatuhan absensi, dan kesehatan arus kas melalui tampilan eksekutif.
- **Guru, Wali Kelas & Ustadz/Musyrif:** Menginput nilai formatif/sumatif Kurikulum Merdeka, menyusun RPP via AI Asisten, mencatat setoran tahfidz dan mutaaba'ah ibadah harian (sering lewat HP/PWA di lapangan).
- **Bendahara & Tata Usaha (TU):** Mengelola tagihan SPP, kasir POS, buku besar akuntansi, laporan BOS K7a, aset inventaris, dan validasi PPDB.
- **Wali Murid (Orang Tua):** Memantau nilai, kehadiran, mood check-in, tagihan SPP, dompet digital kantin, dan perkembangan tahfidz anak lewat mobile web / PWA.
- **Guru Mandiri (Solo B2C):** Guru privat/bimbel yang mengelola kelas, modul ajar AI, dan rapor secara individual.

## Product Purpose

EduRaport adalah platform SaaS Web ERP Pendidikan & E-Raport Sekolah Indonesia yang menyatukan manajemen akademik (Kurikulum Merdeka, TK/PAUD anekdot, Pesantren Tahfidz & Mutaaba'ah), presensi QR/RFID dengan pemantauan emosi siswa (SEL Mood Check-in), keuangan yayasan & SPP otomatis terhubung WhatsApp Gateway, serta portal komunikasi wali murid dalam satu identitas siswa tunggal lintas jenjang.

## Positioning

Satu platform terpadu untuk sekolah swasta dan yayasan multi-unit di Indonesia yang menggabungkan kepatuhan E-Raport Kurikulum Merdeka/PPA 2025, sistem SPP Lock otomatis, absensi hibrida QR/RFID, modul Pesantren/Tahfidz 30 Juz, dan komunikasi WhatsApp terotomatisasi tanpa infrastruktur server lokal.

## Operating Context

- Digunakan harian di desktop kantor sekolah/yayasan (input massal nilai, keuangan, jadwal, rapor PDF) serta via ponsel/PWA di kelas, gerbang sekolah (kiosk scanner), asrama pesantren, dan rumah wali murid.
- Mendukung tema terang (ambient ruang kelas/kantor) dan tema gelap (penggunaan malam oleh guru/orang tua).
- Terintegrasi dengan 155 suite tes E2E Playwright (`e2e/tests/`) yang memvalidasi alur UI dan API end-to-end.

## Capabilities and Constraints

- Stack teknis: Nuxt 4 (Vue 3, Tailwind CSS) di `frontend/apps/web` dan shared UI package `@eduraport/ui` di `frontend/packages/ui`.
- Seluruh fitur, API contract, routing halaman, dan alur bisnis (B2B sekolah/yayasan, Pesantren, Wali Murid, Solo B2C, PPDB publik, dan halaman perbandingan/niche SEO) wajib dipertahankan tanpa regresi fungsi.
- Perubahan tampilan dan struktur DOM harus menjaga atau memperbarui selector/test E2E terkait agar seluruh test suite tetap sinkron dan lulus.

## Brand Commitments

- Nama resmi produk: **EduRaport**.
- Bahasa utama antarmuka dan copywriting: **Bahasa Indonesia** (formal, jelas, dan operasional).

## Evidence on Hand

- Aplikasi web lengkap (`frontend/apps/web/app/pages/**`), pustaka komponen `@eduraport/ui` (`frontend/packages/ui/src/**`), ikon PWA (`/pwa-192x192.png`, `/pwa-512x512.png`), dan 155 file E2E UI di `e2e/tests/`.
- Tidak mengarang klaim komersial, testimoni sekolah, atau metrik pelanggan yang tidak ada di sumber halaman/kode.

## Product Principles

1. **Kepercayaan & Presisi Operasional:** Antarmuka harus terasa sebagai alat kerja institusi pendidikan yang tenang, terstruktur, dan dapat diandalkan — bukan dekorasi generik.
2. **Ergonomi Dual-Device:** Alur padat data (tabel nilai, buku besar, jadwal) optimal di desktop, sedangkan alur lapangan (mutaaba'ah pesantren, presensi, portal wali murid) nyaman dengan target sentuh >= 44px di mobile PWA.
3. **Kejelasan Hierarki & Status:** Warna semantik hanya menandakan aksi utama dan status nyata (lunas, menunggak, hadir, remedial, uzur) agar pengguna tidak salah baca data kritis.
4. **Konsistensi Bahasa Komponen:** Satu kosakata kontrol dan pola interaksi yang seragam di seluruh halaman melalui `@eduraport/ui`.
