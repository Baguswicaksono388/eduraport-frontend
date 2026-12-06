<script setup lang="ts">
import { Lock, Mail, User, Phone, ArrowRight } from 'lucide-vue-next'
import { BaseCard, BaseButton } from '@eduraport/ui'
import { useAuth } from '../composables/useAuth'

definePageMeta({
  layout: false
})

const { register } = useAuth()
const form = reactive({
  full_name: '',
  email: '',
  password: '',
  phone: '',
  role: 'user'
})
const loading = ref(false)
const error = ref('')
const success = ref(false)

const handleRegister = async () => {
  error.value = ''
  success.value = false
  loading.value = true

  const result = await register(form)

  if (result.success) {
    success.value = true
    setTimeout(() => {
      navigateTo('/login')
    }, 2000)
  } else {
    error.value = result.error || 'Terjadi kesalahan saat pendaftaran'
  }
  loading.value = false
}
</script>

<template>
  <div class="min-h-screen bg-[#F7F6F1] dark:bg-[#0D1117] flex items-center justify-center p-6 font-sans">
    <div class="w-full max-w-md">
      <!-- Institutional Seal Header -->
      <div class="flex items-center gap-3.5 mb-7 pb-5 border-b-2 border-[#0F2942] dark:border-[#252D3D]">
        <div class="w-11 h-11 bg-[#0F2942] dark:bg-[#1D4ED8] text-[#F7F6F1] rounded-md flex items-center justify-center font-serif font-bold text-lg shrink-0">
          ER
        </div>
        <div>
          <h1 class="font-serif text-xl font-bold tracking-tight text-[#0F2942] dark:text-white leading-none">EduRaport</h1>
          <p class="text-xs text-[#475569] dark:text-slate-400 font-medium mt-1">Registrasi Portal Yayasan</p>
        </div>
      </div>

      <BaseCard padding="lg">
        <div class="mb-6">
          <h2 class="font-serif text-xl font-bold text-[#0F2942] dark:text-slate-100">Daftar Akun Baru</h2>
          <p class="text-xs text-[#475569] dark:text-slate-400 mt-1">Buat akun pengelola yayasan Anda untuk memulai.</p>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <div v-if="error" class="bg-[#FEF2F2] dark:bg-rose-950/30 border border-[#FECACA] dark:border-rose-900/50 p-3.5 rounded-md text-xs font-semibold text-[#991B1B] dark:text-rose-300">
            {{ error }}
          </div>
          <div v-if="success" class="bg-[#ECFDF5] dark:bg-emerald-950/30 border border-[#A7F3D0] dark:border-emerald-900/50 p-3.5 rounded-md text-xs font-semibold text-[#065F46] dark:text-emerald-300">
            Registrasi berhasil! Mengarahkan ke halaman login...
          </div>

          <div class="space-y-1.5">
            <label class="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-slate-400">Nama Lengkap</label>
            <div class="relative group">
              <User class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] group-focus-within:text-[#0F2942] dark:group-focus-within:text-blue-400 transition-colors" :size="16" />
              <input
                v-model="form.full_name"
                type="text"
                placeholder="Nama Lengkap Anda"
                required
                class="w-full bg-[#FDFCF9] dark:bg-[#0D1117] border border-[#D6D2C7] dark:border-[#2C3545] focus:border-[#0F2942] dark:focus:border-blue-500 rounded-md py-2.5 pl-10 pr-4 text-sm font-medium transition-colors outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 text-[#0F172A] dark:text-slate-100 min-h-[44px]"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-slate-400">Alamat Email</label>
            <div class="relative group">
              <Mail class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] group-focus-within:text-[#0F2942] dark:group-focus-within:text-blue-400 transition-colors" :size="16" />
              <input
                v-model="form.email"
                type="email"
                placeholder="name@sekolah.sch.id"
                required
                class="w-full bg-[#FDFCF9] dark:bg-[#0D1117] border border-[#D6D2C7] dark:border-[#2C3545] focus:border-[#0F2942] dark:focus:border-blue-500 rounded-md py-2.5 pl-10 pr-4 text-sm font-medium transition-colors outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 text-[#0F172A] dark:text-slate-100 min-h-[44px]"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-slate-400">Nomor Telepon</label>
            <div class="relative group">
              <Phone class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] group-focus-within:text-[#0F2942] dark:group-focus-within:text-blue-400 transition-colors" :size="16" />
              <input
                v-model="form.phone"
                type="text"
                placeholder="081234567890"
                class="w-full bg-[#FDFCF9] dark:bg-[#0D1117] border border-[#D6D2C7] dark:border-[#2C3545] focus:border-[#0F2942] dark:focus:border-blue-500 rounded-md py-2.5 pl-10 pr-4 text-sm font-medium transition-colors outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 text-[#0F172A] dark:text-slate-100 min-h-[44px]"
              />
            </div>
          </div>

          <div class="space-y-1.5">
            <label class="text-[11px] font-bold uppercase tracking-wider text-[#475569] dark:text-slate-400">Kata Sandi</label>
            <div class="relative group">
              <Lock class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] group-focus-within:text-[#0F2942] dark:group-focus-within:text-blue-400 transition-colors" :size="16" />
              <input
                v-model="form.password"
                type="password"
                placeholder="••••••••"
                required
                class="w-full bg-[#FDFCF9] dark:bg-[#0D1117] border border-[#D6D2C7] dark:border-[#2C3545] focus:border-[#0F2942] dark:focus:border-blue-500 rounded-md py-2.5 pl-10 pr-4 text-sm font-medium transition-colors outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 text-[#0F172A] dark:text-slate-100 min-h-[44px]"
              />
            </div>
          </div>

          <BaseButton
            variant="primary"
            type="submit"
            :loading="loading"
            class="w-full py-2.5 text-sm font-bold mt-4"
          >
            Daftar Sekarang <ArrowRight v-if="!loading" class="ml-2" :size="16" />
          </BaseButton>
        </form>

        <div class="mt-6 text-center border-t border-[#EBE8DF] dark:border-[#1F2736] pt-5">
          <p class="text-xs text-[#475569] dark:text-slate-400 font-medium">
            Sudah memiliki akun?
            <NuxtLink to="/login" class="text-[#0F2942] dark:text-blue-400 font-bold hover:underline ml-1">Masuk di sini</NuxtLink>
          </p>
        </div>
      </BaseCard>
    </div>
  </div>
</template>
