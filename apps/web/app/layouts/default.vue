<script setup lang="ts">
import { GraduationCap, LogOut, LayoutDashboard, School, Users, Calendar, LayoutGrid, BookOpen, Clock, Trophy, UserCheck, ClipboardCheck, FileSpreadsheet, DollarSign, LayoutTemplate, Key, BarChart3, UserPlus, Landmark, Menu, X, CalendarRange, Smartphone, Settings, Sparkles, Sun, Moon, Boxes, ShieldAlert, HeartHandshake, Scale, Activity, Crown, Library, MessageSquare, FileText, Wallet, BookMarked, Bell, ShieldCheck, CalendarCheck, Search, ChevronLeft } from 'lucide-vue-next'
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
  const role = user.value?.role

  if (role === 'parent') {
    return [
      { id: 'home', label: 'Beranda', to: '/', icon: LayoutDashboard, active: route.path === '/' },
      { id: 'grades', label: 'Nilai', to: '/parent/grades', icon: Trophy, active: route.path.startsWith('/parent/grades') },
      { id: 'attendance', label: 'Presensi', to: '/parent/attendance', icon: CalendarCheck, active: route.path.startsWith('/parent/attendance') },
      { id: 'bills', label: 'Tagihan', to: '/parent/bills', icon: DollarSign, active: route.path.startsWith('/parent/bills') },
      { id: 'menu', label: 'Menu', icon: Menu, active: isMobileMenuOpen.value }
    ]
  }

  if (role === 'treasurer') {
    return [
      { id: 'home', label: 'Beranda', to: '/', icon: LayoutDashboard, active: route.path === '/' },
      { id: 'financial', label: 'Keuangan', to: '/financial', icon: DollarSign, active: route.path === '/financial' },
      { id: 'assets', label: 'Aset', to: '/financial/assets', icon: Boxes, active: route.path.startsWith('/financial/assets') },
      { id: 'students', label: 'Siswa', to: '/student', icon: Users, active: route.path === '/student' },
      { id: 'menu', label: 'Menu', icon: Menu, active: isMobileMenuOpen.value }
    ]
  }

  if (['principal', 'super_admin', 'owner'].includes(role || '')) {
    return [
      { id: 'home', label: 'Beranda', to: '/', icon: LayoutDashboard, active: route.path === '/' },
      { id: 'dashboard', label: 'Analitik', to: '/dashboard', icon: BarChart3, active: route.path.startsWith('/dashboard') },
      { id: 'attendance', label: 'Absensi', to: '/attendance-analytics', icon: ClipboardCheck, active: route.path.startsWith('/attendance-analytics') },
      { id: 'report', label: 'Rapor', to: '/report', icon: FileText, active: route.path.startsWith('/report') },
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

const showMobileBackButton = computed(() => {
  const rootPaths = mobileNavItems.value.map(i => i.to).filter(Boolean) as string[]
  return !rootPaths.includes(route.path)
})

const handleMobileBack = () => {
  if (import.meta.client && window.history.length > 1) {
    router.back()
  } else {
    router.push('/')
  }
}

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

// Close mobile drawer on route change and lock background scroll while open
watch(() => route.fullPath, () => {
  isMobileMenuOpen.value = false
})

watch(isMobileMenuOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

const handleDrawerKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && isMobileMenuOpen.value) {
    isMobileMenuOpen.value = false
  }
}

onMounted(() => {
  if (import.meta.client) {
    window.addEventListener('keydown', handleDrawerKeydown)
  }
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    document.body.style.overflow = ''
    window.removeEventListener('keydown', handleDrawerKeydown)
  }
})

const currentPageTitle = computed(() => {
  const path = route.path
  if (path === '/') return user.value?.role === 'parent' ? 'Beranda Portal' : 'Beranda'
  if (path.startsWith('/dashboard')) return 'Dashboard'
  if (path.startsWith('/parent/attendance')) return 'Kehadiran Anak'
  if (path.startsWith('/parent/grades')) return 'Nilai & Akademik'
  if (path.startsWith('/parent/bills')) return 'Tagihan SPP'
  if (path.startsWith('/parent/schedule')) return 'Jadwal Pelajaran'
  if (path.startsWith('/parent/leave')) return 'Izin & Sakit'
  if (path.startsWith('/parent/messages')) return 'Pesan Guru'
  if (path.startsWith('/parent/wallet')) return 'Dompet Digital'
  if (path.startsWith('/parent/pesantren')) return 'Tahfidz & Ibadah'
  if (path.startsWith('/parent/meetings')) return 'Konsultasi Guru'
  if (path.startsWith('/parent/announcements')) return 'Pengumuman'
  if (path.startsWith('/parent/notification-preferences')) return 'Notifikasi'
  if (path.startsWith('/parent/security-log')) return 'Log Keamanan'
  if (path.startsWith('/parent')) return 'Portal Wali Murid'
  if (path.startsWith('/gradebook/input')) return 'Input Nilai'
  if (path.startsWith('/gradebook/scheme')) return 'Skema Nilai'
  if (path.startsWith('/gradebook/analytics')) return 'Analitik Nilai'
  if (path.startsWith('/student/attendance')) return 'Absensi Siswa'
  if (path.startsWith('/student')) return 'Data Siswa'
  if (path.startsWith('/teacher/attendance')) return 'Absensi Guru'
  if (path.startsWith('/teacher/pesantren')) return 'Tahfidz & Pesantren'
  if (path.startsWith('/teacher')) return 'Guru & Staf'
  if (path.startsWith('/schedule')) return 'Jadwal Pelajaran'
  if (path.startsWith('/homeroom')) return 'Wali Kelas'
  if (path.startsWith('/report/template')) return 'Template Rapor'
  if (path.startsWith('/report')) return 'Rapor'
  if (path.startsWith('/financial/assets')) return 'Inventaris Aset'
  if (path.startsWith('/financial')) return 'Keuangan & SPP'
  if (path.startsWith('/attendance-analytics')) return 'Analitik Absensi'
  if (path.startsWith('/attendance-settings')) return 'Pengaturan Absensi'
  if (path.startsWith('/announcement')) return 'Pengumuman'
  if (path.startsWith('/class')) return 'Data Kelas'
  if (path.startsWith('/academic-year')) return 'Tahun Ajaran'
  if (path.startsWith('/subject')) return 'Mata Pelajaran'
  if (path.startsWith('/extracurricular')) return 'Ekstrakurikuler'
  if (path.startsWith('/master-akademik')) return 'Master Akademik'
  if (path.startsWith('/school')) return 'Unit Sekolah'
  if (path.startsWith('/ppdb')) return 'PPDB Online'
  if (path.startsWith('/leave')) return 'Cuti & Izin'
  if (path.startsWith('/bk')) return 'Bimbingan Konseling'
  if (path.startsWith('/discipline')) return 'Kedisiplinan'
  if (path.startsWith('/wa')) return 'WA Gateway'
  if (path.startsWith('/ai-asisten')) return 'AI Asisten'
  if (path.startsWith('/b2c/subscription')) return 'Paket & Layanan'
  if (path.startsWith('/admin')) return 'Platform Cockpit'
  if (path.startsWith('/foundation')) return 'Yayasan'
  return 'EduRaport'
})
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
  if (badge.includes('TK/PAUD')) return 'bg-amber-100/90 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300 border-amber-300/70 dark:border-amber-700/60'
  if (badge.includes('AI')) return 'bg-blue-50/90 text-blue-900 dark:bg-blue-950/70 dark:text-blue-300 border-blue-300/70 dark:border-blue-700/60'
  if (badge.includes('BK')) return 'bg-rose-100/90 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300 border-rose-300/70 dark:border-rose-700/60'
  if (badge.includes('Wali Kelas')) return 'bg-blue-100/90 text-blue-700 dark:bg-blue-950/70 dark:text-blue-300 border-blue-300/70 dark:border-blue-700/60'
  if (badge.includes('Tahfidz') || badge.includes('Pesantren')) return 'bg-emerald-100/90 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-300/70 dark:border-emerald-700/60'
  if (badge.includes('Care Alert')) return 'bg-orange-100/90 text-orange-700 dark:bg-orange-950/70 dark:text-orange-300 border-orange-300/70 dark:border-orange-700/60'
  if (badge.includes('Bendahara') || badge.includes('Keuangan')) return 'bg-teal-100/90 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300 border-teal-300/70 dark:border-teal-700/60'
  if (badge.includes('Mapel')) return 'bg-sky-100/90 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300 border-sky-300/70 dark:border-sky-700/60'
  if (badge.includes('Kurikulum')) return 'bg-indigo-100/90 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border-indigo-300/70 dark:border-indigo-700/60'
  if (badge.includes('Kesiswaan')) return 'bg-amber-100/90 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300 border-amber-300/70 dark:border-amber-700/60'
  if (badge.includes('TU')) return 'bg-cyan-100/90 text-cyan-700 dark:bg-cyan-950/70 dark:text-cyan-300 border-cyan-300/70 dark:border-cyan-700/60'
  return 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300 border-slate-200 dark:border-zinc-700'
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
          badge: isTKSchoolActive.value ? '🧸 TK/PAUD' : 'Mapel', 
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

const getMobileShortLabel = (label: string) => {
  const map: Record<string, string> = {
    'Foundation Workspace': 'Yayasan',
    'Platform Cockpit': 'Cockpit',
    'Portal Orang Tua': 'Beranda',
    'Dashboard Eksekutif': 'Analitik',
    'Kelola Paket & Layanan': 'Paket',
    'QR Scanner PWA': 'Scan QR',
    'Unit Sekolah': 'Sekolah',
    'Master Akademik': 'Akademik',
    'Data Siswa': 'Siswa',
    'Data Orang Tua': 'Wali',
    'Pengumuman Sekolah': 'Info',
    'Absensi Siswa': 'Absensi',
    'Analitik & Audit Absensi': 'Audit Absen',
    'Izin Siswa (Wali Murid)': 'Izin Siswa',
    'Pengaturan Absensi': 'Atur Absen',
    'PPDB Online': 'PPDB',
    'Guru & Staf': 'Guru',
    'Absensi Guru & Staf': 'Absen Guru',
    'Jadwal Pelajaran': 'Jadwal',
    'Cuti & Izin Guru': 'Cuti Guru',
    'Dashboard BK': 'BK',
    'Data Guru BK': 'Guru BK',
    'Sesi Konseling': 'Konseling',
    'Rekap Poin Siswa': 'Poin',
    'Aturan Poin': 'Aturan',
    'AI Asisten Guru': 'AI Asisten',
    'Skema Penilaian': 'Skema',
    'Penilaian TK & Anekdot': 'Nilai TK',
    'Input Nilai Mapel': 'Input Nilai',
    'Analitik & Rekap': 'Rekap Nilai',
    'Rapor Wali Kelas': 'Wali Kelas',
    'Tahfidz & Pesantren': 'Tahfidz',
    'Template Rapor': 'Template',
    'Cetak Rapor': 'Rapor',
    'Keuangan & SPP': 'Keuangan',
    'Inventaris Aset': 'Aset',
    'WA Gateway': 'WhatsApp',
    'Beranda Portal': 'Beranda',
    'Kehadiran Anak': 'Presensi',
    'Nilai & Akademik': 'Nilai',
    'Tahfidz & Ibadah': 'Tahfidz',
    'Tagihan & SPP': 'Tagihan',
    'Dompet Digital': 'Dompet',
    'Permohonan Izin / Sakit': 'Izin',
    'Konsultasi Guru (PTM)': 'PTM',
    'Pesan Guru': 'Pesan',
    'Pengaturan Notifikasi': 'Notifikasi',
    'Log Keamanan': 'Keamanan'
  }
  return map[label] || label
}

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
  <div class="min-h-dvh bg-slate-50/50 dark:bg-zinc-950 text-slate-800 dark:text-zinc-100 flex font-sans">
    
    <!-- Native Mobile App "Semua Menu" Bottom Sheet -->
    <Transition
      enter-active-class="transition-opacity duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="isMobileMenuOpen"
        @click="isMobileMenuOpen = false"
        class="lg:hidden fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs"
        aria-hidden="true"
      ></div>
    </Transition>

    <Transition
      enter-active-class="transition-transform duration-250 ease-out"
      enter-from-class="translate-y-full"
      enter-to-class="translate-y-0"
      leave-active-class="transition-transform duration-200 ease-in"
      leave-from-class="translate-y-0"
      leave-to-class="translate-y-full"
    >
      <section
        v-if="isMobileMenuOpen"
        role="dialog"
        aria-modal="true"
        aria-label="Semua Menu"
        class="lg:hidden fixed inset-x-0 bottom-0 z-50 flex flex-col max-h-[90dvh] rounded-t-3xl bg-[#F7F6F1] dark:bg-[#0D1117] text-[#0F172A] dark:text-slate-100 shadow-2xl border-t border-[#DEDAD0] dark:border-[#252D3D] pb-[env(safe-area-inset-bottom,0px)]"
      >
        <!-- Grab Handle -->
        <div class="pt-2.5 pb-1 flex justify-center shrink-0">
          <span class="w-10 h-1 rounded-full bg-slate-300 dark:bg-slate-700" aria-hidden="true"></span>
        </div>

        <!-- Sheet Header -->
        <div class="flex items-center justify-between px-4 pb-2 shrink-0">
          <h2 class="text-base font-bold text-[#0F2942] dark:text-slate-100">Semua Menu</h2>
          <button
            type="button"
            @click="isMobileMenuOpen = false"
            aria-label="Tutup menu"
            class="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center rounded-full text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors"
          >
            <X :size="20" />
          </button>
        </div>

        <!-- Scrollable Sheet Body -->
        <div class="flex-1 overflow-y-auto px-4 pb-5 space-y-4">
          <!-- Profile Card -->
          <div class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-2xl p-3.5 flex items-center gap-3">
            <div class="w-11 h-11 rounded-2xl bg-[#0F2942] text-white flex items-center justify-center font-bold text-sm uppercase shrink-0">
              {{ user?.full_name?.substring(0, 2) || 'GU' }}
            </div>
            <div class="min-w-0 flex-1">
              <p class="text-sm font-bold text-[#0F172A] dark:text-slate-100 truncate">{{ user?.full_name || 'Guest User' }}</p>
              <p class="text-[11px] uppercase tracking-wider text-[#64748B] dark:text-slate-400 font-semibold">{{ user?.role || 'Guest' }}</p>
            </div>
            <button
              v-if="canInstall"
              type="button"
              @click="openPwaPrompt(); isMobileMenuOpen = false"
              class="min-h-[38px] px-3 rounded-xl bg-[#0F2942] dark:bg-[#1D4ED8] text-white text-[11px] font-bold flex items-center gap-1.5 shrink-0 active:scale-95 transition"
            >
              <Smartphone :size="14" /> Pasang
            </button>
          </div>

          <!-- Search Input -->
          <div class="relative">
            <Search :size="15" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] pointer-events-none" />
            <input
              v-model="menuSearchQuery"
              type="text"
              placeholder="Cari menu..."
              class="w-full min-h-[44px] pl-10 pr-10 py-2 text-base rounded-2xl bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] text-[#0F172A] dark:text-slate-100 placeholder:text-[#64748B] focus:outline-none focus:border-[#1D4ED8]"
            />
            <button
              v-if="menuSearchQuery"
              @click="menuSearchQuery = ''"
              type="button"
              aria-label="Hapus pencarian"
              class="absolute right-1 top-1/2 -translate-y-1/2 min-h-[40px] min-w-[40px] flex items-center justify-center text-[#64748B] rounded-full"
            >
              <X :size="16" />
            </button>
          </div>

          <!-- Empty Search -->
          <div v-if="filteredMenuGroups.length === 0" class="text-center py-8">
            <p class="text-xs text-[#64748B]">Tidak ada menu untuk "{{ menuSearchQuery }}"</p>
            <button type="button" @click="menuSearchQuery = ''" class="mt-2 text-xs font-bold text-[#1D4ED8] dark:text-blue-400">
              Reset Pencarian
            </button>
          </div>

          <!-- Grouped 4-Column Icon Grids (Native App Style) -->
          <div
            v-for="(group, gIdx) in filteredMenuGroups"
            :key="gIdx"
            class="bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-2xl p-3.5"
          >
            <h3 class="text-[11px] font-bold text-[#64748B] dark:text-slate-400 uppercase tracking-wider mb-3 px-1">
              {{ group.title }}
            </h3>
            <div class="grid grid-cols-4 gap-y-3 gap-x-1">
              <NuxtLink
                v-for="item in group.items"
                :key="item.to"
                :to="item.to"
                :target="item.external ? '_blank' : undefined"
                @click="isMobileMenuOpen = false"
                class="flex flex-col items-center justify-start gap-1.5 py-1.5 px-1 rounded-xl active:scale-95 hover:bg-[#EFECE4]/60 dark:hover:bg-[#1A202B] transition min-h-[72px]"
                active-class="!bg-blue-50 dark:!bg-blue-950/50 text-[#1D4ED8] dark:text-blue-300"
              >
                <div class="w-11 h-11 rounded-2xl bg-[#F7F6F1] dark:bg-[#1A202B] border border-[#DEDAD0]/70 dark:border-[#252D3D] flex items-center justify-center text-[#0F2942] dark:text-blue-300 shrink-0">
                  <component :is="item.icon" :size="20" />
                </div>
                <span class="text-[11px] font-semibold text-center leading-tight line-clamp-2 text-[#0F172A] dark:text-slate-200">
                  {{ getMobileShortLabel(item.label) }}
                </span>
              </NuxtLink>
            </div>
          </div>

          <!-- Account Actions Row -->
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              @click="showChangePasswordModal = true; isMobileMenuOpen = false"
              class="min-h-[46px] px-4 rounded-2xl bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] text-xs font-bold text-[#0F172A] dark:text-slate-200 flex items-center justify-center gap-2 active:scale-[0.98] transition"
            >
              <Key :size="15" /> Ubah Password
            </button>
            <button
              type="button"
              @click="logout(); isMobileMenuOpen = false"
              class="min-h-[46px] px-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-xs font-bold text-rose-700 dark:text-rose-400 flex items-center justify-center gap-2 active:scale-[0.98] transition"
            >
              <LogOut :size="15" /> Keluar
            </button>
          </div>
        </div>
      </section>
    </Transition>

    <!-- Sidebar for Desktop -->
    <aside class="hidden lg:flex fixed left-0 top-0 bottom-0 w-72 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 flex-col p-5 z-50 border-r border-slate-200 dark:border-slate-800">
      <!-- Logo / School Branding -->
      <div class="flex items-center gap-3 mb-5 px-1">
        <div class="w-10 h-10 bg-blue-900 dark:bg-blue-600 rounded-lg flex items-center justify-center shadow-sm shrink-0">
          <GraduationCap class="text-white" :size="20" />
        </div>
        <div class="min-w-0">
          <h1 class="text-base font-bold tracking-tight text-slate-900 dark:text-white leading-tight truncate">EduRaport</h1>
          <span v-if="!isSoloTeacher" class="text-[9px] uppercase tracking-wider text-amber-500 font-bold block">Portal E-Raport</span>
          <B2cSoloBadge v-if="isSoloTeacher" class="mt-0.5" />
        </div>
      </div>

      <!-- Quick Menu Search -->
      <div class="mb-3 px-1">
        <div class="relative">
          <Search :size="13" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none" />
          <input 
            v-model="menuSearchQuery"
            type="text"
            placeholder="Cari menu & fitur..."
            class="w-full pl-8 pr-7 py-1.5 text-xs rounded-lg bg-slate-100 dark:bg-slate-800/80 border border-slate-200/80 dark:border-slate-700/60 text-slate-800 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-700 transition-all"
          />
          <button 
            v-if="menuSearchQuery"
            @click="menuSearchQuery = ''"
            type="button"
            class="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 rounded"
            title="Hapus pencarian"
          >
            <X :size="12" />
          </button>
        </div>
      </div>

      <!-- Navigation Links -->
      <nav class="flex-1 overflow-y-auto pr-1 pb-4">
        <div v-if="filteredMenuGroups.length === 0" class="text-center py-8 px-3">
          <p class="text-xs text-slate-400 dark:text-slate-500">Tidak ada menu untuk "{{ menuSearchQuery }}"</p>
          <button 
            @click="menuSearchQuery = ''"
            class="mt-2 text-xs font-semibold text-blue-800 dark:text-blue-400 hover:underline"
          >
            Reset Pencarian
          </button>
        </div>

        <div v-for="(group, gIdx) in filteredMenuGroups" :key="gIdx" class="mb-3.5">
          <div class="px-2.5 mb-1.5">
            <h3 class="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{{ group.title }}</h3>
          </div>
          <div class="space-y-1">
            <template v-for="(item, iIdx) in group.items" :key="item.to">
              <NuxtLink 
                :to="item.to"
                :target="item.external ? '_blank' : undefined"
                class="group relative flex flex-col gap-0.5 px-3 py-2 rounded-xl transition-all duration-200"
                :class="item.customClass || 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/90 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/60'"
                active-class="!bg-blue-900 dark:!bg-blue-600 !text-white shadow-sm"
              >
                <div class="flex items-center justify-between w-full gap-1.5">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <component :is="item.icon" :size="16" class="shrink-0 transition-transform group-hover:scale-110" /> 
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
                  class="text-[10px] pl-[26px] truncate leading-tight transition-colors text-slate-400 dark:text-slate-500 group-hover:text-slate-600 dark:group-hover:text-slate-300 group-[.router-link-active]:!text-blue-100"
                >
                  {{ item.subtitle }}
                </p>
              </NuxtLink>
            </template>
          </div>
        </div>
      </nav>

      <!-- Sidebar Footer (User Info & Logout) -->
      <div class="pt-6 border-t border-slate-200 dark:border-slate-800">
        <div class="flex items-center justify-between mb-4 px-2">
          <div class="truncate pr-2">
            <p class="text-xs font-bold text-slate-900 dark:text-white truncate">{{ user?.full_name || 'Guest User' }}</p>
            <p class="text-[9px] uppercase tracking-wider text-slate-500 font-bold">{{ user?.role || 'Guest' }}</p>
          </div>
          <div class="w-8 h-8 rounded-full bg-blue-900/10 dark:bg-blue-400/10 border border-blue-900/20 dark:border-blue-400/20 flex items-center justify-center text-[10px] font-bold text-blue-900 dark:text-blue-400 uppercase">
            {{ user?.full_name?.substring(0, 2) || 'GU' }}
          </div>
        </div>
        <button 
          @click="showChangePasswordModal = true" 
          class="flex w-full items-center gap-3 px-4 py-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-400 dark:hover:text-white dark:hover:bg-slate-800/60 transition-colors text-xs font-bold mb-1"
        >
          <Key :size="16" />
          <span>Ubah Password</span>
        </button>
        <button 
          @click="logout" 
          class="flex w-full items-center gap-3 px-4 py-2.5 rounded-lg text-slate-600 hover:text-rose-600 hover:bg-rose-50 dark:text-slate-400 dark:hover:text-rose-400 dark:hover:bg-rose-500/10 transition-colors text-xs font-bold"
        >
          <LogOut :size="16" />
          <span>Keluar Portal</span>
        </button>
      </div>
    </aside>

    <!-- Main Workspace -->
    <div class="flex-1 lg:pl-72 flex flex-col min-w-0">
      
      <!-- Top header bar for desktop/mobile (thin bottom border, glassmorphism) -->
      <header class="sticky top-0 z-40 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-slate-200/60 dark:border-zinc-900/80 px-3 sm:px-6 pt-[calc(0.5rem+env(safe-area-inset-top,0px))] pb-2 lg:py-4 flex items-center justify-between gap-2">
        <div class="flex items-center gap-2 min-w-0">
          <button 
            v-if="showMobileBackButton"
            type="button" 
            @click="handleMobileBack" 
            aria-label="Kembali"
            class="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-zinc-800 active:scale-95 transition shrink-0"
          >
            <ChevronLeft :size="22" />
          </button>
          <button 
            v-else
            type="button" 
            @click="isMobileMenuOpen = true" 
            aria-label="Buka menu navigasi"
            class="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-zinc-800 active:bg-slate-200/70 transition-colors shrink-0"
          >
            <Menu :size="20" />
          </button>
          <h2 class="lg:hidden text-base font-bold text-slate-900 dark:text-slate-100 truncate">
            {{ currentPageTitle }}
          </h2>
          <h2 class="hidden lg:block text-xs font-bold tracking-widest text-slate-400 dark:text-zinc-500 uppercase">
            EduRaport Terintegrasi
          </h2>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <ClientOnly>
            <button 
              type="button"
              @click="toggleTheme" 
              :aria-label="colorMode === 'dark' ? 'Ganti ke tema terang' : 'Ganti ke tema gelap'"
              class="min-h-[44px] min-w-[44px] lg:min-h-0 lg:min-w-0 lg:p-2 flex items-center justify-center rounded-full bg-slate-100 dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 hover:bg-slate-200 dark:hover:bg-zinc-700 active:scale-95 transition border border-slate-200 dark:border-zinc-700"
              title="Toggle Tema"
            >
              <Sun v-if="colorMode === 'dark'" :size="16" />
              <Moon v-else :size="16" />
            </button>
          </ClientOnly>
          
          <span v-if="activeAcademicYear" class="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/20 whitespace-nowrap">
            <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
            <span class="hidden sm:inline">Tahun Ajaran </span>{{ activeAcademicYear.name }}
          </span>
          <span v-else class="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 border border-slate-200">
            Tidak Ada Tahun Ajaran Aktif
          </span>
        </div>
      </header>

      <!-- Main Content Area -->
      <main :class="['flex-1 p-4 sm:p-6 md:p-8 w-full pb-[calc(5.25rem+env(safe-area-inset-bottom,0px))] lg:pb-8', isFullScreenPage ? '' : 'max-w-7xl mx-auto']">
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
