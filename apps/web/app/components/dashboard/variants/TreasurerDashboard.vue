<script setup lang="ts">
import { MessageSquare, Calendar, ChevronRight, TrendingUp, AlertTriangle } from 'lucide-vue-next'
import BriefingHero from '../BriefingHero.vue'
import SparkLine from '../SparkLine.vue'
import MetricCard from '../MetricCard.vue'

const props = defineProps<{
  briefing: { textHtml: string; actions: Array<{ label: string; route: string }> }
  metrics: any[]
  userName: string
  recalculatingKeys: Record<string, boolean>
  sendingReminder: boolean
}>()

const emit = defineEmits<{
  (e: 'recalculate', key: string): void
  (e: 'action', route: string): void
  (e: 'quick-action', payload: { action: string; metric: string }): void
  (e: 'send-reminder', payload: { recipient_id: string; metric_key: string; message_body: string; phone?: string }): void
}>()

// 1. Fetch SPP Inflow Trends
const collectMetric = computed(() => props.metrics.find((x) => x.metric_key === 'fin.collect.month'))
const trendData = computed(() => {
  return collectMetric.value?.payload?.tren || [70, 75, 80, 82, 85, 82]
})

// 2. Fetch Aging buckets
const agingMetric = computed(() => props.metrics.find((x) => x.metric_key === 'fin.aging'))
const agingBuckets = computed(() => {
  return agingMetric.value?.payload?.buckets || [
    { key: 'b30', label: '1 bulan', amount: 35000000, students: 25 },
    { key: 'b90', label: '2-3 bulan', amount: 24250000, students: 12 },
    { key: 'b90p', label: '>3 bulan', amount: 15000000, students: 5 }
  ]
})

// 3. Top arrears student list
const topArrears = computed(() => {
  return agingMetric.value?.payload?.top_arrears || []
})

// 4. Trigger direct WA reminder with backend logging
const handleWaReminder = (student: any) => {
  const amountStr = student.outstanding.toLocaleString('id-ID')
  const phone = student.phone || '628123456789' // fallback
  const msg = `Halo Bapak/Ibu dari ${student.name} (${student.class}). Kami menginfokan terdapat kewajiban SPP yang belum terselesaikan sebesar Rp ${amountStr}. Mohon segera melakukan pembayaran. Terima kasih.`

  emit('send-reminder', {
    recipient_id: student.student_id, // Save student reference
    metric_key: 'fin.arrears.top',
    message_body: msg,
    phone // Passed along to open URL in browser
  })
}
</script>

<template>
  <div class="space-y-6">
    <!-- Briefing Narrative -->
    <BriefingHero
      :textHtml="briefing.textHtml"
      :actions="briefing.actions"
      :userName="userName"
      @action="emit('action', $event)"
    />

    <!-- Financial Cash and Collectibility Overview -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div v-for="m in metrics.filter(x => ['fin.cash.today', 'fin.collect.month', 'fin.recon.gateway'].includes(x.metric_key))" :key="m.metric_key">
        <MetricCard
          :metric="m"
          :recalculating="!!recalculatingKeys[m.metric_key]"
          @recalculate="emit('recalculate', $event)"
          @action="emit('action', $event)"
          @quick-action="emit('quick-action', $event)"
        />
      </div>
    </div>

    <!-- Trend & Arrears section -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left side: Sparkline Inflow Trend & Aging Brackets -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Cash inflow trend -->
        <div class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-lg p-5 space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <h3 class="text-[11px] font-bold uppercase text-[#475569] dark:text-slate-400 tracking-wider">
                Tren Kolektibilitas Bulanan
              </h3>
              <p class="font-serif text-lg font-bold text-[#0F2942] dark:text-slate-100 mt-0.5">
                Grafik Kolektibilitas SPP (Tagihan Bulan Berjalan)
              </p>
            </div>
            <TrendingUp class="text-[#1D4ED8] dark:text-blue-400" :size="20" />
          </div>

          <!-- Sparkline rendering -->
          <div class="flex items-center justify-center py-4 bg-[#F7F6F1] dark:bg-[#0D1117] rounded-md border border-[#EBE8DF] dark:border-[#1F2736]">
            <SparkLine :data="trendData" :width="380" :height="80" strokeColor="#1D4ED8" fillColor="#93C5FD" />
          </div>
        </div>

        <!-- Aging Brackets -->
        <div class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-lg p-5 space-y-4">
          <h3 class="text-[11px] font-bold uppercase text-[#475569] dark:text-slate-400 tracking-wider">
            Umur Piutang Tagihan (Aging Brackets)
          </h3>

          <div class="grid grid-cols-1 md:grid-cols-3 border border-[#DEDAD0] dark:border-[#252D3D] rounded-md divide-y md:divide-y-0 md:divide-x divide-[#DEDAD0] dark:divide-[#252D3D] bg-[#F7F6F1] dark:bg-[#0D1117]">
            <div
              v-for="b in agingBuckets"
              :key="b.key"
              class="p-4 space-y-1.5"
            >
              <span class="text-[10px] font-bold text-[#475569] dark:text-slate-400 uppercase tracking-wider block">
                Tunggakan {{ b.label }}
              </span>
              <h4 class="font-mono tabular-nums text-lg font-bold text-[#0F2942] dark:text-slate-100">
                Rp {{ b.amount.toLocaleString('id-ID') }}
              </h4>
              <p class="text-[11px] font-semibold text-[#64748B]">
                Tersebar di {{ b.students }} siswa
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Right side: Top Arrears List -->
      <div class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-lg p-5 space-y-4 flex flex-col justify-between">
        <div class="space-y-4">
          <div>
            <h3 class="text-[11px] font-bold uppercase text-[#475569] dark:text-slate-400 tracking-wider">
              10 Siswa Tunggakan Terbesar
            </h3>
            <p class="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">
              Gunakan pengingat manual untuk menghubungi orang tua siswa via WhatsApp.
            </p>
          </div>

          <!-- Arrears Table -->
          <div class="divide-y divide-[#EBE8DF] dark:divide-[#1F2736] max-h-96 overflow-y-auto pr-1">
            <div
              v-for="s in topArrears"
              :key="s.student_id"
              class="py-3 flex items-center justify-between gap-4 text-xs"
            >
              <div>
                <p class="font-bold text-[#0F2942] dark:text-slate-200">
                  {{ s.name }}
                </p>
                <p class="text-[11px] text-[#64748B]">Kelas: {{ s.class }}</p>
              </div>

              <div class="text-right space-y-1">
                <p class="font-mono tabular-nums font-bold text-[#0F2942] dark:text-slate-100">
                  Rp {{ s.outstanding.toLocaleString('id-ID') }}
                </p>
                
                <button
                  @click="handleWaReminder(s)"
                  :disabled="sendingReminder"
                  class="inline-flex items-center gap-1 px-2.5 py-1 bg-[#047857] hover:bg-[#065F46] disabled:opacity-50 text-white rounded text-[10px] font-bold"
                >
                  <MessageSquare :size="10" />
                  <span>Ingatkan WA</span>
                </button>
              </div>
            </div>

            <div v-if="topArrears.length === 0" class="text-center py-6 text-slate-400 italic">
              Tidak ada data tunggakan terdeteksi.
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
