<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import {
  Users, AlertCircle, FileText, CalendarCheck, Smile, DollarSign, ArrowRight,
  Clock, MessageSquare, FileEdit, Wallet, BookMarked, Bell, ShieldCheck, Award,
  ChevronRight, LayoutGrid, ChevronUp
} from 'lucide-vue-next'
import { BaseCard } from '@eduraport/ui'
import { useAuth } from '../../../composables/useAuth'
import { useParent } from '../../../composables/useParent'
import AiChatbotModal from '../../parent/AiChatbotModal.vue'

const { user } = useAuth()
const { fetchParentDashboard } = useParent()

const loading = ref(true)
const dashboardData = ref<any>(null)
const selectedChildId = ref<string>('')
const showAllActions = ref(false)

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

const totalUnpaidAmount = computed(() => {
  return bills.value.reduce((sum: number, b: any) => sum + Number(b.amount || b.remaining_amount || 0), 0)
})

const reports = computed(() => {
  if (activeStudent.value?.latest_reports) return activeStudent.value.latest_reports
  if (dashboardData.value?.latest_reports) {
    return dashboardData.value.latest_reports.filter((r: any) => r.student_id === selectedChildId.value)
  }
  return []
})

const quickActions = [
  { label: 'Absen', to: '/parent/attendance', icon: CalendarCheck, color: 'text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/50' },
  { label: 'Nilai', to: '/parent/grades', icon: Award, color: 'text-blue-900 bg-blue-50 dark:text-blue-300 dark:bg-blue-950/50' },
  { label: 'SPP', to: '/parent/bills', icon: DollarSign, color: 'text-rose-700 bg-rose-50 dark:text-rose-300 dark:bg-rose-950/50' },
  { label: 'Jadwal', to: '/parent/schedule', icon: Clock, color: 'text-indigo-700 bg-indigo-50 dark:text-indigo-300 dark:bg-indigo-950/50' },
  { label: 'Pesan', to: '/parent/messages', icon: MessageSquare, color: 'text-sky-700 bg-sky-50 dark:text-sky-300 dark:bg-sky-950/50' },
  { label: 'Izin', to: '/parent/leave', icon: FileEdit, color: 'text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/50' },
  { label: 'Dompet', to: '/parent/wallet', icon: Wallet, color: 'text-teal-700 bg-teal-50 dark:text-teal-300 dark:bg-teal-950/50' },
  { label: 'Tahfidz', to: '/parent/pesantren', icon: BookMarked, color: 'text-emerald-800 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/50' },
  { label: 'PTM', to: '/parent/meetings', icon: Users, color: 'text-blue-800 bg-blue-50 dark:text-blue-300 dark:bg-blue-950/50' },
  { label: 'Info', to: '/parent/announcements', icon: Bell, color: 'text-orange-700 bg-orange-50 dark:text-orange-300 dark:bg-orange-950/50' },
  { label: 'Notif', to: '/parent/notification-preferences', icon: Bell, color: 'text-slate-700 bg-slate-100 dark:text-slate-300 dark:bg-zinc-800' },
  { label: 'Aman', to: '/parent/security-log', icon: ShieldCheck, color: 'text-slate-700 bg-slate-100 dark:text-slate-300 dark:bg-zinc-800' }
]

const visibleQuickActions = computed(() => {
  return showAllActions.value ? quickActions : quickActions.slice(0, 7)
})
</script>

<template>
  <div class="space-y-4 sm:space-y-6">
    <!-- Loading -->
    <div v-if="loading" class="flex justify-center py-20">
      <div class="w-10 h-10 border-4 border-[#0F2942] dark:border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>

    <!-- Empty State -->
    <div v-else-if="!dashboardData || !dashboardData.students?.length" class="text-center py-12 px-4 bg-[#FDFCF9] dark:bg-[#131820] rounded-2xl border border-dashed border-[#DEDAD0] dark:border-[#252D3D]">
      <Users class="mx-auto text-slate-300 dark:text-zinc-700 mb-3" :size="40" />
      <p class="text-sm font-semibold text-slate-700 dark:text-zinc-300">Belum ada data anak yang terhubung</p>
      <p class="text-xs text-slate-500 mt-1">Hubungi pihak sekolah untuk menghubungkan akun Anda.</p>
    </div>

    <!-- Super-App Mobile Layout -->
    <div v-else class="space-y-4 sm:space-y-6">
      <!-- 1. Brand Hero Band (Top) -->
      <section class="-mx-4 -mt-4 px-4 pt-4 pb-12 rounded-b-3xl sm:mx-0 sm:mt-0 sm:rounded-2xl sm:p-6 sm:pb-12 bg-[#0F2942] text-white relative overflow-hidden">
        <div class="flex items-start justify-between gap-3 relative z-10">
          <div class="min-w-0">
            <p class="text-[11px] font-medium text-blue-200">Portal Wali Murid</p>
            <h2 class="text-lg sm:text-2xl font-bold tracking-tight truncate mt-0.5">
              {{ user?.full_name || 'Wali Murid' }}
            </h2>
          </div>

          <div class="flex items-center gap-1 shrink-0">
            <NuxtLink
              to="/parent/announcements"
              aria-label="Pengumuman sekolah"
              class="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition"
            >
              <Bell :size="18" />
            </NuxtLink>
            <NuxtLink
              to="/parent/messages"
              aria-label="Pesan guru"
              class="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition"
            >
              <MessageSquare :size="18" />
            </NuxtLink>
          </div>
        </div>

        <!-- Child Switcher Pills inside Hero -->
        <div v-if="studentsList.length > 0" class="mt-4 flex gap-2 overflow-x-auto scrollbar-hide pb-0.5 relative z-10">
          <button
            v-for="student in studentsList"
            :key="student.id"
            type="button"
            @click="selectChild(student.id)"
            :class="[
              'px-3.5 min-h-[40px] rounded-full text-xs font-bold transition flex items-center gap-2 shrink-0 active:scale-95',
              selectedChildId === student.id
                ? 'bg-white text-[#0F2942] shadow-sm'
                : 'bg-white/12 text-blue-100 hover:bg-white/20 border border-white/15'
            ]"
          >
            <span class="w-2 h-2 rounded-full" :class="selectedChildId === student.id ? 'bg-emerald-500' : 'bg-blue-200/60'"></span>
            <span class="truncate max-w-[140px]">{{ student.name }}</span>
            <span v-if="student.class_name" class="text-[10px] opacity-75 font-medium">{{ student.class_name }}</span>
          </button>
        </div>
      </section>

      <!-- 2. Floating 3-Column Summary Strip (ala Wallet Strip) -->
      <section class="-mt-9 mx-0.5 sm:mx-2 relative z-20 bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-2xl shadow-md grid grid-cols-3 divide-x divide-[#DEDAD0] dark:divide-[#252D3D] overflow-hidden">
        <NuxtLink to="/parent/attendance" class="p-3 sm:p-4 text-center hover:bg-[#EFECE4]/60 dark:hover:bg-[#1A202B] active:bg-[#EFECE4] transition">
          <p class="text-[10px] font-semibold text-[#64748B] dark:text-slate-400">Hadir (30h)</p>
          <p class="font-mono tabular-nums text-base sm:text-xl font-extrabold text-emerald-700 dark:text-emerald-400 mt-0.5">
            {{ attendance?.present ?? 0 }}
          </p>
        </NuxtLink>

        <NuxtLink to="/parent/bills" class="p-3 sm:p-4 text-center hover:bg-[#EFECE4]/60 dark:hover:bg-[#1A202B] active:bg-[#EFECE4] transition min-w-0">
          <p class="text-[10px] font-semibold text-[#64748B] dark:text-slate-400">Tagihan</p>
          <p
            class="font-mono tabular-nums text-xs sm:text-base font-extrabold mt-1 truncate"
            :class="totalUnpaidAmount > 0 ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'"
          >
            {{ totalUnpaidAmount > 0 ? `Rp${Math.round(totalUnpaidAmount / 1000)}rb` : 'Lunas' }}
          </p>
        </NuxtLink>

        <div class="p-3 sm:p-4 text-center">
          <p class="text-[10px] font-semibold text-[#64748B] dark:text-slate-400">Mood</p>
          <p class="text-xs sm:text-sm font-bold text-[#0F172A] dark:text-slate-100 mt-1 truncate">
            {{ mood ? mood.label || 'Senang' : '-' }}
          </p>
        </div>
      </section>

      <!-- 3. Super-App 4-Column Icon Grid -->
      <section class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-2xl p-3 sm:p-4 shadow-sm">
        <div class="grid grid-cols-4 sm:grid-cols-6 gap-y-3 gap-x-1">
          <NuxtLink
            v-for="action in visibleQuickActions"
            :key="action.to"
            :to="action.to"
            class="flex flex-col items-center justify-start gap-1.5 py-1.5 px-1 rounded-xl active:scale-95 hover:bg-[#EFECE4]/50 dark:hover:bg-[#1A202B] transition min-h-[72px]"
          >
            <div :class="['w-11 h-11 rounded-2xl flex items-center justify-center shrink-0', action.color]">
              <component :is="action.icon" :size="20" />
            </div>
            <span class="text-[11px] font-semibold text-[#0F172A] dark:text-slate-200 text-center leading-tight line-clamp-1">
              {{ action.label }}
            </span>
          </NuxtLink>

          <button
            v-if="quickActions.length > 7"
            type="button"
            @click="showAllActions = !showAllActions"
            class="flex flex-col items-center justify-start gap-1.5 py-1.5 px-1 rounded-xl active:scale-95 hover:bg-[#EFECE4]/50 dark:hover:bg-[#1A202B] transition min-h-[72px]"
          >
            <div class="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 bg-[#EFECE4] dark:bg-[#1A202B] text-[#0F2942] dark:text-slate-200">
              <ChevronUp v-if="showAllActions" :size="20" />
              <LayoutGrid v-else :size="20" />
            </div>
            <span class="text-[11px] font-semibold text-[#475569] dark:text-slate-300 text-center leading-tight">
              {{ showAllActions ? 'Ringkas' : 'Lainnya' }}
            </span>
          </button>
        </div>
      </section>

      <!-- 4. Grouped Section Cards (ala "Pesanan Saya") -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Kehadiran Card -->
        <BaseCard class="!bg-[#FDFCF9] dark:!bg-[#131820] !border-[#DEDAD0] dark:!border-[#252D3D] !rounded-2xl">
          <div class="flex items-center justify-between mb-3.5">
            <h3 class="text-sm font-bold text-[#0F172A] dark:text-slate-100">Kehadiran (30 Hari)</h3>
            <NuxtLink to="/parent/attendance" class="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 flex items-center gap-0.5 min-h-[36px]">
              Detail <ChevronRight :size="14" />
            </NuxtLink>
          </div>
          <div v-if="attendance" class="grid grid-cols-2 gap-3">
            <div class="bg-[#F7F6F1] dark:bg-[#1A202B] p-3 rounded-xl border border-[#DEDAD0]/70 dark:border-[#252D3D] text-center">
              <p class="text-[10px] font-bold text-[#64748B] uppercase">Hadir</p>
              <p class="font-mono tabular-nums text-2xl font-extrabold text-emerald-700 dark:text-emerald-400 mt-1">{{ attendance.present || 0 }}</p>
            </div>
            <div class="bg-[#F7F6F1] dark:bg-[#1A202B] p-3 rounded-xl border border-[#DEDAD0]/70 dark:border-[#252D3D] text-center">
              <p class="text-[10px] font-bold text-[#64748B] uppercase">Absen</p>
              <p class="font-mono tabular-nums text-2xl font-extrabold text-rose-700 dark:text-rose-400 mt-1">{{ attendance.absent || 0 }}</p>
            </div>
          </div>
          <p v-else class="text-xs text-[#64748B]">Data belum tersedia.</p>
        </BaseCard>

        <!-- Tagihan Aktif Card -->
        <BaseCard class="!bg-[#FDFCF9] dark:!bg-[#131820] !border-[#DEDAD0] dark:!border-[#252D3D] !rounded-2xl">
          <div class="flex items-center justify-between mb-3.5">
            <h3 class="text-sm font-bold text-[#0F172A] dark:text-slate-100">Tagihan SPP</h3>
            <NuxtLink to="/parent/bills" class="text-xs font-semibold text-rose-700 dark:text-rose-400 flex items-center gap-0.5 min-h-[36px]">
              Bayar <ChevronRight :size="14" />
            </NuxtLink>
          </div>
          <div v-if="bills.length > 0" class="space-y-2.5">
            <div
              v-for="bill in bills"
              :key="bill.id"
              class="flex items-center justify-between gap-3 border-b border-[#DEDAD0]/70 dark:border-[#252D3D] pb-2.5 last:border-0 last:pb-0"
            >
              <div class="min-w-0">
                <p class="text-xs font-bold text-[#0F172A] dark:text-slate-200 truncate">{{ bill.title || bill.description || bill.name || 'Tagihan Sekolah' }}</p>
                <p class="text-[10px] text-rose-600 dark:text-rose-400 mt-0.5">Jatuh tempo: {{ bill.due_date ? new Date(bill.due_date).toLocaleDateString('id-ID') : '-' }}</p>
              </div>
              <p class="font-mono tabular-nums text-xs sm:text-sm font-extrabold text-rose-700 dark:text-rose-400 shrink-0">
                Rp {{ Number(bill.amount || bill.remaining_amount || 0).toLocaleString('id-ID') }}
              </p>
            </div>
          </div>
          <div v-else class="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 p-3 rounded-xl text-xs font-semibold border border-emerald-200/70 dark:border-emerald-900/50">
            <AlertCircle :size="16" class="shrink-0" />
            Tidak ada tagihan tertunggak.
          </div>
        </BaseCard>
      </div>

      <!-- 5. Horizontal Carousel: Rapor Digital Terbaru -->
      <section class="space-y-2.5">
        <div class="flex items-center justify-between px-0.5">
          <h3 class="text-sm font-bold text-[#0F172A] dark:text-slate-100 flex items-center gap-2">
            <FileText class="text-[#0F2942] dark:text-blue-400" :size="17" />
            Rapor Digital Terbaru
          </h3>
          <NuxtLink to="/parent/grades" class="text-xs font-semibold text-[#1D4ED8] dark:text-blue-400 flex items-center gap-0.5">
            Semua <ChevronRight :size="14" />
          </NuxtLink>
        </div>

        <div v-if="reports.length > 0" class="flex md:grid md:grid-cols-2 gap-3 overflow-x-auto scrollbar-hide pb-1 snap-x">
          <NuxtLink
            v-for="report in reports"
            :key="report.id"
            :to="`/parent/report/${report.id}?studentId=${selectedChildId}`"
            class="min-w-[260px] md:min-w-0 snap-start bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] hover:border-[#1D4ED8] rounded-2xl p-4 transition flex items-center justify-between gap-3 active:scale-[0.99]"
          >
            <div class="min-w-0">
              <h4 class="font-bold text-sm text-[#0F172A] dark:text-slate-100 truncate">
                {{ report.title || `Rapor Semester ${report.semester || ''}` }}
              </h4>
              <p class="text-[11px] text-[#64748B] mt-0.5">
                Semester {{ report.semester }} · {{ report.academic_year || report.academic_year_id || '' }}
              </p>
              <span
                class="inline-flex mt-2 px-2 py-0.5 rounded-full text-[10px] font-bold border"
                :class="report.status === 'APPROVED_BY_PARENT'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900'
                  : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900'"
              >
                {{ report.status === 'APPROVED_BY_PARENT' ? 'Ditandatangani' : 'Menunggu TTD' }}
              </span>
            </div>
            <div class="w-9 h-9 rounded-xl bg-[#F7F6F1] dark:bg-[#1A202B] text-[#0F2942] dark:text-blue-400 flex items-center justify-center shrink-0">
              <ArrowRight :size="18" />
            </div>
          </NuxtLink>
        </div>

        <div v-else class="py-8 px-4 text-center bg-[#FDFCF9] dark:bg-[#131820] border border-dashed border-[#DEDAD0] dark:border-[#252D3D] rounded-2xl">
          <p class="text-xs font-semibold text-[#64748B]">Belum ada rapor digital yang diterbitkan.</p>
        </div>
      </section>
    </div>

    <!-- AI Chatbot FAB & Modal (FE-17) -->
    <AiChatbotModal :studentId="selectedChildId" :studentName="activeStudent?.name" />
  </div>
</template>
