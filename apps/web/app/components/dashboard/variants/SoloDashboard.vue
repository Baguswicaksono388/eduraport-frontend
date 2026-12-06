<script setup lang="ts">
import { GraduationCap, Users, LayoutGrid, CheckCircle, FileText } from 'lucide-vue-next'
import B2CQuotaCard from '../../b2c/B2CQuotaCard.vue'
import { useAuth } from '../../../composables/useAuth'
import { useClass } from '../../../composables/useClass'
import { useStudent } from '../../../composables/useStudent'
import { onMounted } from 'vue'

const { user, isSoloTeacher } = useAuth()
const { fetchClasses, totalClasses } = useClass()
const { fetchStudents, totalStudents } = useStudent()

onMounted(() => {
  if (user.value?.school_id) {
    fetchClasses(user.value.school_id, undefined, 1, 1) // Just fetch page 1 size 1 to get meta
    fetchStudents(user.value.school_id, 1, 1)
  }
})
</script>

<template>
  <div class="space-y-6">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      
      <!-- Welcome Ledger Banner -->
      <div class="col-span-1 md:col-span-2 bg-[#0F2942] text-white rounded-lg p-7 border border-[#1E3A5F]">
        <div>
          <h2 class="font-serif text-2xl font-bold mb-2">Halo, {{ user?.full_name }}</h2>
          <p class="text-slate-200 text-sm max-w-md leading-relaxed">
            Selamat datang di EduRaport Solo. Kelola data kelas, mata pelajaran, dan siswa secara independen dalam satu buku induk.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <NuxtLink to="/class" class="px-4 py-2 bg-[#F7F6F1] text-[#0F2942] rounded-md text-sm font-bold hover:bg-white transition-colors min-h-[38px] inline-flex items-center">
              Mulai Setup Kelas
            </NuxtLink>
            <NuxtLink to="/student" class="px-4 py-2 bg-white/10 text-white border border-white/25 rounded-md text-sm font-bold hover:bg-white/20 transition-colors min-h-[38px] inline-flex items-center">
              Tambah Siswa
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Quota Card -->
      <div class="col-span-1">
        <B2CQuotaCard />
      </div>

    </div>

    <!-- Quick Stats Ledger Strip for Solo Teacher -->
    <div class="grid grid-cols-1 sm:grid-cols-3 border border-[#DEDAD0] dark:border-[#252D3D] bg-[#FDFCF9] dark:bg-[#131820] rounded-lg divide-y sm:divide-y-0 sm:divide-x divide-[#DEDAD0] dark:divide-[#252D3D]">
      <div class="p-5 flex items-center gap-4">
        <div class="w-11 h-11 rounded-md bg-[#F7F6F1] dark:bg-[#1A202B] border border-[#DEDAD0] dark:border-[#252D3D] text-[#0F2942] dark:text-blue-400 flex items-center justify-center">
          <LayoutGrid :size="20" />
        </div>
        <div>
          <p class="text-xs font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Total Kelas</p>
          <p class="font-mono tabular-nums text-2xl font-bold text-[#0F2942] dark:text-slate-100">{{ totalClasses }}</p>
        </div>
      </div>
      <div class="p-5 flex items-center gap-4">
        <div class="w-11 h-11 rounded-md bg-[#F7F6F1] dark:bg-[#1A202B] border border-[#DEDAD0] dark:border-[#252D3D] text-[#047857] dark:text-emerald-400 flex items-center justify-center">
          <Users :size="20" />
        </div>
        <div>
          <p class="text-xs font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Total Siswa</p>
          <p class="font-mono tabular-nums text-2xl font-bold text-[#0F2942] dark:text-slate-100">{{ totalStudents }}</p>
        </div>
      </div>
      <div class="p-5 flex items-center gap-4">
        <div class="w-11 h-11 rounded-md bg-[#F7F6F1] dark:bg-[#1A202B] border border-[#DEDAD0] dark:border-[#252D3D] text-[#B45309] dark:text-amber-400 flex items-center justify-center">
          <FileText :size="20" />
        </div>
        <div>
          <p class="text-xs font-semibold text-[#64748B] dark:text-slate-400 uppercase tracking-wider">Langganan B2C</p>
          <p class="font-bold text-[#0F2942] dark:text-slate-100 text-sm mt-0.5">Status Aktif</p>
        </div>
      </div>
    </div>
  </div>
</template>
