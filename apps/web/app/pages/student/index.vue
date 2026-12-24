<script setup lang="ts">
import { Users, Plus, Trash2, Edit2, School, Search, Download, Upload, FileSpreadsheet, X, CheckCircle, AlertCircle, LayoutGrid, History, TrendingUp, QrCode, Printer, RefreshCw, AlertTriangle, SlidersHorizontal, MoreHorizontal, ChevronDown } from 'lucide-vue-next'
import QrcodeVue from 'qrcode.vue'
import { BaseCard, BaseButton, BaseModal, BaseInput, BaseDateInput } from '@eduraport/ui'
import { useStudent } from '../../composables/useStudent'
import { useParent } from '../../composables/useParent'
import { useClass } from '../../composables/useClass'
import { useAcademicYear } from '../../composables/useAcademicYear'
import { useToast } from '../../composables/useToast'
import { useApi } from '../../composables/useApi'
import { useAuth } from '../../composables/useAuth'

definePageMeta({
  middleware: [
    function () {
      const token = useCookie('auth_token')
      if (!token.value) {
        return navigateTo('/login')
      }
    }
  ]
})

const { isSchoolLocked, selectedFoundationId, selectedSchoolId, foundations, schools, initContext, onFoundationChange } = useSchoolContext()
const { isSoloTeacher } = useAuth()
const { students, totalStudents, studentsMeta, fetchStudents, createStudent, updateStudent, deleteStudent, downloadTemplate, importStudents, promoteClass } = useStudent()
const { classes, fetchClasses } = useClass()
const { academicYears, fetchAcademicYears } = useAcademicYear()
const { parents, fetchParents, createParent, updateParent, deleteParent } = useParent()
const { page, itemPerPage } = usePagination(10)
const toast = useToast()

const selectedAcademicYearId = ref('')
const selectedClassFilter = ref('') // for table filter
const showCreateModal = ref(false)
const showEditModal = ref(false)
const showImportModal = ref(false)
const searchQuery = ref('')
const importFile = ref<File | null>(null)
const importLoading = ref(false)
const importResult = ref<{ success: number; failed: number; errors: string[] } | null>(null)
const downloadLoading = ref(false)

const showMassPromotionModal = ref(false)
const massPromotionSourceClassId = ref('')
const massPromotionTargetClassId = ref('')
const selectedStudentIds = ref<string[]>([])
const massPromotionLoading = ref(false)

const openMassPromotionModal = () => {
  showMassPromotionModal.value = true
  massPromotionSourceClassId.value = selectedClassFilter.value === '__none__' ? '' : selectedClassFilter.value
  massPromotionTargetClassId.value = ''
  selectedStudentIds.value = []
}

const modalAvailableStudents = computed(() => {
  // Use all students without being affected by the main table's search text
  return students.value.filter((s: any) => 
    massPromotionSourceClassId.value ? s.class_id === massPromotionSourceClassId.value : !s.class_id
  )
})

const toggleAllStudents = () => {
  const available = modalAvailableStudents.value
  if (selectedStudentIds.value.length === available.length && available.length > 0) {
    selectedStudentIds.value = []
  } else {
    selectedStudentIds.value = available.map((s: any) => s.id)
  }
}

const handleMassPromotion = async () => {
  if (!massPromotionTargetClassId.value) {
    toast.error('Silakan pilih kelas tujuan', 'Error')
    return
  }
  if (selectedStudentIds.value.length === 0) {
    toast.error('Pilih minimal satu siswa', 'Error')
    return
  }
  
  massPromotionLoading.value = true
  try {
    const res = await promoteClass(selectedSchoolId.value, selectedStudentIds.value, massPromotionTargetClassId.value)
    if (res.success) {
      toast.success(res.message || 'Siswa berhasil dinaikkan kelas', 'Sukses')
      showMassPromotionModal.value = false
    } else {
      toast.error(res.message || 'Gagal menaikkan kelas siswa', 'Error')
    }
  } catch (error: any) {
    toast.error('Terjadi kesalahan saat memproses data', 'Error')
  } finally {
    massPromotionLoading.value = false
  }
}

const showHistoryModal = ref(false)
const selectedStudentHistory = ref<any>(null)
const historyLoading = ref(false)

const openHistoryModal = async (student: any) => {
  if (!student.foundation_person_id) {
    toast.error('Siswa ini belum terhubung dengan data Yayasan.', 'Informasi')
    return
  }
  
  showHistoryModal.value = true
  historyLoading.value = true
  selectedStudentHistory.value = null
  
  try {
    const { fetcher } = useApi()
    const fid = selectedFoundationId.value || 'my' // fallback if needed
    const res: any = await fetcher(`/foundation/${fid}/workspace/persons/${student.foundation_person_id}/history`)
    if (res.success) {
      selectedStudentHistory.value = res.data
    }
  } catch (e: any) {
    toast.error('Gagal memuat riwayat siswa')
    showHistoryModal.value = false
  } finally {
    historyLoading.value = false
  }
}

// UF-6: Kartu Presensi QR & Regenerate Token
const showQrModal = ref(false)
const selectedStudentForQr = ref<any>(null)
const qrTokenData = ref<any>(null)
const qrLoading = ref(false)
const regenerateReason = ref<'lost' | 'damaged' | 'security' | 'renewal'>('lost')
const isRegenerating = ref(false)
const quickRfidUid = ref('')
const isSavingRfid = ref(false)

const handleSaveRfid = async () => {
  if (!selectedStudentForQr.value || !selectedSchoolId.value) return
  isSavingRfid.value = true
  try {
    const rfidVal = quickRfidUid.value.trim() || null
    const res = await updateStudent(selectedSchoolId.value, selectedStudentForQr.value.id, {
      rfid_uid: rfidVal
    })
    if (res.success) {
      selectedStudentForQr.value.rfid_uid = rfidVal
      const s = students.value.find((item: any) => item.id === selectedStudentForQr.value.id)
      if (s) s.rfid_uid = rfidVal
      toast.success('Nomor kartu RFID siswa berhasil disimpan!', 'Berhasil')
    }
  } catch (err: any) {
    toast.error('Gagal menyimpan nomor kartu RFID', 'Error')
  } finally {
    isSavingRfid.value = false
  }
}

const reasonOptions = [
  { value: 'lost', label: 'Kartu Hilang', emoji: '🔴' },
  { value: 'damaged', label: 'Kartu Rusak / Patah', emoji: '🟡' },
  { value: 'security', label: 'Masalah Keamanan', emoji: '🔒' },
  { value: 'renewal', label: 'Pembaruan Rutin', emoji: '🔄' }
]

const openQrModal = async (student: any) => {
  selectedStudentForQr.value = student
  showQrModal.value = true
  qrLoading.value = true
  qrTokenData.value = null
  regenerateReason.value = 'lost'
  quickRfidUid.value = student.rfid_uid || ''

  try {
    const { fetcher } = useApi()
    const res: any = await fetcher(`/school/${selectedSchoolId.value}/attendance/students/${student.id}/qr-token`)
    if (res && res.success && res.data) {
      qrTokenData.value = res.data
    } else {
      toast.error(res?.message || 'Gagal memuat kartu QR siswa')
    }
  } catch (err: any) {
    console.error('Failed to load QR token:', err)
    toast.error('Gagal memuat kartu QR siswa')
  } finally {
    qrLoading.value = false
  }
}

const handleRegenerateToken = async () => {
  if (!selectedStudentForQr.value || !selectedSchoolId.value) return
  isRegenerating.value = true

  try {
    const { fetcher } = useApi()
    const res: any = await fetcher(`/school/${selectedSchoolId.value}/attendance/students/${selectedStudentForQr.value.id}/qr-token/regenerate`, {
      method: 'POST',
      body: { reason: regenerateReason.value }
    })
    if (res && res.success && res.data) {
      qrTokenData.value = res.data
      toast.success('Kartu baru berhasil diterbitkan! Kartu lama otomatis dicabut/tidak berlaku.', 'Sukses UF-6')
    } else {
      toast.error(res?.message || 'Gagal menerbitkan kartu baru')
    }
  } catch (err: any) {
    console.error('Failed to regenerate token:', err)
    toast.error('Terjadi kesalahan saat menerbitkan token baru')
  } finally {
    isRegenerating.value = false
  }
}

const printQrCard = () => {
  if (!selectedStudentForQr.value || !qrTokenData.value) return
  const student = selectedStudentForQr.value
  const svgEl = document.querySelector('#printable-student-card svg')
  const svgHtml = svgEl ? svgEl.outerHTML : ''
  const printWindow = window.open('', '_blank', 'width=650,height=750')
  if (!printWindow) {
    window.print()
    return
  }
  
  printWindow.document.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>Kartu Presensi - \${student.full_name}</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; display: flex; align-items: center; justify-content: center; min-height: 100vh; background: #f8fafc; }
          .card { width: 360px; padding: 28px; border-radius: 24px; background: linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%); color: white; box-shadow: 0 20px 30px rgba(79, 70, 229, 0.2); text-align: center; }
          .header { border-bottom: 1px solid rgba(255,255,255,0.2); padding-bottom: 16px; margin-bottom: 20px; }
          .school { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; opacity: 0.8; font-weight: 700; margin-bottom: 6px; }
          .name { font-size: 20px; font-weight: 800; line-height: 1.2; margin-bottom: 6px; }
          .meta { font-size: 12px; opacity: 0.9; }
          .qr-box { background: white; padding: 20px; border-radius: 18px; display: inline-flex; flex-direction: column; align-items: center; justify-content: center; margin-bottom: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.08); }
          .token { font-family: monospace; font-size: 10px; color: #64748b; margin-top: 8px; font-weight: 600; }
          .badge { display: inline-block; padding: 4px 12px; border-radius: 20px; background: rgba(255,255,255,0.2); font-size: 11px; font-weight: 700; margin-bottom: 16px; }
          .footer { font-size: 9px; opacity: 0.8; letter-spacing: 1.5px; font-weight: 700; text-transform: uppercase; }
        </style>
      </head>
      <body>
        <div class="card">
          <div class="header">
            <div class="school">KARTU PRESENSI RESMI</div>
            <div class="name">\${student.full_name}</div>
            <div class="meta">NIS: \${student.student_number || '-'} &bull; NISN: \${student.national_student_number || '-'}</div>
          </div>
          <div class="badge">Kelas: \${student.class_name || 'Umum'}</div>
          <div class="qr-box">
            \${svgHtml}
            <div class="token">ERQR1:\${qrTokenData.value.token.substring(0, 8)}...</div>
          </div>
          <div class="footer">EDURAPORT DIGITAL ATTENDANCE &bull; VERIFIED</div>
        </div>
        <script>
          window.onload = function() {
            setTimeout(function() { window.print(); }, 250);
          }
        <\/script>
      </body>
    </html>
  `)
  printWindow.document.close()
}

const studentForm = reactive({
  full_name: '',
  student_number: '',
  national_student_number: '',
  rfid_uid: '',
  gender: 'Laki-laki',
  religion: '',
  birth_date: '',
  address: '',
  status: 'active',
  weight: 0,
  height: 0,
  class_id: '',
  parent_name: '',
  parent_phone_number: ''
})

const editingStudentId = ref('')
const editForm = reactive({
  full_name: '',
  student_number: '',
  national_student_number: '',
  rfid_uid: '',
  gender: 'Laki-laki',
  religion: '',
  birth_date: '',
  address: '',
  status: 'active',
  weight: 0,
  height: 0,
  class_id: '',
  parent_name: '',
  parent_phone_number: ''
})


// Classes filtered by selected academic year (for dropdowns)
const filteredClasses = computed(() => {
  if (!classes.value) return []
  if (!selectedAcademicYearId.value) return classes.value
  return classes.value.filter((c: any) => c.academic_year_id === selectedAcademicYearId.value)
})

const formattedAllClasses = computed(() => {
  if (!classes.value) return []
  return classes.value.map((c: any) => {
    const year = academicYears.value.find((y: any) => y.id === c.academic_year_id)
    return {
      ...c,
      display_name: `${c.class_name} (${c.level || '-'}) - ${year ? year.name : 'Unknown Year'}`
    }
  })
})

onMounted(async () => {
  const schoolId = await initContext()
  if (schoolId) {
    await loadSchoolData(schoolId)
  }
})

const loadSchoolData = async (schoolId: string) => {
  await Promise.all([
    fetchStudents(schoolId, page.value, itemPerPage.value),
    fetchAcademicYears(schoolId),
    fetchClasses(schoolId)
  ])
  // Pre-select active academic year
  const activeYear = academicYears.value.find(y => y.is_active)
  if (activeYear) {
    selectedAcademicYearId.value = activeYear.id
  } else if (academicYears.value.length > 0) {
    selectedAcademicYearId.value = academicYears.value[0].id
  }
}

watch([page, itemPerPage, selectedClassFilter, selectedAcademicYearId], () => {
  if (selectedSchoolId.value) {
    fetchStudents(selectedSchoolId.value, page.value, itemPerPage.value, searchQuery.value, selectedClassFilter.value === '__none__' ? '__none__' : selectedClassFilter.value, selectedAcademicYearId.value)
  }
})

watch(selectedAcademicYearId, async (newVal, oldVal) => {
  if (newVal !== oldVal && newVal && selectedSchoolId.value) {
    await fetchClasses(selectedSchoolId.value, newVal)
    if (selectedClassFilter.value && selectedClassFilter.value !== '__none__') {
      const exists = classes.value.find((c: any) => c.id === selectedClassFilter.value)
      if (!exists) {
        selectedClassFilter.value = ''
      }
    }
  }
})

let searchTimeout: any
watch(searchQuery, (newVal) => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    page.value = 1
    if (selectedSchoolId.value) {
      fetchStudents(selectedSchoolId.value, page.value, itemPerPage.value, newVal, selectedClassFilter.value === '__none__' ? '__none__' : selectedClassFilter.value, selectedAcademicYearId.value)
    }
  }, 500)
})

watch(selectedFoundationId, (newVal) => onFoundationChange(newVal))

watch(selectedSchoolId, async (newVal) => {
  if (newVal) {
    selectedClassFilter.value = ''
    selectedAcademicYearId.value = ''
    await loadSchoolData(newVal)
  } else {
    students.value = []
    classes.value = []
    academicYears.value = []
  }
})

const resetCreateForm = () => {
  Object.assign(studentForm, {
    full_name: '',
    student_number: '',
    national_student_number: '',
    rfid_uid: '',
    gender: 'Laki-laki',
    religion: '',
    birth_date: '',
    address: '',
    status: 'active',
    weight: 0,
    height: 0,
    class_id: '',
    parent_name: '',
    parent_phone_number: ''
  })
}

const handleCreateStudent = async () => {
  try {
    const payload: any = { ...studentForm }
    if (!payload.class_id) delete payload.class_id
    const res = await createStudent(selectedSchoolId.value, payload)
    if (res.success) {
      showCreateModal.value = false
      resetCreateForm()
      toast.success('Siswa baru berhasil ditambahkan.', 'Berhasil')
    }
  } catch (e: any) {
    if (e.data?.errors) {
      const errorMsg = Object.entries(e.data.errors)
        .map(([field, msgs]: any) => `${field}: ${msgs.join(', ')}`)
        .join('\n')
      toast.error(`Gagal menambah siswa:\n${errorMsg}`, 'Gagal')
    } else {
      toast.error(e?.message ?? 'Gagal menambah siswa', 'Gagal')
    }
  }
}

const openEditModal = (student: any) => {
  editingStudentId.value = student.id
  Object.assign(editForm, {
    full_name: student.full_name,
    student_number: student.student_number || '',
    national_student_number: student.national_student_number || '',
    rfid_uid: student.rfid_uid || '',
    gender: student.gender || 'Laki-laki',
    religion: student.religion || '',
    birth_date: student.birth_date ? new Date(student.birth_date).toISOString().split('T')[0] : '',
    address: student.address || '',
    status: student.status || 'active',
    weight: student.weight ? Number(student.weight) : 0,
    height: student.height ? Number(student.height) : 0,
    class_id: student.class_id || '',
    parent_name: student.parent_name || '',
    parent_phone_number: student.parent_phone_number || ''
  })
  showEditModal.value = true
}

const handleUpdateStudent = async () => {
  try {
    const payload: any = { ...editForm }
    if (!payload.class_id) payload.class_id = null
    const res = await updateStudent(selectedSchoolId.value, editingStudentId.value, payload)
    if (res.success) {
      showEditModal.value = false
      toast.success('Data siswa berhasil diperbarui.', 'Berhasil')
    }
  } catch (e: any) {
    if (e.data?.errors) {
      const errorMsg = Object.entries(e.data.errors)
        .map(([field, msgs]: any) => `${field}: ${msgs.join(', ')}`)
        .join('\n')
      toast.error(`Gagal mengubah profil siswa:\n${errorMsg}`, 'Gagal')
    } else {
      toast.error(e?.message ?? 'Gagal mengubah profil siswa', 'Gagal')
    }
  }
}

const handleDeleteStudent = async (id: string) => {
  if (confirm('Apakah Anda yakin ingin menghapus data Siswa ini?')) {
    try {
      await deleteStudent(selectedSchoolId.value, id)
      toast.success('Siswa berhasil dihapus.', 'Berhasil')
    } catch (e: any) {
      toast.error(e?.message ?? 'Gagal menghapus siswa', 'Gagal')
    }
  }
}

const handleDownloadTemplate = async () => {
  if (!selectedSchoolId.value) return
  downloadLoading.value = true
  try {
    await downloadTemplate(selectedSchoolId.value)
  } catch (e: any) {
    toast.error(e?.message ?? 'Gagal mengunduh template', 'Gagal')
  } finally {
    downloadLoading.value = false
  }
}

const onFileChange = (e: Event) => {
  const target = e.target as HTMLInputElement
  importFile.value = target.files?.[0] ?? null
  importResult.value = null
}

const handleImport = async () => {
  if (!importFile.value || !selectedSchoolId.value) return
  importLoading.value = true
  importResult.value = null
  try {
    const res: any = await importStudents(selectedSchoolId.value, importFile.value)
    importResult.value = res.data
  } catch (e: any) {
    if (e.data?.errors) {
      const errorList = Object.entries(e.data.errors).flatMap(([field, msgs]: any) =>
        msgs.map((msg: string) => `${field}: ${msg}`)
      )
      importResult.value = {
        success: 0,
        failed: errorList.length,
        errors: errorList
      }
    } else {
      toast.error(e?.message ?? 'Import gagal', 'Gagal')
    }
  } finally {
    importLoading.value = false
  }
}

const filteredStudents = computed(() => {
  return students.value
})

// Stats
const studentsWithClass = computed(() => students.value.filter(s => s.class_id).length)
const studentsWithoutClass = computed(() => students.value.filter(s => !s.class_id).length)
const showMobileFilters = ref(false)
const showMobileMoreActions = ref(false)
const activeFilterSummary = computed(() => {
  const s = schools.value.find((x: any) => x.id === selectedSchoolId.value)?.name || 'Pilih Sekolah'
  const y = academicYears.value.find((x: any) => x.id === selectedAcademicYearId.value)?.name || ''
  return y ? s + ' · ' + y : s
})
</script>

<template>
  <div class="space-y-3 sm:space-y-6 animate-in fade-in duration-500">
    <!-- Header (Consistent with /class) -->
    <div class="flex items-center justify-between gap-3">
      <div class="min-w-0">
        <h2 class="hidden sm:block text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">Kelola Siswa</h2>
        <p class="text-xs text-slate-500 dark:text-zinc-400 truncate">{{ totalStudents }} siswa terdaftar</p>
      </div>
      <div class="flex items-center gap-2 shrink-0 sm:flex-wrap">
        <button
          type="button"
          @click="showMobileMoreActions = !showMobileMoreActions"
          :aria-expanded="showMobileMoreActions"
          aria-label="Aksi lainnya"
          class="sm:hidden min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-200"
        >
          <MoreHorizontal :size="18" />
        </button>

        <div class="hidden sm:flex items-center gap-2 flex-wrap">
          <BaseButton variant="outline" @click="handleDownloadTemplate" :disabled="!selectedSchoolId || downloadLoading" class="py-2.5 px-4 text-xs font-bold">
            <Download class="mr-1.5" :size="14" />
            {{ downloadLoading ? 'Mengunduh...' : 'Unduh Template' }}
          </BaseButton>
          <BaseButton variant="outline" @click="showImportModal = true" :disabled="!selectedSchoolId" class="py-2.5 px-4 text-xs font-bold">
            <Upload class="mr-1.5" :size="14" /> Import Excel
          </BaseButton>
          <BaseButton variant="outline" @click="openMassPromotionModal()" :disabled="!selectedSchoolId" class="py-2.5 px-4 text-xs font-bold border-blue-200 text-blue-900 hover:bg-blue-50/60 dark:border-blue-800 dark:text-blue-400 dark:hover:bg-blue-950/40">
            <TrendingUp class="mr-1.5" :size="14" /> Naik Kelas Massal
          </BaseButton>
        </div>

        <BaseButton variant="primary" @click="showCreateModal = true; resetCreateForm()" :disabled="!selectedSchoolId" class="min-h-[44px] sm:min-h-0 py-2.5 px-4 text-xs font-bold">
          <Plus class="mr-1.5" :size="15" /> Siswa Baru
        </BaseButton>
      </div>
    </div>

    <!-- Mobile Secondary Actions Tray -->
    <div v-if="showMobileMoreActions" class="sm:hidden grid grid-cols-3 gap-2">
      <button type="button" @click="handleDownloadTemplate(); showMobileMoreActions = false" :disabled="!selectedSchoolId || downloadLoading" class="min-h-[42px] px-2 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-[11px] font-bold text-slate-700 dark:text-zinc-200 flex items-center justify-center gap-1 disabled:opacity-40">
        <Download :size="13" /> Template
      </button>
      <button type="button" @click="showImportModal = true; showMobileMoreActions = false" :disabled="!selectedSchoolId" class="min-h-[42px] px-2 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-[11px] font-bold text-slate-700 dark:text-zinc-200 flex items-center justify-center gap-1 disabled:opacity-40">
        <Upload :size="13" /> Import
      </button>
      <button type="button" @click="openMassPromotionModal(); showMobileMoreActions = false" :disabled="!selectedSchoolId" class="min-h-[42px] px-2 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 text-[11px] font-bold text-blue-900 dark:text-blue-300 flex items-center justify-center gap-1 disabled:opacity-40">
        <TrendingUp :size="13" /> Naik Kelas
      </button>
    </div>

    <!-- Stats Strip (Compact 3-Col Hairline on Mobile, Cards on Desktop) -->
    <div v-if="selectedSchoolId" class="bg-white dark:bg-zinc-900/60 rounded-2xl border border-slate-200/60 dark:border-zinc-800/80 grid grid-cols-3 divide-x divide-slate-200/70 dark:divide-zinc-800 overflow-hidden sm:bg-transparent sm:dark:bg-transparent sm:border-0 sm:divide-x-0 sm:gap-4">
      <div class="p-2.5 sm:p-4 text-center sm:text-left sm:bg-white/80 sm:dark:bg-zinc-900/80 sm:rounded-xl sm:border sm:border-slate-200/60 sm:dark:border-zinc-800">
        <p class="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-zinc-500">Total</p>
        <p class="font-mono tabular-nums text-lg sm:text-3xl font-black text-slate-900 dark:text-zinc-100 sm:mt-1">{{ totalStudents }}</p>
      </div>
      <div class="p-2.5 sm:p-4 text-center sm:text-left sm:bg-emerald-50/80 sm:dark:bg-emerald-950/30 sm:rounded-xl sm:border sm:border-emerald-100 sm:dark:border-emerald-900/50">
        <p class="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">Di Kelas</p>
        <p class="font-mono tabular-nums text-lg sm:text-3xl font-black text-emerald-700 dark:text-emerald-400 sm:mt-1">{{ studentsWithClass }}</p>
      </div>
      <div class="p-2.5 sm:p-4 text-center sm:text-left sm:bg-amber-50/80 sm:dark:bg-amber-950/30 sm:rounded-xl sm:border sm:border-amber-100 sm:dark:border-amber-900/50">
        <p class="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">Belum</p>
        <p class="font-mono tabular-nums text-lg sm:text-3xl font-black text-amber-700 dark:text-amber-400 sm:mt-1">{{ studentsWithoutClass }}</p>
      </div>
    </div>

    <!-- Filters: Exact same Collapsible Bar Pattern as /class -->
    <div class="bg-white dark:bg-zinc-900/60 rounded-2xl border border-slate-200/60 dark:border-zinc-800/80 shadow-sm overflow-hidden">
      <!-- Mobile Filter Toggle Pill (100% consistent with /class) -->
      <button
        type="button"
        @click="showMobileFilters = !showMobileFilters"
        class="md:hidden w-full min-h-[48px] px-4 py-2.5 flex items-center justify-between gap-2 text-left active:bg-slate-50 dark:active:bg-zinc-800/60 transition-colors"
      >
        <div class="flex items-center gap-2 min-w-0">
          <SlidersHorizontal :size="15" class="text-blue-900 dark:text-blue-400 shrink-0" />
          <span class="text-xs font-bold text-slate-800 dark:text-zinc-100 truncate">{{ activeFilterSummary }}</span>
        </div>
        <div class="flex items-center gap-1 shrink-0 text-[11px] font-semibold text-blue-900 dark:text-blue-400">
          <span>{{ showMobileFilters ? 'Tutup' : 'Filter' }}</span>
          <ChevronDown :size="15" class="transition-transform duration-200" :class="{ 'rotate-180': showMobileFilters }" />
        </div>
      </button>

      <!-- Always-compact Search row -->
      <div class="px-3 pb-3 pt-0 md:pt-3 border-t md:border-t-0 border-slate-100 dark:border-zinc-800/60">
        <div class="relative mt-2.5 md:mt-0">
          <Search class="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" :size="15" />
          <input 
            v-model="searchQuery"
            type="text" 
            placeholder="Cari nama, NIS, atau NISN..." 
            class="w-full min-h-[42px] bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl pl-9 pr-3 py-2 text-base sm:text-xs font-semibold transition-all outline-none focus:border-blue-900"
          />
        </div>
      </div>

      <!-- Filter Selects (Hidden on mobile until toggled) -->
      <div :class="[showMobileFilters ? 'grid' : 'hidden md:grid', 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 px-4 pb-4 pt-2 border-t border-slate-100 dark:border-zinc-800/60']">
        <div class="flex flex-col gap-1">
          <label class="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400 pl-1">Yayasan</label>
          <select v-model="selectedFoundationId" class="min-h-[42px] bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-base sm:text-xs font-semibold outline-none focus:border-blue-900 text-slate-900 dark:text-zinc-100">
            <option v-for="f in foundations" :key="f.id" :value="f.id">{{ f.name }}</option>
          </select>
        </div>

        <div class="flex flex-col gap-1">
          <label class="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400 pl-1">Unit Sekolah</label>
          <select v-model="selectedSchoolId" class="min-h-[42px] bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-base sm:text-xs font-semibold outline-none focus:border-blue-900 text-slate-900 dark:text-zinc-100">
            <option v-for="s in schools" :key="s.id" :value="s.id">{{ s.name }} ({{ s.level }})</option>
          </select>
        </div>

        <div class="flex flex-col gap-1">
          <label class="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400 pl-1">Tahun Ajaran</label>
          <select v-model="selectedAcademicYearId" class="min-h-[42px] bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-base sm:text-xs font-semibold outline-none focus:border-blue-900 text-slate-900 dark:text-zinc-100">
            <option value="">Semua Tahun Ajaran</option>
            <option v-for="y in academicYears" :key="y.id" :value="y.id">{{ y.name }}</option>
          </select>
        </div>

        <div class="flex flex-col gap-1">
          <label class="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400 pl-1">Filter Kelas</label>
          <select v-model="selectedClassFilter" class="min-h-[42px] bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-xl px-3 py-2 text-base sm:text-xs font-semibold outline-none focus:border-blue-900 text-slate-900 dark:text-zinc-100">
            <option value="">Semua Kelas</option>
            <option value="__none__">— Belum di Kelas —</option>
            <option v-for="c in filteredClasses" :key="c.id" :value="c.id">{{ c.class_name }} ({{ c.level }})</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Students Table (Desktop) & Card List (Mobile) -->
    <div class="bg-white/80 dark:bg-zinc-900/80 rounded-lg border border-slate-200/60 dark:border-zinc-800 overflow-hidden shadow-[0_2px_12px_-3px_rgba(0,0,0,0.03)] backdrop-blur-md">
      <!-- Mobile Card List -->
      <div class="md:hidden divide-y divide-slate-100 dark:divide-zinc-800">
        <div
          v-for="student in (selectedClassFilter === '__none__' ? students.filter(s => !s.class_id) : filteredStudents)"
          :key="'m-' + student.id"
          class="p-4 space-y-3"
        >
          <div class="flex items-start justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <div class="w-10 h-10 rounded-xl bg-blue-50/80 dark:bg-blue-950/50 text-blue-900 dark:text-blue-300 flex items-center justify-center font-bold text-sm shrink-0">
                {{ student.full_name[0] }}
              </div>
              <div class="min-w-0">
                <p class="font-bold text-sm text-slate-900 dark:text-zinc-100 truncate">{{ student.full_name }}</p>
                <p class="text-[11px] text-slate-500 dark:text-zinc-400 tabular-nums truncate">
                  NIS: {{ student.student_number || '-' }} · NISN: {{ student.national_student_number || '-' }}
                </p>
              </div>
            </div>
            <span
              class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border shrink-0"
              :class="student.status === 'active'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900'
                : 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-900'"
            >
              {{ student.status }}
            </span>
          </div>

          <div class="flex items-center justify-between gap-2 pt-1">
            <div class="flex items-center gap-2 flex-wrap">
              <span v-if="student.class_name" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-300 border border-blue-100 dark:border-blue-900/40">
                <LayoutGrid :size="11" />
                {{ student.class_name }}
              </span>
              <span v-else class="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-900/50">
                Belum di Kelas
              </span>
              <span v-if="student.gender" class="text-[11px] text-slate-500 dark:text-zinc-400 font-medium">
                {{ student.gender }}
              </span>
            </div>

            <div class="flex items-center gap-1 shrink-0">
              <button type="button" @click="openQrModal(student)" aria-label="Kartu QR presensi" class="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500 hover:text-emerald-600 active:bg-slate-100 dark:active:bg-zinc-800 rounded-lg transition-colors">
                <QrCode :size="17" />
              </button>
              <button type="button" @click="openHistoryModal(student)" aria-label="Riwayat akademik" class="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500 hover:text-blue-600 active:bg-slate-100 dark:active:bg-zinc-800 rounded-lg transition-colors">
                <History :size="17" />
              </button>
              <button type="button" @click="openEditModal(student)" aria-label="Edit siswa" class="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500 hover:text-blue-900 active:bg-slate-100 dark:active:bg-zinc-800 rounded-lg transition-colors">
                <Edit2 :size="17" />
              </button>
              <button type="button" @click="handleDeleteStudent(student.id)" aria-label="Hapus siswa" class="min-h-[44px] min-w-[44px] flex items-center justify-center text-slate-500 hover:text-rose-600 active:bg-slate-100 dark:active:bg-zinc-800 rounded-lg transition-colors">
                <Trash2 :size="17" />
              </button>
            </div>
          </div>
        </div>

        <div v-if="(selectedClassFilter === '__none__' ? students.filter(s => !s.class_id) : filteredStudents).length === 0" class="text-center py-12 px-4 text-sm text-slate-400 font-medium">
          Belum ada data siswa.
        </div>
      </div>

      <!-- Desktop Table -->
      <div class="hidden md:block overflow-x-auto">
        <table class="w-full text-left border-collapse">
          <thead>
            <tr class="border-b border-slate-200/50 dark:border-zinc-850 bg-slate-50/60 dark:bg-zinc-900/60 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              <th class="px-6 py-4">Nama Lengkap</th>
              <th class="px-6 py-4">NIS / NISN</th>
              <th class="px-6 py-4">Kelas</th>
              <th class="px-6 py-4">Gender</th>
              <th class="px-6 py-4">Tinggi / Berat</th>
              <th class="px-6 py-4">Status</th>
              <th class="px-6 py-4 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-100 dark:divide-zinc-850">
            <tr 
              v-for="student in (selectedClassFilter === '__none__' ? students.filter(s => !s.class_id) : filteredStudents)" 
              :key="student.id" 
              class="text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-50/30 dark:hover:bg-zinc-900/20 transition-colors"
            >
              <td class="px-6 py-4">
                <div class="flex items-center gap-3">
                  <div class="w-9 h-9 rounded-lg bg-blue-50/60 dark:bg-blue-950/40 text-blue-900 dark:text-blue-400 flex items-center justify-center font-bold text-sm">
                    {{ student.full_name[0] }}
                  </div>
                  <div>
                    <p class="font-bold text-sm text-slate-900 dark:text-zinc-100">{{ student.full_name }}</p>
                    <p class="text-[9px] text-slate-400 dark:text-zinc-500 mt-0.5">Agama: {{ student.religion || '-' }}</p>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4">
                <p class="text-slate-900 dark:text-zinc-100">{{ student.student_number || '-' }}</p>
                <p class="text-[9px] text-slate-400 dark:text-zinc-500 mt-0.5">NISN: {{ student.national_student_number || '-' }}</p>
                <p v-if="student.rfid_uid" class="text-[9px] text-blue-900 dark:text-blue-400 font-bold mt-0.5">🏷️ RFID: {{ student.rfid_uid }}</p>
              </td>
              <td class="px-6 py-4">
                <span v-if="student.class_name" class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-blue-50/60 dark:bg-blue-950/30 text-blue-900 dark:text-blue-300 border border-blue-100 dark:border-blue-900/30">
                  <LayoutGrid :size="10" />
                  {{ student.class_name }}
                  <span class="opacity-60">· {{ student.class_level }}</span>
                </span>
                <span v-else class="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 border border-amber-100 dark:border-amber-900/50">
                  Belum di Kelas
                </span>
              </td>
              <td class="px-6 py-4">
                {{ student.gender || '-' }}
              </td>
              <td class="px-6 py-4">
                <span v-if="student.height || student.weight">
                  {{ student.height || '-' }} cm / {{ student.weight || '-' }} kg
                </span>
                <span v-else class="text-slate-400">-</span>
              </td>
              <td class="px-6 py-4">
                <span class="inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase border"
                  :class="[
                    student.status === 'active' 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-950'
                      : 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-950'
                  ]"
                >
                  {{ student.status }}
                </span>
              </td>
              <td class="px-6 py-4 text-right">
                <div class="flex items-center justify-end gap-2">
                  <button @click="openQrModal(student)" class="p-1.5 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-lg transition-colors" title="Kartu Presensi QR (UF-6)">
                    <QrCode :size="14" />
                  </button>
                  <button @click="openHistoryModal(student)" class="p-1.5 text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-lg transition-colors" title="Riwayat Akademik">
                    <History :size="14" />
                  </button>
                  <button @click="openEditModal(student)" class="p-1.5 text-slate-400 hover:text-blue-900 dark:hover:text-blue-400 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                    <Edit2 :size="14" />
                  </button>
                  <button @click="handleDeleteStudent(student.id)" class="p-1.5 text-slate-400 hover:text-rose-500 hover:bg-slate-50 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                    <Trash2 :size="14" />
                  </button>
                </div>
              </td>
            </tr>

            <tr v-if="(selectedClassFilter === '__none__' ? students.filter(s => !s.class_id) : filteredStudents).length === 0">
              <td colspan="7" class="text-center py-16 text-slate-400 font-medium">
                <Users class="mx-auto text-slate-300 dark:text-zinc-700 mb-3" :size="40" />
                <p class="text-xs">Tidak ada data siswa ditemukan</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <AppPagination
        v-if="studentsMeta"
        v-model:page="page"
        v-model:itemPerPage="itemPerPage"
        :totalItem="studentsMeta.total_item"
        :totalPage="studentsMeta.total_page"
        :listPagination="studentsMeta.list_pagination"
      />
    </div>

    <!-- Create Student Modal -->
    <BaseModal :show="showCreateModal" title="Tambah Siswa Baru" @close="showCreateModal = false">
      <form @submit.prevent="handleCreateStudent" class="space-y-4">
        <BaseInput v-model="studentForm.full_name" label="Nama Lengkap" placeholder="Budi Santoso" required />
        <div class="grid grid-cols-2 gap-4">
          <BaseInput v-model="studentForm.parent_name" label="Nama Orang Tua" placeholder="Bapak Budi" />
          <BaseInput v-model="studentForm.parent_phone_number" label="No. WA Orang Tua" placeholder="081234567890" :required="isSoloTeacher" />
        </div>
        <div class="grid grid-cols-3 gap-4">
          <BaseInput v-model="studentForm.student_number" label="NIS" placeholder="10293" />
          <BaseInput v-model="studentForm.national_student_number" label="NISN" placeholder="0098765432" />
          <BaseInput v-model="studentForm.rfid_uid" label="Nomor Kartu / RFID UID" placeholder="Tap kartu..." />
        </div>

        <!-- Class Assignment -->
        <div class="flex flex-col gap-1.5">
          <label class="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest px-1">
            Masukkan ke Kelas
          </label>
          <select v-model="studentForm.class_id" class="w-full bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none transition-all focus:border-blue-900 focus:ring-4 focus:ring-blue-900/10 text-slate-900 dark:text-zinc-100">
            <option value="">— Belum di Kelas —</option>
            <option v-for="c in filteredClasses" :key="c.id" :value="c.id">
              {{ c.class_name }} · {{ c.level }}
            </option>
          </select>
          <p v-if="filteredClasses.length === 0" class="text-[10px] text-amber-600 dark:text-amber-400 px-1">
            ⚠ Tidak ada kelas aktif. Buat kelas terlebih dahulu di menu Data Kelas.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5 w-full">
            <label class="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest px-1">Jenis Kelamin</label>
            <select v-model="studentForm.gender" class="w-full bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none transition-all focus:border-blue-900 focus:ring-4 focus:ring-blue-900/10 text-slate-900 dark:text-zinc-100">
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
          <BaseInput v-model="studentForm.religion" label="Agama" placeholder="Islam" />
        </div>
        <div class="grid grid-cols-3 gap-4">
          <BaseDateInput class="col-span-2" v-model="studentForm.birth_date" label="Tanggal Lahir" />
          <div class="flex flex-col gap-1.5 w-full">
            <label class="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest px-1">Status</label>
            <select v-model="studentForm.status" class="w-full bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none transition-all focus:border-blue-900 focus:ring-4 focus:ring-blue-900/10 text-slate-900 dark:text-zinc-100">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <BaseInput v-model="studentForm.height" label="Tinggi Badan (cm)" type="number" placeholder="110" />
          <BaseInput v-model="studentForm.weight" label="Berat Badan (kg)" type="number" placeholder="20" />
        </div>
        <BaseInput v-model="studentForm.address" label="Alamat" placeholder="Jl. Anggrek No. 12" />
        <div class="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-zinc-800">
          <BaseButton variant="outline" type="button" @click="showCreateModal = false">Batal</BaseButton>
          <BaseButton variant="primary" type="submit">Simpan Siswa</BaseButton>
        </div>
      </form>
    </BaseModal>

    <!-- Edit Student Modal -->
    <BaseModal :show="showEditModal" title="Edit Profil Siswa" @close="showEditModal = false">
      <form @submit.prevent="handleUpdateStudent" class="space-y-4">
        <BaseInput v-model="editForm.full_name" label="Nama Lengkap" placeholder="Budi Santoso" required />
        <div class="grid grid-cols-2 gap-4">
          <BaseInput v-model="editForm.parent_name" label="Nama Orang Tua" placeholder="Bapak Budi" />
          <BaseInput v-model="editForm.parent_phone_number" label="No. WA Orang Tua" placeholder="081234567890" :required="isSoloTeacher" />
        </div>
        <div class="grid grid-cols-3 gap-4">
          <BaseInput v-model="editForm.student_number" label="NIS" placeholder="10293" />
          <BaseInput v-model="editForm.national_student_number" label="NISN" placeholder="0098765432" />
          <BaseInput v-model="editForm.rfid_uid" label="Nomor Kartu / RFID UID" placeholder="Tap kartu..." />
        </div>

        <!-- Class Assignment -->
        <div class="flex flex-col gap-1.5">
          <label class="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest px-1">
            Kelas
            <span v-if="editForm.class_id" class="ml-2 font-normal normal-case text-blue-600">
              (saat ini: {{ classes.find(c => c.id === editForm.class_id)?.class_name || '—' }})
            </span>
          </label>
          <select v-model="editForm.class_id" class="w-full bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none transition-all focus:border-blue-900 focus:ring-4 focus:ring-blue-900/10 text-slate-900 dark:text-zinc-100">
            <option value="">— Belum di Kelas —</option>
            <option v-for="c in classes" :key="c.id" :value="c.id">
              {{ c.class_name }} · {{ c.level }}
            </option>
          </select>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5 w-full">
            <label class="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest px-1">Jenis Kelamin</label>
            <select v-model="editForm.gender" class="w-full bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none transition-all focus:border-blue-900 focus:ring-4 focus:ring-blue-900/10 text-slate-900 dark:text-zinc-100">
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
          <BaseInput v-model="editForm.religion" label="Agama" placeholder="Islam" />
        </div>
        <div class="grid grid-cols-3 gap-4">
          <BaseDateInput class="col-span-2" v-model="editForm.birth_date" label="Tanggal Lahir" />
          <div class="flex flex-col gap-1.5 w-full">
            <label class="text-[10px] font-bold text-slate-500 dark:text-zinc-400 uppercase tracking-widest px-1">Status</label>
            <select v-model="editForm.status" class="w-full bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm font-medium outline-none transition-all focus:border-blue-900 focus:ring-4 focus:ring-blue-900/10 text-slate-900 dark:text-zinc-100">
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-4">
          <BaseInput v-model="editForm.height" label="Tinggi Badan (cm)" type="number" placeholder="110" />
          <BaseInput v-model="editForm.weight" label="Berat Badan (kg)" type="number" placeholder="20" />
        </div>
        <BaseInput v-model="editForm.address" label="Alamat" placeholder="Jl. Anggrek No. 12" />
        <div class="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-zinc-800">
          <BaseButton variant="outline" type="button" @click="showEditModal = false">Batal</BaseButton>
          <BaseButton variant="primary" type="submit">Simpan Perubahan</BaseButton>
        </div>
      </form>
    </BaseModal>

    <!-- Import Excel Modal -->
    <BaseModal :show="showImportModal" title="Import Data Siswa via Excel" @close="showImportModal = false; importResult = null; importFile = null">
      <div class="space-y-5">
        <!-- Instructions -->
        <div class="flex items-start gap-3 p-4 bg-blue-50/60 dark:bg-blue-950/30 rounded-lg border border-blue-100 dark:border-blue-900/30">
          <FileSpreadsheet class="text-blue-600 shrink-0 mt-0.5" :size="18" />
          <div class="text-xs text-blue-900 dark:text-blue-300">
            <p class="font-bold mb-1">Panduan Import</p>
            <ol class="list-decimal ml-4 space-y-0.5 text-blue-900 dark:text-blue-400">
              <li>Unduh template Excel terlebih dahulu melalui tombol <strong>Unduh Template</strong>.</li>
              <li>Buka sheet <strong>DATA KELAS</strong> — salin <strong>ID Kelas</strong> yang ingin di-assign.</li>
              <li>Isi data siswa di sheet <strong>PENGISIAN DATA</strong> mulai baris ke-10.</li>
              <li>Kolom <strong>Nama Lengkap</strong> wajib diisi. Kolom <strong>ID Kelas</strong> opsional — kosongkan jika belum assign kelas.</li>
              <li>Upload file yang telah diisi kembali di sini.</li>
            </ol>
          </div>
        </div>

        <!-- File picker -->
        <div class="flex flex-col gap-1.5">
          <label class="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400">Pilih File Excel (.xlsx)</label>
          <label class="flex items-center gap-3 cursor-pointer border-2 border-dashed border-slate-200 dark:border-zinc-700 rounded-lg px-4 py-5 hover:border-blue-400 dark:hover:border-blue-900 transition-colors group">
            <Upload class="text-slate-400 group-hover:text-blue-600 transition-colors" :size="20" />
            <div class="flex-1 min-w-0">
              <p v-if="importFile" class="text-sm font-semibold text-slate-800 dark:text-zinc-200 truncate">{{ importFile.name }}</p>
              <p v-else class="text-sm text-slate-400 dark:text-zinc-500">Klik untuk memilih file atau seret ke sini</p>
            </div>
            <input type="file" accept=".xlsx,.xls" class="hidden" @change="onFileChange" />
          </label>
        </div>

        <!-- Import result -->
        <div v-if="importResult" class="space-y-2">
          <div class="flex gap-3">
            <div class="flex-1 flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-900/50 rounded-lg px-4 py-3">
              <CheckCircle class="text-emerald-500" :size="16" />
              <div>
                <p class="text-[10px] font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">Berhasil</p>
                <p class="text-xl font-black text-emerald-700 dark:text-emerald-300">{{ importResult.success }}</p>
              </div>
            </div>
            <div class="flex-1 flex items-center gap-2 bg-rose-50 dark:bg-rose-950/30 border border-rose-100 dark:border-rose-900/50 rounded-lg px-4 py-3">
              <AlertCircle class="text-rose-500" :size="16" />
              <div>
                <p class="text-[10px] font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400">Gagal</p>
                <p class="text-xl font-black text-rose-700 dark:text-rose-300">{{ importResult.failed }}</p>
              </div>
            </div>
          </div>
          <div v-if="importResult.errors.length > 0" class="bg-rose-50 dark:bg-rose-950/20 rounded-lg border border-rose-100 dark:border-rose-900/50 p-3 max-h-40 overflow-y-auto">
            <p class="text-[10px] font-bold uppercase tracking-widest text-rose-600 dark:text-rose-400 mb-2">Detail Error</p>
            <ul class="space-y-1">
              <li v-for="(err, i) in importResult.errors" :key="i" class="text-xs text-rose-700 dark:text-rose-300 flex gap-2">
                <X :size="11" class="shrink-0 mt-0.5" /> {{ err }}
              </li>
            </ul>
          </div>
        </div>

        <div class="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-zinc-800">
          <BaseButton variant="outline" @click="showImportModal = false; importResult = null; importFile = null">Tutup</BaseButton>
          <BaseButton variant="primary" @click="handleImport" :disabled="!importFile || importLoading">
            <Upload class="mr-1.5" :size="14" />
            {{ importLoading ? 'Sedang Import...' : 'Mulai Import' }}
          </BaseButton>
        </div>
      </div>
    </BaseModal>

    <!-- History Modal -->
    <BaseModal :show="showHistoryModal" title="Riwayat Siswa" @close="showHistoryModal = false">
      <div v-if="historyLoading" class="text-center py-8 text-slate-500">Memuat riwayat...</div>
      <div v-else-if="selectedStudentHistory" class="space-y-4">
        <div class="bg-slate-50 dark:bg-zinc-900 p-4 rounded-lg border border-slate-200 dark:border-zinc-800">
          <p class="font-bold text-slate-900 dark:text-white">{{ selectedStudentHistory.person.full_name }}</p>
          <p class="text-xs text-slate-500">NISN: {{ selectedStudentHistory.person.national_student_number || '-' }}</p>
        </div>
        
        <div v-for="school in selectedStudentHistory.history" :key="school.id" class="border-l-2 border-blue-600 pl-4 py-2 relative">
          <div class="absolute -left-[5px] top-4 w-2 h-2 rounded-full bg-blue-900"></div>
          <h3 class="font-bold text-sm text-slate-800 dark:text-zinc-200">{{ school.school_name }} <span class="text-xs text-slate-400 font-normal">({{ school.school_level }})</span></h3>
          <div class="mt-2 space-y-2">
            <div v-for="cls in school.class_histories" :key="cls.changed_at" class="text-xs bg-slate-50 dark:bg-zinc-900/50 p-2 rounded flex justify-between items-center border border-slate-100 dark:border-zinc-800">
              <div>
                <span class="font-bold text-blue-900 dark:text-blue-400">{{ cls.class_name }}</span>
                <span class="text-slate-400 ml-2">TA: {{ cls.academic_year_name || '-' }}</span>
              </div>
              <span class="text-[10px] text-slate-400">{{ new Date(cls.changed_at).toLocaleDateString('id-ID') }}</span>
            </div>
            <div v-if="school.class_histories.length === 0" class="text-xs text-slate-400 italic">Belum ada riwayat kelas</div>
          </div>
        </div>
      </div>
      <div v-else class="text-center py-8 text-slate-500">Gagal memuat riwayat</div>
      <div class="flex justify-end pt-4">
        <BaseButton variant="outline" @click="showHistoryModal = false">Tutup</BaseButton>
      </div>
    </BaseModal>

    <!-- Mass Promotion Modal -->
    <BaseModal :show="showMassPromotionModal" title="Kenaikan Kelas Massal" @close="showMassPromotionModal = false" custom-class="max-w-4xl w-full">
      <div class="space-y-4">
        <div class="bg-blue-50/60 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-100 dark:border-blue-900/30 flex flex-col gap-3">
          <div class="flex items-center gap-2">
            <TrendingUp class="text-blue-900 dark:text-blue-400" :size="20" />
            <h3 class="font-bold text-blue-950 dark:text-blue-100">Proses Kenaikan Kelas</h3>
          </div>
          <p class="text-xs text-blue-900 dark:text-blue-300">
            Pilih kelas asal untuk melihat daftar siswa, kemudian centang siswa yang ingin dipindahkan ke kelas tujuan.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400 pl-1">Pilih Kelas Asal</label>
            <select v-model="massPromotionSourceClassId" class="bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-xs font-semibold outline-none focus:border-blue-900 focus:ring-4 focus:ring-blue-900/10 text-slate-900 dark:text-zinc-100">
              <option value="">— Belum di Kelas —</option>
              <option v-for="c in formattedAllClasses" :key="c.id" :value="c.id">{{ c.display_name }}</option>
            </select>
          </div>
          
          <div class="flex flex-col gap-1.5">
            <label class="text-[10px] font-bold uppercase tracking-widest text-slate-500 dark:text-zinc-400 pl-1">Pilih Kelas Tujuan</label>
            <select v-model="massPromotionTargetClassId" class="bg-slate-50/50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 rounded-lg px-3.5 py-2 text-xs font-semibold outline-none focus:border-blue-900 focus:ring-4 focus:ring-blue-900/10 text-slate-900 dark:text-zinc-100">
              <option value="" disabled>— Pilih Kelas Tujuan —</option>
              <option v-for="c in formattedAllClasses" :key="c.id" :value="c.id">{{ c.display_name }}</option>
            </select>
          </div>
        </div>

        <!-- Student List for Promotion -->
        <div class="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-lg overflow-hidden flex flex-col h-[400px]">
          <div class="bg-slate-50 dark:bg-zinc-950 p-3 border-b border-slate-200 dark:border-zinc-800 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <input type="checkbox" :checked="selectedStudentIds.length > 0 && selectedStudentIds.length === modalAvailableStudents.length" @change="toggleAllStudents" class="w-4 h-4 text-blue-900 bg-gray-100 border-gray-300 rounded focus:ring-blue-900/20 dark:focus:ring-blue-900/20 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
              <span class="text-xs font-bold text-slate-700 dark:text-slate-300">Pilih Semua ({{ modalAvailableStudents.length }} Siswa)</span>
            </div>
            <span class="text-[10px] font-bold px-2 py-1 bg-blue-50 text-blue-900 rounded-full dark:bg-blue-950/40 dark:text-blue-400">
              {{ selectedStudentIds.length }} Terpilih
            </span>
          </div>
          
          <div class="flex-1 overflow-auto p-2 space-y-1">
            <label 
              v-for="student in modalAvailableStudents" 
              :key="student.id"
              class="flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors"
              :class="selectedStudentIds.includes(student.id) ? 'bg-blue-50/50 border-blue-200 dark:bg-blue-950/10 dark:border-blue-800' : 'bg-transparent border-transparent hover:bg-slate-50 dark:hover:bg-zinc-800'"
            >
              <input type="checkbox" :value="student.id" v-model="selectedStudentIds" class="w-4 h-4 text-blue-900 bg-gray-100 border-gray-300 rounded focus:ring-blue-900/20 dark:focus:ring-blue-900/20 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600">
              <div class="flex-1">
                <p class="text-sm font-bold text-slate-800 dark:text-zinc-200">{{ student.full_name }}</p>
                <p class="text-[10px] text-slate-500 dark:text-zinc-400">{{ student.student_number || '-' }} | {{ student.national_student_number || '-' }}</p>
              </div>
            </label>
            
            <div v-if="modalAvailableStudents.length === 0" class="text-center py-10">
              <p class="text-xs font-medium text-slate-400">Tidak ada siswa di kelas asal ini.</p>
            </div>
          </div>
        </div>
        
        <div class="flex justify-end gap-2 pt-4">
          <BaseButton type="button" variant="outline" @click="showMassPromotionModal = false" class="py-2.5 px-4 text-xs font-bold">
            Batal
          </BaseButton>
          <BaseButton type="button" variant="primary" @click="handleMassPromotion" :disabled="massPromotionLoading || selectedStudentIds.length === 0 || !massPromotionTargetClassId" class="py-2.5 px-4 text-xs font-bold">
            {{ massPromotionLoading ? 'Memproses...' : 'Proses Kenaikan Kelas' }}
          </BaseButton>
        </div>
      </div>
    </BaseModal>

    <!-- UF-6: QR Attendance Card & Token Regeneration Modal -->
    <BaseModal :show="showQrModal" title="Kartu Presensi Siswa (UF-6)" @close="showQrModal = false" custom-class="max-w-xl w-full">
      <div v-if="selectedStudentForQr" class="space-y-5">
        
        <!-- Printable Student Card Badge -->
        <div id="printable-student-card" class="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden border border-white/10">
          <!-- Background ornaments -->
          <div class="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10 blur-xl pointer-events-none"></div>
          <div class="absolute -left-8 -bottom-8 w-32 h-32 rounded-full bg-indigo-500/20 blur-xl pointer-events-none"></div>

          <div class="flex items-center justify-between pb-4 border-b border-white/15 relative z-10">
            <div class="flex items-center gap-3">
              <div class="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center font-black text-white text-lg shadow-inner">
                {{ selectedStudentForQr.full_name?.[0] || 'S' }}
              </div>
              <div>
                <h4 class="font-black text-base tracking-tight text-white leading-tight">
                  {{ selectedStudentForQr.full_name }}
                </h4>
                <p class="text-xs text-blue-200 mt-0.5 font-medium">
                  NIS: <span class="font-bold text-white">{{ selectedStudentForQr.student_number || '-' }}</span>
                  <span class="mx-1.5 opacity-60">|</span>
                  NISN: <span class="font-bold text-white">{{ selectedStudentForQr.national_student_number || '-' }}</span>
                </p>
              </div>
            </div>

            <div class="text-right">
              <span class="inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-white/20 text-white border border-white/25 backdrop-blur-sm">
                {{ selectedStudentForQr.class_name || 'Tanpa Kelas' }}
              </span>
            </div>
          </div>

          <!-- QR Code Center -->
          <div class="my-5 flex flex-col items-center justify-center bg-white rounded-2xl p-5 text-slate-900 shadow-lg relative z-10">
            <div v-if="qrLoading" class="py-10 flex flex-col items-center gap-3">
              <div class="w-8 h-8 border-4 border-blue-900 border-t-transparent rounded-full animate-spin"></div>
              <span class="text-xs font-bold text-slate-500">Memuat Token QR...</span>
            </div>
            <template v-else-if="qrTokenData">
              <QrcodeVue 
                :value="'ERQR1:' + qrTokenData.token" 
                :size="160" 
                level="H" 
                render-as="svg" 
                class="rounded-lg shadow-sm"
              />
              <p class="text-[10px] font-mono tracking-widest text-slate-400 mt-3 font-semibold">
                ERQR1:{{ qrTokenData.token.substring(0, 8) }}••••••••{{ qrTokenData.token.substring(qrTokenData.token.length - 4) }}
              </p>
              <div class="mt-2 flex items-center gap-2">
                <span class="text-[10px] font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  ✓ Token Aktif
                </span>
                <span class="text-[10px] text-slate-400">
                  Diterbitkan: {{ new Date(qrTokenData.created_at || qrTokenData.issued_at || Date.now()).toLocaleDateString('id-ID') }}
                </span>
              </div>
            </template>
            <div v-else class="py-8 text-center text-xs text-slate-400">
              Belum ada token QR yang aktif.
            </div>
          </div>

          <!-- Card Footer -->
          <div class="flex items-center justify-between text-[10px] text-blue-200 font-bold tracking-wider uppercase pt-1 relative z-10">
            <span>KARTU PRESENSI DIGITAL</span>
            <span>EDURAPORT SECURITY BADGE</span>
          </div>
        </div>

        <!-- Action Print Button -->
        <button 
          @click="printQrCard" 
          :disabled="qrLoading || !qrTokenData"
          class="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
        >
          <Printer :size="15" />
          <span>🖨️ Cetak Kartu Individual (Print / PDF)</span>
        </button>

        <!-- RFID Card Section -->
        <div class="p-4 rounded-2xl bg-blue-600/10 border border-blue-500/30 text-left">
          <div class="flex items-start gap-3">
            <span class="text-xl">🏷️</span>
            <div class="flex-1">
              <div class="flex items-center justify-between">
                <h5 class="text-xs font-black text-blue-600 uppercase tracking-wide">
                  Kartu Fisik RFID (125kHz / 13.56MHz)
                </h5>
                <span v-if="selectedStudentForQr.rfid_uid" class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  ✓ Terdaftar
                </span>
                <span v-else class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-500/20 text-slate-400 border border-slate-500/30">
                  Belum Dipasangkan
                </span>
              </div>
              <p class="text-[11px] text-slate-600 dark:text-zinc-400 mt-1 leading-relaxed">
                Nomor UID kartu fisik. Cukup arahkan kursor ke kotak di bawah lalu <strong>tap kartu ke reader USB</strong> untuk mengisi otomatis:
              </p>
              <div class="mt-2.5 flex items-center gap-2">
                <input
                  v-model="quickRfidUid"
                  placeholder="Tap kartu RFID ke reader..."
                  class="flex-1 bg-white dark:bg-zinc-900 border border-blue-300 dark:border-blue-700 rounded-xl px-3 py-2 text-xs font-bold font-mono text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-900/20"
                />
                <button
                  @click="handleSaveRfid"
                  :disabled="isSavingRfid"
                  class="px-4 py-2 bg-blue-900 hover:bg-blue-800 active:bg-blue-950 disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow-sm transition-all"
                >
                  {{ isSavingRfid ? 'Menyimpan...' : 'Simpan Kartu RFID' }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- UF-6 Section: Ganti Kartu Hilang / Rusak -->
        <div class="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-left">
          <div class="flex items-start gap-3">
            <AlertTriangle class="text-amber-500 shrink-0 mt-0.5" :size="18" />
            <div class="flex-1">
              <h5 class="text-xs font-black text-amber-500 uppercase tracking-wide">
                Alur UF-6: Kartu Hilang / Rusak (Regenerate Token)
              </h5>
              <p class="text-[11px] text-slate-600 dark:text-zinc-400 mt-1 leading-relaxed">
                Jika siswa kehilangan kartu atau kartu rusak, pilih alasan di bawah lalu klik tombol terbitkan kartu baru. 
                <strong class="text-rose-500">Kartu lama akan otomatis dicabut/mati</strong>, sehingga jika kartu lama dicoba di scanner gerbang, sistem akan otomatis menolak.
              </p>

              <!-- Reason Options -->
              <div class="mt-3 grid grid-cols-2 gap-2">
                <label 
                  v-for="r in reasonOptions" 
                  :key="r.value"
                  class="flex items-center gap-2 p-2 rounded-xl border text-xs font-bold cursor-pointer transition-all"
                  :class="regenerateReason === r.value 
                    ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-sm' 
                    : 'bg-white/60 dark:bg-zinc-800 border-slate-200 dark:border-zinc-700 text-slate-700 dark:text-zinc-300 hover:bg-white'"
                >
                  <input type="radio" v-model="regenerateReason" :value="r.value" class="hidden" />
                  <span>{{ r.emoji }}</span>
                  <span class="truncate">{{ r.label }}</span>
                </label>
              </div>

              <!-- Regenerate Action Button -->
              <div class="mt-3.5 flex justify-end">
                <button 
                  @click="handleRegenerateToken" 
                  :disabled="isRegenerating || qrLoading"
                  class="py-2.5 px-4 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 disabled:opacity-50 text-white font-black text-xs rounded-xl shadow-md transition-all flex items-center gap-2"
                >
                  <RefreshCw :size="14" :class="{ 'animate-spin': isRegenerating }" />
                  <span>{{ isRegenerating ? 'Mencabut & Menerbitkan Baru...' : '⚠️ Cabut Kartu Lama & Terbitkan Kartu Baru' }}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

      </div>
    </BaseModal>

  </div>
</template>
