<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useAuth } from '../composables/useAuth'
import { useColorMode } from '@vueuse/core'
import {
  Sun, Moon, ChevronDown, ArrowRight, Check, X, Sparkles,
  FileText, Pencil, Presentation, Layers, BookOpen,
  CheckCircle2, ShieldAlert, ShieldCheck, BarChart3, RefreshCw, BrainCircuit, Link2, Palette,
  Loader2, RotateCw, ArrowUpRight
} from 'lucide-vue-next'

definePageMeta({ layout: false })

// ─── FAQ Pricing Data (Single Source of Truth for UI & Schema) ───────────────
const pricingFaqs = [
  {
    q: 'Berapa biaya langganan EduRaport dan apa saja pilihan paketnya?',
    a: 'EduRaport menyediakan 3 pilihan paket: Starter (Rp 500.000/bulan untuk sekolah hingga 150 siswa), Sekolah Menengah (Rp 1.200.000/bulan hingga 500 siswa), dan Enterprise Yayasan Multi-Unit (kustom sesuai jumlah unit TK/SD/SMP/SMA). Tersedia juga paket EduRaport Solo untuk guru personal mulai Rp 29.000/bulan.',
  },
  {
    q: 'Apakah ada biaya implementasi server fisik atau biaya instalasi?',
    a: 'Tidak ada biaya server fisik. EduRaport adalah platform cloud SaaS 100% tanpa perlu server lokal atau teknisi IT internal. Onboarding, migrasi data, dan pelatihan staf didampingi hingga tuntas dalam 7 hari kerja.',
  },
  {
    q: 'Apakah tersedia masa uji coba (trial) gratis?',
    a: 'Ya. Kami menyediakan program pilot gratis 3 bulan khusus untuk jenjang TK/PAUD serta sesi demo interaktif 1-on-1 gratis bagi pimpinan yayasan dan kepala sekolah setiap hari Selasa dan Kamis.',
  },
  {
    q: 'Bagaimana sistem pembayaran SPP dan apakah ada proteksi SPP Lock?',
    a: 'EduRaport mengotomatiskan tagihan SPP via WhatsApp dengan rincian usia piutang. Akses cetak raport digital siswa otomatis terkunci (SPP Lock) apabila terdapat tunggakan administrasi yang belum diselesaikan.',
  },
  {
    q: 'Apakah paket langganan sudah termasuk WhatsApp Gateway resmi?',
    a: 'Ya, paket Sekolah Menengah dan Enterprise sudah terintegrasi WhatsApp Gateway resmi untuk notifikasi presensi siswa real-time, invoice tagihan SPP berkala, dan laporan eksekutif Helicopter View setiap jam 06.00 pagi ke WA pimpinan.',
  },
  {
    q: 'Bagaimana skema diskon untuk Yayasan dengan banyak unit sekolah?',
    a: 'Yayasan multi-unit mendapatkan paket konsolidasi khusus serta sinkronisasi satu identitas siswa lintas jenjang (TK-SD-SMP-SMA) tanpa biaya ganda saat siswa naik tingkat.',
  },
]

const activeFaq = ref<number | null>(null)
const toggleFaq = (idx: number) => {
  activeFaq.value = activeFaq.value === idx ? null : idx
}

// ─── SEO Meta Tags ────────────────────────────────────────────────────────────
useSeoMeta({
  title: 'EduRaport — Smart School ERP & E-Raport Sekolah Indonesia',
  description: 'Platform SaaS ERP Pendidikan & E-Raport Kurikulum Merdeka 2025. Terintegrasi manajemen SPP, AI Asisten Guru, absensi QR, dan keuangan yayasan mulai Rp 500.000/bln.',
  ogTitle: 'EduRaport — Smart School ERP & E-Raport untuk Sekolah Swasta',
  ogDescription: 'Platform SaaS yang menyatukan e-Raport, manajemen SPP, AI Asisten Guru, dan keuangan yayasan. Patuh regulasi PPA 2025. Identitas siswa tunggal dari TK hingga SMA.',
  ogType: 'website',
  ogUrl: 'https://eduraport.bagusw.biz.id/landing',
  ogImage: 'https://eduraport.bagusw.biz.id/og-image.png',
  twitterCard: 'summary_large_image',
  twitterTitle: 'EduRaport — Smart School ERP untuk Sekolah Swasta Indonesia',
  twitterDescription: 'Lebih dari sekadar e-Rapor. AI Asisten Guru, SPP otomatis, Mood Check-in siswa, dan dashboard yayasan lintas jenjang. Mulai Rp 500.000/bulan.',
  twitterImage: 'https://eduraport.bagusw.biz.id/og-image.png',
  robots: 'index, follow',
})

// ─── JSON-LD Structured Data (Schema.org) ─────────────────────────────────────
useHead({
  htmlAttrs: {
    lang: 'id',
  },
  link: [
    {
      rel: 'canonical',
      href: 'https://eduraport.bagusw.biz.id/landing',
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'SoftwareApplication',
            name: 'EduRaport',
            applicationCategory: 'EducationalApplication',
            operatingSystem: 'Web, Android, iOS',
            description: 'Platform SaaS ERP Pendidikan untuk sekolah swasta Indonesia. Menyatukan e-Raport, manajemen SPP, AI Asisten Guru, absensi QR, Mood Check-in, dan keuangan yayasan dalam satu ekosistem.',
            url: 'https://eduraport.bagusw.biz.id',
            offers: [
              {
                '@type': 'Offer',
                name: 'Paket Starter (TK / SD Kecil)',
                price: '500000',
                priceCurrency: 'IDR',
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: '500000',
                  priceCurrency: 'IDR',
                  unitCode: 'MON',
                },
                description: 'Cocok untuk TK / SD kecil hingga 150 siswa. Termasuk E-Raport TK/SD, gradebook dasar, template visual, dan portal orang tua.',
              },
              {
                '@type': 'Offer',
                name: 'Paket Sekolah Menengah (SMP / SMA)',
                price: '1200000',
                priceCurrency: 'IDR',
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: '1200000',
                  priceCurrency: 'IDR',
                  unitCode: 'MON',
                },
                description: 'Untuk sekolah menengah hingga 500 siswa. E-Raport SMP/SMA, Gradebook berbobot, jadwal pelajaran, PPDB, dan notifikasi WA.',
              },
              {
                '@type': 'Offer',
                name: 'Paket Solo Guru / Bimbel',
                price: '29000',
                priceCurrency: 'IDR',
                priceSpecification: {
                  '@type': 'UnitPriceSpecification',
                  price: '29000',
                  priceCurrency: 'IDR',
                  unitCode: 'MON',
                },
                description: 'Edisi guru personal / les privat untuk pembuatan RPP AI, tagihan privat, dan raport mandiri.',
              },
            ],
            featureList: [
              'E-Raport Kurikulum Merdeka 2025 & PPA 2025 Guardrail',
              'AI Asisten Guru (RPP, Soal, Rubrik Asesmen 2 Menit)',
              'Manajemen SPP Otomatis & SPP Lock',
              'Absensi QR + Mood Check-in Emosi Siswa',
              'Executive Helicopter View WhatsApp Jam 06.00 Pagi',
              'Workspace Yayasan Multi-Unit (Satu Identitas TK-SMA)',
              'Modul Pesantren, Tahfidz Juz 1-30 & Mutaabaah Yaumiyah',
              'Tanda Tangan Digital Rapor Validasi Hash SHA-256',
            ],
          },
          {
            '@type': 'Organization',
            name: 'EduRaport',
            url: 'https://eduraport.bagusw.biz.id',
            description: 'Penyedia platform SaaS ERP Pendidikan untuk sekolah swasta dan yayasan pendidikan di Indonesia.',
            areaServed: 'ID',
          },
          {
            '@type': 'FAQPage',
            mainEntity: pricingFaqs.map(item => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a,
              },
            })),
          },
        ],
      }),
    },
  ],
})

const colorMode = useColorMode()
const toggleTheme = () => {
  colorMode.value = colorMode.value === 'dark' ? 'light' : 'dark'
}

const mobileMenuOpen = ref(false)
const { user, isAuthenticated, fetchUser } = useAuth()

onMounted(async () => {
  if (isAuthenticated.value && !user.value) {
    await fetchUser()
  }
})

const features = [
  {
    code: '01',
    title: 'Satu Identitas Lintas Jenjang',
    desc: 'Siswa naik SD ke SMP tak perlu input ulang. Sinkronisasi otomatis data yayasan menghemat biaya operasional (OpEx) secara signifikan.',
    color: 'blue'
  },
  {
    code: '02',
    title: 'Cegah Siswa Pindah (Mood Check-in)',
    desc: 'Absensi QR menangkap emosi harian siswa. Jika tren memburuk, wali kelas otomatis mendapat alarm intervensi untuk menjaga ketenangan orang tua.',
    color: 'rose'
  },
  {
    code: '03',
    title: 'Kepatuhan Kurikulum 2025',
    desc: 'AI otomatis memblokir tes tertulis untuk PAUD/Fase A dan beralih ke asesmen observasi. Sekolah patuh aturan dinas tanpa membebani guru.',
    color: 'ai'
  },
  {
    code: '04',
    title: 'Laporan Pimpinan Tiap Jam 6 Pagi',
    desc: 'Dapatkan Helicopter View harian. Dari jumlah guru absen, alarm kelas kosong, hingga arus kas SPP—semua masuk ke WA pimpinan sebelum bel berbunyi.',
    color: 'indigo'
  },
  {
    code: '05',
    title: 'Keuangan Auto-Posting & SPP',
    desc: 'Kelola SPP dengan pengelompokan usia piutang. Raport siswa otomatis terkunci (tidak bisa dicetak) jika masih ada tunggakan pembayaran.',
    color: 'teal'
  },
  {
    code: '06',
    title: 'Visual Template Builder',
    desc: 'Desainer rapor drag-and-drop. Sangat krusial untuk PAUD/TK yang butuh narasi dinamis dan instrumen KKTP sesuai identitas sekolah.',
    color: 'blue'
  },
  {
    code: '07',
    title: 'Gradebook Engine Cerdas',
    desc: 'Sistem penilaian berbobot dinamis yang terhubung langsung dengan AI Asisten Guru. Kalkulasi nilai akhir otomatis tanpa rumus Excel.',
    color: 'emerald'
  },
  {
    code: '08',
    title: 'WhatsApp Gateway Otomatis',
    desc: 'Rantai nilai ketenangan orang tua: Scan QR Real-time -> Notifikasi WA Instan. Komunikasi sekolah terasa profesional dan sangat personal.',
    color: 'purple'
  },
  {
    code: '09',
    title: 'Portal Terpadu Wali Murid (Multi-Child)',
    desc: 'Satu akun untuk seluruh anak (TK-SMA). Tanda tangan digital rapor SHA-256, pengajuan izin sakit mandiri, grafik presensi real-time, dan dompet kantin anak.',
    color: 'amber'
  }
]

const levels = [
  { code: 'LVL-01', name: 'TK / KB / PAUD', desc: 'Narasi & Capaian per Elemen', scale: 'BB/MB/BSH/BSB', special: 'Ekskul Iqra, Drumband, Seni' },
  { code: 'LVL-02', name: 'SD / MI', desc: 'Nilai + Deskripsi Kompetensi', scale: '1–100 / Predikat', special: 'Profil Pelajar Pancasila (P5)' },
  { code: 'LVL-03', name: 'SMP / MTs', desc: 'Nilai + Deskripsi + Rekap', scale: '1–100 / Predikat', special: 'Nilai Akhir Semester, KKM' },
  { code: 'LVL-04', name: 'SMA / SMK / MA', desc: 'Nilai + Deskripsi + Transkrip', scale: '1–100', special: 'Peminatan, SNPMB/PDSS' }
]

const personas = [
  { code: '01', role: 'Kepala Sekolah', desc: 'Dashboard KPI real-time, monitoring kinerja guru, laporan keuangan ringkas' },
  { code: '02', role: 'Guru / Wali Kelas', desc: 'Input nilai cepat, generate narasi otomatis, cetak raport satu klik' },
  { code: '03', role: 'Staf TU / Bendahara', desc: 'Manajemen tagihan SPP, laporan BOS, rekap pembayaran terintegrasi' },
  { code: '04', role: 'Orang Tua', desc: 'Akses raport digital, notifikasi nilai, tagihan SPP, komunikasi guru' },
  { code: '05', role: 'Pengurus Yayasan', desc: 'Laporan konsolidasi multi-sekolah, analisis keuangan, perbandingan kinerja' }
]

const stats = [
  { value: '5+', label: 'Jenjang Pendidikan', unit: 'TK – SMA & Pesantren' },
  { value: '4', label: 'Jenis Dokumen AI', unit: 'RPP, Soal, Materi, PPTX' },
  { value: '10+', label: 'Format Penilaian', unit: 'Merdeka, K13, Pondok' },
  { value: '100%', label: 'Berbasis Cloud', unit: 'Multi-Unit Yayasan' }
]

const curriculums = [
  'Kurikulum Merdeka 2025',
  'Kurikulum 2013 Revisi',
  'Kurikulum Berbasis Islam/Pesantren',
  'Kurikulum International (IB, Cambridge)',
  'Kurikulum Internal Yayasan'
]

const comparisons = [
  { feature: 'Generate RPP/Modul Ajar AI otomatis', eduraport: true, competitor: false },
  { feature: 'Konteks CP/TP otomatis dari kurikulum', eduraport: true, competitor: false },
  { feature: 'Hasil AI tersimpan & terelasi di DB', eduraport: true, competitor: false },
  { feature: 'Bank Materi sekolah lintas tahun', eduraport: true, competitor: false },
  { feature: 'Soal AI terhubung ke penilaian riil', eduraport: true, competitor: false },
  { feature: 'E-Raport TK/PAUD mendalam', eduraport: true, competitor: false },
  { feature: 'Narasi otomatis & multi-skala', eduraport: true, competitor: false },
  { feature: 'Desainer rapor visual drag-drop', eduraport: true, competitor: false },
  { feature: 'Manajemen keuangan terintegrasi', eduraport: true, competitor: false },
  { feature: 'Yayasan multi-unit (TK+SD+SMP+SMA)', eduraport: true, competitor: false },
  { feature: 'Notifikasi WA pintar (Anti-Ban & Grup)', eduraport: true, competitor: false },
]

const chartHeights = [65,80,55,90,70,85,60,95]
</script>

<template>
  <div class="landing-page">

    <!-- NAV -->
    <header class="nav-wrapper">
      <div class="nav-inner">
        <a href="#" class="nav-logo">
          <div class="logo-icon">ER</div>
          <div>
            <div class="logo-name">EduRaport</div>
            <div class="logo-tagline">Portal E-Raport</div>
          </div>
        </a>
        <nav class="nav-links">
          <a href="#fitur">Fitur</a>
          <a href="#jenjang">Jenjang</a>
          <a href="#kenapa">Keunggulan</a>
          <a href="#harga">Harga</a>
        </nav>
        <div class="nav-cta">
          <ClientOnly>
            <button 
              @click="toggleTheme" 
              class="theme-toggle-btn"
              title="Toggle Tema"
            >
              <Sun v-if="colorMode === 'dark'" :size="18" />
              <Moon v-else :size="18" />
            </button>
          </ClientOnly>
          <template v-if="isAuthenticated">
            <NuxtLink to="/" class="btn-primary-sm">{{ user?.full_name || 'Dashboard' }} →</NuxtLink>
          </template>
          <template v-else>
            <a href="/login" class="btn-ghost">Masuk</a>
            <a href="/login" class="btn-primary-sm">Coba Gratis →</a>
          </template>
        </div>
        <button class="mobile-menu-btn" @click="mobileMenuOpen = !mobileMenuOpen">
          <span /><span /><span />
        </button>
      </div>
      <div v-if="mobileMenuOpen" class="mobile-menu">
        <a href="#fitur" @click="mobileMenuOpen=false">Fitur</a>
        <a href="#jenjang" @click="mobileMenuOpen=false">Jenjang</a>
        <a href="#kenapa" @click="mobileMenuOpen=false">Keunggulan</a>
        <a href="#harga" @click="mobileMenuOpen=false">Harga</a>
        <template v-if="isAuthenticated">
          <NuxtLink to="/" class="btn-primary-sm" style="text-align:center" @click="mobileMenuOpen=false">{{ user?.full_name || 'Dashboard' }} →</NuxtLink>
        </template>
        <template v-else>
          <a href="/login" class="btn-primary-sm" style="text-align:center">Masuk / Daftar →</a>
        </template>
      </div>
    </header>

    <main class="landing-main">
    <!-- HERO -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          Hentikan Pemborosan Data. Satukan
          <span class="hero-em">Akademik &amp; Keuangan</span>
          Yayasan dalam Satu Layar
        </h1>
        <p class="hero-sub">
          Lebih dari sekadar e-Rapor. EduRaport mengunci kepatuhan Kurikulum 2025, memantau retensi siswa, dan menertibkan tunggakan SPP—memberikan pimpinan sekolah kendali penuh setiap pagi.
        </p>
        <div class="hero-ctas">
          <a href="/login" class="btn-hero-primary">
            <span>Jadwalkan Demo Eksklusif</span>
            <ArrowRight :size="16" />
          </a>
          <a href="#fitur" class="btn-hero-outline">Lihat Cara Kerjanya ↓</a>
        </div>
        <div class="hero-trust">
          <span class="trust-item"><CheckCircle2 :size="14" class="trust-check" /> Sesuai Regulasi PPA 2025</span>
          <span class="trust-item"><CheckCircle2 :size="14" class="trust-check" /> Identitas Tunggal TK-SMA</span>
          <span class="trust-item"><CheckCircle2 :size="14" class="trust-check" /> Auto-Kirim Tagihan via WA</span>
          <span class="hero-colophon">Smart School ERP &amp; Infrastruktur Diagnosis · v1.5</span>
        </div>

        <!-- Executive Dashboard Preview -->
        <div class="hero-preview">
          <div class="exec-window">
            <!-- Simulation Title bar -->
            <div class="exec-titlebar">
              <span class="exec-bar-seal">ER</span>
              <span class="exec-url">app.eduraport.id/dashboard (Simulasi)</span>
            </div>

            <!-- Dashboard Frame Body -->
            <div class="exec-body">
              <!-- Sidebar (Meniru layouts/default.vue desktop sidebar) -->
              <div class="exec-sidebar">
                <div class="exec-logo-area">
                  <div class="exec-logo-icon">ER</div>
                  <div>
                    <div class="exec-logo-name">EduRaport</div>
                    <div class="exec-logo-tag">Portal E-Raport</div>
                  </div>
                </div>

                <nav class="exec-nav">
                  <div class="exec-nav-item">
                    <span>Dashboard</span>
                  </div>
                  <div class="exec-nav-item active">
                    <span>Dashboard Eksekutif</span>
                  </div>
                  <div class="exec-nav-item">
                    <span>Unit Sekolah</span>
                  </div>
                  <div class="exec-nav-item">
                    <span>Tahun Ajaran</span>
                  </div>
                  <div class="exec-nav-item">
                    <span>Data Siswa</span>
                  </div>
                  <div class="exec-nav-item">
                    <span>Input Nilai</span>
                  </div>
                  <div class="exec-nav-item">
                    <span>Cetak Rapor</span>
                  </div>
                  <div class="exec-nav-item">
                    <span>Keuangan &amp; SPP</span>
                  </div>
                  <div class="exec-nav-item">
                    <span>PPDB Online</span>
                  </div>
                </nav>

                <div class="exec-sidebar-footer">
                  <div class="exec-user-info">
                    <div class="exec-user-text">
                      <div class="exec-username">Budi Santoso</div>
                      <div class="exec-userrole">PRINCIPAL</div>
                    </div>
                    <div class="exec-avatar-circle">BS</div>
                  </div>
                </div>
              </div>

              <!-- Main Dashboard Area -->
              <div class="exec-main">
                <!-- Topbar (Meniru DashboardTopbar.vue) -->
                <div class="exec-topbar">
                  <div>
                    <div class="exec-topbar-title">Dashboard Eksekutif</div>
                    <div class="exec-topbar-sub">Ringkasan eksekutif performa sekolah, finansial, kehadiran, dan kelengkapan nilai akademik.</div>
                  </div>
                  <div class="exec-topbar-controls">
                    <div class="exec-ctrl-dropdown">
                      <span class="exec-ctrl-lbl">Tampilan:</span>
                      <span class="exec-ctrl-val">Kepala Sekolah</span>
                    </div>
                    <div class="exec-ctrl-dropdown">
                      <span class="exec-ctrl-lbl">Tanggal:</span>
                      <span class="exec-ctrl-val">11 Jul 2026</span>
                    </div>
                    <div class="exec-btn-primary">Segarkan</div>
                  </div>
                </div>

                <!-- Config Strip (Meniru Quick Config Strip di PrincipalDashboard.vue) -->
                <div class="exec-config-strip">
                  <div>
                    <div class="exec-cfg-title">Panel Kontrol Konfigurasi</div>
                    <div class="exec-cfg-sub">Atur ambang batas toleransi data dan penjadwalan laporan otomatis.</div>
                  </div>
                  <div class="exec-cfg-actions">
                    <button class="exec-btn-outline">Konfigurasi Alarm</button>
                    <button class="exec-btn-solid">Laporan Otomatis</button>
                  </div>
                </div>

                <!-- Briefing Narrative (Meniru BriefingHero.vue) -->
                <div class="exec-briefing">
                  <div class="exec-briefing-badge">TAKLIMAT PAGI · CONTOH DATA</div>
                  <div class="exec-briefing-welcome">Selamat Pagi, Budi Santoso!</div>
                  <p class="exec-briefing-text">
                    Kehadiran siswa hari ini mencapai <span class="good">~95% (sample)</span>. Rata-rata persentase input nilai rapor saat ini adalah <span class="good">~94% (sample)</span>. Ada <span class="bad">3 guru izin hari ini</span>, mohon konfirmasi guru pengganti.
                  </p>
                </div>

                <!-- Highlights (Meniru Highlight Gauges di PrincipalDashboard.vue) -->
                <div class="exec-gauges-grid">
                  <div class="exec-gauge-card">
                    <div class="exec-gauge-title">Kesiapan Kelengkapan Nilai Rapor</div>
                    <div class="exec-gauge-body">
                      <!-- Semicircle gauge mockup -->
                      <div class="exec-gauge-circle">
                        <svg viewBox="0 0 100 50" class="exec-svg-gauge">
                          <path d="M 10,50 A 40,40 0 0,1 90,50" fill="none" stroke="var(--gauge-track)" stroke-width="10" stroke-linecap="round" />
                          <path d="M 10,50 A 40,40 0 0,1 90,50" fill="none" stroke="#10b981" stroke-width="10" stroke-linecap="round" stroke-dasharray="125" stroke-dashoffset="7.5" />
                        </svg>
                        <div class="exec-gauge-val text-emerald">94%</div>
                      </div>
                      <div class="exec-gauge-label">Progress Pengisian (Demo)</div>
                    </div>
                  </div>

                  <div class="exec-gauge-card">
                    <div class="exec-gauge-title">Okupansi / Kapasitas Daya Tampung Siswa</div>
                    <div class="exec-gauge-body">
                      <!-- Semicircle gauge mockup -->
                      <div class="exec-gauge-circle">
                        <svg viewBox="0 0 100 50" class="exec-svg-gauge">
                          <path d="M 10,50 A 40,40 0 0,1 90,50" fill="none" stroke="var(--gauge-track)" stroke-width="10" stroke-linecap="round" />
                          <path d="M 10,50 A 40,40 0 0,1 90,50" fill="none" stroke="#f59e0b" stroke-width="10" stroke-linecap="round" stroke-dasharray="125" stroke-dashoffset="31.25" />
                        </svg>
                        <div class="exec-gauge-val text-amber">75%</div>
                      </div>
                      <div class="exec-gauge-label">Kapasitas Terisi (Demo)</div>
                    </div>
                  </div>
                </div>

                <!-- Main Layout Grid (Metrik & Alarm Rules) -->
                <div class="exec-bottom-layout">
                  <!-- Operational Metrics (MetricCard.vue) -->
                  <div class="exec-metrics-side">
                    <div class="exec-section-title">Metrik Operasional Utama</div>
                    <div class="exec-metrics-grid">
                      <!-- Card 1: Kehadiran Siswa -->
                      <div class="exec-mcard">
                        <div class="exec-mcard-header">
                          <span class="exec-mcard-fresh">REAL-TIME</span>
                          <h4 class="exec-mcard-title">Kehadiran Siswa Hari Ini</h4>
                        </div>
                        <div class="exec-mcard-value">95% <span style="font-size:10px;font-weight:500;color:var(--text-muted)">(demo)</span></div>
                        <div class="exec-mcard-payload">
                          <div class="exec-mcard-row">
                            <span>Siswa Masuk:</span>
                            <span>803 / 847</span>
                          </div>
                        </div>
                        <div class="exec-mcard-footer">
                          <button class="exec-btn-mcard"><RotateCw :size="9" /> Hitung Ulang</button>
                          <button class="exec-btn-mcard text-blue">Detail <ArrowUpRight :size="9" /></button>
                        </div>
                      </div>

                      <!-- Card 2: Kehadiran Guru & Staf (Rose border / Alarm triggered) -->
                      <div class="exec-mcard alarm">
                        <div class="exec-mcard-header">
                          <span class="exec-mcard-fresh">REAL-TIME</span>
                          <h4 class="exec-mcard-title">Kehadiran Guru &amp; Staf</h4>
                          <ShieldAlert class="exec-alarm-indicator" :size="13" />
                        </div>
                        <div class="exec-mcard-value text-rose">3</div>
                        <div class="exec-mcard-payload text-rose">
                          <div class="exec-mcard-row">
                            <span>Hadir:</span>
                            <span>28 / 31</span>
                          </div>
                          <div class="exec-mcard-subrow">IZIN: Pak Budi, Bu Sari</div>
                          <div class="exec-mcard-subrow">ALPHA: Pak Rudi</div>
                        </div>
                        <div class="exec-mcard-footer">
                          <button class="exec-btn-mcard"><RotateCw :size="9" /> Hitung Ulang</button>
                          <button class="exec-btn-mcard text-rose">Detail <ArrowUpRight :size="9" /></button>
                        </div>
                      </div>

                      <!-- Card 3: SPP -->
                      <div class="exec-mcard">
                        <div class="exec-mcard-header">
                          <span class="exec-mcard-fresh">SNAPSHOT JUL</span>
                          <h4 class="exec-mcard-title">Koleksi SPP Bulan Ini</h4>
                        </div>
                        <div class="exec-mcard-value text-xs" style="font-size: 15px; margin: 6px 0;">Rp 48.200.000</div>
                        <div class="exec-mcard-payload">
                          <div class="exec-mcard-row">
                            <span>Sudah Bayar:</span>
                            <span>Rp 48,2jt / 62,5jt</span>
                          </div>
                        </div>
                        <div class="exec-mcard-footer">
                          <button class="exec-btn-mcard"><RotateCw :size="9" /> Hitung Ulang</button>
                          <button class="exec-btn-mcard text-blue">Detail <ArrowUpRight :size="9" /></button>
                        </div>
                      </div>

                      <!-- Card 4: Kelas Kosong -->
                      <div class="exec-mcard">
                        <div class="exec-mcard-header">
                          <span class="exec-mcard-fresh">REAL-TIME</span>
                          <h4 class="exec-mcard-title">Kelas Kosong Hari Ini</h4>
                        </div>
                        <div class="exec-mcard-value">2</div>
                        <div class="exec-mcard-payload">
                          <div class="exec-mcard-row">
                            <span class="text-rose">5A - Mat (ALPHA)</span>
                          </div>
                          <div class="exec-mcard-row">
                            <span class="text-amber">4B - IPA (IZIN)</span>
                          </div>
                        </div>
                        <div class="exec-mcard-footer">
                          <button class="exec-btn-mcard"><RotateCw :size="9" /> Hitung Ulang</button>
                          <button class="exec-btn-mcard text-blue">Detail <ArrowUpRight :size="9" /></button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Alarm Rules Side Panel (AlarmCard.vue) -->
                  <div class="exec-rules-side">
                    <div class="exec-section-title">Aturan Alarm</div>
                    <div class="exec-rules-card">
                      <div class="exec-rules-header">
                        <ShieldAlert class="exec-rules-icon" :size="15" />
                        <div>
                          <div class="exec-rules-title">Ambang Alarm &amp; Kritis</div>
                          <div class="exec-rules-desc">Ambang batas toleransi metrik sekolah.</div>
                        </div>
                      </div>

                      <div class="exec-rules-list">
                        <div class="exec-rule-item">
                          <div>
                            <div class="exec-rule-name">Kehadiran Siswa Hari Ini</div>
                            <div class="exec-rule-formula">Formula: LT 85 (AKTIF)</div>
                          </div>
                          <Pencil class="exec-rule-edit" :size="11" />
                        </div>
                        <div class="exec-rule-item">
                          <div>
                            <div class="exec-rule-name">Kehadiran Guru &amp; Staf</div>
                            <div class="exec-rule-formula">Formula: LT 90 (AKTIF)</div>
                          </div>
                          <Pencil class="exec-rule-edit" :size="11" />
                        </div>
                        <div class="exec-rule-item">
                          <div>
                            <div class="exec-rule-name">Koleksi SPP Bulan Ini</div>
                            <div class="exec-rule-formula">Formula: LT 60 (AKTIF)</div>
                          </div>
                          <Pencil class="exec-rule-edit" :size="11" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- STATS LEDGER STRIP -->
    <section class="stats-band">
      <div class="container">
        <div class="stats-ledger">
          <div v-for="s in stats" :key="s.label" class="stat-cell">
            <div class="stat-val">{{ s.value }}</div>
            <div class="stat-label">{{ s.label }}</div>
            <div class="stat-unit">{{ s.unit }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES (Hairline Prospectus Directory) -->
    <section id="fitur" class="section features-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Semua yang Dibutuhkan Sekolah dalam Satu Ekosistem</h2>
          <p class="section-sub">Dari E-Raport hingga keuangan, jadwal, hingga PPDB — dirancang khusus untuk sekolah swasta Indonesia.</p>
        </div>
        <div class="features-ledger">
          <div v-for="f in features" :key="f.title" class="feature-cell" :class="'fc-'+f.color">
            <div class="fc-head">
              <span class="fc-code">{{ f.code }}</span>
              <span v-if="f.color === 'ai'" class="fc-tag">REGULASI 2025</span>
            </div>
            <h3 class="fc-title">{{ f.title }}</h3>
            <p class="fc-desc">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- AI ASISTEN GURU SHOWCASE -->
    <section id="ai-asisten" class="section ai-showcase-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Generate Perangkat Ajar dalam Hitungan Detik</h2>
          <p class="section-sub">
            Modul Ajar/RPP, Soal Evaluasi + Rubrik, Materi Ajar berilustrasi, dan Bahan Tayang PPT —
            semuanya dihasilkan AI dengan konteks kurikulum otomatis dari sistem. Tidak perlu mengetik ulang.
          </p>
        </div>

        <!-- Two-column: mockup + feature list -->
        <div class="ai-showcase-grid">
          <!-- LEFT: AI Generate Simulation -->
          <div class="ai-mockup-wrap">
            <div class="ai-mockup-window">
              <div class="ai-mockup-bar">
                <span class="exec-bar-seal">ER</span>
                <span class="ai-mockup-url">app.eduraport.id/ai-asisten</span>
                <span class="ai-badge-pill">AI ASISTEN</span>
              </div>
              <div class="ai-mockup-body">
                <!-- Step 1 type selector -->
                <div class="ai-type-row">
                  <div class="ai-type-chip active"><FileText :size="12" /> Modul Ajar/RPP</div>
                  <div class="ai-type-chip"><Pencil :size="12" /> Soal/Kuis</div>
                  <div class="ai-type-chip"><BookOpen :size="12" /> Materi Ajar</div>
                  <div class="ai-type-chip"><Presentation :size="12" /> Bahan Tayang PPT</div>
                </div>
                <!-- Context fields (auto-filled) -->
                <div class="ai-field-group">
                  <div class="ai-field-label">Mata Pelajaran</div>
                  <div class="ai-field-value">Matematika — Kelas 4 SD</div>
                </div>
                <div class="ai-field-group">
                  <div class="ai-field-label">Tujuan Pembelajaran <span class="ai-auto-badge">otomatis dari kurikulum</span></div>
                  <div class="ai-field-value ai-tp-value">[Bilangan] 4.1 - Peserta didik mampu memahami pecahan senilai menggunakan representasi garis bilangan…</div>
                </div>
                <div class="ai-field-group">
                  <div class="ai-field-label">Topik Spesifik</div>
                  <div class="ai-field-value">Pecahan Senilai dengan Garis Bilangan</div>
                </div>
                <!-- Generate button -->
                <div class="ai-mockup-btn">
                  <Loader2 :size="14" class="animate-spin" />
                  <span>AI sedang menyusun Modul Ajar…</span>
                </div>
                <!-- Result preview -->
                <div class="ai-result-preview">
                  <div class="ai-result-header">
                    <span class="ai-result-type">Modul Ajar — DRAFT AI</span>
                    <span class="ai-result-status"><Check :size="11" /> Tersimpan</span>
                  </div>
                  <div class="ai-result-section">
                    <div class="ai-result-label">Capaian Pembelajaran</div>
                    <div class="ai-result-text">Peserta didik mampu memahami pecahan senilai menggunakan representasi berbagai model konkret…</div>
                  </div>
                  <div class="ai-result-section">
                    <div class="ai-result-label">Langkah Pembelajaran</div>
                    <div class="ai-result-steps">
                      <div>01 · Pendahuluan: Apersepsi, motivasi, orientasi masalah</div>
                      <div>02 · Inti: Eksplorasi, elaborasi, konfirmasi (PBL)</div>
                      <div>03 · Penutup: Refleksi, asesmen formatif, tindak lanjut</div>
                    </div>
                  </div>
                  <div class="ai-result-actions">
                    <button class="ai-action-btn">Edit</button>
                    <button class="ai-action-btn">Ekspor Word</button>
                    <button class="ai-action-btn">Ekspor PDF</button>
                    <button class="ai-action-btn primary">Lanjut Buat Soal →</button>
                  </div>
                </div>
              </div>
              <div class="ai-mockup-footer">
                <Sparkles :size="13" />
                <span>Tersimpan otomatis ke Bank Materi Sekolah</span>
              </div>
            </div>
          </div>

          <!-- RIGHT: Feature points -->
          <div class="ai-features-list">
            <div class="ai-feature-item">
              <div class="ai-feat-icon"><BrainCircuit :size="18" /></div>
              <div>
                <div class="ai-feat-title">Konteks Kurikulum Otomatis</div>
                <div class="ai-feat-desc">CP, TP, Dimensi Profil Pelajar Pancasila, dan alokasi waktu diambil langsung dari sistem — guru hanya memilih topik dan klik Generate.</div>
              </div>
            </div>
            <div class="ai-feature-item">
              <div class="ai-feat-icon"><Link2 :size="18" /></div>
              <div>
                <div class="ai-feat-title">Hasil Tersimpan &amp; Terelasi</div>
                <div class="ai-feat-desc">Setiap dokumen AI tersimpan di database, terhubung ke guru, mapel, kelas, dan TP. Bukan file terpisah yang hilang — melainkan bank materi sekolah yang hidup.</div>
              </div>
            </div>
            <div class="ai-feature-item">
              <div class="ai-feat-icon"><BarChart3 :size="18" /></div>
              <div>
                <div class="ai-feat-title">Soal AI → Penilaian Riil</div>
                <div class="ai-feat-desc">Soal Evaluasi + Rubrik yang di-generate dapat ditautkan langsung ke Assessment Scheme — menjadi instrumen penilaian nyata, bukan dokumen lepas.</div>
              </div>
            </div>
            <div class="ai-feature-item">
              <div class="ai-feat-icon"><RefreshCw :size="18" /></div>
              <div>
                <div class="ai-feat-title">Bank Materi Lintas Tahun</div>
                <div class="ai-feat-desc">Guru paralel kelas 4A bisa memakai modul kelas 4B. Duplikasi satu klik ke kelas berbeda. Materi tetap ada meski guru berpindah.</div>
              </div>
            </div>
            <div class="ai-feature-item">
              <div class="ai-feat-icon"><ShieldCheck :size="18" /></div>
              <div>
                <div class="ai-feat-title">Privasi &amp; Kuota Terkontrol</div>
                <div class="ai-feat-desc">Data siswa tidak pernah melewati provider AI gratis. Kuota generate harian per guru dikonfigurasi admin. Biaya transparan &amp; terkontrol.</div>
              </div>
            </div>
            <div class="ai-feature-item">
              <div class="ai-feat-icon"><Palette :size="18" /></div>
              <div>
                <div class="ai-feat-title">PPT Adaptif per Jenjang</div>
                <div class="ai-feat-desc">AI memilih tema visual PPT otomatis: Playful untuk SD, Saintifik untuk IPA/Matematika, Modern untuk SMK. Bukan template yang selalu sama.</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Document types hairline specification strip -->
        <div class="ai-doc-types">
          <div class="ai-doc-type-cell">
            <div class="ai-doc-code">DOC-01</div>
            <div class="ai-doc-name">Modul Ajar / RPP</div>
            <div class="ai-doc-desc">Identitas, CP/TP, langkah pembelajaran (PBL/PjBL/dll), asesmen formatif &amp; sumatif, LKPD, bahan bacaan</div>
            <div class="ai-doc-export">Word · PDF</div>
          </div>
          <div class="ai-doc-type-cell">
            <div class="ai-doc-code">DOC-02</div>
            <div class="ai-doc-name">Soal Evaluasi + Rubrik</div>
            <div class="ai-doc-desc">Kisi-kisi, PG + esai HOTS, kunci jawaban, rubrik penilaian per kriteria, sinkron dengan penilaian</div>
            <div class="ai-doc-export">Word · PDF</div>
          </div>
          <div class="ai-doc-type-cell">
            <div class="ai-doc-code">DOC-03</div>
            <div class="ai-doc-name">Materi Ajar Berilustrasi</div>
            <div class="ai-doc-desc">Ringkasan, sub-bab terstruktur, ilustrasi AI per sub-bab, mudah dipahami siswa segala jenjang</div>
            <div class="ai-doc-export">Word · PDF</div>
          </div>
          <div class="ai-doc-type-cell">
            <div class="ai-doc-code">DOC-04</div>
            <div class="ai-doc-name">Bahan Tayang PPT</div>
            <div class="ai-doc-desc">Slide struktural + catatan pembicara, ilustrasi visual per slide, tema adaptif per mapel &amp; jenjang</div>
            <div class="ai-doc-export">Download PPTX</div>
          </div>
        </div>

        <!-- VS comparison -->
        <div class="ai-vs-wrap">
          <div class="ai-vs-label">EduRaport AI vs Aplikasi Generate Lepas</div>
          <div class="ai-vs-grid">
            <div class="ai-vs-header">
              <div>Aspek</div>
              <div class="ai-vs-col-edu">EduRaport AI</div>
              <div class="ai-vs-col-other">Aplikasi Lepas</div>
            </div>
            <div class="ai-vs-row">
              <div>Konteks CP/TP</div>
              <div class="ai-vs-yes"><Check :size="14" /> Otomatis dari sistem</div>
              <div class="ai-vs-no"><X :size="14" /> Ketik manual tiap kali</div>
            </div>
            <div class="ai-vs-row">
              <div>Penyimpanan hasil</div>
              <div class="ai-vs-yes"><Check :size="14" /> DB terelasi</div>
              <div class="ai-vs-no"><X :size="14" /> Download lalu lepas</div>
            </div>
            <div class="ai-vs-row">
              <div>Pemakaian ulang</div>
              <div class="ai-vs-yes"><Check :size="14" /> Bank materi sekolah</div>
              <div class="ai-vs-no"><X :size="14" /> Tidak ada</div>
            </div>
            <div class="ai-vs-row">
              <div>Soal → Penilaian</div>
              <div class="ai-vs-yes"><Check :size="14" /> Tertaut langsung</div>
              <div class="ai-vs-no"><X :size="14" /> Terputus</div>
            </div>
            <div class="ai-vs-row">
              <div>Konsistensi kurikulum</div>
              <div class="ai-vs-yes"><Check :size="14" /> Terikat TP &amp; update kurikulum</div>
              <div class="ai-vs-no"><X :size="14" /> Manual</div>
            </div>
          </div>
        </div>

        <div style="text-align:center; margin-top: 40px;">
          <a href="/login" class="btn-section-cta">
            <span>Coba AI Asisten Guru Gratis</span>
            <ArrowRight :size="16" />
          </a>
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS (Hairline Step Ledger) -->
    <section class="section how-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Dari Input Nilai ke Raport dalam 3 Langkah</h2>
        </div>
        <div class="steps-ledger">
          <div class="step-cell">
            <div class="step-head">
              <span class="step-code">LANGKAH 01</span>
              <Palette :size="18" class="step-lucide" />
            </div>
            <h3>Rancang Template</h3>
            <p>Desain format raport sekolah Anda menggunakan Visual Builder drag-and-drop. Pilih dari 14 widget premium, atur tata letak, dan simpan sebagai template reusable.</p>
          </div>
          <div class="step-cell">
            <div class="step-head">
              <span class="step-code">LANGKAH 02</span>
              <Pencil :size="18" class="step-lucide" />
            </div>
            <h3>Input &amp; Hitung Nilai</h3>
            <p>Guru input nilai per komponen (UH, UTS, UAS, Proyek). Sistem kalkulasi nilai akhir otomatis dengan bobot yang telah dikonfigurasi. Import bulk via Excel pun tersedia.</p>
          </div>
          <div class="step-cell">
            <div class="step-head">
              <span class="step-code">LANGKAH 03</span>
              <FileText :size="18" class="step-lucide" />
            </div>
            <h3>Generate &amp; Distribusi</h3>
            <p>Cetak raport PDF per siswa atau bulk seluruh kelas dengan satu klik. Raport otomatis tersedia di portal orang tua lengkap dengan QR code autentikasi.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SCHOOL LEVELS (Hairline Academic Level Prospectus) -->
    <section id="jenjang" class="section levels-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Satu Platform untuk Semua Jenjang Pendidikan</h2>
          <p class="section-sub">Dari TK hingga SMA, EduRaport menyediakan format penilaian dan raport yang sesuai dengan kebutuhan masing-masing jenjang.</p>
        </div>
        <div class="levels-ledger">
          <div v-for="l in levels" :key="l.name" class="level-cell">
            <div class="level-code">{{ l.code }}</div>
            <h3 class="level-name">{{ l.name }}</h3>
            <p class="level-desc">{{ l.desc }}</p>
            <div class="level-meta-row">
              <span class="scale-label">Skala:</span>
              <span class="scale-val">{{ l.scale }}</span>
            </div>
            <div class="level-special">{{ l.special }}</div>
          </div>
        </div>
        <div class="curriculum-tags">
          <div class="curriculum-label">Kurikulum yang Didukung:</div>
          <div class="tags">
            <span v-for="c in curriculums" :key="c" class="tag">{{ c }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- PERSONAS (Role Matrix Directory) -->
    <section class="section personas-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Dirancang untuk Setiap Peran di Sekolah</h2>
        </div>
        <div class="personas-directory">
          <div v-for="p in personas" :key="p.role" class="persona-row">
            <div class="persona-left">
              <span class="persona-code">{{ p.code }}</span>
              <h3 class="persona-role">{{ p.role }}</h3>
            </div>
            <p class="persona-desc">{{ p.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- WHY EDURAPORT -->
    <section id="kenapa" class="section comparison-section">
      <div class="container">
        <div class="two-col">
          <div class="comparison-text">
            <h2 class="section-title" style="text-align:left">Mengapa Memilih EduRaport?</h2>
            <p class="section-sub" style="text-align:left;margin:0 0 28px 0">Kami satu-satunya platform yang secara khusus melayani kebutuhan mendalam sekolah swasta Indonesia — dari TK hingga SMA — dengan raport yang benar-benar fleksibel dan terintegrasi penuh dengan keuangan.</p>
            <div class="diff-list">
              <div class="diff-item"><Check class="diff-check" :size="16" /><div><strong>TK/PAUD mendalam</strong> — Format narasi, multi-skala, rekapitulasi kelas persis seperti yang Anda butuhkan</div></div>
              <div class="diff-item"><Check class="diff-check" :size="16" /><div><strong>Visual Template Builder</strong> — Desain raport sesuai branding sekolah tanpa bantuan tim IT</div></div>
              <div class="diff-item"><Check class="diff-check" :size="16" /><div><strong>Raport + Keuangan + Portal Ortu</strong> — Satu paket terpadu, harga terjangkau</div></div>
              <div class="diff-item"><Check class="diff-check" :size="16" /><div><strong>Multi-unit Yayasan</strong> — Kelola TK + SD + SMP + SMA dalam satu akun yayasan</div></div>
              <div class="diff-item"><Check class="diff-check" :size="16" /><div><strong>Support WA &lt; 2 jam</strong> — Tim kami responsif membantu onboarding Anda hingga go-live</div></div>
            </div>
          </div>
          <div class="comparison-table-wrap">
            <h3 class="ct-title">EduRaport vs. Kompetitor</h3>
            <table class="comparison-table">
              <thead>
                <tr>
                  <th>Fitur</th>
                  <th class="th-us">EduRaport</th>
                  <th style="text-align:center">Lainnya</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="c in comparisons" :key="c.feature">
                  <td>{{ c.feature }}</td>
                  <td class="td-us">
                    <span class="td-icon-wrap"><Check v-if="c.eduraport" :size="16" /><X v-else :size="16" /></span>
                  </td>
                  <td class="td-other">
                    <span class="td-icon-wrap"><Check v-if="c.competitor" :size="16" /><X v-else :size="16" /></span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- PRICING -->
    <section id="harga" class="section pricing-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Terjangkau untuk Semua Skala Sekolah</h2>
          <p class="section-sub">Mulai dari sekolah kecil hingga yayasan besar — ada paket yang sesuai kebutuhan Anda.</p>
        </div>
        <div class="pricing-grid">
          <div class="price-card">
            <div class="price-badge-wrap"><span class="price-badge-tier">Starter</span></div>
            <div class="price-target">TK / SD Kecil</div>
            <div class="price-amount">Rp 500.000<span>/bulan</span></div>
            <div class="price-note">per sekolah, hingga 150 siswa</div>
            <ul class="price-features">
              <li>E-Raport TK, SD (PDF)</li>
              <li>Input nilai &amp; gradebook dasar</li>
              <li>Template raport visual builder</li>
              <li>Manajemen data siswa</li>
              <li>Portal orang tua (read-only)</li>
              <li>Manajemen SPP dasar</li>
              <li>Support WhatsApp</li>
            </ul>
            <a href="/login" class="btn-price-outline">Mulai Gratis 3 Bulan →</a>
          </div>
          <div class="price-card featured">
            <div class="price-badge-wrap"><span class="price-badge-tier featured-badge">Paling Populer</span></div>
            <div class="price-target">Sekolah Menengah</div>
            <div class="price-amount">Rp 1.200.000<span>/bulan</span></div>
            <div class="price-note">per sekolah, hingga 500 siswa</div>
            <ul class="price-features">
              <li>Semua fitur Starter</li>
              <li>E-Raport SMP &amp; SMA</li>
              <li>Gradebook Engine berbobot</li>
              <li>Jadwal pelajaran + conflict detection</li>
              <li>PPDB Online terintegrasi</li>
              <li>Perizinan &amp; guru pengganti</li>
              <li>Dashboard Eksekutif</li>
              <li>Keuangan lengkap (BOS, jurnal)</li>
              <li>Notifikasi WhatsApp</li>
            </ul>
            <a href="/login" class="btn-price-primary">Mulai Gratis 3 Bulan →</a>
          </div>
          <div class="price-card">
            <div class="price-badge-wrap"><span class="price-badge-tier">Enterprise</span></div>
            <div class="price-target">Yayasan Multi-Unit</div>
            <div class="price-amount">Custom<span></span></div>
            <div class="price-note">disesuaikan jumlah unit &amp; siswa</div>
            <ul class="price-features">
              <li>Semua fitur Professional</li>
              <li>Dashboard yayasan konsolidasi</li>
              <li>Multi-unit (TK+SD+SMP+SMA)</li>
              <li>White-label mobile app</li>
              <li>Integrasi Dapodik &amp; EMIS</li>
              <li>API publik integrasi pihak ke-3</li>
              <li>Dedicated customer success</li>
              <li>SLA &amp; onboarding premium</li>
            </ul>
            <a href="/login" class="btn-price-outline">Jadwalkan Konsultasi →</a>
          </div>
        </div>
        <div class="pricing-note">
          <span>Pilot gratis 3 bulan khusus TK/PAUD</span>
          <span>·</span>
          <span>Referral: rekomendasikan sekolah lain, dapatkan 1 bulan gratis</span>
          <span>·</span>
          <span>Partnership yayasan NU, Muhammadiyah, dan Pesantren tersedia</span>
        </div>

        <!-- Pricing FAQ Accordion (100% Match with JSON-LD Schema) -->
        <div class="pricing-faq-wrap">
          <div class="faq-header">
            <h3 class="faq-title">Pertanyaan Seputar Harga &amp; Layanan</h3>
            <p class="faq-sub">Informasi lengkap lisensi, biaya implementasi, dan kemudahan berlangganan EduRaport.</p>
          </div>
          <div class="faq-list">
            <div 
              v-for="(faq, idx) in pricingFaqs" 
              :key="idx" 
              class="faq-item"
              :class="{ 'faq-open': activeFaq === idx }"
            >
              <button 
                type="button"
                class="faq-trigger"
                :aria-expanded="activeFaq === idx"
                @click="toggleFaq(idx)"
              >
                <span class="faq-q-text">{{ faq.q }}</span>
                <ChevronDown class="faq-chevron" :size="18" />
              </button>
              <div v-show="activeFaq === idx" class="faq-answer">
                <p>{{ faq.a }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section testimonials-section">
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Dipercaya oleh Sekolah di Seluruh Indonesia</h2>
        </div>
        <div class="testimonials-grid">
          <div class="testi-card">
            <div class="testi-quote">"Akhirnya ada platform yang benar-benar paham kebutuhan TK. Format narasi, skala BB/MB/BSH/BSB, semua tersedia. Guru-guru kami sangat terbantu dan proses pengisian raport jadi 10x lebih cepat!"</div>
            <div class="testi-author">
              <div class="testi-monogram">KA</div>
              <div>
                <div class="testi-name">Kepala TK Al-Falah</div>
                <div class="testi-school">Karanganyar, Jawa Tengah</div>
              </div>
            </div>
          </div>
          <div class="testi-card">
            <div class="testi-quote">"Visual Template Builder sungguh luar biasa. Kami bisa desain raport sesuai identitas sekolah kami dalam waktu 1 jam. Dulu butuh berhari-hari dan harus bayar desainer grafis."</div>
            <div class="testi-author">
              <div class="testi-monogram">WA</div>
              <div>
                <div class="testi-name">Wakasek Kurikulum SDIT Annur</div>
                <div class="testi-school">Bekasi, Jawa Barat</div>
              </div>
            </div>
          </div>
          <div class="testi-card">
            <div class="testi-quote">"Modul PPDB Online mengubah cara kami menerima siswa baru. Tidak perlu kertas lagi — semua dari pendaftaran hingga pengumuman penerimaan dilakukan secara digital."</div>
            <div class="testi-author">
              <div class="testi-monogram">ST</div>
              <div>
                <div class="testi-name">Staf TU SMP Islam Terpadu</div>
                <div class="testi-school">Surabaya, Jawa Timur</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FINAL CTA -->
    <section class="cta-final">
      <div class="container cta-content">
        <h2 class="cta-title">Siap Transformasi Digital Sekolah Anda?</h2>
        <p class="cta-sub">Bergabung bersama sekolah-sekolah progresif yang telah menggunakan EduRaport. Setup dalam 7 hari, tanpa tim IT, tanpa biaya tersembunyi.</p>
        <div class="cta-actions">
          <a href="/login" class="btn-cta-primary">
            <span>Mulai Gratis 3 Bulan</span>
            <ArrowRight :size="16" />
          </a>
          <a href="/register" class="btn-cta-secondary">
            <span>Daftar Akun Yayasan</span>
          </a>
        </div>
        <div class="cta-guarantees">
          <span>Tanpa kartu kredit</span>
          <span>·</span>
          <span>Onboarding gratis</span>
          <span>·</span>
          <span>Data aman &amp; terenkripsi</span>
          <span>·</span>
          <span>Support WA responsif</span>
        </div>
      </div>
    </section>
    </main>

    <!-- FOOTER -->
    <footer class="footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <div class="footer-logo">
            <div class="footer-logo-icon">ER</div>
            <div>
              <div class="footer-logo-name">EduRaport</div>
              <div class="footer-logo-tag">Portal E-Raport Terintegrasi</div>
            </div>
          </div>
          <p class="footer-desc">Platform SaaS cloud untuk E-Raport, manajemen akademik, dan keuangan sekolah. Melayani TK hingga SMA di seluruh Indonesia.</p>
        </div>
        <div class="footer-links">
          <div class="footer-col">
            <h4>Produk</h4>
            <a href="#fitur">Fitur Lengkap</a>
            <a href="#jenjang">Jenjang Pendidikan</a>
            <a href="#harga">Harga</a>
            <a href="/login">Login Portal</a>
          </div>
          <div class="footer-col">
            <h4>Solusi Terpadu</h4>
            <a href="/solusi/portal-orang-tua">Portal Orang Tua</a>
            <a href="/solusi/pesantren">Pondok Pesantren</a>
            <a href="/solusi/tk-paud">TK &amp; PAUD</a>
            <a href="/solusi/yayasan-multi-unit">Yayasan Multi-Unit</a>
            <a href="/solusi/kurikulum-merdeka">Kurikulum Merdeka 2025</a>
          </div>
          <div class="footer-col">
            <h4>Informasi &amp; Referensi</h4>
            <a href="#kenapa">Tentang EduRaport</a>
            <a href="/vs/skoola">EduRaport vs Skoola</a>
            <a href="/vs/e-rapor-kemendikbud">EduRaport vs e-Rapor</a>
            <a href="/register">Registrasi Yayasan</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div class="container footer-bottom-inner">
          <span>© 2026 EduRaport. Hak cipta dilindungi.</span>
          <span>Dirancang untuk tata kelola pendidikan Indonesia</span>
        </div>
      </div>
    </footer>

  </div>
</template>

<style scoped>
.landing-page {
  --bg-main: #F7F6F1;
  --bg-secondary: #EFECE4;
  --text-main: #0F172A;
  --text-secondary: #334155;
  --text-muted: #475569;
  --border-color: #DEDAD0;
  --border-strong: #C9C4B8;

  --nav-bg: rgba(253, 252, 249, 0.94);
  --nav-text: #334155;
  --nav-text-hover: #0F2942;
  --nav-shadow: 0 2px 12px rgba(15, 23, 42, 0.04);

  --card-bg: #FDFCF9;
  --card-hover: #F2EFE7;

  --btn-ghost-text: #334155;
  --btn-ghost-hover-bg: rgba(15, 41, 66, 0.06);
  --btn-primary-bg: #0F2942;
  --btn-primary-text: #FFFFFF;

  --mockup-bg: #FDFCF9;
  --mockup-header: #EFECE4;
  --gauge-track: #DEDAD0;

  --grid-line: rgba(15, 41, 66, 0.05);

  --exec-bg: #F7F6F1;
  --exec-panel: #FDFCF9;
  --exec-text: #0F172A;
  --exec-border: #DEDAD0;

  font-family: 'Public Sans', system-ui, sans-serif;
  background: var(--bg-main);
  color: var(--text-main);
  overflow-x: hidden;
}

:global(html.dark) .landing-page {
  --bg-main: #0D1117;
  --bg-secondary: #131820;
  --text-main: #F1F5F9;
  --text-secondary: #CBD5E1;
  --text-muted: #94A3B8;
  --border-color: #252D3D;
  --border-strong: #334155;

  --nav-bg: rgba(19, 24, 32, 0.94);
  --nav-text: #CBD5E1;
  --nav-text-hover: #FFFFFF;
  --nav-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);

  --card-bg: #131820;
  --card-hover: #1A202B;

  --btn-ghost-text: #CBD5E1;
  --btn-ghost-hover-bg: rgba(255, 255, 255, 0.08);
  --btn-primary-bg: #1D4ED8;
  --btn-primary-text: #FFFFFF;

  --mockup-bg: #131820;
  --mockup-header: #1A202B;
  --gauge-track: #27272A;

  --grid-line: rgba(255, 255, 255, 0.04);

  --exec-bg: #0D1117;
  --exec-panel: #131820;
  --exec-text: #F1F5F9;
  --exec-border: #252D3D;
}

.theme-toggle-btn {
  background: transparent;
  border: 1px solid var(--border-color);
  color: var(--text-secondary);
  cursor: pointer;
  padding: 7px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  transition: background-color 0.15s, color 0.15s;
  margin-right: 4px;
}
.theme-toggle-btn:hover {
  color: var(--text-main);
  background: var(--card-hover);
}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
}
.gradient-text {
  color: #1D4ED8;
}
html.dark .gradient-text {
  color: #60A5FA;
}

/* NAV */
.nav-wrapper {
  position: fixed;
  top: 0; left: 0; right: 0;
  z-index: 100;
  background: var(--nav-bg);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid var(--border-color);
}
.nav-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.nav-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}
.logo-icon {
  font-family: 'Bitter', Georgia, serif;
  font-size: 13px;
  font-weight: 700;
  background: #0F2942;
  color: #F7F6F1;
  width: 36px; height: 36px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.logo-name { font-family: 'Bitter', Georgia, serif; font-size: 17px; font-weight: 700; color: var(--text-main); letter-spacing: -0.02em; }
.logo-tagline { font-size: 9px; font-weight: 700; color: #B45309; letter-spacing: 1.2px; text-transform: uppercase; }
.nav-links { display: flex; gap: 32px; }
.nav-links a { color: var(--text-secondary); text-decoration: none; font-size: 14px; font-weight: 600; transition: color 0.15s; }
.nav-links a:hover { color: var(--nav-text-hover); }
.nav-cta { display: flex; align-items: center; gap: 10px; }
.btn-ghost { color: var(--btn-ghost-text); text-decoration: none; font-size: 14px; font-weight: 600; padding: 8px 12px; border-radius: 6px; transition: background-color 0.15s, color 0.15s; }
.btn-ghost:hover { color: var(--text-main); background: var(--btn-ghost-hover-bg); }
.btn-primary-sm {
  background: var(--btn-primary-bg);
  color: #ffffff; text-decoration: none; font-size: 13px; font-weight: 700;
  padding: 8px 16px; border-radius: 6px; transition: background-color 0.15s;
}
.btn-primary-sm:hover { background: #163A5C; }
.mobile-menu-btn {
  display: none; flex-direction: column; gap: 5px;
  background: none; border: none; cursor: pointer; padding: 6px;
}
.mobile-menu-btn span { display: block; width: 22px; height: 2px; background: var(--text-secondary); border-radius: 1px; }
.mobile-menu {
  display: flex; flex-direction: column;
  padding: 16px 24px 24px; gap: 12px;
  border-top: 1px solid var(--border-color);
  background: var(--card-bg);
}
.mobile-menu a { color: var(--text-secondary); text-decoration: none; font-size: 15px; font-weight: 600; }

/* HERO */
.hero {
  position: relative;
  display: flex;
  align-items: center;
  padding: 90px 24px 56px;
  border-bottom: 1px solid var(--border-color);
  background: var(--bg-main);
}
.hero-content {
  max-width: 1200px; margin: 0 auto; width: 100%; position: relative; z-index: 1;
}
.hero-title {
  font-family: 'Bitter', Georgia, serif;
  font-size: clamp(28px, 5vw, 54px); font-weight: 700;
  line-height: 1.12; letter-spacing: -0.025em; color: var(--text-main); margin-bottom: 16px; max-width: 840px;
}
.hero-em { color: #1D4ED8; }
html.dark .hero-em { color: #93C5FD; }
.hero-sub { font-size: 16.5px; line-height: 1.65; color: var(--text-secondary); max-width: 620px; margin-bottom: 24px; }
.hero-ctas { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 20px; }
.btn-hero-primary,
.btn-section-cta {
  display: inline-flex; align-items: center; gap: 8px;
  background: #0F2942; color: #ffffff; text-decoration: none;
  font-size: 15px; font-weight: 700; padding: 14px 26px; border-radius: 6px;
  transition: background-color 0.15s;
}
.btn-hero-primary:hover,
.btn-section-cta:hover { background: #163A5C; }
html.dark .btn-hero-primary,
html.dark .btn-section-cta { background: #1D4ED8; }
html.dark .btn-hero-primary:hover,
html.dark .btn-section-cta:hover { background: #1E40AF; }
.btn-hero-outline {
  border: 1px solid var(--border-strong); background: var(--card-bg); color: var(--text-main); text-decoration: none;
  font-size: 15px; font-weight: 600; padding: 14px 26px; border-radius: 6px;
  transition: background-color 0.15s, border-color 0.15s;
}
.btn-hero-outline:hover { background: var(--card-hover); border-color: #0F2942; }
.hero-trust { display: flex; gap: 18px; flex-wrap: wrap; align-items: center; font-size: 13px; font-weight: 600; color: var(--text-muted); margin-bottom: 44px; }
.trust-item { display: inline-flex; align-items: center; gap: 6px; }
.trust-check { color: #047857; flex-shrink: 0; }
html.dark .trust-check { color: #34D399; }
.hero-colophon { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-muted); padding-left: 12px; border-left: 1px solid var(--border-strong); }

/* EXECUTIVE DASHBOARD MOCKUP PREVIEW */
.exec-window {
  background: var(--bg-main);
  border: 1px solid var(--border-strong);
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 20px 44px rgba(15, 23, 42, 0.12);
  max-width: 1040px;
}
.exec-titlebar {
  background: var(--mockup-header);
  padding: 10px 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  border-bottom: 1px solid var(--exec-border);
}
.exec-bar-seal {
  width: 22px; height: 22px; border-radius: 4px;
  background: #0F2942; color: #F7F6F1;
  font-family: 'Bitter', Georgia, serif; font-size: 9px; font-weight: 700;
  display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.exec-url {
  font-size: 11px;
  color: var(--text-muted);
  font-family: 'JetBrains Mono', monospace;
  background: var(--card-bg);
  padding: 3px 12px;
  border-radius: 4px;
  border: 1px solid var(--border-color);
  flex: 1;
}
.exec-body {
  display: flex;
  height: 500px;
  overflow: hidden;
}

/* Sidebar mockup */
.exec-sidebar {
  width: 196px;
  background: #0F2942;
  color: #E2E8F0;
  border-right: 1px solid #1E3A5F;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-shrink: 0;
}
.exec-logo-area {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid rgba(255,255,255,0.12);
}
.exec-logo-icon {
  background: #F7F6F1;
  color: #0F2942;
  width: 26px;
  height: 26px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
}
.exec-logo-name {
  font-family: 'Bitter', Georgia, serif;
  font-size: 13px;
  font-weight: 700;
  color: #FFFFFF;
  line-height: 1;
}
.exec-logo-tag {
  font-size: 8px;
  font-weight: 700;
  color: #FCD34D;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 2px;
}
.exec-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.exec-nav-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 10px;
  border-radius: 5px;
  font-size: 10.5px;
  font-weight: 600;
  color: #CBD5E1;
}
.exec-nav-item.active {
  background: #1D4ED8;
  color: #FFFFFF;
}
.exec-nav-icon { font-size: 12px; }
.exec-sidebar-footer {
  border-top: 1px solid rgba(255,255,255,0.12);
  padding-top: 10px;
  margin-top: 12px;
}
.exec-user-info {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.exec-user-text { text-align: left; }
.exec-username {
  font-size: 10px;
  font-weight: 700;
  color: #FFFFFF;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 110px;
}
.exec-userrole {
  font-size: 8px;
  font-weight: 700;
  color: #93C5FD;
  text-transform: uppercase;
  margin-top: 1px;
}
.exec-avatar-circle {
  width: 24px;
  height: 24px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.14);
  border: 1px solid rgba(255, 255, 255, 0.25);
  color: #FFFFFF;
  font-size: 9px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Main Dashboard Mockup Container */
.exec-main {
  flex: 1;
  padding: 16px;
  background: var(--bg-main);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: left;
}
.exec-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--exec-border);
  padding-bottom: 10px;
}
.exec-topbar-title {
  font-family: 'Bitter', Georgia, serif;
  font-size: 14px;
  font-weight: 700;
  color: var(--text-main);
  display: flex;
  align-items: center;
  gap: 6px;
}
.exec-topbar-sub {
  font-size: 9px;
  color: var(--text-muted);
  margin-top: 2px;
}
.exec-topbar-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}
.exec-ctrl-dropdown {
  background: var(--exec-panel);
  border: 1px solid var(--exec-border);
  border-radius: 5px;
  padding: 4px 8px;
  font-size: 9.5px;
  color: var(--text-muted);
  display: flex;
  align-items: center;
  gap: 4px;
}
.exec-ctrl-lbl { font-weight: 700; }
.exec-ctrl-val { color: var(--text-main); font-weight: 700; }
.exec-btn-primary {
  background: #0F2942;
  color: #FFFFFF;
  font-size: 9.5px;
  font-weight: 700;
  padding: 4.5px 10px;
  border-radius: 5px;
}

.exec-config-strip {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: var(--exec-panel);
  border: 1px solid var(--exec-border);
  border-radius: 6px;
  padding: 10px 14px;
}
.exec-cfg-title { font-size: 10.5px; font-weight: 700; color: var(--text-main); }
.exec-cfg-sub { font-size: 8.5px; color: var(--text-muted); margin-top: 1px; }
.exec-cfg-actions { display: flex; gap: 6px; }
.exec-btn-outline {
  background: var(--exec-panel);
  border: 1px solid var(--border-strong);
  color: var(--text-main);
  font-size: 9px;
  font-weight: 700;
  padding: 4.5px 10px;
  border-radius: 5px;
}
.exec-btn-solid {
  background: #0F2942;
  border: none;
  color: #FFFFFF;
  font-size: 9px;
  font-weight: 700;
  padding: 4.5px 10px;
  border-radius: 5px;
}

.exec-briefing {
  background: #0F2942;
  border: 1px solid #1E3A5F;
  border-radius: 6px;
  padding: 14px 16px;
  color: #FFFFFF;
}
.exec-briefing-badge {
  display: inline-block;
  font-family: 'JetBrains Mono', monospace;
  color: #FCD34D;
  font-size: 8.5px;
  font-weight: 700;
  letter-spacing: 0.5px;
}
.exec-briefing-welcome {
  font-family: 'Bitter', Georgia, serif;
  font-size: 13px;
  font-weight: 700;
  color: #FFFFFF;
  margin-top: 4px;
}
.exec-briefing-text {
  font-size: 10.5px;
  color: #E2E8F0;
  line-height: 1.5;
  margin-top: 4px;
}
.exec-briefing-text .good {
  color: #A7F3D0;
  background: rgba(4, 120, 87, 0.35);
  padding: 1px 4px;
  border-radius: 3px;
  font-weight: 700;
}
.exec-briefing-text .bad {
  color: #FECACA;
  background: rgba(185, 28, 28, 0.35);
  padding: 1px 4px;
  border-radius: 3px;
  font-weight: 700;
}

.exec-gauges-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}
.exec-gauge-card {
  background: var(--exec-panel);
  border: 1px solid var(--exec-border);
  border-radius: 6px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.exec-gauge-title {
  font-size: 9.5px;
  font-weight: 700;
  text-transform: uppercase;
  color: var(--text-muted);
  letter-spacing: 0.5px;
  margin-bottom: 8px;
  text-align: center;
}
.exec-gauge-body { display: flex; flex-direction: column; align-items: center; position: relative; }
.exec-gauge-circle { position: relative; width: 120px; height: 65px; }
.exec-svg-gauge { width: 120px; height: 60px; }
.exec-gauge-val {
  position: absolute; bottom: 0; left: 0; right: 0; text-align: center;
  font-family: 'JetBrains Mono', monospace; font-size: 18px; font-weight: 700;
}
.exec-gauge-val.text-emerald { color: #047857; }
.exec-gauge-val.text-amber { color: #B45309; }
html.dark .exec-gauge-val.text-emerald { color: #34D399; }
html.dark .exec-gauge-val.text-amber { color: #FBBF24; }
.exec-gauge-label {
  font-size: 8px; font-weight: 700; text-transform: uppercase;
  color: var(--text-muted); letter-spacing: 0.5px; margin-top: 4px;
}

.exec-bottom-layout {
  display: grid;
  grid-template-columns: 2.2fr 1fr;
  gap: 12px;
  align-items: start;
}
.exec-section-title { font-size: 11px; font-weight: 700; color: var(--text-main); margin-bottom: 8px; }
.exec-metrics-side { display: flex; flex-direction: column; }
.exec-metrics-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.exec-mcard {
  background: var(--exec-panel);
  border: 1px solid var(--exec-border);
  border-radius: 6px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  position: relative;
  min-height: 120px;
}
.exec-mcard.alarm { border-color: #DC2626; }
.exec-mcard-alarm-bar { display: none; }
.exec-mcard-header { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; }
.exec-mcard-fresh { font-family: 'JetBrains Mono', monospace; font-size: 7px; font-weight: 700; color: var(--text-muted); }
.exec-mcard-title { font-size: 9.5px; font-weight: 700; color: var(--text-secondary); margin-top: 2px; width: 100%; }
.exec-alarm-indicator { position: absolute; right: 10px; top: 10px; font-size: 10px; }
.exec-mcard-value { font-family: 'JetBrains Mono', monospace; font-size: 19px; font-weight: 700; color: var(--text-main); margin: 6px 0; }
.exec-mcard-value.text-rose { color: #B91C1C; }
html.dark .exec-mcard-value.text-rose { color: #F87171; }
.exec-mcard-payload {
  background: var(--bg-main);
  border: 1px solid var(--exec-border);
  border-radius: 4px;
  padding: 6px;
  font-size: 8.5px;
  color: var(--text-secondary);
}
.exec-mcard-payload.text-rose { color: #B91C1C; }
html.dark .exec-mcard-payload.text-rose { color: #F87171; }
.exec-mcard-row { display: flex; justify-content: space-between; font-weight: 700; }
.exec-mcard-subrow { font-size: 7.5px; font-weight: 700; margin-top: 1px; }
.exec-mcard-footer {
  display: flex; justify-content: space-between;
  border-top: 1px solid var(--exec-border);
  padding-top: 6px; margin-top: 8px;
}
.exec-btn-mcard { display: inline-flex; align-items: center; gap: 3px; background: transparent; border: none; font-size: 8.5px; font-weight: 700; color: var(--text-muted); padding: 0; cursor: pointer; }
.exec-btn-mcard.text-blue { color: #1D4ED8; }
html.dark .exec-btn-mcard.text-blue { color: #60A5FA; }
.exec-btn-mcard.text-rose { color: #B91C1C; }
html.dark .exec-btn-mcard.text-rose { color: #F87171; }

.exec-rules-side { display: flex; flex-direction: column; }
.exec-rules-card {
  background: var(--exec-panel);
  border: 1px solid var(--exec-border);
  border-radius: 6px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.exec-rules-header { display: flex; align-items: center; gap: 8px; border-bottom: 1px solid var(--exec-border); padding-bottom: 8px; }
.exec-rules-icon { font-size: 14px; }
.exec-rules-title { font-size: 10px; font-weight: 700; color: var(--text-main); }
.exec-rules-desc { font-size: 8px; color: var(--text-muted); margin-top: 1px; }
.exec-rules-list { display: flex; flex-direction: column; gap: 6px; }
.exec-rule-item {
  display: flex; justify-content: space-between; align-items: center;
  background: var(--bg-main); border: 1px solid var(--exec-border); border-radius: 4px; padding: 6px 8px; text-align: left;
}
.exec-rule-name { font-size: 9px; font-weight: 700; color: var(--text-secondary); }
.exec-rule-formula { font-size: 7.5px; color: var(--text-muted); font-weight: 700; text-transform: uppercase; margin-top: 1px; }
.exec-rule-edit { background: transparent; border: none; font-size: 8px; padding: 0; }

@media (max-width: 768px) {
  .exec-sidebar { display: none; }
  .exec-body { height: auto; }
  .exec-gauges-grid { grid-template-columns: 1fr; }
  .exec-bottom-layout { grid-template-columns: 1fr; }
  .exec-rules-side { display: none; }
}
@media (max-width: 480px) {
  .exec-metrics-grid { grid-template-columns: 1fr; }
  .exec-topbar { flex-direction: column; align-items: flex-start; gap: 8px; }
}

/* STATS LEDGER STRIP */
.stats-band { background: var(--card-bg); border-bottom: 1px solid var(--border-color); }
.stats-ledger { display: grid; grid-template-columns: repeat(4, 1fr); border-left: 1px solid var(--border-color); border-right: 1px solid var(--border-color); }
.stat-cell { padding: 28px 24px; border-right: 1px solid var(--border-color); }
.stat-cell:last-child { border-right: none; }
.stat-val { font-family: 'JetBrains Mono', monospace; font-size: 32px; font-weight: 700; color: #0F2942; letter-spacing: -0.03em; line-height: 1; }
html.dark .stat-val { color: #93C5FD; }
.stat-label { font-size: 13.5px; color: var(--text-main); font-weight: 700; margin-top: 8px; }
.stat-unit { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-muted); margin-top: 3px; }

/* SECTIONS */
.section { padding: 84px 0; }
.section-header { text-align: center; margin-bottom: 48px; }
.section-title { font-family: 'Bitter', Georgia, serif; font-size: clamp(26px, 3.8vw, 40px); font-weight: 700; letter-spacing: -0.02em; color: var(--text-main); line-height: 1.18; margin-bottom: 14px; }
.section-sub { font-size: 16px; color: var(--text-muted); line-height: 1.7; max-width: 620px; margin: 0 auto; }

/* FEATURES (Hairline Directory) */
.features-section { background: var(--bg-main); }
.features-ledger {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 1px; background: var(--border-color);
  border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden;
}
.feature-cell { background: var(--card-bg); padding: 26px 24px; transition: background-color 0.15s; }
.feature-cell:hover { background: var(--card-hover); }
.fc-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 12px; }
.fc-code { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; color: #1D4ED8; }
html.dark .fc-code { color: #60A5FA; }
.fc-tag { font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: 700; background: #0F2942; color: #FFFFFF; padding: 2px 7px; border-radius: 3px; letter-spacing: 0.06em; }
.fc-title { font-family: 'Bitter', Georgia, serif; font-size: 16px; font-weight: 700; color: var(--text-main); margin-bottom: 8px; }
.fc-desc { font-size: 13.5px; line-height: 1.65; color: var(--text-muted); }

/* HOW IT WORKS (Hairline Step Ledger) */
.how-section { background: var(--bg-secondary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); }
.steps-ledger {
  display: grid; grid-template-columns: repeat(3, 1fr);
  gap: 1px; background: var(--border-color);
  border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden;
}
.step-cell { padding: 30px 26px; background: var(--card-bg); }
.step-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 14px; }
.step-code { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; color: #B45309; letter-spacing: 0.05em; }
html.dark .step-code { color: #FBBF24; }
.step-lucide { color: #0F2942; }
html.dark .step-lucide { color: #93C5FD; }
.step-cell h3 { font-family: 'Bitter', Georgia, serif; font-size: 18px; font-weight: 700; color: var(--text-main); margin-bottom: 10px; }
.step-cell p { font-size: 14px; color: var(--text-muted); line-height: 1.65; }

/* LEVELS (Academic Level Prospectus Ledger) */
.levels-section { background: var(--bg-main); }
.levels-ledger {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 1px; background: var(--border-color);
  border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden; margin-bottom: 28px;
}
.level-cell { background: var(--card-bg); padding: 24px 20px; display: flex; flex-direction: column; gap: 8px; }
.level-code { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; color: #1D4ED8; }
html.dark .level-code { color: #60A5FA; }
.level-name { font-family: 'Bitter', Georgia, serif; font-size: 17px; font-weight: 700; color: var(--text-main); }
.level-desc { font-size: 13px; color: var(--text-muted); line-height: 1.5; }
.level-meta-row { display: inline-flex; align-items: center; gap: 6px; background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 4px; padding: 4px 9px; width: fit-content; margin-top: 4px; }
.scale-label { font-size: 10px; color: #0F2942; font-weight: 700; text-transform: uppercase; }
html.dark .scale-label { color: #93C5FD; }
.scale-val { font-size: 11.5px; color: #1D4ED8; font-weight: 600; font-family: 'JetBrains Mono', monospace; }
html.dark .scale-val { color: #60A5FA; }
.level-special { font-size: 12px; color: var(--text-secondary); margin-top: 2px; }
.curriculum-tags { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 20px 24px; display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.curriculum-label { font-size: 13px; color: var(--text-secondary); font-weight: 700; flex-shrink: 0; }
.tags { display: flex; flex-wrap: wrap; gap: 8px; }
.tag { background: var(--bg-secondary); border: 1px solid var(--border-strong); color: var(--text-main); font-size: 12px; font-weight: 600; padding: 5px 12px; border-radius: 4px; }

/* PERSONAS (Role Matrix Directory) */
.personas-section { background: var(--bg-secondary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); }
.personas-directory {
  max-width: 920px; margin: 0 auto;
  background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden;
}
.persona-row {
  display: grid; grid-template-columns: 280px 1fr; gap: 24px; align-items: center;
  padding: 20px 24px; border-bottom: 1px solid var(--border-color);
}
.persona-row:last-child { border-bottom: none; }
.persona-row:hover { background: var(--card-hover); }
.persona-left { display: flex; align-items: center; gap: 14px; }
.persona-code { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; color: #B45309; background: var(--bg-secondary); border: 1px solid var(--border-color); padding: 3px 8px; border-radius: 4px; }
html.dark .persona-code { color: #FBBF24; }
.persona-role { font-family: 'Bitter', Georgia, serif; font-size: 16px; font-weight: 700; color: var(--text-main); }
.persona-desc { font-size: 13.5px; color: var(--text-muted); line-height: 1.6; }

/* COMPARISON */
.comparison-section { background: var(--bg-main); }
.two-col { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
.diff-list { display: flex; flex-direction: column; gap: 16px; }
.diff-item { display: flex; gap: 12px; align-items: flex-start; }
.diff-check { color: #047857; flex-shrink: 0; margin-top: 3px; }
html.dark .diff-check { color: #34D399; }
.diff-item strong { color: var(--text-main); font-weight: 700; }
.diff-item div { font-size: 14px; color: var(--text-muted); line-height: 1.6; }
.comparison-table-wrap { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 8px; overflow-x: auto; }
.ct-title { font-family: 'Bitter', Georgia, serif; font-size: 15px; font-weight: 700; color: var(--text-main); padding: 18px 20px; border-bottom: 1px solid var(--border-color); background: var(--bg-secondary); }
.comparison-table { width: 100%; border-collapse: collapse; font-size: 13px; }
.comparison-table th { padding: 12px 18px; font-size: 11px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; text-align: left; background: var(--card-bg); border-bottom: 1px solid var(--border-strong); }
.th-us { color: #0F2942 !important; text-align: center !important; }
html.dark .th-us { color: #60A5FA !important; }
.comparison-table td { padding: 11px 18px; border-top: 1px solid var(--border-color); color: var(--text-secondary); }
.td-us { text-align: center; color: #047857; font-weight: 700; }
html.dark .td-us { color: #34D399; }
.td-other { text-align: center; color: #B91C1C; }
html.dark .td-other { color: #F87171; }
.td-icon-wrap { display: inline-flex; align-items: center; justify-content: center; }

/* PRICING */
.pricing-section { background: var(--bg-secondary); border-top: 1px solid var(--border-color); border-bottom: 1px solid var(--border-color); }
.pricing-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; margin-bottom: 28px; }
.price-card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 30px 24px; display: flex; flex-direction: column; }
.price-card.featured { background: var(--card-bg); border: 2px solid #0F2942; box-shadow: 0 10px 28px rgba(15, 41, 66, 0.08); }
html.dark .price-card.featured { border-color: #1D4ED8; }
.price-badge-wrap { margin-bottom: 14px; }
.price-badge-tier { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em; color: var(--text-secondary); background: var(--bg-secondary); border: 1px solid var(--border-color); padding: 4px 10px; border-radius: 4px; }
.featured-badge { color: #FFFFFF !important; background: #0F2942 !important; border-color: #0F2942 !important; }
.price-target { font-size: 14px; color: var(--text-muted); font-weight: 500; margin-bottom: 8px; }
.price-amount { font-family: 'JetBrains Mono', monospace; font-size: 28px; font-weight: 700; color: var(--text-main); letter-spacing: -0.02em; margin-bottom: 4px; }
.price-amount span { font-size: 13px; font-weight: 500; color: var(--text-muted); font-family: 'Public Sans', sans-serif; }
.price-note { font-size: 12px; color: var(--text-muted); margin-bottom: 22px; }
.price-features { list-style: none; display: flex; flex-direction: column; gap: 9px; flex: 1; margin-bottom: 24px; }
.price-features li { font-size: 13.5px; color: var(--text-secondary); line-height: 1.5; padding-left: 16px; position: relative; }
.price-features li::before { content: '•'; position: absolute; left: 0; color: #1D4ED8; font-weight: 700; }
html.dark .price-features li::before { color: #60A5FA; }
.btn-price-primary { background: #0F2942; color: #FFFFFF; text-decoration: none; font-size: 14px; font-weight: 700; padding: 12px; border-radius: 6px; text-align: center; display: block; transition: background-color 0.15s; }
.btn-price-primary:hover { background: #163A5C; }
html.dark .btn-price-primary { background: #1D4ED8; }
.btn-price-outline { border: 1px solid var(--border-strong); background: var(--card-bg); color: var(--text-main); text-decoration: none; font-size: 14px; font-weight: 700; padding: 12px; border-radius: 6px; text-align: center; display: block; transition: background-color 0.15s; }
.btn-price-outline:hover { background: var(--card-hover); }
.pricing-note { display: flex; justify-content: center; gap: 20px; flex-wrap: wrap; font-size: 13px; color: var(--text-muted); text-align: center; }

/* PRICING FAQ */
.pricing-faq-wrap { margin-top: 56px; max-width: 860px; margin-left: auto; margin-right: auto; text-align: left; }
.faq-header { text-align: center; margin-bottom: 28px; }
.faq-title { font-family: 'Bitter', Georgia, serif; font-size: 24px; font-weight: 700; color: var(--text-main); margin: 10px 0 6px; }
.faq-sub { font-size: 14px; color: var(--text-muted); }
.faq-list { display: flex; flex-direction: column; gap: 10px; }
.faq-item { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 6px; overflow: hidden; }
.faq-item.faq-open { border-color: #0F2942; }
.faq-trigger { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 16px 20px; background: none; border: none; cursor: pointer; text-align: left; color: var(--text-main); font-size: 15px; font-weight: 600; line-height: 1.4; }
.faq-trigger:hover { color: #1D4ED8; }
.faq-chevron { color: var(--text-muted); flex-shrink: 0; transition: transform 0.2s ease; }
.faq-open .faq-chevron { transform: rotate(180deg); color: #1D4ED8; }
.faq-answer { padding: 14px 20px 16px; font-size: 14px; line-height: 1.7; color: var(--text-secondary); border-top: 1px solid var(--border-color); }

/* TESTIMONIALS */
.testimonials-section { background: var(--bg-main); }
.testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
.testi-card { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 8px; padding: 26px; display: flex; flex-direction: column; gap: 18px; }
.testi-quote { font-size: 14px; line-height: 1.75; color: var(--text-secondary); font-style: italic; flex: 1; }
.testi-author { display: flex; align-items: center; gap: 12px; }
.testi-monogram {
  font-family: 'Bitter', Georgia, serif; font-size: 13px; font-weight: 700;
  width: 40px; height: 40px; background: #0F2942; color: #F7F6F1;
  border-radius: 6px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.testi-name { font-size: 14px; font-weight: 700; color: var(--text-main); }
.testi-school { font-size: 12px; color: var(--text-muted); }

/* FINAL CTA */
.cta-final { position: relative; padding: 88px 24px; text-align: center; background: #0F2942; color: #FFFFFF; border-top: 3px solid #B45309; }
.cta-content { position: relative; z-index: 1; }
.cta-title { font-family: 'Bitter', Georgia, serif; font-size: clamp(28px, 4.5vw, 48px); font-weight: 700; letter-spacing: -0.02em; color: #FFFFFF; line-height: 1.15; margin-bottom: 18px; }
.cta-sub { font-size: 16px; color: #CBD5E1; max-width: 560px; margin: 0 auto 32px; line-height: 1.7; }
.cta-actions { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; margin-bottom: 22px; }
.btn-cta-primary { background: #F7F6F1; color: #0F2942; text-decoration: none; font-size: 16px; font-weight: 700; padding: 15px 32px; border-radius: 6px; display: inline-flex; align-items: center; gap: 8px; transition: background-color 0.15s; }
.btn-cta-primary:hover { background: #FFFFFF; }
.btn-cta-secondary { background: transparent; border: 1px solid rgba(247, 246, 241, 0.4); color: #FFFFFF; text-decoration: none; font-size: 16px; font-weight: 700; padding: 15px 32px; border-radius: 6px; display: inline-flex; align-items: center; gap: 10px; transition: background-color 0.15s; }
.btn-cta-secondary:hover { background: rgba(255, 255, 255, 0.1); }
.cta-guarantees { display: flex; justify-content: center; gap: 14px; flex-wrap: wrap; font-size: 13px; color: #CBD5E1; }

/* FOOTER */
.footer { background: var(--bg-secondary); border-top: 1px solid var(--border-color); padding: 56px 24px 0; }
.footer-inner { display: grid; grid-template-columns: 1.5fr 1fr; gap: 48px; padding-bottom: 44px; border-bottom: 1px solid var(--border-color); }
.footer-logo { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
.footer-logo-icon { font-family: 'Bitter', Georgia, serif; font-size: 15px; font-weight: 700; background: #0F2942; color: #F7F6F1; width: 40px; height: 40px; border-radius: 6px; display: flex; align-items: center; justify-content: center; }
.footer-logo-name { font-family: 'Bitter', Georgia, serif; font-size: 18px; font-weight: 700; color: var(--text-main); }
.footer-logo-tag { font-size: 10px; color: #B45309; font-weight: 700; letter-spacing: 1px; text-transform: uppercase; }
.footer-desc { font-size: 14px; color: var(--text-muted); line-height: 1.7; max-width: 360px; }
.footer-links { display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.footer-col h4 { font-size: 11px; font-weight: 700; color: var(--text-main); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 14px; }
.footer-col a { display: block; font-size: 13.5px; color: var(--text-muted); text-decoration: none; margin-bottom: 9px; transition: color 0.15s; }
.footer-col a:hover { color: #1D4ED8; }
.footer-bottom { border-top: 1px solid var(--border-color); }
.footer-bottom-inner { display: flex; justify-content: space-between; align-items: center; padding: 18px 24px; font-size: 12.5px; color: var(--text-muted); max-width: 1200px; margin: 0 auto; }

/* AI FEATURE CARD & SHOWCASE */
.fc-ai {
  background: #F4F7FC;
  position: relative;
}
html.dark .fc-ai {
  background: #141B29;
}
.fc-ai .fc-title { color: #0F2942; }
html.dark .fc-ai .fc-title { color: #93C5FD; }

.ai-showcase-section {
  background: var(--bg-main);
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
}
.ai-showcase-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: start;
  margin-top: 40px;
}
.ai-mockup-wrap { position: relative; }
.ai-mockup-window {
  background: var(--mockup-bg);
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.08);
}
.ai-mockup-bar {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 14px;
  background: var(--mockup-header);
  border-bottom: 1px solid var(--border-color);
}
.ai-mockup-url { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text-muted); flex: 1; }
.ai-badge-pill {
  background: #0F2942;
  color: #ffffff; font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: 700;
  padding: 2px 8px; border-radius: 4px;
}
.ai-mockup-body { padding: 16px; display: flex; flex-direction: column; gap: 12px; }
.ai-type-row { display: flex; flex-wrap: wrap; gap: 6px; }
.ai-type-chip {
  display: inline-flex; align-items: center; gap: 5px;
  font-size: 11px; font-weight: 600;
  padding: 4px 10px; border-radius: 4px;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  color: var(--text-muted); cursor: pointer;
}
.ai-type-chip.active {
  background: #0F2942;
  border-color: #0F2942;
  color: #FFFFFF;
}
.ai-field-group { display: flex; flex-direction: column; gap: 3px; }
.ai-field-label { font-size: 10px; font-weight: 700; color: var(--text-muted); display: flex; align-items: center; gap: 6px; }
.ai-auto-badge {
  font-size: 9px; font-weight: 700;
  background: #EFF6FF;
  color: #1D4ED8; padding: 1px 6px; border-radius: 3px;
}
html.dark .ai-auto-badge { background: rgba(29, 78, 216, 0.2); color: #93C5FD; }
.ai-field-value {
  background: var(--bg-main);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  padding: 6px 10px;
  font-size: 11px; color: var(--text-secondary);
}
.ai-tp-value { font-size: 10px; color: #0F2942; border-color: #BFDBFE; background: #EFF6FF; }
html.dark .ai-tp-value { color: #93C5FD; background: rgba(29,78,216,0.12); border-color: rgba(96,165,250,0.3); }

.ai-mockup-btn {
  display: flex; align-items: center; gap: 8px;
  background: #0F2942;
  color: #FFFFFF; font-size: 12px; font-weight: 700;
  padding: 10px 16px; border-radius: 6px;
  justify-content: center;
}
.ai-spin { animation: spin 1.2s linear infinite; display: inline-block; font-size: 14px; }
@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }

.ai-result-preview {
  background: var(--bg-main);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  padding: 12px;
  display: flex; flex-direction: column; gap: 8px;
}
.ai-result-header { display: flex; justify-content: space-between; align-items: center; }
.ai-result-type { font-size: 11px; font-weight: 700; color: #1D4ED8; }
html.dark .ai-result-type { color: #60A5FA; }
.ai-result-status { display: inline-flex; align-items: center; gap: 4px; font-size: 10px; font-weight: 700; color: #047857; background: #ECFDF5; border: 1px solid #A7F3D0; padding: 2px 8px; border-radius: 3px; }
html.dark .ai-result-status { color: #34D399; background: rgba(4, 120, 87, 0.2); border-color: rgba(52, 211, 153, 0.35); }
.ai-result-section { display: flex; flex-direction: column; gap: 4px; }
.ai-result-label { font-size: 9px; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
.ai-result-text { font-size: 10px; color: var(--text-secondary); line-height: 1.5; }
.ai-result-steps { display: flex; flex-direction: column; gap: 3px; font-size: 10px; color: var(--text-secondary); font-family: 'JetBrains Mono', monospace; }
.ai-result-actions { display: flex; flex-wrap: wrap; gap: 6px; padding-top: 4px; }
.ai-action-btn {
  font-size: 10px; font-weight: 700;
  padding: 4px 10px; border-radius: 4px; border: 1px solid var(--border-color); cursor: pointer;
  background: var(--card-hover); color: var(--text-secondary);
}
.ai-action-btn.primary { background: #0F2942; border-color: #0F2942; color: #ffffff; }
.ai-mockup-footer {
  display: flex; align-items: center; gap: 8px;
  padding: 10px 16px;
  background: #0F2942; color: #F7F6F1;
  font-size: 11.5px; font-weight: 600;
  border-top: 1px solid #1E3A5F;
}

.ai-features-list { display: flex; flex-direction: column; gap: 20px; padding-top: 4px; }
.ai-feature-item { display: flex; gap: 14px; align-items: flex-start; }
.ai-feat-icon {
  width: 38px; height: 38px;
  background: var(--bg-secondary); border: 1px solid var(--border-color);
  color: #0F2942;
  border-radius: 6px; display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
html.dark .ai-feat-icon { color: #93C5FD; }
.ai-feat-title { font-size: 15px; font-weight: 700; color: var(--text-main); margin-bottom: 4px; }
.ai-feat-desc { font-size: 13px; color: var(--text-muted); line-height: 1.6; }

/* AI Doc Types Hairline Specification Strip */
.ai-doc-types {
  display: grid; grid-template-columns: repeat(4, 1fr);
  gap: 1px; background: var(--border-color);
  border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden;
  margin-top: 44px;
}
.ai-doc-type-cell {
  background: var(--card-bg);
  padding: 22px 20px;
  display: flex; flex-direction: column; gap: 8px;
}
.ai-doc-type-cell:hover { background: var(--card-hover); }
.ai-doc-code { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; color: #B45309; }
html.dark .ai-doc-code { color: #FBBF24; }
.ai-doc-name { font-family: 'Bitter', Georgia, serif; font-size: 15px; font-weight: 700; color: var(--text-main); }
.ai-doc-desc { font-size: 12.5px; color: var(--text-muted); line-height: 1.6; flex: 1; }
.ai-doc-export {
  font-family: 'JetBrains Mono', monospace;
  font-size: 11px; font-weight: 700; color: #0F2942;
  background: var(--bg-secondary); border: 1px solid var(--border-color); border-radius: 4px;
  padding: 4px 10px; display: inline-block; width: fit-content; margin-top: 4px;
}
html.dark .ai-doc-export { color: #93C5FD; }

.ai-vs-wrap { margin-top: 48px; }
.ai-vs-label { text-align: center; font-family: 'Bitter', Georgia, serif; font-size: 18px; font-weight: 700; color: var(--text-main); margin-bottom: 18px; }
.ai-vs-grid { border: 1px solid var(--border-color); border-radius: 8px; overflow: hidden; font-size: 14px; background: var(--card-bg); }
.ai-vs-header {
  display: grid; grid-template-columns: 2fr 2fr 2fr;
  background: #0F2942;
  padding: 12px 20px; font-weight: 700;
  border-bottom: 1px solid var(--border-color);
  color: #FFFFFF;
}
.ai-vs-row {
  display: grid; grid-template-columns: 2fr 2fr 2fr;
  padding: 12px 20px; border-bottom: 1px solid var(--border-color);
  align-items: center; color: var(--text-secondary);
}
.ai-vs-row:hover { background: var(--card-hover); }
.ai-vs-row:last-child { border-bottom: none; }
.ai-vs-yes { display: flex; align-items: center; gap: 6px; color: #047857; font-weight: 600; }
html.dark .ai-vs-yes { color: #34D399; }
.ai-vs-no { display: flex; align-items: center; gap: 6px; color: #B91C1C; font-weight: 600; }
html.dark .ai-vs-no { color: #F87171; }
.ai-vs-col-edu { color: #A7F3D0; }
.ai-vs-col-other { color: #CBD5E1; }

/* RESPONSIVE */
@media (max-width: 1024px) {
  .stats-ledger { grid-template-columns: repeat(2, 1fr); }
  .stat-cell { border-bottom: 1px solid var(--border-color); }
  .features-ledger { grid-template-columns: repeat(2, 1fr); }
  .levels-ledger { grid-template-columns: repeat(2, 1fr); }
  .steps-ledger { grid-template-columns: 1fr; }
  .pricing-grid { grid-template-columns: 1fr; max-width: 420px; margin-left: auto; margin-right: auto; }
  .two-col { grid-template-columns: 1fr; }
  .ai-showcase-grid { grid-template-columns: 1fr; }
  .ai-doc-types { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 768px) {
  .nav-links, .nav-cta { display: none; }
  .mobile-menu-btn { display: flex; }
  .hero { padding: 80px 16px 40px; }
  .hero-title { font-size: 28px; margin-bottom: 12px; }
  .hero-sub { font-size: 15px; margin-bottom: 18px; }
  .hero-ctas { margin-bottom: 16px; }
  .hero-colophon { border-left: none; padding-left: 0; width: 100%; }
  .persona-row { grid-template-columns: 1fr; gap: 6px; }
  .testimonials-grid { grid-template-columns: 1fr; }
  .footer-inner { grid-template-columns: 1fr; gap: 36px; }
  .footer-links { grid-template-columns: 1fr 1fr; }
  .footer-bottom-inner { flex-direction: column; gap: 8px; text-align: center; }
  .cta-actions { flex-direction: column; align-items: center; }
  .ai-vs-grid { font-size: 12.5px; }
  .ai-vs-header { display: none; }
  .ai-vs-row { grid-template-columns: 1fr; gap: 6px; padding: 14px 16px; }
  .ai-vs-row > div:first-child { font-weight: 700; color: var(--text-main); }
}
@media (max-width: 480px) {
  .stats-ledger { grid-template-columns: 1fr; }
  .features-ledger { grid-template-columns: 1fr; }
  .levels-ledger { grid-template-columns: 1fr; }
  .pricing-note { flex-direction: column; gap: 8px; }
  .hero-trust { flex-direction: column; align-items: flex-start; gap: 8px; }
  .curriculum-tags { flex-direction: column; align-items: flex-start; }
  .ai-doc-types { grid-template-columns: 1fr; }
}
</style>
