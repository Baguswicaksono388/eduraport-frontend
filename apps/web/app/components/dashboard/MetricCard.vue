<script setup lang="ts">
import { AlertTriangle, RefreshCw, ArrowUpRight, Zap } from 'lucide-vue-next'

const props = defineProps<{
  metric: {
    metric_key: string
    display_name: string
    value: number
    payload: any
    freshness: string
    is_alarm_triggered: boolean
    drill_route?: string | null
    quick_action?: string | null
  }
  recalculating: boolean
}>()

const emit = defineEmits<{
  (e: 'recalculate', key: string): void
  (e: 'action', route: string): void
  (e: 'quick-action', payload: { action: string; metric: string }): void
}>()

const formattedValue = computed(() => {
  const key = props.metric.metric_key
  const val = props.metric.value

  if (props.metric.payload?.not_submitted) {
    return 'Belum Diisi'
  }

  if (key.includes('cash') || key.includes('arrears') || key.includes('subhonor')) {
    return `Rp ${val.toLocaleString('id-ID')}`
  }
  if (key.includes('collect') || key.includes('readiness') || key.includes('occupancy') || key.includes('attendance') || key.includes('.att.')) {
    return `${val}%`
  }
  return String(val)
})

const freshnessLabel = computed(() => {
  const f = props.metric.freshness
  if (f === 'live') return 'Real-time'
  if (f.startsWith('snapshot')) return `Snapshot ${f.split(' ')[1] || ''}`
  return f
})
</script>

<template>
  <div
    class="bg-[#FDFCF9] dark:bg-[#131820] border rounded-lg p-5 flex flex-col justify-between h-full transition-colors duration-150"
    :class="[
      metric.is_alarm_triggered || metric.payload?.not_submitted
        ? 'border-[#DC2626]/70 dark:border-rose-800/80 bg-[#FEF2F2]/40 dark:bg-rose-950/15'
        : 'border-[#DEDAD0] dark:border-[#252D3D]'
    ]"
  >
    <div class="space-y-3.5">
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="font-mono text-[10px] uppercase tracking-wider font-semibold text-[#64748B] dark:text-slate-400 block">
            {{ freshnessLabel }}
          </span>
          <h3 class="text-xs font-bold text-[#0F2942] dark:text-slate-200 line-clamp-1 mt-0.5">
            {{ metric.display_name }}
          </h3>
        </div>

        <!-- Warning Icon -->
        <span
          v-if="metric.is_alarm_triggered || metric.payload?.not_submitted"
          class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#FEE2E2] dark:bg-rose-950/70 text-[#B91C1C] dark:text-rose-300 border border-[#FECACA] dark:border-rose-800 text-[10px] font-bold shrink-0"
          title="Kehadiran belum diisi / alarm terpicu"
        >
          <AlertTriangle :size="11" />
          <span>Perlu Tindakan</span>
        </span>
      </div>

      <!-- Main Value display -->
      <div>
        <h4
          class="font-mono tabular-nums text-2xl md:text-3xl font-bold tracking-tight text-[#0F2942] dark:text-slate-100"
          :class="{ '!text-[#B91C1C] dark:!text-rose-400': metric.payload?.not_submitted }"
        >
          {{ formattedValue }}
        </h4>
      </div>

      <!-- Metadata / Custom payload rendering -->
      <div class="text-[11px] text-[#475569] dark:text-slate-400 space-y-1 bg-[#F7F5EE] dark:bg-[#0D1117]/70 p-2.5 rounded border border-[#EBE8DF] dark:border-[#1F2736]">
        <template v-if="metric.metric_key === 'att.students.today' && metric.payload">
          <div v-if="metric.payload.not_submitted" class="text-[#B91C1C] dark:text-rose-400 font-bold text-[10px] leading-tight">
            {{ metric.payload.message }}
          </div>
          <template v-else>
            <div class="flex justify-between font-semibold">
              <span>Siswa Masuk:</span>
              <span class="font-mono tabular-nums">{{ metric.payload.attended_students }} / {{ metric.payload.total_students }}</span>
            </div>
            <div v-if="metric.payload.anomalies && metric.payload.anomalies.length > 0" class="text-[#B91C1C] dark:text-rose-400 font-bold mt-1 text-[10px] leading-tight">
              {{ metric.payload.anomalies[0] }}
            </div>
          </template>
        </template>

        <template v-if="metric.metric_key === 'att.teachers.today' && metric.payload">
          <div v-if="metric.payload.not_submitted" class="text-[#B91C1C] dark:text-rose-400 font-bold text-[10px] leading-tight">
            {{ metric.payload.message }}
          </div>
          <template v-else>
            <div class="flex justify-between font-semibold">
              <span>Hadir:</span>
              <span class="font-mono tabular-nums">{{ metric.payload.present }} / {{ metric.payload.total }}</span>
            </div>
            <div v-if="metric.payload.izin && metric.payload.izin.length > 0" class="mt-1 space-y-0.5">
              <div
                v-for="(i, idx) in metric.payload.izin"
                :key="idx"
                class="text-[10px] font-bold"
                :class="{
                  'text-[#B45309] dark:text-amber-400': ['SAKIT', 'IZIN'].includes(i.j),
                  'text-[#B91C1C] dark:text-rose-400': i.j === 'ALPHA',
                  'text-[#1D4ED8] dark:text-blue-400': i.j === 'DINAS'
                }"
              >
                {{ i.j }}: {{ i.n }}
              </div>
            </div>
          </template>
        </template>

        <template v-if="metric.metric_key === 'fin.collect.month' && metric.payload">
          <div class="flex justify-between font-semibold">
            <span>Sudah Bayar:</span>
            <span class="font-mono tabular-nums">Rp {{ Number(metric.payload.collected || 0).toLocaleString('id-ID') }}</span>
          </div>
          <div class="flex justify-between font-semibold text-[10px] text-[#64748B]">
            <span>Target Bulan Ini:</span>
            <span class="font-mono tabular-nums">Rp {{ Number(metric.payload.billed || 0).toLocaleString('id-ID') }}</span>
          </div>
          <div
            v-if="metric.payload.historical_arrears > 0"
            class="flex justify-between font-bold text-[10px] text-[#B91C1C] dark:text-rose-400 border-t border-[#FECACA]/60 dark:border-rose-900/40 pt-1.5 mt-1"
          >
            <span>Tunggakan Bulan Lalu+:</span>
            <span class="font-mono tabular-nums">Rp {{ Number(metric.payload.historical_arrears).toLocaleString('id-ID') }}</span>
          </div>
        </template>

        <template v-if="metric.metric_key === 'sched.vacancy.today' && Array.isArray(metric.payload)">
          <div class="flex justify-between font-semibold">
            <span>Total Kelas Kosong:</span>
            <span class="font-mono tabular-nums">{{ metric.value }}</span>
          </div>
          <div v-if="metric.payload.length > 0" class="mt-1 space-y-0.5 max-h-16 overflow-y-auto pr-1">
            <div v-for="(v, i) in metric.payload.slice(0, 3)" :key="i" class="text-[9px] truncate" :class="v.s === 'red' ? 'text-[#B91C1C] font-bold' : 'text-[#64748B]'">
              {{ v.t }} ({{ v.rawStatus.toUpperCase() }})
            </div>
          </div>
        </template>

        <template v-if="!['att.students.today', 'att.teachers.today', 'fin.collect.month', 'sched.vacancy.today'].includes(metric.metric_key)">
          <div v-if="metric.payload && typeof metric.payload === 'object' && Object.keys(metric.payload).length > 0" class="space-y-0.5">
            <div v-for="(val, k) in metric.payload" :key="k" class="flex justify-between text-[10px]">
              <span class="capitalize text-[#64748B] font-semibold">{{ String(k).replace('_', ' ') }}:</span>
              <span class="font-bold text-[#0F172A] dark:text-slate-200 truncate max-w-[120px] font-mono">{{ typeof val === 'object' ? '...' : val }}</span>
            </div>
          </div>
          <div v-else class="text-[#64748B] text-center py-1 italic font-medium">
            Tidak ada detail tambahan
          </div>
        </template>
      </div>
    </div>

    <!-- Actions Footer -->
    <div class="flex items-center gap-2 pt-3.5 mt-3 border-t border-[#EBE8DF] dark:border-[#1F2736] justify-between">
      <button
        @click="emit('recalculate', metric.metric_key)"
        :disabled="recalculating"
        class="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#475569] dark:text-slate-400 hover:text-[#0F2942] dark:hover:text-blue-400 transition-colors disabled:opacity-50"
      >
        <RefreshCw :class="{ 'animate-spin': recalculating }" :size="12" />
        <span>Hitung Ulang</span>
      </button>

      <button
        v-if="metric.quick_action"
        @click="emit('quick-action', { action: metric.quick_action, metric: metric.metric_key })"
        class="inline-flex items-center gap-1 text-[11px] font-bold text-[#92400E] dark:text-amber-300 hover:bg-[#FEF3C7] bg-[#FFFBEB] dark:bg-amber-950/40 border border-[#FDE68A] dark:border-amber-800/60 px-2 py-0.5 rounded transition-colors"
      >
        <Zap :size="12" />
        <span v-if="metric.quick_action === 'remind_arrears'">Tagih SPP</span>
        <span v-else-if="metric.quick_action === 'open_substitute_finder'">Cari Pengganti</span>
        <span v-else-if="metric.quick_action === 'mark_planned_empty'">Tandai Selesai</span>
        <span v-else>Aksi</span>
      </button>

      <button
        v-if="metric.drill_route"
        @click="emit('action', metric.drill_route)"
        class="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#1D4ED8] dark:text-blue-400 hover:underline"
      >
        <span>Detail</span>
        <ArrowUpRight :size="12" />
      </button>
    </div>
  </div>
</template>
