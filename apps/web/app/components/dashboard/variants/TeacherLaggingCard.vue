<script setup lang="ts">
import { computed } from 'vue'
import { MessageSquare, Check, Clock } from 'lucide-vue-next'

const props = defineProps<{
  laggingTeachers: Array<{ user_id: string; name: string; gap: string; phone?: string | null }>
  reminders: any[]
  sending: boolean
}>()

const emit = defineEmits<{
  (e: 'send-reminder', payload: { recipient_id: string; metric_key: string; message_body: string; phone?: string }): void
}>()

// Clean and format phone number to E.164 (Indonesia 62)
const formatPhone = (phone?: string | null) => {
  if (!phone) return ''
  let cleaned = phone.replace(/\D/g, '')
  if (cleaned.startsWith('0')) {
    cleaned = '62' + cleaned.slice(1)
  }
  if (!cleaned.startsWith('62') && cleaned.length > 0) {
    cleaned = '62' + cleaned
  }
  return cleaned
}

// Check if a teacher reminder is in cooldown (last 24 hours)
const getCooldownState = (teacherId: string) => {
  const lastRem = props.reminders.find(
    (r: any) => r.recipient_id === teacherId && r.metric_key === 'acad.teacher.lagging'
  )
  if (!lastRem) return { active: false, timeStr: '' }
  
  const sentTime = new Date(lastRem.sent_at).getTime()
  const diffMs = Date.now() - sentTime
  const cooldownMs = 24 * 60 * 60 * 1000
  
  if (diffMs < cooldownMs) {
    const remainMs = cooldownMs - diffMs
    const hours = Math.ceil(remainMs / (1000 * 60 * 60))
    return { active: true, timeStr: `${hours} jam` }
  }
  return { active: false, timeStr: '' }
}

const handleRemind = (teacher: any) => {
  const msg = `Halo Bapak/Ibu ${teacher.name}. Mengingatkan untuk segera melengkapi pengisian & finalisasi nilai raport semester ini di portal EduRaport. Terima kasih.`
  const phone = formatPhone(teacher.phone)

  emit('send-reminder', {
    recipient_id: teacher.user_id,
    metric_key: 'acad.teacher.lagging',
    message_body: msg,
    phone
  })
}
</script>

<template>
  <div class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-lg p-5 space-y-4 flex flex-col justify-between h-full">
    <div class="space-y-4">
      <div>
        <h3 class="text-[11px] font-bold uppercase text-[#475569] dark:text-slate-400 tracking-wider">
          Guru Terlambat Input Nilai
        </h3>
        <p class="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">
          Gunakan tombol di bawah untuk mengirim pengingat manual via WhatsApp.
        </p>
      </div>

      <div class="divide-y divide-[#EBE8DF] dark:divide-[#1F2736] max-h-96 overflow-y-auto pr-1">
        <div
          v-for="t in laggingTeachers"
          :key="t.user_id"
          class="py-3 flex items-center justify-between gap-4 text-xs"
        >
          <div class="space-y-1">
            <p class="font-bold text-[#0F2942] dark:text-slate-200">
              {{ t.name }}
            </p>
            <p class="text-[11px] text-[#64748B] line-clamp-2 max-w-[200px]" :title="t.gap">
              Tertunda: {{ t.gap }}
            </p>
          </div>

          <div class="text-right">
            <!-- Cooldown State Check -->
            <template v-if="getCooldownState(t.user_id).active">
              <span 
                class="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#EFECE4] dark:bg-[#1A202B] text-[#64748B] dark:text-slate-400 rounded-md text-[10px] font-mono font-bold cursor-not-allowed border border-[#DEDAD0] dark:border-[#252D3D]"
                :title="`Bisa diingatkan lagi dalam ${getCooldownState(t.user_id).timeStr}`"
              >
                <Clock :size="10" />
                <span>Cooldown ({{ getCooldownState(t.user_id).timeStr }})</span>
              </span>
            </template>
            
            <template v-else>
              <button
                @click="handleRemind(t)"
                :disabled="sending"
                class="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#047857] hover:bg-[#065F46] disabled:opacity-50 text-white rounded-md text-[11px] font-bold transition-colors"
              >
                <MessageSquare :size="11" />
                <span>Ingatkan WA</span>
              </button>
            </template>
          </div>
        </div>

        <div v-if="laggingTeachers.length === 0" class="text-center py-6 text-slate-400 italic font-semibold">
          Semua guru telah merampungkan pengisian nilai.
        </div>
      </div>
    </div>
  </div>
</template>
