<script setup lang="ts">
import { Calendar } from 'lucide-vue-next'

defineProps<{
  textHtml: string
  actions: Array<{ label: string; route: string }>
  userName: string
}>()

const emit = defineEmits<{
  (e: 'action', route: string): void
}>()

const todayStr = computed(() => {
  const today = new Date()
  const daysName = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
  const monthsName = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ]
  return `${daysName[today.getDay()]}, ${today.getDate()} ${monthsName[today.getMonth()]} ${today.getFullYear()}`
})
</script>

<template>
  <div class="bg-[#0F2942] text-white rounded-lg p-6 md:p-8 border border-[#1E3A5F]">
    <div class="space-y-4">
      <div class="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-white/15">
        <span class="font-mono text-[11px] font-semibold uppercase tracking-wider text-blue-200">
          Taklimat Harian Lembaga
        </span>
        <div class="flex items-center gap-1.5 font-mono text-[11px] font-medium text-blue-100">
          <Calendar :size="12" />
          {{ todayStr }}
        </div>
      </div>

      <h2 class="font-serif text-xl md:text-3xl font-bold tracking-tight leading-tight text-white">
        Selamat Pagi, {{ userName || 'Pengguna' }}
      </h2>

      <!-- Narrative Briefing Body -->
      <div class="briefing-text text-sm md:text-base text-blue-100/95 leading-relaxed max-w-4xl" v-html="textHtml"></div>

      <!-- Quick action buttons -->
      <div v-if="actions.length > 0" class="flex flex-wrap items-center gap-2.5 pt-2">
        <button
          v-for="act in actions"
          :key="act.label"
          @click="emit('action', act.route)"
          class="px-4 py-2 bg-[#F7F6F1] hover:bg-white text-[#0F2942] rounded-md text-xs font-bold transition-colors flex items-center gap-1.5 min-h-[38px]"
        >
          {{ act.label }}
        </button>
      </div>
    </div>
  </div>
</template>

<style>
/* Scoped HTML injections styling */
.briefing-text .bad {
  color: #fecaca;
  background-color: rgba(185, 28, 28, 0.35);
  font-weight: 700;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  border: 1px solid rgba(254, 202, 202, 0.35);
  display: inline-block;
}

.briefing-text .good {
  color: #a7f3d0;
  background-color: rgba(4, 120, 87, 0.35);
  font-weight: 700;
  padding: 0.125rem 0.375rem;
  border-radius: 0.25rem;
  border: 1px solid rgba(167, 243, 208, 0.35);
  display: inline-block;
}
</style>
