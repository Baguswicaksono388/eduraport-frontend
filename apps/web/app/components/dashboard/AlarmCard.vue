<script setup lang="ts">
import { ShieldAlert, Edit2, Check, X } from 'lucide-vue-next'

const props = defineProps<{
  thresholds: Array<{
    id?: string
    metric_key: string
    operator: 'lt' | 'lte' | 'gt' | 'gte'
    threshold_value: number
    warning_level: string
    is_active: boolean
  }>
  catalog: Array<{
    metric_key: string
    display_name: string
    supports_alarm: boolean
  }>
  saving: boolean
}>()

const emit = defineEmits<{
  (e: 'save', threshold: any): void
}>()

const editingId = ref<string | null>(null)
const editForm = ref({
  metric_key: '',
  operator: 'lt' as 'lt' | 'lte' | 'gt' | 'gte',
  threshold_value: 0,
  is_active: true
})

const getMetricName = (key: string) => {
  const m = props.catalog.find((c) => c.metric_key === key)
  return m ? m.display_name : key
}

const startEdit = (t: any) => {
  editingId.value = t.metric_key
  editForm.value = {
    metric_key: t.metric_key,
    operator: t.operator,
    threshold_value: Number(t.threshold_value),
    is_active: t.is_active !== undefined ? !!t.is_active : true
  }
}

const cancelEdit = () => {
  editingId.value = null
}

const saveEdit = () => {
  emit('save', { ...editForm.value })
  editingId.value = null
}
</script>

<template>
  <div class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-lg p-5 space-y-4">
    <div class="flex items-center gap-2 pb-3 border-b border-[#EBE8DF] dark:border-[#1F2736]">
      <ShieldAlert class="text-[#B91C1C] dark:text-rose-400" :size="20" />
      <div>
        <h3 class="text-sm font-bold text-[#0F2942] dark:text-slate-100">
          Ambang Alarm & Alarm Kritis
        </h3>
        <p class="text-[11px] text-[#64748B] dark:text-slate-400">
          Konfigurasi nilai toleransi batas bawah/atas performa metrik sekolah.
        </p>
      </div>
    </div>

    <!-- Thresholds List -->
    <div class="space-y-3">
      <div
        v-for="t in thresholds"
        :key="t.metric_key"
        class="flex items-center justify-between p-3 rounded-md border border-[#EBE8DF] dark:border-[#1F2736] bg-[#F7F6F1] dark:bg-[#0D1117] text-xs transition-colors"
      >
        <div class="space-y-1 pr-4">
          <p class="font-bold text-[#0F2942] dark:text-slate-200">
            {{ getMetricName(t.metric_key) }}
          </p>
          
          <!-- View / Edit mode switcher -->
          <div v-if="editingId === t.metric_key" class="flex flex-wrap items-center gap-2 mt-2">
            <select
              v-model="editForm.operator"
              class="border border-[#D6D2C7] dark:border-[#2C3545] rounded bg-[#FDFCF9] dark:bg-[#131820] p-1 text-[11px] font-mono font-bold outline-none"
            >
              <option value="lt">&lt; (Kurang dari)</option>
              <option value="lte">&le; (Kurang dari/Sama dengan)</option>
              <option value="gt">&gt; (Lebih dari)</option>
              <option value="gte">&ge; (Lebih dari/Sama dengan)</option>
            </select>
            <input
              v-model.number="editForm.threshold_value"
              type="number"
              class="border border-[#D6D2C7] dark:border-[#2C3545] rounded bg-[#FDFCF9] dark:bg-[#131820] p-1 text-[11px] w-20 font-mono font-bold outline-none"
            />
            <label class="flex items-center gap-1 text-[10px] font-bold text-[#64748B]">
              <input type="checkbox" v-model="editForm.is_active" class="rounded border-[#D6D2C7]" />
              Aktif
            </label>
          </div>
          <p v-else class="font-mono text-[10px] text-[#64748B] dark:text-slate-400 font-semibold uppercase">
            Formula: {{ t.operator.toUpperCase() }} {{ t.threshold_value }} ({{ t.is_active ? 'AKTIF' : 'NONAKTIF' }})
          </p>
        </div>

        <!-- Buttons -->
        <div class="flex items-center gap-2">
          <template v-if="editingId === t.metric_key">
            <button
              @click="saveEdit"
              :disabled="saving"
              class="w-7 h-7 rounded bg-[#047857] hover:bg-[#065F46] text-white flex items-center justify-center disabled:opacity-50"
            >
              <Check :size="12" />
            </button>
            <button
              @click="cancelEdit"
              class="w-7 h-7 rounded bg-[#EFECE4] dark:bg-[#1A202B] text-[#475569] hover:bg-[#DEDAD0] flex items-center justify-center"
            >
              <X :size="12" />
            </button>
          </template>
          <button
            v-else
            @click="startEdit(t)"
            class="w-7 h-7 rounded bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] hover:bg-[#EFECE4] dark:hover:bg-[#1A202B] text-[#475569] dark:text-slate-300 flex items-center justify-center transition-colors"
          >
            <Edit2 :size="11" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
