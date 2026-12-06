<script setup lang="ts">
import { computed } from 'vue'
import BriefingHero from '../BriefingHero.vue'
import GaugeChart from '../GaugeChart.vue'
import TeacherLaggingCard from './TeacherLaggingCard.vue'

const props = defineProps<{
  briefing: { textHtml: string; actions: Array<{ label: string; route: string }> }
  metrics: any[]
  reminders: any[]
  userName: string
  recalculatingKeys: Record<string, boolean>
  sendingReminder: boolean
}>()

const emit = defineEmits<{
  (e: 'recalculate', key: string): void
  (e: 'action', route: string): void
  (e: 'send-reminder', payload: { recipient_id: string; metric_key: string; message_body: string; phone?: string }): void
}>()

// 1. Fetch Readiness metric (value & classes progress)
const readinessMetric = computed(() => props.metrics.find((x) => x.metric_key === 'acad.report.readiness'))
const readinessVal = computed(() => {
  return readinessMetric.value ? Number(readinessMetric.value.value) : 0
})
const classesProgress = computed(() => {
  return readinessMetric.value?.payload?.classes || []
})

// 2. Fetch Lagging teachers
const laggingMetric = computed(() => props.metrics.find((x) => x.metric_key === 'acad.teacher.lagging'))
const laggingTeachers = computed(() => {
  return laggingMetric.value?.payload || []
})

// 3. Fetch Watchlist students
const watchMetric = computed(() => props.metrics.find((x) => x.metric_key === 'acad.students.watch'))
const watchlist = computed(() => {
  return watchMetric.value?.payload || []
})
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

    <!-- Main Curriculum Layout -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      
      <!-- Left & Middle: Academics Gauge + Class progress details -->
      <div class="lg:col-span-2 space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-5 gap-6 bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-lg p-6">
          
          <!-- Gauge Chart Column -->
          <div class="md:col-span-2 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-[#EBE8DF] dark:border-[#1F2736] pb-6 md:pb-0 md:pr-6">
            <h3 class="text-[11px] font-bold uppercase text-[#475569] dark:text-slate-400 tracking-wider mb-4 text-center">
              Kesiapan Raport Semester
            </h3>
            <GaugeChart :value="readinessVal" label="Kesiapan Total" />
            <p class="text-[11px] text-[#64748B] dark:text-slate-400 text-center mt-4 max-w-xs leading-relaxed">
              Persentase akumulasi pengisian nilai kognitif, afektif, dan ekstrakurikuler yang telah difinalisasi oleh semua guru mapel.
            </p>
          </div>

          <!-- Classes Progress List Column -->
          <div class="md:col-span-3 space-y-4 md:pl-2">
            <h3 class="text-[11px] font-bold uppercase text-[#475569] dark:text-slate-400 tracking-wider">
              Progres Nilai per Kelas
            </h3>
            
            <div class="space-y-3.5 max-h-72 overflow-y-auto pr-1">
              <div v-for="c in classesProgress" :key="c.class_id" class="space-y-1">
                <div class="flex justify-between text-xs font-bold text-[#0F2942] dark:text-slate-200">
                  <span>Kelas {{ c.name }}</span>
                  <span class="font-mono tabular-nums" :class="c.pct >= 100 ? 'text-[#047857] dark:text-emerald-400' : c.pct >= 60 ? 'text-[#B45309] dark:text-amber-400' : 'text-[#B91C1C] dark:text-rose-400'">{{ c.pct }}%</span>
                </div>
                <div class="w-full bg-[#EFECE4] dark:bg-[#1A202B] rounded-full h-2 overflow-hidden">
                  <div 
                    class="h-full rounded-full transition-all duration-500" 
                    :class="c.pct >= 100 ? 'bg-[#047857]' : c.pct >= 60 ? 'bg-[#B45309]' : 'bg-[#B91C1C]'"
                    :style="`width: ${c.pct}%`"
                  ></div>
                </div>
              </div>

              <div v-if="classesProgress.length === 0" class="text-center py-6 text-[#64748B] italic text-xs">
                Tidak ada data progres kelas.
              </div>
            </div>
          </div>
        </div>

        <!-- Student Watchlist Card -->
        <div class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-lg p-5 space-y-4">
          <div>
            <h3 class="text-[11px] font-bold uppercase text-[#475569] dark:text-slate-400 tracking-wider">
              Siswa Perlu Perhatian Akademik (Watchlist)
            </h3>
            <p class="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">
              Siswa terdeteksi dengan performa menurun atau tingkat absensi (Sakit/Izin/Alpha) berlebih.
            </p>
          </div>
          
          <div class="divide-y divide-[#EBE8DF] dark:divide-[#1F2736] max-h-64 overflow-y-auto pr-1">
            <div v-for="s in watchlist" :key="s.student_id" class="py-3 flex items-center justify-between gap-4 text-xs">
              <div>
                <p class="font-bold text-[#0F2942] dark:text-slate-200">{{ s.name }}</p>
                <p class="text-[11px] text-[#64748B]">Kelas {{ s.class }}</p>
              </div>
              <div class="text-right">
                <span 
                  class="inline-flex items-center px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border"
                  :class="{
                    'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA] dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/50': s.severity === 'high',
                    'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A] dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/50': s.severity === 'medium',
                    'bg-[#EFECE4] text-[#475569] border-[#DEDAD0] dark:bg-[#1A202B] dark:text-slate-400 dark:border-[#252D3D]': s.severity === 'low'
                  }"
                >
                  {{ s.reason }}
                </span>
              </div>
            </div>
            
            <div v-if="watchlist.length === 0" class="text-center py-8 text-[#64748B] italic text-xs">
              Semua siswa berada dalam performa akademik normal.
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Lagging Teachers WhatsApp Panel -->
      <div class="space-y-6">
        <TeacherLaggingCard
          :laggingTeachers="laggingTeachers"
          :reminders="reminders"
          :sending="sendingReminder"
          @send-reminder="emit('send-reminder', $event)"
        />
      </div>

    </div>
  </div>
</template>
