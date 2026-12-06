---
version: 1
slug: "app-pages-index-vue"
primary_target: "app/pages/index.vue"
related_targets: ["app/layouts/default.vue","app/pages/landing.vue"]
---

# EduRaport Web Application Surface Brief

- **Mode:** Operate (core authenticated ERP portal & mobile PWA) + Persuade (`/landing`, `/solusi/*`, `/vs/*`, auth)
- **Audience:** Pimpinan yayasan, kepala sekolah, guru, bendahara, ustadz/musyrif, dan wali murid Indonesia.
- **Primary Job:** Mengelola kesiapan rapor, nilai, presensi & mood SEL, keuangan SPP/BOS, dan mutaaba'ah pesantren harian dengan presisi institusional.

## Direction contract

THESIS: Antarmuka institusi pendidikan bertumpu pada arsitektur Prospektus & Buku Induk Akademik—tenang, terukur, dan bebas dekorasi SaaS AI generik (teks gradien, top-stripe kartu default, abu-abu pudar di atas warna, glow neon).

OWN-WORLD: Kanvas kertas arsip hangat `#F7F6F1` (light) dan grafit tinta `#0D1117` (dark), permukaan panel `#FDFCF9` / `#131820`, tinta utama Prussian `#0F2942`, aksen aktif Cobalt `#1D4ED8`, sekat hairline `1px` (`#DEDAD0` / `#222938`), stempel semantik resmi (`#047857`, `#B45309`, `#B91C1C`), font `Public Sans` (UI), `Bitter` (display/judul resmi), dan `JetBrains Mono` (angka tabular, NIS, rupiah).

STORY: Pengguna langsung membedakan unit sekolah, status periode akademik, kesiapan rapor per rombel, dan alert prioritas dalam satu pindaian mata, lalu mengeksekusi aksi kerja atau pelaporan tanpa gangguan visual.

FIRST VIEWPORT: Rail samping Prussian gelap (`272px` desktop, drawer + bottom-nav mobile) memisahkan empat jalur modul (Akademik, Presensi, Keuangan, Pesantren); topbar hairline membawa konteks unit & stempel tahun ajaran; area kerja membuka strip ringkasan buku induk 4-kolom bersekat hairline diikuti tabel kerja / kartu lapangan berergonomi >=44px.

FORM: 7. Prospektus & Buku Induk Akademik (seed:9b95794c5427120c)

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
