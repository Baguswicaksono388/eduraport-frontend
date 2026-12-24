<script setup lang="ts">
import {
  GraduationCap, School, Users, ArrowRight, Clock, Calendar, LayoutGrid,
  UserCheck, BookOpen, Trophy, ClipboardCheck, Smartphone, Bell
} from 'lucide-vue-next'
import { BaseCard } from '@eduraport/ui'
import { useAuth } from '../composables/useAuth'
import SoloDashboard from '../components/dashboard/variants/SoloDashboard.vue'
import ParentDashboard from '../components/dashboard/variants/ParentDashboard.vue'
import { useStudent } from '../composables/useStudent'
import { useParent } from '../composables/useParent'
import { useRbac } from '../composables/useRbac'

definePageMeta({
  middleware: [
    function () {
      const token = useCookie('auth_token')
      if (!token.value) {
        return navigateTo('/landing')
      }
    }
  ]
})

const { user, isSoloTeacher } = useAuth()
const { isAdmin } = useRbac()
const { foundations, schools, initContext } = useSchoolContext()
const { totalStudents, fetchStudents } = useStudent()
const { fetchMyChildren } = useParent()

const quickLinks = computed(() => {
  const items = [
    { label: 'Sekolah', fullTitle: 'Kelola Unit Sekolah', desc: 'Konfigurasi jenjang sekolah, akreditasi, kurikulum aktif, dan yayasan pengampu.', to: '/school', icon: School, color: 'text-blue-900 bg-blue-50 dark:text-blue-300 dark:bg-blue-950/50', adminOnly: true },
    { label: 'Tahun', fullTitle: 'Tahun Ajaran', desc: 'Atur tahun ajaran aktif, batas tanggal pendaftaran, dan kelola histori periode akademik.', to: '/academic-year', icon: Calendar, color: 'text-indigo-700 bg-indigo-50 dark:text-indigo-300 dark:bg-indigo-950/50', adminOnly: true },
    { label: 'Kelas', fullTitle: 'Data Kelas', desc: 'Konfigurasi rombel, wali kelas, serta pantau kapasitas dan detail murid per kelas.', to: '/class', icon: LayoutGrid, color: 'text-teal-700 bg-teal-50 dark:text-teal-300 dark:bg-teal-950/50', adminOnly: true },
    { label: 'Siswa', fullTitle: 'Data Siswa', desc: 'Kelola profil murid, hubungkan wali murid, serta update berat/tinggi badan raport.', to: '/student', icon: Users, color: 'text-sky-700 bg-sky-50 dark:text-sky-300 dark:bg-sky-950/50', adminOnly: false },
    { label: 'Wali Kelas', fullTitle: 'Rapor Wali Kelas', desc: 'Input absensi kehadiran, nilai ekstrakurikuler, dan catatan rapor wali kelas per rombel.', to: '/homeroom', icon: ClipboardCheck, color: 'text-emerald-700 bg-emerald-50 dark:text-emerald-300 dark:bg-emerald-950/50', adminOnly: false },
    { label: 'Guru', fullTitle: 'Guru & Staf', desc: 'Atur profil guru pengajar, kepala sekolah, bendahara, dan staf administrasi sekolah.', to: '/teacher', icon: UserCheck, color: 'text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/50', adminOnly: false },
    { label: 'Mapel', fullTitle: 'Mata Pelajaran', desc: 'Kelola daftar mata pelajaran intrakurikuler, kokurikuler (P5), dan ekskul sekolah.', to: '/subject', icon: BookOpen, color: 'text-rose-700 bg-rose-50 dark:text-rose-300 dark:bg-rose-950/50', adminOnly: false },
    { label: 'Jadwal', fullTitle: 'Jadwal Pelajaran', desc: 'Konfigurasi jadwal mata pelajaran mingguan per kelas dengan deteksi bentrok.', to: '/schedule', icon: Clock, color: 'text-blue-800 bg-blue-50 dark:text-blue-300 dark:bg-blue-950/50', adminOnly: false },
    { label: 'Ekskul', fullTitle: 'Ekstrakurikuler', desc: 'Daftar kegiatan pengembangan diri murid, jadwal latihan, dan instruktur/pelatih.', to: '/extracurricular', icon: Trophy, color: 'text-orange-700 bg-orange-50 dark:text-orange-300 dark:bg-orange-950/50', adminOnly: false }
  ]
  return items.filter(i => !i.adminOnly || isAdmin.value)
})

onMounted(async () => {
  if (user.value?.role === 'parent') {
    await fetchMyChildren()
  } else {
    const schoolId = await initContext()
    if (schoolId) {
      await fetchStudents(schoolId)
    }
  }
})
</script>

<template>
  <div class="space-y-4 sm:space-y-8">
    <SoloDashboard v-if="isSoloTeacher" />

    <!-- Parent View (owns its own super-app hero band) -->
    <ParentDashboard v-else-if="user?.role === 'parent'" />

    <!-- Admin / Teacher Super-App View -->
    <template v-else>
      <!-- 1. Brand Hero Band -->
      <section class="-mx-4 -mt-4 px-4 pt-5 pb-12 rounded-b-3xl sm:mx-0 sm:mt-0 sm:rounded-2xl sm:p-8 sm:pb-12 bg-[#0F2942] text-white relative overflow-hidden">
        <div class="flex items-start justify-between gap-3 relative z-10">
          <div class="min-w-0">
            <p class="text-[11px] font-medium text-amber-300 uppercase tracking-wider">Sistem Akademik</p>
            <h2 class="text-lg sm:text-3xl font-bold tracking-tight truncate mt-0.5">
              {{ user?.full_name || 'Pengguna' }}
            </h2>
            <p class="hidden sm:block text-blue-100/80 text-sm mt-2 max-w-xl leading-relaxed">
              Kelola data sekolah, siswa, jadwal, dan nilai dalam satu portal.
            </p>
          </div>
          <div class="flex items-center gap-1 shrink-0">
            <NuxtLink
              to="/scanner"
              aria-label="Scan presensi QR"
              class="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition"
            >
              <Smartphone :size="18" />
            </NuxtLink>
            <NuxtLink
              to="/announcement"
              aria-label="Pengumuman sekolah"
              class="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 active:scale-95 transition"
            >
              <Bell :size="18" />
            </NuxtLink>
          </div>
        </div>
      </section>

      <!-- 2. Floating 3-Column Summary Strip -->
      <section class="-mt-9 mx-0.5 sm:mx-4 relative z-20 bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-2xl shadow-md grid grid-cols-3 divide-x divide-[#DEDAD0] dark:divide-[#252D3D] overflow-hidden">
        <div class="p-3 sm:p-5 text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-3">
          <div>
            <p class="text-[10px] font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Yayasan</p>
            <h3 class="font-mono tabular-nums text-lg sm:text-2xl font-extrabold mt-0.5 text-[#0F2942] dark:text-slate-100">{{ foundations.length }}</h3>
          </div>
          <div class="hidden sm:flex w-10 h-10 bg-blue-50 dark:bg-blue-950/40 rounded-xl items-center justify-center text-blue-900 dark:text-blue-400 shrink-0">
            <GraduationCap :size="20" />
          </div>
        </div>

        <div class="p-3 sm:p-5 text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-3">
          <div>
            <p class="text-[10px] font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Sekolah</p>
            <h3 class="font-mono tabular-nums text-lg sm:text-2xl font-extrabold mt-0.5 text-[#0F2942] dark:text-slate-100">{{ schools.length }}</h3>
          </div>
          <div class="hidden sm:flex w-10 h-10 bg-blue-50 dark:bg-blue-950/40 rounded-xl items-center justify-center text-blue-900 dark:text-blue-400 shrink-0">
            <School :size="20" />
          </div>
        </div>

        <div class="p-3 sm:p-5 text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-3">
          <div>
            <p class="text-[10px] font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Siswa</p>
            <h3 class="font-mono tabular-nums text-lg sm:text-2xl font-extrabold mt-0.5 text-[#0F2942] dark:text-slate-100">{{ totalStudents }}</h3>
          </div>
          <div class="hidden sm:flex w-10 h-10 bg-blue-50 dark:bg-blue-950/40 rounded-xl items-center justify-center text-blue-900 dark:text-blue-400 shrink-0">
            <Users :size="20" />
          </div>
        </div>
      </section>

      <!-- 3. Mobile Super-App 4-Column Icon Grid -->
      <section class="md:hidden bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-2xl p-3 shadow-sm">
        <div class="grid grid-cols-4 gap-y-3 gap-x-1">
          <NuxtLink
            v-for="item in quickLinks"
            :key="'m-' + item.to"
            :to="item.to"
            class="flex flex-col items-center justify-start gap-1.5 py-1.5 px-1 rounded-xl active:scale-95 hover:bg-[#EFECE4]/50 dark:hover:bg-[#1A202B] transition min-h-[72px]"
          >
            <div :class="['w-11 h-11 rounded-2xl flex items-center justify-center shrink-0', item.color]">
              <component :is="item.icon" :size="20" />
            </div>
            <span class="text-[11px] font-semibold text-[#0F172A] dark:text-slate-200 text-center leading-tight line-clamp-1">
              {{ item.label }}
            </span>
          </NuxtLink>
        </div>
      </section>

      <!-- 4. Desktop Detailed Cards Grid -->
      <div class="hidden md:block space-y-4">
        <h3 class="text-base font-bold tracking-tight text-slate-900 dark:text-zinc-100">Akses Cepat Portal</h3>
        <div class="grid grid-cols-2 lg:grid-cols-3 gap-6">
          <NuxtLink v-for="item in quickLinks" :key="item.to" :to="item.to" class="group block">
            <BaseCard class="hover:border-blue-600/60 dark:hover:border-blue-500/50 hover:shadow-sm transition-all duration-200 h-full">
              <div class="flex items-center justify-between h-full">
                <div class="pr-4">
                  <h4 class="font-bold text-slate-900 dark:text-zinc-100 group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-colors">{{ item.fullTitle }}</h4>
                  <p class="text-xs text-slate-500 dark:text-zinc-400 mt-1.5 leading-relaxed">{{ item.desc }}</p>
                </div>
                <ArrowRight class="text-slate-300 group-hover:text-blue-900 dark:group-hover:text-blue-400 transition-all group-hover:translate-x-1 flex-shrink-0" :size="18" />
              </div>
            </BaseCard>
          </NuxtLink>
        </div>
      </div>
    </template>
  </div>
</template>
