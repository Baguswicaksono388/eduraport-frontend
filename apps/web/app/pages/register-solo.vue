<script setup lang="ts">
import { ref } from 'vue'
import { ArrowRight, ArrowLeft } from 'lucide-vue-next'
import { BaseInput, BaseButton, BaseCard } from '@eduraport/ui'
import { useAuth } from '../composables/useAuth'
import { useToast } from '../composables/useToast'

definePageMeta({
  layout: false,
  auth: false
})

const { registerSolo, loading } = useAuth()
const toast = useToast()

const step = ref(1)

const form = ref({
  fullName: '',
  email: '',
  phone: '',
  password: '',
  schoolNameInput: '',
  province: '',
  city: '',
  jenjangTaught: ''
})

const nextStep = () => {
  if (step.value === 1 && (!form.value.fullName || !form.value.email || !form.value.phone || !form.value.password)) {
    toast.error('Harap isi semua data akun', 'Error')
    return
  }
  if (step.value < 2) step.value++
}

const prevStep = () => {
  if (step.value > 1) step.value--
}

const submit = async () => {
  if (!form.value.schoolNameInput || !form.value.province || !form.value.city || !form.value.jenjangTaught) {
    toast.error('Harap isi semua profil mengajar', 'Error')
    return
  }

  const payload = {
    ...form.value,
    jenjangTaught: form.value.jenjangTaught ? [form.value.jenjangTaught] : []
  }

  const res = await registerSolo(payload as any)
  if (res.success) {
    toast.success('Pendaftaran berhasil! Silakan login untuk melanjutkan.', 'Sukses')
    setTimeout(() => {
      navigateTo('/login')
    }, 2000)
  } else {
    toast.error(res.error || 'Pendaftaran gagal', 'Error')
  }
}
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-[#F7F6F1] dark:bg-[#0D1117] p-6 font-sans">
    <div class="w-full max-w-md">
      <!-- Header -->
      <div class="flex items-center gap-3.5 mb-7 pb-5 border-b-2 border-[#0F2942] dark:border-[#252D3D]">
        <div class="w-11 h-11 bg-[#0F2942] dark:bg-[#1D4ED8] text-[#F7F6F1] rounded-md flex items-center justify-center font-serif font-bold text-lg shrink-0">
          ER
        </div>
        <div>
          <h1 class="font-serif text-xl font-bold text-[#0F2942] dark:text-white leading-none">EduRaport Solo</h1>
          <p class="text-xs text-[#475569] dark:text-slate-400 mt-1">Daftar akun guru mandiri dengan uji coba 7 hari gratis.</p>
        </div>
      </div>

      <BaseCard padding="lg">
        <!-- Step Indicator -->
        <div class="flex items-center justify-between text-xs font-mono font-semibold text-[#475569] dark:text-slate-400 pb-4 mb-5 border-b border-[#EBE8DF] dark:border-[#1F2736]">
          <span :class="step === 1 ? 'text-[#0F2942] dark:text-blue-400 font-bold' : ''">1. Data Akun</span>
          <span class="h-px flex-1 mx-3 bg-[#DEDAD0] dark:bg-[#252D3D]"></span>
          <span :class="step === 2 ? 'text-[#0F2942] dark:text-blue-400 font-bold' : ''">2. Profil Mengajar</span>
        </div>

        <!-- Form Step 1: Account -->
        <div v-if="step === 1" class="space-y-4">
          <BaseInput v-model="form.fullName" label="Nama Lengkap" placeholder="Masukkan nama lengkap Anda" />
          <BaseInput v-model="form.email" label="Email" type="email" placeholder="contoh@email.com" />
          <BaseInput v-model="form.phone" label="No WhatsApp" placeholder="08123456789" />
          <BaseInput v-model="form.password" label="Password" type="password" placeholder="Minimal 8 karakter" />

          <div class="pt-3">
            <BaseButton class="w-full justify-center" variant="primary" @click="nextStep">
              Lanjut
              <ArrowRight class="ml-2" :size="16" />
            </BaseButton>
          </div>
        </div>

        <!-- Form Step 2: Profile -->
        <div v-else-if="step === 2" class="space-y-4">
          <BaseInput v-model="form.schoolNameInput" label="Mengajar di Sekolah / Bimbel" placeholder="Nama sekolah/bimbel Anda" />
          <BaseInput v-model="form.province" label="Provinsi" placeholder="Contoh: Jawa Timur" />
          <BaseInput v-model="form.city" label="Kota/Kabupaten" placeholder="Contoh: Surabaya" />
          <div class="flex flex-col gap-1.5">
            <label class="text-[11px] font-bold text-[#475569] dark:text-slate-400 uppercase tracking-wider px-0.5">Jenjang yang Diajar</label>
            <select v-model="form.jenjangTaught" class="w-full px-3.5 py-2.5 border border-[#D6D2C7] dark:border-[#2C3545] rounded-md bg-[#FDFCF9] dark:bg-[#0D1117] text-sm text-[#0F172A] dark:text-slate-100 min-h-[44px] outline-none focus:border-[#0F2942]">
              <option value="" disabled>Pilih Jenjang</option>
              <option value="SD">SD/MI</option>
              <option value="SMP">SMP/MTs</option>
              <option value="SMA">SMA/SMK/MA</option>
              <option value="Lainnya">Lainnya (Bimbel/Umum)</option>
            </select>
          </div>

          <div class="pt-3 flex gap-3">
            <BaseButton class="flex-1 justify-center" variant="outline" @click="prevStep">
              <ArrowLeft class="mr-2" :size="16" />
              Kembali
            </BaseButton>
            <BaseButton class="flex-1 justify-center" variant="primary" @click="submit" :loading="loading">
              Daftar
            </BaseButton>
          </div>
        </div>

        <div class="mt-6 text-center text-xs text-[#475569] dark:text-slate-400 border-t border-[#EBE8DF] dark:border-[#1F2736] pt-5">
          Sudah punya akun?
          <NuxtLink to="/login" class="text-[#0F2942] dark:text-blue-400 font-bold hover:underline ml-1">
            Masuk di sini
          </NuxtLink>
        </div>
      </BaseCard>
    </div>
  </div>
</template>
