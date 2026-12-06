<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import {
  Users, AlertCircle, FileText, CalendarCheck, Smile, DollarSign, ArrowRight,
  Clock, MessageSquare, FileEdit, Wallet, BookMarked, Bell, ShieldCheck, Award
} from 'lucide-vue-next'
import { BaseCard, BaseButton } from '@eduraport/ui'
import { useAuth } from '../../../composables/useAuth'
import { useParent } from '../../../composables/useParent'
import AiChatbotModal from '../../parent/AiChatbotModal.vue'

const { user } = useAuth()
const { fetchParentDashboard } = useParent()

const loading = ref(true)
const dashboardData = ref<any>(null)
const selectedChildId = ref<string>('')

const studentsList = computed(() => {
  if (!dashboardData.value?.students) return []
  return dashboardData.value.students.map((s: any) => {
    const prof = s.profile || s
    return {
      id: prof.student_id || prof.id || s.student_id || s.id,
      name: prof.student_name || prof.full_name || prof.name || s.student_name || s.full_name || 'Siswa',
      school_name: prof.school_name || s.school_name || '',
      class_name: prof.class_name || s.class_name || '',
      attendance_summary: s.attendance_summary,
      latest_moods: s.latest_moods,
      billing_summary: s.billing_summary,
      latest_reports: s.latest_reports,
      raw: s
    }
  })
})

onMounted(async () => {
  if (user.value?.id) {
    const data = await fetchParentDashboard(user.value.id)
    if (data) {
      dashboardData.value = data
      const list = studentsList.value
      if (list && list.length > 0) {
        // Restore active child from localStorage if available
        const savedChildId = localStorage.getItem('parent_active_child_id')
        const found = list.find((c: any) => c.id === savedChildId)
        selectedChildId.value = found ? found.id : list[0].id
      }
    }
    loading.value = false
  }
})

const selectChild = (childId: string) => {
  selectedChildId.value = childId
  localStorage.setItem('parent_active_child_id', childId)
}

const activeStudent = computed(() => {
  if (!studentsList.value.length || !selectedChildId.value) return null
  return studentsList.value.find((s: any) => s.id === selectedChildId.value) || studentsList.value[0]
})

// Filter data based on selected child
const attendance = computed(() => {
  if (activeStudent.value?.attendance_summary) return activeStudent.value.attendance_summary
  if (dashboardData.value?.attendance_summary) {
    return dashboardData.value.attendance_summary.find((a: any) => a.student_id === selectedChildId.value)
  }
  return null
})

const mood = computed(() => {
  if (activeStudent.value?.latest_moods?.length) return activeStudent.value.latest_moods[0]
  if (dashboardData.value?.latest_moods) {
    return dashboardData.value.latest_moods.find((m: any) => m.student_id === selectedChildId.value)
  }
  return null
})

const bills = computed(() => {
  if (activeStudent.value?.billing_summary) return activeStudent.value.billing_summary
  if (dashboardData.value?.billing_summary) {
    return dashboardData.value.billing_summary.filter((b: any) => b.student_id === selectedChildId.value)
  }
  return []
})

const reports = computed(() => {
  if (activeStudent.value?.latest_reports) return activeStudent.value.latest_reports
  if (dashboardData.value?.latest_reports) {
    return dashboardData.value.latest_reports.filter((r: any) => r.student_id === selectedChildId.value)
  }
  return []
})

const quickActions = [
  { label: 'Kehadiran', to: '/parent/attendance', icon: CalendarCheck, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40' },
  { label: 'Nilai & Sikap', to: '/parent/grades', icon: Award, color: 'text-blue-900 bg-blue-50/60 dark:bg-blue-950/40' },
  { label: 'Tagihan SPP', to: '/parent/bills', icon: DollarSign, color: 'text-rose-500 bg-rose-50 dark:bg-rose-950/40' },
  { label: 'Jadwal Pelajaran', to: '/parent/schedule', icon: Clock, color: 'text-[#0F2942] dark:text-blue-400 bg-[#EFECE4] dark:bg-[#1A202B]' },
  { label: 'Pesan Guru', to: '/parent/messages', icon: MessageSquare, color: 'text-[#1D4ED8] dark:text-blue-400 bg-[#EFF6FF] dark:bg-blue-950/40' },
  { label: 'Ajukan Izin', to: '/parent/leave', icon: FileEdit, color: 'text-[#B45309] dark:text-amber-400 bg-[#FFFBEB] dark:bg-amber-950/40' },
  { label: 'Dompet Kantin', to: '/parent/wallet', icon: Wallet, color: 'text-[#047857] dark:text-emerald-400 bg-[#ECFDF5] dark:bg-emerald-950/40' },
  { label: 'Tahfidz Pesantren', to: '/parent/pesantren', icon: BookMarked, color: 'text-[#0F2942] dark:text-blue-300 bg-[#EFECE4] dark:bg-[#1A202B]' },
  { label: 'Janji Temu PTM', to: '/parent/meetings', icon: CalendarCheck, color: 'text-[#1D4ED8] dark:text-blue-400 bg-[#EFF6FF] dark:bg-blue-950/40' },
  { label: 'Pengumuman', to: '/parent/announcements', icon: Bell, color: 'text-[#B45309] dark:text-amber-400 bg-[#FFFBEB] dark:bg-amber-950/40' },
  { label: 'Notifikasi', to: '/parent/notification-preferences', icon: Bell, color: 'text-[#475569] dark:text-slate-300 bg-[#EFECE4] dark:bg-[#1A202B]' },
  { label: 'Log Keamanan', to: '/parent/security-log', icon: ShieldCheck, color: 'text-[#475569] dark:text-slate-300 bg-[#EFECE4] dark:bg-[#1A202B]' }
]
</script>

<template>
  <div class="space-y-6">
    <div v-if="loading" class="flex justify-center py-20">
      <div class="w-10 h-10 border-4 border-[#0F2942] dark:border-blue-600 border-t-transparent rounded-full animate-spin"></div>
    </div>

    <div v-else-if="!dashboardData || !dashboardData.students?.length" class="text-center py-12 bg-[#FDFCF9] dark:bg-[#131820] rounded-lg border border-dashed border-[#DEDAD0] dark:border-[#252D3D]">
      <Users class="mx-auto text-[#94A3B8] dark:text-slate-600 mb-3" :size="40" />
      <p class="text-sm font-semibold text-[#0F2942] dark:text-slate-200">Belum ada data anak yang terhubung</p>
      <p class="text-xs text-[#64748B] mt-1">Silakan hubungi pihak sekolah untuk menghubungkan akun Anda.</p>
    </div>

    <div v-else class="space-y-6">
      <!-- Child Switcher Tabs -->
      <div class="space-y-2">
        <label class="text-[11px] font-bold text-[#475569] dark:text-slate-400 uppercase tracking-wider pl-1">Pilih Profil Putra/Putri Anda</label>
        <div class="flex gap-2 overflow-x-auto scrollbar-none pb-1">
          <button
            v-for="student in studentsList"
            :key="student.id"
            @click="selectChild(student.id)"
            :class="[
              'px-4 py-2 rounded-md text-xs font-bold transition flex items-center gap-2 border shrink-0 min-h-[38px]',
              selectedChildId === student.id
                ? 'bg-blue-900 dark:bg-blue-600 text-white border-blue-900 dark:border-blue-600'
                : 'bg-[#FDFCF9] dark:bg-[#131820] text-[#0F2942] dark:text-slate-300 border-[#DEDAD0] dark:border-[#252D3D] hover:border-[#0F2942]'
            ]"
          >
            <div class="w-2 h-2 rounded-full" :class="selectedChildId === student.id ? 'bg-amber-300' : 'bg-[#CBD5E1]'"></div>
            <span>{{ student.name }}</span>
            <span v-if="student.class_name" class="text-[10px] opacity-75 font-normal">({{ student.class_name }})</span>
          </button>
        </div>
      </div>

      <!-- Quick Action Bar -->
      <div class="space-y-2">
        <label class="text-[11px] font-bold text-[#475569] dark:text-slate-400 uppercase tracking-wider pl-1">Menu &amp; Akses Cepat</label>
        <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
          <NuxtLink
            v-for="action in quickActions"
            :key="action.to"
            :to="action.to"
            class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] hover:border-[#0F2942] dark:hover:border-blue-500 p-3 rounded-lg flex flex-col items-center justify-center text-center group transition-colors"
          >
            <div :class="['p-2 rounded-md mb-2', action.color]">
              <component :is="action.icon" :size="18" />
            </div>
            <span class="text-[11px] font-bold text-[#0F2942] dark:text-slate-200 line-clamp-1 group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-colors">
              {{ action.label }}
            </span>
          </NuxtLink>
        </div>
      </div>

      <!-- Widgets Grid -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
        <!-- Attendance Summary -->
        <BaseCard>
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2.5">
              <div class="p-2 bg-[#ECFDF5] dark:bg-emerald-500/10 text-[#047857] dark:text-emerald-400 rounded-md">
                <CalendarCheck :size="18" />
              </div>
              <h3 class="font-bold text-[#0F2942] dark:text-slate-100 text-sm">Kehadiran (30 Hari)</h3>
            </div>
            <NuxtLink to="/parent/attendance" class="text-xs font-bold text-[#1D4ED8] dark:text-blue-400 hover:underline">
              Detail &rarr;
            </NuxtLink>
          </div>
          <div v-if="attendance" class="grid grid-cols-2 border border-[#DEDAD0] dark:border-[#252D3D] rounded-md divide-x divide-[#DEDAD0] dark:divide-[#252D3D] bg-[#F7F6F1] dark:bg-[#0D1117] text-center">
            <div class="p-3">
              <p class="text-[10px] font-bold text-[#64748B] uppercase">Hadir</p>
              <p class="font-mono tabular-nums text-2xl font-bold text-[#047857] dark:text-emerald-400 mt-1">{{ attendance.present || 0 }}</p>
            </div>
            <div class="p-3">
              <p class="text-[10px] font-bold text-[#64748B] uppercase">Absen</p>
              <p class="font-mono tabular-nums text-2xl font-bold text-[#B91C1C] dark:text-rose-400 mt-1">{{ attendance.absent || 0 }}</p>
            </div>
          </div>
          <div v-else class="text-xs text-[#64748B]">Data belum tersedia.</div>
        </BaseCard>

        <!-- Mood Check-in -->
        <BaseCard>
          <div class="flex items-center gap-2.5 mb-4">
            <div class="p-2 bg-[#FFFBEB] dark:bg-amber-500/10 text-[#B45309] dark:text-amber-400 rounded-md">
              <Smile :size="18" />
            </div>
            <h3 class="font-bold text-[#0F2942] dark:text-slate-100 text-sm">Mood Terakhir</h3>
          </div>
          <div v-if="mood" class="text-center py-2">
            <div class="inline-block px-3 py-1 rounded bg-[#FFFBEB] dark:bg-amber-950/30 border border-[#FDE68A] dark:border-amber-900/50 text-xs font-mono font-bold uppercase text-[#B45309] dark:text-amber-400 mb-2">
              Kondisi Terkini
            </div>
            <p class="font-serif text-base font-bold text-[#0F2942] dark:text-slate-200">{{ mood.label || 'Senang' }}</p>
            <p class="text-[11px] font-mono text-[#64748B] mt-1">Dicatat pada {{ new Date(mood.created_at).toLocaleDateString('id-ID') }}</p>
          </div>
          <div v-else class="text-xs text-[#64748B]">Belum ada check-in mood.</div>
        </BaseCard>

        <!-- Outstanding Bills -->
        <BaseCard>
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2.5">
              <div class="p-2 bg-[#FEF2F2] dark:bg-rose-500/10 text-[#B91C1C] dark:text-rose-400 rounded-md">
                <DollarSign :size="18" />
              </div>
              <h3 class="font-bold text-[#0F2942] dark:text-slate-100 text-sm">Tagihan Aktif</h3>
            </div>
            <NuxtLink to="/parent/bills" class="text-xs font-bold text-[#B91C1C] dark:text-rose-400 hover:underline">
              Bayar &rarr;
            </NuxtLink>
          </div>
          <div v-if="bills.length > 0" class="space-y-3">
            <div v-for="bill in bills" :key="bill.id" class="flex items-center justify-between border-b border-[#EBE8DF] dark:border-[#1F2736] pb-2 last:border-0 last:pb-0">
              <div>
                <p class="text-xs font-bold text-[#0F2942] dark:text-slate-200">{{ bill.title || bill.description || bill.name || 'Tagihan Sekolah' }}</p>
                <p class="text-[10px] font-mono text-[#B91C1C] dark:text-rose-400 mt-0.5">Jatuh Tempo: {{ bill.due_date ? new Date(bill.due_date).toLocaleDateString('id-ID') : '-' }}</p>
              </div>
              <p class="font-mono tabular-nums text-sm font-bold text-[#B91C1C] dark:text-rose-400">Rp {{ Number(bill.amount || bill.remaining_amount || 0).toLocaleString('id-ID') }}</p>
            </div>
          </div>
          <div v-else class="flex items-center gap-2 text-[#047857] dark:text-emerald-400 bg-[#ECFDF5] dark:bg-emerald-500/10 border border-[#A7F3D0] dark:border-emerald-900/40 p-3 rounded-md text-xs font-semibold">
            <AlertCircle :size="16" />
            Tidak ada tagihan tertunggak.
          </div>
        </BaseCard>
      </div>

      <!-- Latest Reports List -->
      <div class="mt-8">
        <h3 class="font-serif text-lg font-bold text-[#0F2942] dark:text-slate-100 mb-4 flex items-center gap-2">
          <FileText class="text-[#1D4ED8] dark:text-blue-400" :size="20" />
          Rapor Digital Terbaru
        </h3>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <BaseCard v-for="report in reports" :key="report.id" class="hover:border-[#0F2942] dark:hover:border-blue-500 transition-colors group">
            <div class="flex justify-between items-start">
              <div>
                <h4 class="font-bold text-[#0F2942] dark:text-slate-100 text-base">{{ report.title || `Rapor Semester ${report.semester || ''}` }}</h4>
                <p class="text-xs text-[#64748B] mt-1">Semester {{ report.semester }} &bull; {{ report.academic_year || report.academic_year_id || '' }}</p>
                
                <div class="mt-3">
                  <span class="inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider border"
                    :class="[
                      report.status === 'APPROVED_BY_PARENT' 
                        ? 'bg-[#ECFDF5] text-[#047857] dark:bg-emerald-900/30 dark:text-emerald-400 border-[#A7F3D0] dark:border-emerald-800'
                        : 'bg-[#FFFBEB] text-[#B45309] dark:bg-amber-900/30 dark:text-amber-400 border-[#FDE68A] dark:border-amber-800'
                    ]"
                  >
                    {{ report.status === 'APPROVED_BY_PARENT' ? 'Ditandatangani' : 'Menunggu TTD Anda' }}
                  </span>
                </div>
              </div>
              <NuxtLink :to="`/parent/report/${report.id}?studentId=${selectedChildId}`" class="p-2 bg-[#F7F6F1] dark:bg-[#1A202B] text-[#64748B] group-hover:text-[#0F2942] dark:group-hover:text-blue-400 rounded-md transition-colors">
                <ArrowRight :size="18" />
              </NuxtLink>
            </div>
          </BaseCard>

          <div v-if="reports.length === 0" class="col-span-full py-8 text-center border border-dashed border-[#DEDAD0] dark:border-[#252D3D] bg-[#FDFCF9] dark:bg-[#131820] rounded-lg">
            <p class="text-sm font-semibold text-[#64748B] dark:text-slate-400">Belum ada rapor digital yang diterbitkan.</p>
          </div>
        </div>
      </div>
    </div>

    <!-- AI Chatbot FAB & Modal (FE-17) -->
    <AiChatbotModal :studentId="selectedChildId" :studentName="activeStudent?.name" />
  </div>
</template>
