<script setup lang="ts">
import { ref, computed } from 'vue'
import { Settings, Mail } from 'lucide-vue-next'
import BriefingHero from '../BriefingHero.vue'
import GaugeChart from '../GaugeChart.vue'
import MetricCard from '../MetricCard.vue'
import AlarmCard from '../AlarmCard.vue'
import ThresholdSettingsModal from '../ThresholdSettingsModal.vue'
import DigestConfigModal from '../DigestConfigModal.vue'

const props = defineProps<{
  schoolId: string
  briefing: { textHtml: string; actions: Array<{ label: string; route: string }> }
  metrics: any[]
  thresholds: any[]
  catalog: any[]
  userName: string
  recalculatingKeys: Record<string, boolean>
  savingThreshold: boolean
}>()

const emit = defineEmits<{
  (e: 'recalculate', key: string): void
  (e: 'action', route: string): void
  (e: 'quick-action', payload: { action: string; metric: string }): void
  (e: 'save-threshold', threshold: any): void
}>()

// Modal states
const isThresholdModalOpen = ref(false)
const isDigestModalOpen = ref(false)

// Academics progress metric
const acadReadinessVal = computed(() => {
  const m = props.metrics.find((x) => x.metric_key === 'acad.report.readiness')
  return m ? Number(m.value) : 0
})

// Occupancy metric
const occupancyVal = computed(() => {
  const m = props.metrics.find((x) => x.metric_key === 'growth.occupancy')
  return m ? Number(m.value) : 0
})

// Filter out structural metrics for standard grid cards
const gridMetrics = computed(() => {
  const skip = ['acad.report.readiness', 'growth.occupancy']
  return props.metrics.filter((m) => !skip.includes(m.metric_key))
})
</script>

<template>
  <div class="space-y-6">
    <!-- Quick Config Strip -->
    <div class="flex flex-wrap items-center justify-between gap-3 bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] p-4 rounded-lg">
      <div class="space-y-0.5">
        <h4 class="text-xs font-bold text-[#0F2942] dark:text-slate-100">Panel Kontrol Konfigurasi</h4>
        <p class="text-[11px] text-[#64748B] dark:text-slate-400">Atur ambang batas toleransi data dan penjadwalan laporan otomatis.</p>
      </div>
      <div class="flex items-center gap-2">
        <button
          @click="isThresholdModalOpen = true"
          class="flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-semibold bg-[#F7F6F1] dark:bg-[#1A202B] border border-[#D6D2C7] dark:border-[#2C3545] hover:bg-[#EFECE4] dark:hover:bg-[#252D3D] text-[#0F2942] dark:text-slate-200 transition-colors min-h-[38px]"
        >
          <Settings :size="13" class="text-[#64748B]" />
          Konfigurasi Alarm
        </button>
        <button
          @click="isDigestModalOpen = true"
          class="flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-bold bg-[#0F2942] dark:bg-[#1D4ED8] hover:bg-[#163A5C] dark:hover:bg-[#1E40AF] text-white transition-colors min-h-[38px]"
        >
          <Mail :size="13" />
          Jadwalkan Laporan (Digest)
        </button>
      </div>
    </div>

    <!-- Briefing Narrative -->
    <BriefingHero
      :textHtml="briefing.textHtml"
      :actions="briefing.actions"
      :userName="userName"
      @action="emit('action', $event)"
    />

    <!-- Highlight Gauges (Ledger Divider Pair) -->
    <div class="grid grid-cols-1 md:grid-cols-2 border border-[#DEDAD0] dark:border-[#252D3D] bg-[#FDFCF9] dark:bg-[#131820] rounded-lg divide-y md:divide-y-0 md:divide-x divide-[#DEDAD0] dark:divide-[#252D3D]">
      <!-- Academics readiness gauge -->
      <div class="p-6 flex flex-col items-center justify-between">
        <h3 class="text-[11px] font-bold uppercase text-[#475569] dark:text-slate-400 tracking-wider mb-3">
          Kesiapan Kelengkapan Nilai Rapor
        </h3>
        <GaugeChart :value="acadReadinessVal" label="Progress Pengisian" />
        <p class="text-[11px] text-[#64748B] dark:text-slate-400 text-center mt-3 max-w-xs leading-relaxed">
          Rata-rata persentase input dan finalisasi nilai oleh guru mata pelajaran di seluruh kelas.
        </p>
      </div>

      <!-- School Occupancy gauge -->
      <div class="p-6 flex flex-col items-center justify-between">
        <h3 class="text-[11px] font-bold uppercase text-[#475569] dark:text-slate-400 tracking-wider mb-3">
          Okupansi / Kapasitas Daya Tampung Siswa
        </h3>
        <GaugeChart :value="occupancyVal" label="Kapasitas Terisi" />
        <p class="text-[11px] text-[#64748B] dark:text-slate-400 text-center mt-3 max-w-xs leading-relaxed">
          Rasio perbandingan jumlah siswa aktif terhadap kuota daya tampung maksimum kelas.
        </p>
      </div>
    </div>

    <!-- Main Operational Metric Cards Grid & Sidebar layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 space-y-4">
        <h3 class="font-serif text-base font-bold tracking-tight text-[#0F2942] dark:text-slate-100">
          Metrik Operasional Utama
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div v-for="m in gridMetrics" :key="m.metric_key">
            <MetricCard
              :metric="m"
              :recalculating="!!recalculatingKeys[m.metric_key]"
              @recalculate="emit('recalculate', $event)"
              @action="emit('action', $event)"
              @quick-action="emit('quick-action', $event)"
            />
          </div>
        </div>
      </div>

      <!-- Alarm limits config side panel -->
      <div class="space-y-4">
        <h3 class="font-serif text-base font-bold tracking-tight text-[#0F2942] dark:text-slate-100">
          Aturan Alarm
        </h3>
        <AlarmCard
          :thresholds="thresholds"
          :catalog="catalog"
          :saving="savingThreshold"
          @save="emit('save-threshold', $event)"
        />
      </div>
    </div>

    <!-- Modals -->
    <ThresholdSettingsModal
      v-model:isOpen="isThresholdModalOpen"
      :thresholds="thresholds"
      :catalog="catalog"
      :saving="savingThreshold"
      @save-threshold="emit('save-threshold', $event)"
    />

    <DigestConfigModal
      v-model:isOpen="isDigestModalOpen"
      :schoolId="schoolId"
      :catalog="catalog"
    />
  </div>
</template>
