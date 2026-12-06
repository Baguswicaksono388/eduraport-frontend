<script setup lang="ts">
import { ref } from 'vue'
import { RefreshCw, SlidersHorizontal, CalendarDays, ShieldAlert, Printer } from 'lucide-vue-next'

const props = defineProps<{
  role: string
  roles: Array<{ value: string; label: string }>
  date: string
  loading: boolean
  exportingPdf?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:role', role: string): void
  (e: 'update:date', date: string): void
  (e: 'refresh'): void
  (e: 'export-pdf'): void
}>()

const dateInputRef = ref<HTMLInputElement | null>(null)

const openDatePicker = () => {
  if (dateInputRef.value) {
    try {
      dateInputRef.value.showPicker()
    } catch {
      // showPicker unsupported
    }
  }
}

const adjustDate = (days: number) => {
  if (!props.date) return
  const d = new Date(props.date)
  d.setDate(d.getDate() + days)
  emit('update:date', d.toISOString().split('T')[0] || '')
}

const setToday = () => {
  emit('update:date', new Date().toISOString().split('T')[0] || '')
}
</script>

<template>
  <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b-2 border-[#0F2942] dark:border-[#252D3D]">
    <div>
      <h1 class="font-serif text-xl md:text-2xl font-bold tracking-tight text-[#0F2942] dark:text-slate-100 flex items-center gap-2.5">
        <SlidersHorizontal class="text-[#1D4ED8] dark:text-blue-400" :size="22" />
        Dashboard Eksekutif
      </h1>
      <p class="text-xs text-[#475569] dark:text-slate-400 font-medium mt-1">
        Ringkasan eksekutif performa sekolah, finansial, kehadiran, dan kelengkapan nilai akademik.
      </p>
    </div>

    <div class="flex flex-wrap items-center gap-2.5">
      <!-- Role Switcher -->
      <div class="flex items-center gap-2 bg-[#FDFCF9] dark:bg-[#131820] border border-[#D6D2C7] dark:border-[#2C3545] rounded-md px-3 py-1.5 min-h-[38px]">
        <ShieldAlert class="text-[#1D4ED8] dark:text-blue-400 shrink-0" :size="15" />
        <span class="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Tampilan:</span>
        <select
          :value="role"
          @change="emit('update:role', ($event.target as HTMLSelectElement).value)"
          class="bg-transparent text-xs font-bold text-[#0F172A] dark:text-slate-100 outline-none cursor-pointer focus:ring-0 border-none p-0 pr-5"
        >
          <option
            v-for="r in roles"
            :key="r.value"
            :value="r.value"
            class="bg-[#FDFCF9] dark:bg-[#131820] text-[#0F172A] dark:text-slate-100 font-semibold"
          >
            {{ r.label }}
          </option>
        </select>
      </div>

      <!-- Date Filter Controls -->
      <div class="flex items-center gap-1.5">
        <button
          @click="adjustDate(-1)"
          class="p-2 border border-[#D6D2C7] dark:border-[#2C3545] rounded-md bg-[#FDFCF9] dark:bg-[#131820] text-[#475569] dark:text-slate-300 hover:bg-[#F2EFE7] dark:hover:bg-[#1A202B] text-xs font-bold min-h-[38px] min-w-[36px]"
          title="Kemarin"
        >
          &larr;
        </button>

        <div
          @click="openDatePicker"
          class="flex items-center gap-2 bg-[#FDFCF9] dark:bg-[#131820] border border-[#D6D2C7] dark:border-[#2C3545] rounded-md px-3 py-1.5 cursor-pointer hover:border-[#0F2942] dark:hover:border-slate-500 transition-colors min-h-[38px]"
        >
          <CalendarDays class="text-[#B45309] dark:text-amber-400 shrink-0" :size="15" />
          <span class="text-[10px] font-bold text-[#64748B] uppercase tracking-wider">Tanggal:</span>
          <input
            ref="dateInputRef"
            :value="date"
            @change="emit('update:date', ($event.target as HTMLInputElement).value)"
            @input="emit('update:date', ($event.target as HTMLInputElement).value)"
            type="date"
            class="bg-transparent font-mono text-xs font-bold text-[#0F172A] dark:text-slate-100 outline-none border-none p-0 w-28 focus:ring-0 cursor-pointer"
          />
        </div>

        <button
          @click="adjustDate(1)"
          class="p-2 border border-[#D6D2C7] dark:border-[#2C3545] rounded-md bg-[#FDFCF9] dark:bg-[#131820] text-[#475569] dark:text-slate-300 hover:bg-[#F2EFE7] dark:hover:bg-[#1A202B] text-xs font-bold min-h-[38px] min-w-[36px]"
          title="Besok"
        >
          &rarr;
        </button>

        <button
          @click="setToday"
          class="px-3 py-2 border border-[#D6D2C7] dark:border-[#2C3545] rounded-md bg-[#FDFCF9] dark:bg-[#131820] text-xs font-bold text-[#0F2942] dark:text-slate-200 hover:bg-[#F2EFE7] dark:hover:bg-[#1A202B] min-h-[38px]"
        >
          Hari Ini
        </button>
      </div>

      <!-- Export PDF Button -->
      <button
        @click="emit('export-pdf')"
        :disabled="exportingPdf"
        class="inline-flex items-center gap-2 px-3 py-2 border border-[#D6D2C7] dark:border-[#2C3545] bg-[#FDFCF9] dark:bg-[#131820] hover:bg-[#F2EFE7] dark:hover:bg-[#1A202B] text-[#0F172A] dark:text-slate-100 rounded-md text-xs font-bold transition-colors disabled:opacity-50 min-h-[38px]"
      >
        <Printer :class="{ 'animate-pulse': exportingPdf }" :size="14" />
        <span>{{ exportingPdf ? 'Mengekspor...' : 'Cetak PDF' }}</span>
      </button>

      <!-- Refresh Button -->
      <button
        @click="emit('refresh')"
        :disabled="loading"
        class="inline-flex items-center gap-2 px-3.5 py-2 bg-[#0F2942] hover:bg-[#163A5C] dark:bg-[#1D4ED8] dark:hover:bg-[#1E40AF] disabled:opacity-50 text-white rounded-md text-xs font-bold transition-colors min-h-[38px]"
      >
        <RefreshCw :class="{ 'animate-spin': loading }" :size="14" />
        <span>Segarkan</span>
      </button>
    </div>
  </div>
</template>
