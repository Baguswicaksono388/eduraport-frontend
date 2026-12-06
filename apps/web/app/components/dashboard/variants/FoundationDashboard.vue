<script setup lang="ts">
import { computed } from 'vue'
import { Building2, TrendingUp, ShieldCheck, AlertCircle } from 'lucide-vue-next'

const props = defineProps<{
  consolidatedData: {
    schools: Array<{ id: string; name: string }>
    metrics: Array<{
      metric_key: string
      value: number
      schools: Array<{ school_id: string; school_name: string; value: number; payload: any }>
    }>
  }
  loading: boolean
}>()

const schoolRows = computed(() => {
  const schools = props.consolidatedData?.schools || []
  const metrics = props.consolidatedData?.metrics || []
  
  return schools.map((s: any) => {
    const findValue = (key: string) => {
      const m = metrics.find((x: any) => x.metric_key === key)
      const sm = m?.schools?.find((su: any) => su.school_id === s.id)
      return sm ? sm.value : 0
    }
    
    const findPayload = (key: string) => {
      const m = metrics.find((x: any) => x.metric_key === key)
      const sm = m?.schools?.find((su: any) => su.school_id === s.id)
      return sm ? sm.payload : null
    }

    const healthPayload = findPayload('fdn.school.health')
    const badge = healthPayload?.badge || 'Sehat'

    return {
      id: s.id,
      name: s.name,
      studentAtt: findValue('att.students.today'),
      teacherAtt: findValue('att.teachers.today'),
      collectSpp: findValue('fin.collect.month'),
      readiness: findValue('acad.report.readiness'),
      occupancy: findValue('growth.occupancy'),
      healthBadge: badge,
      sppPayload: findPayload('fin.collect.month') || { billed: 0, collected: 0 },
      occupancyPayload: findPayload('growth.occupancy') || { total_students: 0, total_capacity: 0 }
    }
  })
})

const getMetricValue = (key: string) => {
  const m = props.consolidatedData?.metrics?.find((x) => x.metric_key === key)
  return m ? m.value : 0
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header Greeting for Yayasan -->
    <div class="bg-[#0F2942] text-white rounded-lg p-6 border border-[#1E3A5F] flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div class="space-y-1.5">
        <h2 class="font-serif text-xl md:text-2xl font-bold tracking-tight flex items-center gap-2.5">
          <Building2 :size="22" class="text-blue-200" />
          Selamat Datang, Pengurus Yayasan
        </h2>
        <p class="text-xs md:text-sm text-slate-200 max-w-2xl leading-relaxed">
          Dashboard Konsolidasi Yayasan menyajikan performa agregat dari seluruh unit sekolah yang Anda naungi. Pantau kehadiran, finansial, dan kelengkapan akademik secara terpadu.
        </p>
      </div>
      <div class="flex items-center gap-2 bg-white/10 px-3.5 py-2 rounded-md border border-white/15 self-start md:self-auto shrink-0">
        <ShieldCheck :size="16" class="text-emerald-300" />
        <span class="font-mono text-[11px] font-bold uppercase tracking-wider">Status Konsolidasi Aktif</span>
      </div>
    </div>

    <!-- Consolidated Aggregated Metrics Strip -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border border-[#DEDAD0] dark:border-[#252D3D] bg-[#FDFCF9] dark:bg-[#131820] rounded-lg divide-y md:divide-y-0 md:divide-x divide-[#DEDAD0] dark:divide-[#252D3D]">
      
      <!-- SPP Collectibility -->
      <div class="p-5 space-y-2.5">
        <span class="text-[10px] uppercase tracking-wider font-bold text-[#475569] dark:text-slate-400 block">Kolektibilitas SPP Yayasan (Bulan Ini)</span>
        <h4 class="font-mono tabular-nums text-2xl md:text-3xl font-bold text-[#0F2942] dark:text-slate-100">
          {{ getMetricValue('fin.collect.month') }}%
        </h4>
        <p class="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed">
          Rata-rata rasio tagihan SPP bulanan terbayar di seluruh unit sekolah.
        </p>
      </div>

      <!-- Student Attendance -->
      <div class="p-5 space-y-2.5">
        <span class="text-[10px] uppercase tracking-wider font-bold text-[#475569] dark:text-slate-400 block">Rata-rata Kehadiran Siswa</span>
        <h4 class="font-mono tabular-nums text-2xl md:text-3xl font-bold text-[#0F2942] dark:text-slate-100">
          {{ getMetricValue('att.students.today') }}%
        </h4>
        <p class="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed">
          Tingkat kehadiran siswa harian terpadu dari seluruh kelas dan unit sekolah.
        </p>
      </div>

      <!-- Report Readiness -->
      <div class="p-5 space-y-2.5">
        <span class="text-[10px] uppercase tracking-wider font-bold text-[#475569] dark:text-slate-400 block">Kesiapan Rapor Yayasan</span>
        <h4 class="font-mono tabular-nums text-2xl md:text-3xl font-bold text-[#0F2942] dark:text-slate-100">
          {{ getMetricValue('acad.report.readiness') }}%
        </h4>
        <p class="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed">
          Persentase kelengkapan penginputan nilai raport yang telah difinalisasi guru.
        </p>
      </div>

      <!-- Growth Occupancy -->
      <div class="p-5 space-y-2.5">
        <span class="text-[10px] uppercase tracking-wider font-bold text-[#475569] dark:text-slate-400 block">Rasio Okupansi Kelas</span>
        <h4 class="font-mono tabular-nums text-2xl md:text-3xl font-bold text-[#0F2942] dark:text-slate-100">
          {{ getMetricValue('growth.occupancy') }}%
        </h4>
        <p class="text-[11px] text-[#64748B] dark:text-slate-400 leading-relaxed">
          Rasio keterisian kapasitas tampung ruang kelas dibanding total kapasitas terdaftar.
        </p>
      </div>

    </div>

    <!-- Visual Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      <!-- Chart 1: Kolektibilitas SPP (Billed vs Collected) -->
      <div class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-lg p-5 space-y-4">
        <h3 class="font-serif text-sm font-bold tracking-tight text-[#0F2942] dark:text-slate-100">
          Grafik Arus Kas (SPP Terkumpul vs Tagihan)
        </h3>
        <div class="space-y-4 mt-4">
          <div v-for="r in schoolRows" :key="'cf-'+r.id" class="space-y-1.5">
            <div class="flex justify-between items-end text-[11px] font-semibold text-[#64748B]">
              <span class="text-[#0F2942] dark:text-slate-200 truncate pr-2">{{ r.name }}</span>
              <span class="font-mono tabular-nums shrink-0">Rp {{ (r.sppPayload.collected || 0).toLocaleString('id-ID') }} / Rp {{ (r.sppPayload.billed || 0).toLocaleString('id-ID') }}</span>
            </div>
            <div class="w-full bg-[#EFECE4] dark:bg-[#1A202B] h-2 rounded-full overflow-hidden relative">
              <div 
                class="bg-[#047857] h-full rounded-full transition-all duration-700 ease-out"
                :style="{ width: Math.min(100, (r.sppPayload.collected / (r.sppPayload.billed || 1)) * 100) + '%' }"
              ></div>
            </div>
          </div>
          <div v-if="schoolRows.length === 0" class="text-xs text-[#64748B] italic py-4 text-center">Data tidak tersedia</div>
        </div>
      </div>

      <!-- Chart 2: Okupansi Siswa -->
      <div class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-lg p-5 space-y-4">
        <h3 class="font-serif text-sm font-bold tracking-tight text-[#0F2942] dark:text-slate-100">
          Grafik Keterisian Siswa (Aktif vs Kapasitas)
        </h3>
        <div class="space-y-4 mt-4">
          <div v-for="r in schoolRows" :key="'occ-'+r.id" class="space-y-1.5">
            <div class="flex justify-between items-end text-[11px] font-semibold text-[#64748B]">
              <span class="text-[#0F2942] dark:text-slate-200 truncate pr-2">{{ r.name }}</span>
              <span class="font-mono tabular-nums shrink-0">{{ r.occupancyPayload.total_students || 0 }} / {{ r.occupancyPayload.total_capacity || 0 }} Kursi</span>
            </div>
            <div class="w-full bg-[#EFECE4] dark:bg-[#1A202B] h-2 rounded-full overflow-hidden relative">
              <div 
                class="bg-[#1D4ED8] h-full rounded-full transition-all duration-700 ease-out"
                :style="{ width: Math.min(100, ((r.occupancyPayload.total_students || 0) / (r.occupancyPayload.total_capacity || 1)) * 100) + '%' }"
              ></div>
            </div>
          </div>
          <div v-if="schoolRows.length === 0" class="text-xs text-[#64748B] italic py-4 text-center">Data tidak tersedia</div>
        </div>
      </div>

    </div>

    <!-- School Unit Performance Comparison Table -->
    <div class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-lg overflow-hidden space-y-4">
      <div class="p-5 border-b border-[#EBE8DF] dark:border-[#1F2736] flex items-center justify-between">
        <div>
          <h3 class="font-serif text-sm font-bold tracking-tight text-[#0F2942] dark:text-slate-100">
            Perbandingan Kinerja Antar Unit Sekolah
          </h3>
          <p class="text-[11px] text-[#64748B] dark:text-slate-400 mt-0.5">
            Komparasi metriks operasional, finansial, dan kesehatan sekolah secara real-time.
          </p>
        </div>
        <TrendingUp class="text-[#1D4ED8] dark:text-blue-400 hidden sm:block" :size="20" />
      </div>

      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse text-xs min-w-[700px]">
          <thead>
            <tr class="border-b border-[#DEDAD0] dark:border-[#252D3D] text-[10px] font-bold uppercase text-[#475569] dark:text-slate-400 tracking-wider bg-[#EFECE4]/60 dark:bg-[#1A202B]">
              <th class="py-3.5 px-5">Nama Unit Sekolah</th>
              <th class="py-3.5 px-5">Kehadiran Siswa</th>
              <th class="py-3.5 px-5">Kehadiran Guru</th>
              <th class="py-3.5 px-5">Kolektibilitas SPP</th>
              <th class="py-3.5 px-5">Kesiapan Rapor</th>
              <th class="py-3.5 px-5">Okupansi Kelas</th>
              <th class="py-3.5 px-5 text-center">Status Kesehatan</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#EBE8DF] dark:divide-[#1F2736]">
            <tr v-for="r in schoolRows" :key="r.id" class="hover:bg-[#F2EFE7] dark:hover:bg-[#1A202B] transition-colors">
              <td class="py-3.5 px-5 font-bold text-[#0F2942] dark:text-slate-200">{{ r.name }}</td>
              <td class="py-3.5 px-5 font-mono tabular-nums font-bold" :class="r.studentAtt >= 90 ? 'text-[#0F2942] dark:text-slate-200' : 'text-[#B91C1C] dark:text-rose-400'">
                {{ r.studentAtt }}%
              </td>
              <td class="py-3.5 px-5 font-mono tabular-nums font-bold" :class="r.teacherAtt >= 95 ? 'text-[#0F2942] dark:text-slate-200' : 'text-[#B45309] dark:text-amber-400'">
                {{ r.teacherAtt }}%
              </td>
              <td class="py-3.5 px-5 font-mono tabular-nums font-bold" :class="r.collectSpp >= 80 ? 'text-[#0F2942] dark:text-slate-200' : 'text-[#B91C1C] dark:text-rose-400'">
                {{ r.collectSpp }}%
              </td>
              <td class="py-3.5 px-5 font-mono tabular-nums font-bold" :class="r.readiness >= 75 ? 'text-[#0F2942] dark:text-slate-200' : 'text-[#B45309] dark:text-amber-400'">
                {{ r.readiness }}%
              </td>
              <td class="py-3.5 px-5 font-mono tabular-nums font-bold" :class="r.occupancy >= 80 ? 'text-[#0F2942] dark:text-slate-200' : 'text-[#B45309] dark:text-amber-400'">
                {{ r.occupancy }}%
              </td>
              <td class="py-3.5 px-5 text-center">
                <span 
                  class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase border"
                  :class="{
                    'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/50': r.healthBadge === 'Sehat',
                    'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A] dark:bg-amber-950/30 dark:text-amber-400 dark:border-amber-900/50': r.healthBadge === 'Perlu perhatian',
                    'bg-[#FEF2F2] text-[#B91C1C] border-[#FECACA] dark:bg-rose-950/30 dark:text-rose-400 dark:border-rose-900/50': r.healthBadge === 'Prioritas'
                  }"
                >
                  <AlertCircle v-if="r.healthBadge !== 'Sehat'" :size="9" />
                  <span>{{ r.healthBadge }}</span>
                </span>
              </td>
            </tr>

            <tr v-if="schoolRows.length === 0" class="text-center py-8 text-slate-400 italic">
              <td colspan="7" class="py-8">Tidak ada data unit sekolah.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
