<script setup lang="ts">
import { GraduationCap, School, Users, Layers, ArrowRight } from 'lucide-vue-next'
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

const quickActions = computed(() => {
  const items = [
    { to: '/school', label: 'Kelola Unit Sekolah', desc: 'Konfigurasi jenjang sekolah, akreditasi, kurikulum aktif, dan yayasan pengampu.', adminOnly: true },
    { to: '/academic-year', label: 'Tahun Ajaran', desc: 'Atur tahun ajaran aktif, batas tanggal pendaftaran, dan kelola histori periode akademik.', adminOnly: true },
    { to: '/class', label: 'Data Kelas', desc: 'Konfigurasi rombel, wali kelas, serta pantau kapasitas dan detail murid per kelas.', adminOnly: true },
    { to: '/student', label: 'Data Siswa', desc: 'Kelola profil murid, hubungkan wali murid, serta update berat/tinggi badan raport.', adminOnly: false },
    { to: '/homeroom', label: 'Rapor Wali Kelas', desc: 'Input absensi kehadiran, nilai ekstrakurikuler, dan catatan rapor wali kelas per rombel.', adminOnly: false },
    { to: '/teacher', label: 'Guru & Staf', desc: 'Atur profil guru pengajar, kepala sekolah, bendahara, dan staf administrasi sekolah.', adminOnly: false },
    { to: '/subject', label: 'Mata Pelajaran', desc: 'Kelola daftar mata pelajaran intrakurikuler, kokurikuler (P5), dan ekskul sekolah.', adminOnly: false },
    { to: '/schedule', label: 'Jadwal Pelajaran', desc: 'Konfigurasi jadwal mata pelajaran mingguan per kelas dengan deteksi bentrok.', adminOnly: false },
    { to: '/extracurricular', label: 'Ekstrakurikuler', desc: 'Daftar kegiatan pengembangan diri murid, jadwal latihan, dan instruktur/pelatih.', adminOnly: false },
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
  <div class="space-y-8">
    <SoloDashboard v-if="isSoloTeacher" />

    <template v-else>
      <!-- Buku Induk Institutional Header -->
      <section class="border-b-2 border-[#0F2942] dark:border-[#252D3D] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div class="space-y-2">
          <h2 class="font-serif text-2xl md:text-3xl font-bold tracking-tight text-[#0F2942] dark:text-slate-100 leading-tight">
            Selamat Datang, {{ user?.full_name || 'Pengguna' }}
          </h2>
          <p v-if="user?.role === 'parent'" class="text-[#475569] dark:text-slate-400 text-sm max-w-2xl leading-relaxed">
            Pantau perkembangan akademik, kehadiran, dan ekstrakurikuler putra/putri Anda dengan mudah melalui portal terintegrasi.
          </p>
          <p v-else class="text-[#475569] dark:text-slate-400 text-sm max-w-2xl leading-relaxed">
            Kelola administrasi unit sekolah, konfigurasi data siswa, dan akses rekapitulasi nilai E-Raport melalui buku induk operasional.
          </p>
        </div>

        <span class="self-start md:self-auto font-mono text-[11px] font-semibold uppercase tracking-wider px-3 py-1.5 rounded border border-[#D6D2C7] dark:border-[#2C3545] bg-[#FDFCF9] dark:bg-[#131820] text-[#0F2942] dark:text-blue-300 shrink-0">
          {{ user?.role === 'parent' ? 'Portal Orang Tua' : 'Sistem Informasi Akademik' }}
        </span>
      </section>

      <!-- Parent View -->
      <div v-if="user?.role === 'parent'" class="space-y-6">
        <ParentDashboard />
      </div>

      <!-- Admin / Staff Ledger View -->
      <div v-else class="space-y-8">
        <!-- Ledger Summary Strip (4-column hairline book-of-record strip) -->
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DEDAD0] dark:border-[#252D3D] bg-[#FDFCF9] dark:bg-[#131820] rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-[#DEDAD0] dark:divide-[#252D3D]">
          <div class="p-5 flex items-start justify-between gap-4">
            <div>
              <p class="text-[11px] font-bold text-[#475569] dark:text-slate-400 uppercase tracking-wider">Yayasan Pengampu</p>
              <h3 class="font-mono tabular-nums text-2xl md:text-3xl font-bold mt-2 text-[#0F2942] dark:text-slate-100">{{ foundations.length }}</h3>
            </div>
            <GraduationCap class="text-[#0F2942]/40 dark:text-blue-400/50 shrink-0 mt-1" :size="20" />
          </div>

          <div class="p-5 flex items-start justify-between gap-4">
            <div>
              <p class="text-[11px] font-bold text-[#475569] dark:text-slate-400 uppercase tracking-wider">Unit Sekolah</p>
              <h3 class="font-mono tabular-nums text-2xl md:text-3xl font-bold mt-2 text-[#0F2942] dark:text-slate-100">{{ schools.length }}</h3>
            </div>
            <School class="text-[#0F2942]/40 dark:text-blue-400/50 shrink-0 mt-1" :size="20" />
          </div>

          <div class="p-5 flex items-start justify-between gap-4">
            <div>
              <p class="text-[11px] font-bold text-[#475569] dark:text-slate-400 uppercase tracking-wider">Total Siswa Terdaftar</p>
              <h3 class="font-mono tabular-nums text-2xl md:text-3xl font-bold mt-2 text-[#0F2942] dark:text-slate-100">{{ totalStudents }}</h3>
            </div>
            <Users class="text-[#0F2942]/40 dark:text-blue-400/50 shrink-0 mt-1" :size="20" />
          </div>

          <div class="p-5 flex items-start justify-between gap-4">
            <div>
              <p class="text-[11px] font-bold text-[#475569] dark:text-slate-400 uppercase tracking-wider">Modul Portal Aktif</p>
              <h3 class="font-mono tabular-nums text-2xl md:text-3xl font-bold mt-2 text-[#0F2942] dark:text-slate-100">{{ quickActions.length }}</h3>
            </div>
            <Layers class="text-[#0F2942]/40 dark:text-blue-400/50 shrink-0 mt-1" :size="20" />
          </div>
        </div>

        <!-- Quick Actions Ledger Directory -->
        <div class="space-y-4">
          <div class="flex items-center justify-between border-b border-[#DEDAD0] dark:border-[#252D3D] pb-2">
            <h3 class="font-serif text-lg font-bold tracking-tight text-[#0F2942] dark:text-slate-100">Akses Cepat Portal</h3>
            <span class="font-mono text-xs text-[#64748B] dark:text-slate-400">{{ quickActions.length }} modul</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border border-[#DEDAD0] dark:border-[#252D3D] bg-[#FDFCF9] dark:bg-[#131820] rounded-lg overflow-hidden divide-y md:divide-y-0 md:gap-px md:bg-[#DEDAD0] md:dark:bg-[#252D3D]">
            <NuxtLink
              v-for="item in quickActions"
              :key="item.to"
              :to="item.to"
              class="group bg-[#FDFCF9] dark:bg-[#131820] hover:bg-[#F2EFE7] dark:hover:bg-[#1A202B] p-5 flex items-start justify-between gap-4 transition-colors duration-150"
            >
              <div class="min-w-0">
                <h4 class="font-bold text-sm text-[#0F2942] dark:text-slate-100 group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-colors">
                  {{ item.label }}
                </h4>
                <p class="text-xs text-[#475569] dark:text-slate-400 mt-1.5 leading-relaxed">
                  {{ item.desc }}
                </p>
              </div>
              <ArrowRight class="text-[#94A3B8] group-hover:text-[#1D4ED8] dark:group-hover:text-blue-400 transition-transform duration-150 group-hover:translate-x-0.5 shrink-0 mt-0.5" :size="16" />
            </NuxtLink>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
