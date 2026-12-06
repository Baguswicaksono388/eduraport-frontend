<script setup lang="ts">
import { ShieldAlert, Home, ArrowLeft } from 'lucide-vue-next'
import { BaseCard, BaseButton } from '@eduraport/ui'
import { useAuth } from '../composables/useAuth'

definePageMeta({
  layout: false
})

const { user, logout } = useAuth()
const goBack = () => {
  navigateTo('/')
}
</script>

<template>
  <div class="min-h-screen bg-[#F7F6F1] dark:bg-[#0D1117] flex items-center justify-center p-6 font-sans">
    <div class="w-full max-w-md">
      <BaseCard padding="lg" class="border-[#FECACA] dark:border-rose-900/50">
        <div class="flex flex-col items-center text-center py-2">
          <!-- Icon -->
          <div class="w-14 h-14 bg-[#FEF2F2] dark:bg-rose-950/40 rounded-lg flex items-center justify-center mb-5 border border-[#FECACA] dark:border-rose-900/40">
            <ShieldAlert class="text-[#B91C1C] dark:text-rose-400" :size="28" />
          </div>

          <!-- Header -->
          <h1 class="font-serif text-2xl font-bold tracking-tight text-[#0F2942] dark:text-slate-100 mb-2">Akses Ditolak (403)</h1>
          <p class="text-sm text-[#475569] dark:text-slate-400 leading-relaxed mb-6">
            Akun Anda tidak memiliki hak akses yang diperlukan untuk membuka halaman ini.
          </p>

          <!-- User Role Context -->
          <div v-if="user" class="w-full bg-[#EFECE4]/60 dark:bg-[#1A202B] border border-[#DEDAD0] dark:border-[#252D3D] rounded-md p-4 mb-6 text-left">
            <div class="text-[10px] font-bold uppercase tracking-wider text-[#64748B] dark:text-slate-400 mb-2">Sesi Pengguna Saat Ini</div>
            <div class="flex justify-between items-center gap-2">
              <div class="min-w-0">
                <div class="text-sm font-bold text-[#0F172A] dark:text-slate-100 truncate">{{ user.name || user.email }}</div>
                <div class="text-xs text-[#475569] dark:text-slate-400 truncate">{{ user.email }}</div>
              </div>
              <span class="font-mono text-[11px] font-bold px-2.5 py-1 rounded bg-[#EFF6FF] dark:bg-blue-950/50 text-[#0F2942] dark:text-blue-300 border border-[#BFDBFE] dark:border-blue-800/60 uppercase shrink-0">
                {{ user.role }}
              </span>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex flex-col sm:flex-row gap-3 w-full">
            <BaseButton variant="outline" @click="goBack" class="flex-1 justify-center">
              <ArrowLeft :size="16" class="mr-2" />
              Beranda
            </BaseButton>
            <BaseButton variant="danger" @click="logout" class="flex-1 justify-center">
              <Home :size="16" class="mr-2" />
              Keluar Akun
            </BaseButton>
          </div>
        </div>
      </BaseCard>
    </div>
  </div>
</template>
