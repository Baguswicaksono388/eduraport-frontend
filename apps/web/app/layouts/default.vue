<script setup lang="ts">
import { GraduationCap, LogOut, LayoutDashboard, School, Users, Calendar, LayoutGrid, BookOpen, Clock, Trophy, UserCheck, ClipboardCheck, FileSpreadsheet, DollarSign, LayoutTemplate, Key, BarChart3, UserPlus, Landmark, Menu, X, CalendarRange, Smartphone, Settings, Sparkles, Sun, Moon, Boxes, ShieldAlert, HeartHandshake, Scale, Activity, Crown, Library, MessageSquare, FileText, Wallet, BookMarked, Bell, ShieldCheck, CalendarCheck, Search } from 'lucide-vue-next'
import { BaseModal, BaseButton, BaseInput, AppBottomNav, type NavItem } from '@eduraport/ui'
import B2cSoloBadge from '../components/b2c/SoloBadge.vue'
import B2cPaywallModal from '../components/b2c/PaywallModal.vue'
import OfflineBanner from '../components/pwa/OfflineBanner.vue'
import PwaInstallPrompt from '../components/pwa/PwaInstallPrompt.vue'
import { useB2CSubscription } from '../composables/useB2CSubscription'
import { useAuth } from '../composables/useAuth'
import { useToast } from '../composables/useToast'
import { useSchool } from '../composables/useSchool'
import { useAcademicYear } from '../composables/useAcademicYear'
import { useRbac } from '../composables/useRbac'
import { usePaywallStore } from '../stores/paywall'
import { isEarlyChildhood } from '../composables/useSchoolLevel'
import { usePwaInstall } from '../composables/usePwaInstall'
import { useColorMode } from '@vueuse/core'

const { user, isSoloTeacher, logout, fetchUser, changePassword } = useAuth()
const { currentSchoolId, currentSchool, foundations } = useSchool()
const { subscription, fetchSubscription } = useB2CSubscription()
const { academicYears, fetchAcademicYears } = useAcademicYear()
const { canAccess } = useRbac()
const { canInstall, openPrompt: openPwaPrompt } = usePwaInstall()
const paywallStore = usePaywallStore()

const colorMode = useColorMode()
const toggleTheme = () => {
  colorMode.value = colorMode.value === 'dark' ? 'light' : 'dark'
}

import { useRoute, useRouter } from 'vue-router'
const route = useRoute()
const router = useRouter()
const isFullScreenPage = computed(() => route.path.includes('/ai-asisten'))

const mobileNavItems = computed<NavItem[]>(() => {
  if (user.value?.role === 'parent') {
    return [
      { id: 'home', label: 'Beranda', to: '/', icon: LayoutDashboard, active: route.path === '/' },
      { id: 'grades', label: 'Nilai', to: '/parent/grades', icon: Trophy, active: route.path.startsWith('/parent/grades') },
      { id: 'attendance', label: 'Presensi', to: '/parent/attendance', icon: CalendarCheck, active: route.path.startsWith('/parent/attendance') },
      { id: 'bills', label: 'Tagihan', to: '/parent/bills', icon: DollarSign, active: route.path.startsWith('/parent/bills') },
      { id: 'menu', label: 'Menu', icon: Menu, active: isMobileMenuOpen.value }
    ]
  }

  return [
    { id: 'home', label: 'Beranda', to: '/', icon: LayoutDashboard, active: route.path === '/' },
    { id: 'grades', label: 'Nilai', to: '/gradebook/input', icon: FileSpreadsheet, active: route.path.startsWith('/gradebook') },
    { id: 'attendance', label: 'Presensi', to: '/student/attendance', icon: ClipboardCheck, active: route.path.startsWith('/student/attendance') },
    { id: 'schedule', label: 'Jadwal', to: '/schedule', icon: Clock, active: route.path.startsWith('/schedule') },
    { id: 'menu', label: 'Menu', icon: Menu, active: isMobileMenuOpen.value }
  ]
})

const handleMobileNavSelect = (item: NavItem) => {
  if (item.id === 'menu') {
    isMobileMenuOpen.value = true
  } else if (item.to) {
    router.push(item.to)
  }
}
const isPaywallVisible = computed(() => {
  if (!isSoloTeacher.value || !subscription.value) return false;
  if (route.path.startsWith('/b2c/subscription')) return false;
  return subscription.value.status === 'expired';
})

const showChangePasswordModal = ref(false)
const isMobileMenuOpen = ref(false)
const changePasswordForm = ref({
  old_password: '',
  new_password: '',
  confirm_password: ''
})
const changePasswordLoading = ref(false)
const toast = useToast()

const handleChangePassword = async () => {
  if (changePasswordForm.value.new_password !== changePasswordForm.value.confirm_password) {
    toast.error('Password baru dan konfirmasi password tidak cocok', 'Error')
    return
  }
  if (changePasswordForm.value.new_password.length < 6) {
    toast.error('Password baru minimal 6 karakter', 'Error')
    return
  }

  changePasswordLoading.value = true
  const res = await changePassword({
    old_password: changePasswordForm.value.old_password,
    new_password: changePasswordForm.value.new_password
  })
  changePasswordLoading.value = false

  if (res.success) {
    toast.success('Password berhasil diubah', 'Sukses')
    showChangePasswordModal.value = false
    changePasswordForm.value = {
      old_password: '',
      new_password: '',
      confirm_password: ''
    }
  } else {
    toast.error(res.error || 'Gagal mengubah password', 'Error')
  }
}

const activeAcademicYear = computed(() => {
  return academicYears.value.find(y => y.is_active)
})

onMounted(async () => {
  if (!user.value) {
    await fetchUser()
  }
  if (isSoloTeacher.value) {
    await fetchSubscription()
  }
  if (currentSchoolId.value && user.value?.role !== 'parent') {
    await fetchAcademicYears(currentSchoolId.value)
  }
})

watch(currentSchoolId, async (newVal) => {
  if (newVal && user.value?.role !== 'parent') {
    await fetchAcademicYears(newVal)
  } else {
    academicYears.value = []
  }
})


const isTKSchoolActive = computed(() => isEarlyChildhood(currentSchool.value?.level))
const menuSearchQuery = ref('')

const getBadgeClass = (badge?: string) => {
  if (!badge) return ''
  if (badge.includes('TK/PAUD')) return 'bg-amber-400/15 text-amber-200 border-amber-400/30'
  if (badge.includes('AI')) return 'bg-sky-400/15 text-sky-200 border-sky-400/30'
  if (badge.includes('BK')) return 'bg-rose-400/15 text-rose-200 border-rose-400/30'
  if (badge.includes('Wali Kelas')) return 'bg-blue-400/15 text-blue-200 border-blue-400/30'
  if (badge.includes('Tahfidz') || badge.includes('Pesantren')) return 'bg-emerald-400/15 text-emerald-200 border-emerald-400/30'
  if (badge.includes('Care Alert')) return 'bg-orange-400/15 text-orange-200 border-orange-400/30'
  if (badge.includes('Bendahara') || badge.includes('Keuangan')) return 'bg-teal-400/15 text-teal-200 border-teal-400/30'
  if (badge.includes('Mapel')) return 'bg-sky-400/15 text-sky-200 border-sky-400/30'
  if (badge.includes('Kurikulum')) return 'bg-blue-400/15 text-blue-200 border-blue-400/30'
  if (badge.includes('Kesiswaan')) return 'bg-amber-400/15 text-amber-200 border-amber-400/30'
  if (badge.includes('TU')) return 'bg-cyan-400/15 text-cyan-200 border-cyan-400/30'
  return 'bg-white/10 text-slate-200 border-white/15'
}

const menuGroups = computed(() => {
  const groups: any[] = []

  if (user.value?.role === 'parent') {
    return [
      {
        title: 'Portal Orang Tua',
        items: [
          { to: '/', label: 'Beranda Portal', icon: LayoutDashboard, access: '/', badge: 'Wali Murid', subtitle: 'Ringkasan info & kabar belajar anak' },
          { to: '/parent/attendance', label: 'Kehadiran Anak', icon: CalendarCheck, access: '/', badge: 'Presensi', subtitle: 'Catatan hadir, izin & surat sakit' },
          { to: '/parent/grades', label: 'Nilai & Akademik', icon: Trophy, access: '/', badge: 'Akademik', subtitle: 'Nilai ujian, formatif & capaian rapor' },
          { to: '/parent/schedule', label: 'Jadwal Pelajaran', icon: Clock, access: '/', badge: 'Jadwal', subtitle: 'Agenda harian & jam kelas anak' },
          { to: '/parent/pesantren', label: 'Tahfidz & Ibadah', icon: BookMarked, access: '/', badge: 'Tahfidz', subtitle: 'Ziyadah, murajaah & jurnal ibadah' }
        ]
      },
      {
        title: 'Administrasi & Keuangan',
        items: [
          { to: '/parent/bills', label: 'Tagihan & SPP', icon: DollarSign, access: '/', badge: 'Keuangan', subtitle: 'Riwayat bayar & kwitansi SPP' },
          { to: '/parent/wallet', label: 'Dompet Digital', icon: Wallet, access: '/', badge: 'Keuangan', subtitle: 'Saldo uang saku & transaksi digital' },
          { to: '/parent/leave', label: 'Permohonan Izin / Sakit', icon: CalendarRange, access: '/', badge: 'Dispensasi', subtitle: 'Ajukan surat izin atau sakit' },
          { to: '/parent/meetings', label: 'Konsultasi Guru (PTM)', icon: HeartHandshake, access: '/', badge: 'Konsultasi', subtitle: 'Booking jadwal temu wali kelas/guru' }
        ]
      },
      {
        title: 'Komunikasi & Keamanan',
        items: [
          { to: '/parent/announcements', label: 'Pengumuman Sekolah', icon: Bell, access: '/', badge: 'Edaran', subtitle: 'Informasi resmi & agenda sekolah' },
          { to: '/parent/messages', label: 'Pesan Guru', icon: MessageSquare, access: '/', badge: 'Chat', subtitle: 'Komunikasi pesan langsung guru' },
          { to: '/parent/notification-preferences', label: 'Pengaturan Notifikasi', icon: Settings, access: '/', badge: 'Setting', subtitle: 'Kanal WA & pemberitahuan akun' },
          { to: '/parent/security-log', label: 'Log Keamanan', icon: ShieldCheck, access: '/', badge: 'Keamanan', subtitle: 'Aktivitas masuk & audit login akun' }
        ]
      }
    ]
  }

  const foundationId = currentSchool.value?.foundation_id || (foundations.value?.length > 0 ? foundations.value[0].id : null)

  if (foundationId && ['super_admin', 'principal', 'tu', 'user', 'owner', 'admin'].includes(user.value?.role)) {
    groups.push({
      title: 'Yayasan / Workspace',
      items: [
        { to: `/foundation/${foundationId}/workspace`, label: 'Foundation Workspace', icon: Landmark, access: '/', badge: 'Yayasan', subtitle: 'Multi-sekolah & konsolidasi data' }
      ]
    })
  }

  if (user.value?.role === 'super_admin') {
    groups.push({
      title: 'Platform Superadmin',
      items: [
        { to: '/admin', label: 'Platform Cockpit', icon: ShieldCheck, access: '/', badge: 'B2B & B2C', subtitle: 'Maintenance ekosistem & lisensi platform' }
      ]
    })
  }

  groups.push(
    {
      title: 'Utama / Dashboard',
      items: [
        { to: '/', label: user.value?.role === 'parent' ? 'Portal Orang Tua' : 'Dashboard', icon: LayoutDashboard, access: '/', badge: 'Umum', subtitle: 'Ringkasan operasional & statistik' },
        ...(isSoloTeacher.value ? [] : [
          { to: '/dashboard', label: 'Dashboard Eksekutif', icon: BarChart3, access: '/dashboard', badge: 'Pimpinan', subtitle: 'KPI sekolah, tren nilai & analitik' }
        ]),
        ...(isSoloTeacher.value ? [{ to: '/b2c/subscription', label: 'Kelola Paket & Layanan', icon: Crown, access: '/', customClass: 'text-blue-600 hover:text-blue-400 hover:bg-blue-950/40 font-semibold', badge: 'B2C', subtitle: 'Status lisensi guru solo' }] : []),
        ...(isSoloTeacher.value ? [] : [
          { to: '/scanner', label: 'QR Scanner PWA', icon: Smartphone, access: '/dashboard', external: true, customClass: 'text-amber-400 hover:text-amber-300 hover:bg-amber-900/30', badge: 'Petugas', subtitle: 'Pemindai presensi QR & wajah' }
        ])
      ]
    },
    {
      title: 'Master Data',
      items: [
        { to: '/school', label: 'Unit Sekolah', icon: School, access: '/school', badge: 'Admin', subtitle: 'Identitas, profil & akreditasi' },
        { to: '/master-akademik', label: 'Master Akademik', icon: Library, access: '/academic-year', badge: 'Kurikulum', subtitle: 'Tahun ajaran, kelas & mapel' }
      ]
    },
    {
      title: 'Kesiswaan & Absensi',
      items: [
        { to: '/student', label: 'Data Siswa', icon: Users, access: '/student', badge: 'Kesiswaan', subtitle: 'Buku induk, NISN & biodata siswa' },
        { to: '/parent', label: 'Data Orang Tua', icon: Users, access: '/student', badge: 'Kesiswaan', subtitle: 'Daftar wali & nomor kontak WhatsApp' },
        { to: '/announcement', label: 'Pengumuman Sekolah', icon: Bell, access: '/student', badge: 'Humas', subtitle: 'Broadcast info resmi ke wali murid' },
        { to: '/student/attendance', label: 'Absensi Siswa', icon: ClipboardCheck, access: '/student', badge: 'Wali Kelas', subtitle: 'Presensi harian per rombel' },
        { to: '/attendance-analytics', label: 'Analitik & Audit Absensi', icon: BarChart3, access: '/student', badge: 'Care Alert', subtitle: 'Audit tanggal bolong & mood emosi' },
        { to: '/homeroom?tab=leave_requests', label: 'Izin Siswa (Wali Murid)', icon: CalendarRange, access: '/homeroom', badge: 'Wali Kelas', subtitle: 'Validasi surat izin & sakit siswa' },
        { to: '/attendance-settings', label: 'Pengaturan Absensi', icon: Settings, access: '/attendance-settings', badge: 'Admin', subtitle: 'Radius GPS, jam masuk & dispensasi' },
        ...(isSoloTeacher.value ? [] : [{ to: '/ppdb', label: 'PPDB Online', icon: UserPlus, access: '/ppdb', badge: 'Panitia', subtitle: 'Pendaftaran peserta didik baru' }])
      ]
    },
    {
      title: 'Kepegawaian',
      items: [
        { to: '/teacher', label: 'Guru & Staf', icon: UserCheck, access: '/teacher', badge: 'TU', subtitle: 'Direktori PTK & status penugasan' },
        { to: '/teacher/attendance', label: 'Absensi Guru & Staf', icon: ClipboardCheck, access: '/teacher', badge: 'TU', subtitle: 'Rekap kehadiran & jam finger guru' },
        { to: '/schedule', label: 'Jadwal Pelajaran', icon: Clock, access: '/schedule', badge: 'Kurikulum', subtitle: 'Plotting jam mengajar guru & ruang' },
        { to: '/leave', label: 'Cuti & Izin Guru', icon: CalendarRange, access: '/leave', badge: 'TU', subtitle: 'Pengajuan & persetujuan cuti PTK' }
      ]
    },
    {
      title: 'BK & Kedisiplinan',
      items: [
        { to: '/bk', label: 'Dashboard BK', icon: Activity, access: '/bk', badge: 'Guru BK', subtitle: 'Statistik bimbingan, aduan & tren' },
        { to: '/bk/counselors', label: 'Data Guru BK', icon: Users, access: '/bk', badge: 'Guru BK', subtitle: 'Daftar konselor & pembagian siswa' },
        { to: '/bk/sessions', label: 'Sesi Konseling', icon: HeartHandshake, access: '/bk', badge: 'Guru BK', subtitle: 'Jadwal & rekam bimbingan privat' },
        { to: '/discipline', label: 'Rekap Poin Siswa', icon: ShieldAlert, access: '/discipline', badge: 'Kesiswaan', subtitle: 'Buku pelanggaran, reward & sanksi' },
        { to: '/discipline/rules', label: 'Aturan Poin', icon: Scale, access: '/discipline', badge: 'Kesiswaan', subtitle: 'Katalog tata tertib & bobot poin' }
      ]
    },
    {
      title: 'Akademik & Penilaian',
      items: [
        { to: '/ai-asisten', label: 'AI Asisten Guru', icon: Sparkles, access: '/gradebook', customClass: 'text-blue-400 hover:text-blue-300 hover:bg-blue-950/40', badge: 'AI', subtitle: 'Generator RPP, modul ajar, ATP & soal' },
        { to: '/gradebook/scheme', label: 'Skema Penilaian', icon: FileSpreadsheet, access: '/gradebook', badge: 'Kurikulum', subtitle: 'Bobot formatif, sumatif & KKM' },
        { 
          to: '/gradebook/input', 
          label: isTKSchoolActive.value ? 'Penilaian TK & Anekdot' : 'Input Nilai Mapel', 
          icon: ClipboardCheck, 
          access: '/gradebook', 
          badge: isTKSchoolActive.value ? 'TK/PAUD' : 'Mapel', 
          subtitle: isTKSchoolActive.value ? 'Capaian rapor & jurnal anekdot harian' : 'Nilai formatif, sumatif & PTS/PAS' 
        },
        { to: '/gradebook/analytics', label: 'Analitik & Rekap', icon: BarChart3, access: '/gradebook', badge: 'Kurikulum', subtitle: 'Distribusi nilai, ketuntasan & grafik' },
        { to: '/homeroom', label: 'Rapor Wali Kelas', icon: ClipboardCheck, access: '/homeroom', badge: 'Wali Kelas', subtitle: 'Absensi, ekskul, catatan wali & rangking' },
        { to: '/teacher/pesantren', label: 'Tahfidz & Pesantren', icon: BookMarked, access: '/teacher', badge: 'Tahfidz', subtitle: 'Mutabaah ibadah & setoran hafalan' },
        { to: '/report/template', label: 'Template Rapor', icon: LayoutTemplate, access: '/report', badge: 'Kurikulum', subtitle: 'Kustomisasi layout halaman rapor' },
        { to: '/report', label: 'Cetak Rapor', icon: ClipboardCheck, access: '/report', badge: 'Wali Kelas', subtitle: 'Generate PDF e-raport resmi siswa' }
      ]
    },
    {
      title: 'Layanan Ekstra',
      items: [
        { to: '/financial', label: 'Keuangan & SPP', icon: DollarSign, access: '/financial', badge: 'Bendahara', subtitle: 'Pos kas, tagihan SPP & tunggakan' },
        { to: '/financial/assets', label: 'Inventaris Aset', icon: Boxes, access: '/financial', badge: 'Sarpras', subtitle: 'Katalog sarana & inventaris sekolah' },
        { to: '/wa/devices', label: 'WA Gateway', icon: Smartphone, access: '/wa', badge: 'IT / Admin', subtitle: 'Koneksi perangkat WhatsApp broadcast' }
      ]
    }
  )

  return groups
})

const filteredMenuGroups = computed(() => {
  const query = menuSearchQuery.value.trim().toLowerCase()

  return menuGroups.value.map(group => {
    const accessibleItems = group.items.filter((item: any) => canAccess(item.access))
    if (!query) {
      return {
        ...group,
        items: accessibleItems
      }
    }
    const matchedItems = accessibleItems.filter((item: any) => {
      const labelMatch = item.label?.toLowerCase().includes(query)
      const subtitleMatch = item.subtitle?.toLowerCase().includes(query)
      const badgeMatch = item.badge?.toLowerCase().includes(query)
      const groupTitleMatch = group.title?.toLowerCase().includes(query)
      return labelMatch || subtitleMatch || badgeMatch || groupTitleMatch
    })
    return {
      ...group,
      items: matchedItems
    }
  }).filter(group => group.items.length > 0)
})

</script>

<template>
  <div class="min-h-screen bg-[#F7F6F1] dark:bg-[#0D1117] text-[#0F172A] dark:text-slate-100 flex font-sans">
    
    <!-- Mobile Sidebar Drawer -->
    <div v-if="isMobileMenuOpen" class="lg:hidden fixed inset-0 z-50 flex">
      <!-- Backdrop -->
      <div 
        @click="isMobileMenuOpen = false" 
        class="fixed inset-0 bg-[#0F172A]/60 transition-opacity duration-200"
      ></div>

      <!-- Drawer Content -->
      <aside class="relative flex flex-col w-72 max-w-[85vw] h-full bg-[#0F2942] text-slate-200 p-5 shadow-2xl z-50 border-r border-[#1E3A5F] transition-transform duration-200">
        <!-- Close Button -->
        <button 
          @click="isMobileMenuOpen = false" 
          class="absolute top-4 right-4 p-2 rounded-md text-blue-200 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X :size="18" />
        </button>

        <!-- Logo / School Branding -->
        <div class="flex items-center gap-3 mb-5 pb-4 border-b border-white/10 px-1">
          <div class="w-10 h-10 bg-[#F7F6F1] text-[#0F2942] rounded-md flex items-center justify-center font-serif font-bold text-base shrink-0">
            ER
          </div>
          <div class="min-w-0">
            <h1 class="font-serif text-base font-bold tracking-tight text-white leading-tight truncate">EduRaport</h1>
            <span v-if="!isSoloTeacher" class="text-[9px] uppercase tracking-wider text-amber-300 font-bold block mt-0.5">Portal E-Raport</span>
            <B2cSoloBadge v-if="isSoloTeacher" class="mt-0.5" />
          </div>
        </div>

        <!-- Quick Menu Search -->
        <div class="mb-3 px-1">
          <div class="relative">
            <Search :size="13" class="absolute left-3 top-1/2 -translate-y-1/2 text-blue-200/70 pointer-events-none" />
            <input 
              v-model="menuSearchQuery"
              type="text"
              placeholder="Cari menu & fitur..."
              class="w-full pl-8 pr-7 py-1.5 text-xs rounded-md bg-[#163656] border border-white/15 text-white placeholder:text-blue-200/60 focus:outline-none focus:ring-2 focus:ring-blue-400/40 focus:border-blue-300 transition-colors"
            />
            <button 
              v-if="menuSearchQuery"
              @click="menuSearchQuery = ''"
              type="button"
              class="absolute right-2 top-1/2 -translate-y-1/2 text-blue-200 hover:text-white p-0.5 rounded"
            >
              <X :size="12" />
            </button>
          </div>
        </div>

        <!-- Navigation Links -->
        <nav class="flex-1 overflow-y-auto pr-1 pb-4">
          <div v-if="filteredMenuGroups.length === 0" class="text-center py-8 px-3">
            <p class="text-xs text-blue-200/70">Tidak ada menu untuk "{{ menuSearchQuery }}"</p>
            <button 
              @click="menuSearchQuery = ''"
              class="mt-2 text-xs font-semibold text-amber-300 hover:underline"
            >
              Reset Pencarian
            </button>
          </div>

          <div v-for="(group, gIdx) in filteredMenuGroups" :key="gIdx" class="mb-4">
            <div class="px-2.5 mb-1.5">
              <h3 class="text-[10px] font-bold text-blue-200/65 uppercase tracking-widest">{{ group.title }}</h3>
            </div>
            <div class="space-y-0.5">
              <template v-for="(item, iIdx) in group.items" :key="item.to">
                <NuxtLink 
                  :to="item.to"
                  :target="item.external ? '_blank' : undefined"
                  @click="isMobileMenuOpen = false"
                  class="group relative flex flex-col gap-0.5 px-3 py-2 rounded-md transition-colors duration-150"
                  :class="item.customClass || 'text-blue-100/85 hover:text-white hover:bg-white/10'"
                  active-class="!bg-[#1D4ED8] !text-white"
                >
                  <div class="flex items-center justify-between w-full gap-1.5">
                    <div class="flex items-center gap-2.5 min-w-0">
                      <component :is="item.icon" :size="15" class="shrink-0" /> 
                      <span class="text-xs font-semibold tracking-wide truncate">{{ item.label }}</span>
                    </div>
                    <span 
                      v-if="item.badge" 
                      class="text-[9px] font-bold px-1.5 py-0.5 rounded border shrink-0 transition-colors uppercase tracking-wider leading-none"
                      :class="[
                        getBadgeClass(item.badge),
                        'group-[.router-link-active]:!bg-white/20 group-[.router-link-active]:!text-white group-[.router-link-active]:!border-white/30'
                      ]"
                    >
                      {{ item.badge }}
                    </span>
                  </div>
                  <p 
                    v-if="item.subtitle" 
                    class="text-[10px] pl-[25px] truncate leading-tight transition-colors text-blue-200/65 group-hover:text-blue-100 group-[.router-link-active]:!text-blue-100"
                  >
                    {{ item.subtitle }}
                  </p>
                </NuxtLink>
              </template>
            </div>
          </div>
        </nav>

        <!-- Sidebar Footer -->
        <div class="pt-4 border-t border-white/10">
          <div class="flex items-center justify-between mb-3 px-2">
            <div class="truncate pr-2">
              <p class="text-xs font-bold text-white truncate">{{ user?.full_name || 'Guest User' }}</p>
              <p class="text-[9px] uppercase tracking-wider text-blue-200/70 font-bold">{{ user?.role || 'Guest' }}</p>
            </div>
            <div class="w-8 h-8 rounded-md bg-white/10 border border-white/20 flex items-center justify-center font-mono text-[10px] font-bold text-white uppercase shrink-0">
              {{ user?.full_name?.substring(0, 2) || 'GU' }}
            </div>
          </div>
          <!-- PWA Install Action in Mobile Drawer -->
          <button 
            v-if="canInstall"
            type="button"
            @click="openPwaPrompt(); isMobileMenuOpen = false" 
            class="flex w-full items-center gap-2.5 px-3.5 py-2.5 rounded-md bg-[#1D4ED8] text-white hover:bg-[#2563EB] transition-colors text-xs font-bold mb-2 cursor-pointer select-none"
          >
            <Smartphone :size="16" class="text-blue-100" />
            <span class="flex-1 text-left">Pasang Aplikasi HP (PWA)</span>
            <span class="text-[9px] px-1.5 py-0.5 rounded bg-white/20 text-white font-extrabold uppercase">Instal</span>
          </button>
          <button 
            @click="showChangePasswordModal = true; isMobileMenuOpen = false" 
            class="flex w-full items-center gap-3 px-3 py-2 rounded-md text-blue-100/80 hover:text-white hover:bg-white/10 transition-colors text-xs font-semibold mb-1"
          >
            <Key :size="15" />
            <span>Ubah Password</span>
          </button>
          <button 
            @click="logout(); isMobileMenuOpen = false" 
            class="flex w-full items-center gap-3 px-3 py-2 rounded-md text-rose-200 hover:text-white hover:bg-rose-600/30 transition-colors text-xs font-semibold"
          >
            <LogOut :size="15" />
            <span>Keluar Portal</span>
          </button>
        </div>
      </aside>
    </div>

    <!-- Sidebar for Desktop (Prussian Ink Academic Binding) -->
    <aside class="hidden lg:flex fixed left-0 top-0 bottom-0 w-72 bg-[#0F2942] text-slate-200 flex-col p-5 z-50 border-r border-[#1E3A5F]">
      <!-- Logo / School Branding -->
      <div class="flex items-center gap-3 mb-5 pb-4 border-b border-white/10 px-1">
        <div class="w-10 h-10 bg-[#F7F6F1] text-[#0F2942] rounded-md flex items-center justify-center font-serif font-bold text-base shrink-0">
          ER
        </div>
        <div class="min-w-0">
          <h1 class="font-serif text-base font-bold tracking-tight text-white leading-tight truncate">EduRaport</h1>
          <span v-if="!isSoloTeacher" class="text-[9px] uppercase tracking-wider text-amber-300 font-bold block mt-0.5">Portal E-Raport</span>
          <B2cSoloBadge v-if="isSoloTeacher" class="mt-0.5" />
        </div>
      </div>

      <!-- Quick Menu Search -->
      <div class="mb-3 px-1">
        <div class="relative">
          <Search :size="13" class="absolute left-3 top-1/2 -translate-y-1/2 text-blue-200/70 pointer-events-none" />
          <input 
            v-model="menuSearchQuery"
            type="text"
            placeholder="Cari menu & fitur..."
            class="w-full pl-8 pr-7 py-1.5 text-xs rounded-md bg-[#163656] border border-white/15 text-white placeholder:text-blue-200/60 focus:outline-none focus:ring-2 focus:ring-blue-400/40 focus:border-blue-300 transition-colors"
          />
          <button 
            v-if="menuSearchQuery"
            @click="menuSearchQuery = ''"
            type="button"
            class="absolute right-2 top-1/2 -translate-y-1/2 text-blue-200 hover:text-white p-0.5 rounded"
            title="Hapus pencarian"
          >
            <X :size="12" />
          </button>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex-1 overflow-y-auto pr-1 pb-4">
        <div v-if="filteredMenuGroups.length === 0" class="text-center py-8 px-3">
          <p class="text-xs text-blue-200/70">Tidak ada menu untuk "{{ menuSearchQuery }}"</p>
          <button 
            @click="menuSearchQuery = ''"
            class="mt-2 text-xs font-semibold text-amber-300 hover:underline"
          >
            Reset Pencarian
          </button>
        </div>

        <div v-for="(group, gIdx) in filteredMenuGroups" :key="gIdx" class="mb-4">
          <div class="px-2.5 mb-1.5">
            <h3 class="text-[10px] font-bold text-blue-200/65 uppercase tracking-widest">{{ group.title }}</h3>
          </div>
          <div class="space-y-0.5">
            <template v-for="(item, iIdx) in group.items" :key="item.to">
              <NuxtLink 
                :to="item.to"
                :target="item.external ? '_blank' : undefined"
                class="group relative flex flex-col gap-0.5 px-3 py-2 rounded-md transition-colors duration-150"
                :class="item.customClass || 'text-blue-100/85 hover:text-white hover:bg-white/10'"
                active-class="!bg-[#1D4ED8] !text-white"
              >
                <div class="flex items-center justify-between w-full gap-1.5">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <component :is="item.icon" :size="15" class="shrink-0" /> 
                    <span class="text-xs font-semibold tracking-wide truncate">{{ item.label }}</span>
                  </div>
                  <span 
                    v-if="item.badge" 
                    class="text-[9px] font-bold px-1.5 py-0.5 rounded border shrink-0 transition-colors uppercase tracking-wider leading-none"
                    :class="[
                      getBadgeClass(item.badge),
                      'group-[.router-link-active]:!bg-white/20 group-[.router-link-active]:!text-white group-[.router-link-active]:!border-white/30'
                    ]"
                  >
                    {{ item.badge }}
                  </span>
                </div>
                <p 
                  v-if="item.subtitle" 
                  class="text-[10px] pl-[25px] truncate leading-tight transition-colors text-blue-200/65 group-hover:text-blue-100 group-[.router-link-active]:!text-blue-100"
                >
                  {{ item.subtitle }}
                </p>
              </NuxtLink>
            </template>
          </div>
        </div>
      </nav>

      <!-- Sidebar Footer (User Info & Logout) -->
      <div class="pt-4 border-t border-white/10">
        <div class="flex items-center justify-between mb-3 px-2">
          <div class="truncate pr-2">
            <p class="text-xs font-bold text-white truncate">{{ user?.full_name || 'Guest User' }}</p>
            <p class="text-[9px] uppercase tracking-wider text-blue-200/70 font-bold">{{ user?.role || 'Guest' }}</p>
          </div>
          <div class="w-8 h-8 rounded-md bg-white/10 border border-white/20 flex items-center justify-center font-mono text-[10px] font-bold text-white uppercase shrink-0">
            {{ user?.full_name?.substring(0, 2) || 'GU' }}
          </div>
        </div>
        <button 
          @click="showChangePasswordModal = true" 
          class="flex w-full items-center gap-3 px-3 py-2 rounded-md text-blue-100/80 hover:text-white hover:bg-white/10 transition-colors text-xs font-semibold mb-1"
        >
          <Key :size="15" />
          <span>Ubah Password</span>
        </button>
        <button 
          @click="logout" 
          class="flex w-full items-center gap-3 px-3 py-2 rounded-md text-rose-200 hover:text-white hover:bg-rose-600/30 transition-colors text-xs font-semibold"
        >
          <LogOut :size="15" />
          <span>Keluar Portal</span>
        </button>
      </div>
    </aside>

    <!-- Main Workspace -->
    <div class="flex-1 lg:pl-72 flex flex-col min-w-0">
      
      <!-- Top header bar -->
      <header class="sticky top-0 z-40 bg-[#FDFCF9]/95 dark:bg-[#131820]/95 backdrop-blur-sm border-b border-[#DEDAD0] dark:border-[#252D3D] px-6 py-3.5 flex items-center justify-between">
        <div class="flex items-center gap-3">
          <button 
            type="button" 
            @click="isMobileMenuOpen = true" 
            class="lg:hidden p-1.5 rounded-md text-[#475569] hover:bg-[#EFECE4] dark:text-slate-300 dark:hover:bg-[#1F2736] transition-colors"
          >
            <Menu :size="20" />
          </button>
          <h2 class="font-mono text-[11px] font-bold tracking-widest text-[#475569] dark:text-slate-400 uppercase">EduRaport Terintegrasi</h2>
        </div>
        <div class="flex items-center gap-3">
          <ClientOnly>
            <button 
              @click="toggleTheme" 
              class="p-2 rounded-md bg-[#F7F6F1] dark:bg-[#1A202B] text-[#475569] dark:text-slate-300 hover:bg-[#EFECE4] dark:hover:bg-[#252D3D] transition-colors border border-[#DEDAD0] dark:border-[#2C3545]"
              title="Toggle Tema"
            >
              <Sun v-if="colorMode === 'dark'" :size="15" />
              <Moon v-else :size="15" />
            </button>
          </ClientOnly>
          
          <span v-if="activeAcademicYear" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-mono text-[11px] font-semibold bg-[#FFFBEB] dark:bg-amber-950/30 text-[#92400E] dark:text-amber-300 border border-[#F59E0B]/40 dark:border-amber-700/50">
            <span class="w-1.5 h-1.5 rounded-full bg-[#B45309] dark:bg-amber-400"></span>
            Tahun Ajaran {{ activeAcademicYear.name }}
          </span>
          <span v-else class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded font-mono text-[11px] font-semibold bg-[#EFECE4] dark:bg-[#1A202B] text-[#475569] dark:text-slate-400 border border-[#DEDAD0] dark:border-[#2C3545]">
            Tidak Ada Tahun Ajaran Aktif
          </span>
        </div>
      </header>

      <!-- Main Content Area -->
      <main :class="['flex-1 p-6 md:p-8 w-full pb-24 lg:pb-8', isFullScreenPage ? '' : 'max-w-7xl mx-auto']">
        <template v-if="!isPaywallVisible">
          <slot />
        </template>
        <div v-else class="flex items-center justify-center h-[60vh] opacity-50">
          <!-- Background placeholder when Paywall is active -->
        </div>
      </main>
    </div>

    <!-- Ergonomic Mobile Bottom Navigation -->
    <AppBottomNav :items="mobileNavItems" @select="handleMobileNavSelect" />

    <!-- Offline Alert Banner & PWA Install Prompt -->
    <OfflineBanner />
    <PwaInstallPrompt />

    <!-- B2C Paywall Modal for Subscription -->
    <B2cPaywallModal :model-value="isPaywallVisible" :forceUpgrade="true" title="Langganan Berakhir" message="Masa trial/langganan Anda telah berakhir. Anda harus memperpanjang paket untuk dapat terus menggunakan EduRaport." requiredPlan="PRO / BASIC" />

    <!-- B2C Paywall Modal for Quota Exceeded (from Store) -->
    <B2cPaywallModal 
      :model-value="paywallStore.isVisible" 
      @update:model-value="paywallStore.isVisible = $event"
      :forceUpgrade="paywallStore.forceUpgrade" 
      :title="paywallStore.title" 
      :message="paywallStore.message" 
      :requiredPlan="paywallStore.requiredPlan" 
    />

    <!-- Global Toast Notifications -->
    <BaseToastContainer />

    <!-- Change Password Modal -->
    <BaseModal :show="showChangePasswordModal" title="Ubah Password Akun" @close="showChangePasswordModal = false">
      <form @submit.prevent="handleChangePassword" class="space-y-4">
        <BaseInput 
          v-model="changePasswordForm.old_password" 
          type="password" 
          label="Password Lama" 
          placeholder="Masukkan password lama" 
          required 
        />
        
        <BaseInput 
          v-model="changePasswordForm.new_password" 
          type="password" 
          label="Password Baru" 
          placeholder="Masukkan password baru (minimal 6 karakter)" 
          required 
        />
        
        <BaseInput 
          v-model="changePasswordForm.confirm_password" 
          type="password" 
          label="Konfirmasi Password Baru" 
          placeholder="Masukkan kembali password baru" 
          required 
        />

        <div class="flex justify-end gap-3 pt-4 border-t border-slate-100 dark:border-zinc-800">
          <BaseButton type="button" variant="outline" @click="showChangePasswordModal = false" class="py-2 px-4 text-xs font-semibold">
            Batal
          </BaseButton>
          <BaseButton type="submit" variant="primary" :disabled="changePasswordLoading" class="py-2 px-4 text-xs font-bold shadow-sm">
            {{ changePasswordLoading ? 'Menyimpan...' : 'Simpan Password' }}
          </BaseButton>
        </div>
      </form>
    </BaseModal>

  </div>
</template>
