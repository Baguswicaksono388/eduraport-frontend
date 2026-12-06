<script setup lang="ts">
import { computed } from 'vue'
import { Check, X, ArrowRight } from 'lucide-vue-next'
import { competitors } from '../../data/competitors'

definePageMeta({ layout: false })

const route = useRoute()
const slug = computed(() => route.params.competitor as string)
const data = computed(() => competitors.find(c => c.slug === slug.value))

// 404 redirect jika kompetitor tidak ditemukan
if (!data.value) {
  throw createError({ statusCode: 404, message: 'Halaman tidak ditemukan' })
}

// SEO Meta
useSeoMeta({
  title: data.value.seoTitle,
  description: data.value.metaDescription,
  ogTitle: data.value.seoTitle,
  ogDescription: data.value.metaDescription,
  ogType: 'article',
})

// Schema JSON-LD
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: data.value.seoTitle,
        description: data.value.metaDescription,
        publisher: {
          '@type': 'Organization',
          name: 'EduRaport',
          url: 'https://eduraport.bagusw.biz.id',
        },
        dateModified: new Date().toISOString().split('T')[0],
      }),
    },
  ],
})
</script>

<template>
  <div v-if="data" class="vs-page">
    <!-- NAV -->
    <header class="vs-nav">
      <div class="vs-nav-inner">
        <a href="/landing" class="vs-logo">
          <span class="logo-seal">ER</span>
          <div>
            <div class="logo-name">EduRaport</div>
            <div class="logo-tag">ERP Sekolah &amp; Pesantren</div>
          </div>
        </a>
        <a href="/login" class="vs-btn-cta">Jadwalkan Demo →</a>
      </div>
    </header>

    <!-- HERO -->
    <section class="vs-hero">
      <div class="vs-container">
        <h1 class="vs-h1">{{ data.h1 }}</h1>
        <p class="vs-intro">{{ data.intro }}</p>
        <div class="vs-meta-row">
          <span class="vs-chip">{{ data.name }}: {{ data.priceLabel }}</span>
          <span class="vs-chip vs-chip-primary">EduRaport: Mulai Rp 500.000/bulan</span>
        </div>
        <a href="/login" class="vs-btn-hero">
          <span>Jadwalkan Demo EduRaport Gratis</span>
          <ArrowRight :size="16" />
        </a>
      </div>
    </section>

    <!-- COMPARISON TABLE -->
    <section class="vs-section">
      <div class="vs-container">
        <h2 class="vs-section-title">Perbandingan Fitur: EduRaport vs {{ data.name }}</h2>
        <div class="vs-table-wrap">
          <table class="vs-table">
            <thead>
              <tr>
                <th class="vs-th-feature">Fitur</th>
                <th class="vs-th-edu">EduRaport</th>
                <th class="vs-th-comp">{{ data.name }}</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in data.features" :key="row.feature" class="vs-tr">
                <td class="vs-td-feature">{{ row.feature }}</td>
                <td class="vs-td-check">
                  <span v-if="row.eduraport === true" class="vs-yes"><Check :size="17" /></span>
                  <span v-else-if="row.eduraport === false" class="vs-no"><X :size="17" /></span>
                  <span v-else class="vs-note">{{ row.eduraport }}</span>
                </td>
                <td class="vs-td-check">
                  <span v-if="row.competitor === true" class="vs-yes"><Check :size="17" /></span>
                  <span v-else-if="row.competitor === false" class="vs-no"><X :size="17" /></span>
                  <span v-else class="vs-note">{{ row.competitor }}</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- VERDICT -->
    <section class="vs-section vs-section-verdict">
      <div class="vs-container">
        <h2 class="vs-section-title">Kesimpulan: Mana yang Lebih Tepat untuk Sekolah Anda?</h2>
        <p class="vs-verdict-text">{{ data.verdict }}</p>
        <div class="vs-cta-box">
          <p>Ingin memastikan EduRaport cocok untuk kebutuhan sekolah Anda?</p>
          <a href="/login" class="vs-btn-primary">
            <span>Jadwalkan Demo 1-on-1 Gratis</span>
            <ArrowRight :size="16" />
          </a>
          <p class="vs-cta-sub">Tidak ada komitmen. Setup dalam 7 hari. Support via WhatsApp.</p>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="vs-section">
      <div class="vs-container">
        <h2 class="vs-section-title">Pertanyaan yang Sering Diajukan</h2>
        <div class="vs-faq-list">
          <details v-for="item in data.faq" :key="item.q" class="vs-faq-item">
            <summary class="vs-faq-q">{{ item.q }}</summary>
            <p class="vs-faq-a">{{ item.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- FOOTER CTA -->
    <section class="vs-footer-cta">
      <div class="vs-container" style="text-align: center;">
        <h2>Siap Beralih ke EduRaport?</h2>
        <p>Bergabunglah dengan sekolah swasta yang sudah mengelola akademik & keuangan dalam satu platform.</p>
        <a href="/login" class="vs-btn-hero">
          <span>Mulai Demo Sekarang</span>
          <ArrowRight :size="16" />
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.vs-page { font-family: 'Public Sans', system-ui, sans-serif; color: #0F172A; background: #F7F6F1; min-height: 100vh; }
.vs-nav { background: #FDFCF9; border-bottom: 1px solid #DEDAD0; position: sticky; top: 0; z-index: 100; }
.vs-nav-inner { max-width: 960px; margin: 0 auto; padding: 14px 20px; display: flex; justify-content: space-between; align-items: center; }
.vs-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; color: inherit; }
.logo-seal { width: 34px; height: 34px; background: #0F2942; color: #F7F6F1; border-radius: 6px; font-family: 'Bitter', Georgia, serif; font-weight: 700; font-size: 13px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.logo-name { font-family: 'Bitter', Georgia, serif; font-weight: 700; font-size: 17px; color: #0F2942; line-height: 1.1; }
.logo-tag { font-size: 11px; color: #475569; }
.vs-btn-cta { background: #0F2942; color: white; padding: 9px 18px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 13px; transition: background 0.15s; }
.vs-btn-cta:hover { background: #163A5C; }

.vs-container { max-width: 960px; margin: 0 auto; padding: 0 20px; }
.vs-hero { background: #0F2942; color: white; padding: 64px 20px 56px; text-align: center; border-bottom: 3px solid #B45309; }
.vs-h1 { font-family: 'Bitter', Georgia, serif; font-size: clamp(26px, 4vw, 40px); font-weight: 700; margin: 0 0 16px; line-height: 1.25; }
.vs-intro { font-size: 16px; color: #E2E8F0; max-width: 700px; margin: 0 auto 20px; line-height: 1.7; }
.vs-meta-row { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; margin-bottom: 28px; }
.vs-chip { background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); padding: 6px 14px; border-radius: 4px; font-family: 'JetBrains Mono', monospace; font-size: 12px; }
.vs-chip-primary { background: rgba(29,78,216,0.35); border-color: rgba(147,197,253,0.45); color: #EFF6FF; }
.vs-btn-hero { display: inline-flex; align-items: center; gap: 8px; background: #F7F6F1; color: #0F2942; padding: 13px 26px; border-radius: 6px; font-weight: 700; text-decoration: none; font-size: 15px; transition: background 0.15s; }
.vs-btn-hero:hover { background: #FFFFFF; }
.vs-btn-primary { display: inline-flex; align-items: center; gap: 8px; background: #0F2942; color: #FFFFFF; padding: 13px 26px; border-radius: 6px; font-weight: 700; text-decoration: none; font-size: 15px; transition: background 0.15s; }
.vs-btn-primary:hover { background: #163A5C; }

.vs-section { padding: 56px 20px; }
.vs-section-verdict { background: #FDFCF9; border-top: 1px solid #DEDAD0; border-bottom: 1px solid #DEDAD0; }
.vs-section-title { font-family: 'Bitter', Georgia, serif; font-size: clamp(20px, 3vw, 28px); font-weight: 700; margin-bottom: 28px; text-align: center; color: #0F2942; }

.vs-table-wrap { overflow-x: auto; }
.vs-table { width: 100%; border-collapse: collapse; background: #FDFCF9; border: 1px solid #DEDAD0; border-radius: 8px; overflow: hidden; }
.vs-table thead { background: #0F2942; color: white; }
.vs-table th { padding: 14px 16px; text-align: left; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; }
.vs-th-edu { color: #A7F3D0; }
.vs-th-comp { color: #FECACA; }
.vs-tr { border-bottom: 1px solid #EBE8DF; }
.vs-tr:last-child { border: none; }
.vs-tr:nth-child(even) { background: #F7F5EE; }
.vs-td-feature { padding: 13px 16px; font-size: 14px; color: #0F172A; font-weight: 500; }
.vs-td-check { padding: 13px 16px; text-align: center; font-size: 14px; }
.vs-yes { color: #047857; display: inline-flex; align-items: center; justify-content: center; }
.vs-no { color: #B91C1C; display: inline-flex; align-items: center; justify-content: center; }
.vs-note { font-size: 12px; color: #475569; }

.vs-verdict-text { font-size: 16px; line-height: 1.8; color: #334155; max-width: 760px; margin: 0 auto 36px; }
.vs-cta-box { background: #EFECE4; border: 1px solid #DEDAD0; border-radius: 8px; padding: 32px; text-align: center; }
.vs-cta-box p { font-size: 16px; color: #0F2942; margin: 0 0 16px; font-weight: 600; }
.vs-cta-sub { font-size: 13px; color: #475569; margin: 12px 0 0; }

.vs-faq-list { max-width: 760px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px; }
.vs-faq-item { background: #FDFCF9; border: 1px solid #DEDAD0; border-radius: 6px; padding: 16px 20px; cursor: pointer; }
.vs-faq-q { font-weight: 600; font-size: 15px; color: #0F2942; list-style: none; }
.vs-faq-q::-webkit-details-marker { display: none; }
.vs-faq-a { margin: 12px 0 0; font-size: 14px; color: #475569; line-height: 1.7; }

.vs-footer-cta { background: #0F2942; color: white; padding: 64px 20px; border-top: 3px solid #B45309; }
.vs-footer-cta h2 { font-family: 'Bitter', Georgia, serif; font-size: 28px; font-weight: 700; margin-bottom: 12px; }
.vs-footer-cta p { color: #CBD5E1; margin-bottom: 24px; font-size: 16px; }
</style>
