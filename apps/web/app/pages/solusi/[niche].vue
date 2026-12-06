<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight, CheckCircle2, AlertTriangle, ArrowLeft } from 'lucide-vue-next'
import { niches } from '../../data/niches'

definePageMeta({ layout: false })

const route = useRoute()
const slug = computed(() => route.params.niche as string)
const data = computed(() => niches.find(n => n.slug === slug.value))

if (!data.value) {
  throw createError({ statusCode: 404, message: 'Halaman tidak ditemukan' })
}

useSeoMeta({
  title: data.value.seoTitle,
  description: data.value.metaDescription,
  ogTitle: data.value.seoTitle,
  ogDescription: data.value.metaDescription,
  ogType: 'article',
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: data.value.faq.map(f => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }),
    },
  ],
})
</script>

<template>
  <div v-if="data" class="niche-page">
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
        <a href="/login" class="vs-btn-cta">{{ data.ctaText }} →</a>
      </div>
    </header>

    <!-- HERO -->
    <section class="niche-hero">
      <div class="vs-container">
        <h1 class="niche-h1">
          {{ data.h1 }}<br>
          <span class="niche-highlight">{{ data.h1Highlight }}</span>
        </h1>
        <p class="vs-intro">{{ data.intro }}</p>
        <a href="/login" class="vs-btn-hero">
          <span>{{ data.ctaText }}</span>
          <ArrowRight :size="16" />
        </a>
        <div class="niche-trust">
          <span class="niche-trust-item"><CheckCircle2 :size="14" class="text-[#34D399]" /> Sesuai Regulasi PPA 2025</span>
          <span class="niche-trust-item"><CheckCircle2 :size="14" class="text-[#34D399]" /> Setup &lt; 7 Hari</span>
          <span class="niche-trust-item"><CheckCircle2 :size="14" class="text-[#34D399]" /> Support WhatsApp</span>
        </div>
      </div>
    </section>

    <!-- PAIN POINTS -->
    <section class="vs-section vs-section-paper">
      <div class="vs-container">
        <h2 class="vs-section-title">Masalah yang Sering Dialami {{ data.name }}</h2>
        <div class="niche-pains">
          <div v-for="pain in data.painPoints" :key="pain" class="pain-item">
            <AlertTriangle :size="16" class="pain-icon" />
            <span>{{ pain }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- FEATURES (Hairline Ledger Directory) -->
    <section class="vs-section">
      <div class="vs-container">
        <h2 class="vs-section-title">Solusi EduRaport untuk {{ data.name }}</h2>
        <div class="niche-features-ledger">
          <div v-for="f in data.features" :key="f.title" class="niche-feat-cell">
            <h3 class="niche-feat-title">{{ f.title }}</h3>
            <p class="niche-feat-desc">{{ f.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="vs-section niche-cta-band">
      <div class="vs-container">
        <h2 class="niche-cta-title">Siap Mencoba EduRaport untuk {{ data.name }} Anda?</h2>
        <p class="niche-cta-sub">Jadwalkan demo 1-on-1 bersama konsultan kami. Gratis, tanpa komitmen.</p>
        <a href="/login" class="vs-btn-hero">
          <span>{{ data.ctaText }}</span>
          <ArrowRight :size="16" />
        </a>
      </div>
    </section>

    <!-- FAQ with FAQPage Schema -->
    <section class="vs-section">
      <div class="vs-container">
        <h2 class="vs-section-title">Pertanyaan Seputar EduRaport untuk {{ data.name }}</h2>
        <div class="vs-faq-list">
          <details v-for="item in data.faq" :key="item.q" class="vs-faq-item">
            <summary class="vs-faq-q">{{ item.q }}</summary>
            <p class="vs-faq-a">{{ item.a }}</p>
          </details>
        </div>
      </div>
    </section>

    <!-- BREADCRUMB & INTERNAL LINKS -->
    <section class="niche-related">
      <div class="vs-container">
        <p class="niche-related-title">Lihat Juga:</p>
        <div class="niche-related-links">
          <a href="/landing">← Halaman Utama EduRaport</a>
          <a href="/vs/e-rapor-kemendikbud">EduRaport vs e-Rapor Kemendikbud</a>
          <a href="/vs/skoola">EduRaport vs Skoola</a>
          <a href="/vs/adminsekolah">EduRaport vs AdminSekolah</a>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.niche-page { font-family: 'Public Sans', system-ui, sans-serif; color: #0F172A; background: #F7F6F1; min-height: 100vh; }
.vs-nav { background: #FDFCF9; border-bottom: 1px solid #DEDAD0; position: sticky; top: 0; z-index: 100; }
.vs-nav-inner { max-width: 960px; margin: 0 auto; padding: 14px 20px; display: flex; justify-content: space-between; align-items: center; }
.vs-logo { display: flex; align-items: center; gap: 10px; text-decoration: none; color: inherit; }
.logo-seal { width: 34px; height: 34px; background: #0F2942; color: #F7F6F1; border-radius: 6px; font-family: 'Bitter', Georgia, serif; font-weight: 700; font-size: 13px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.logo-name { font-family: 'Bitter', Georgia, serif; font-weight: 700; font-size: 17px; color: #0F2942; line-height: 1.1; }
.logo-tag { font-size: 11px; color: #475569; }
.vs-btn-cta { background: #0F2942; color: white; padding: 9px 18px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 13px; transition: background 0.15s; }
.vs-btn-cta:hover { background: #163A5C; }

.vs-container { max-width: 960px; margin: 0 auto; padding: 0 20px; }
.niche-hero { background: #0F2942; color: white; padding: 64px 20px 56px; text-align: center; border-bottom: 3px solid #B45309; }
.niche-h1 { font-family: 'Bitter', Georgia, serif; font-size: clamp(26px, 4vw, 40px); font-weight: 700; margin: 0 0 16px; line-height: 1.25; }
.niche-highlight { color: #93C5FD; }
.vs-intro { font-size: 16px; color: #E2E8F0; max-width: 700px; margin: 0 auto 24px; line-height: 1.7; }
.vs-btn-hero { display: inline-flex; align-items: center; gap: 8px; background: #F7F6F1; color: #0F2942; padding: 13px 26px; border-radius: 6px; font-weight: 700; text-decoration: none; font-size: 15px; transition: background 0.15s; }
.vs-btn-hero:hover { background: #FFFFFF; }
.niche-trust { display: flex; gap: 18px; justify-content: center; flex-wrap: wrap; margin-top: 22px; font-size: 13px; color: #CBD5E1; }
.niche-trust-item { display: inline-flex; align-items: center; gap: 6px; }

.vs-section { padding: 56px 20px; }
.vs-section-paper { background: #FDFCF9; border-bottom: 1px solid #DEDAD0; }
.vs-section-title { font-family: 'Bitter', Georgia, serif; font-size: clamp(20px, 3vw, 26px); font-weight: 700; margin-bottom: 28px; text-align: center; color: #0F2942; }

.niche-pains { max-width: 700px; margin: 0 auto; border: 1px solid #DEDAD0; border-radius: 8px; background: #FFFBEB; overflow: hidden; }
.pain-item { display: flex; align-items: flex-start; gap: 12px; padding: 14px 18px; font-size: 14.5px; color: #92400E; border-bottom: 1px solid #FDE68A; }
.pain-item:last-child { border-bottom: none; }
.pain-icon { flex-shrink: 0; margin-top: 2px; color: #B45309; }
.pain-code { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; color: #B45309; margin-top: 2px; }

.niche-features-ledger { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1px; background: #DEDAD0; border: 1px solid #DEDAD0; border-radius: 8px; overflow: hidden; }
@media (max-width: 640px) { .niche-features-ledger { grid-template-columns: 1fr; } }
.niche-feat-cell { background: #FDFCF9; padding: 24px; }
.niche-feat-num { font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700; color: #1D4ED8; margin-bottom: 8px; }
.niche-feat-title { font-family: 'Bitter', Georgia, serif; font-size: 16px; font-weight: 700; color: #0F2942; margin: 0 0 8px; }
.niche-feat-desc { font-size: 14px; color: #475569; line-height: 1.65; margin: 0; }

.niche-cta-band { background: #0F2942; color: white; text-align: center; border-top: 3px solid #B45309; border-bottom: 1px solid #1E3A5F; }
.niche-cta-title { font-family: 'Bitter', Georgia, serif; font-size: 28px; font-weight: 700; margin-bottom: 12px; color: #FFFFFF; }
.niche-cta-sub { color: #CBD5E1; margin-bottom: 24px; font-size: 16px; }

.vs-faq-list { max-width: 760px; margin: 0 auto; display: flex; flex-direction: column; gap: 10px; }
.vs-faq-item { background: #FDFCF9; border: 1px solid #DEDAD0; border-radius: 6px; padding: 16px 20px; cursor: pointer; }
.vs-faq-q { font-weight: 600; font-size: 15px; color: #0F2942; list-style: none; }
.vs-faq-q::-webkit-details-marker { display: none; }
.vs-faq-a { margin: 12px 0 0; font-size: 14px; color: #475569; line-height: 1.7; }

.niche-related { padding: 24px 20px; background: #EFECE4; border-top: 1px solid #DEDAD0; }
.niche-related-title { font-size: 13px; color: #475569; margin: 0 0 10px; font-weight: 700; }
.niche-related-links { display: flex; flex-wrap: wrap; gap: 14px; }
.niche-related-links a { font-size: 13px; color: #1D4ED8; font-weight: 600; text-decoration: none; }
.niche-related-links a:hover { text-decoration: underline; }
</style>
