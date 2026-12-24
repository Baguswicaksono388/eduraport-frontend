<script setup lang="ts">
import { Download, X, Smartphone, Share2, MoreVertical, PlusSquare } from 'lucide-vue-next'
import { BaseButton } from '@eduraport/ui'
import { usePwaInstall } from '../../composables/usePwaInstall'

const {
  isInstalled,
  showPrompt,
  isIos,
  isMobile,
  showInstructions,
  initPwa,
  installApp,
  dismissPrompt
} = usePwaInstall()

onMounted(() => {
  initPwa()
})
</script>

<template>
  <ClientOnly>
    <!-- 1. POPUP BANNER (Floating Card Above Mobile BottomNav) -->
    <Transition
      enter-active-class="transition duration-300 ease-out transform"
      enter-from-class="translate-y-8 opacity-0 scale-95"
      enter-to-class="translate-y-0 opacity-100 scale-100"
      leave-active-class="transition duration-200 ease-in transform"
      leave-from-class="translate-y-0 opacity-100 scale-100"
      leave-to-class="translate-y-8 opacity-0 scale-95"
    >
      <div
        v-if="showPrompt && !isInstalled && !showInstructions"
        class="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom,0px))] left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 sm:w-88 z-50 bg-[#FDFCF9] dark:bg-[#131820] border border-[#DEDAD0] dark:border-[#252D3D] rounded-xl shadow-lg p-4 flex flex-col gap-3"
        role="dialog"
        aria-modal="true"
        aria-label="Pasang EduRaport"
      >
        <!-- Header: App Icon, Title, and Close Button -->
        <div class="flex items-start justify-between gap-2.5">
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-11 h-11 rounded-lg bg-[#0F2942] text-[#F7F6F1] flex items-center justify-center font-serif font-bold text-sm shrink-0 overflow-hidden border border-[#DEDAD0] dark:border-[#252D3D]">
              <img
                src="/pwa-192x192.png"
                alt="EduRaport"
                class="w-full h-full object-cover"
                @error="($event.target as HTMLElement).style.display = 'none'"
              />
              <span class="sr-only">EduRaport Logo</span>
            </div>
            <div class="min-w-0">
              <h4 class="font-serif text-sm font-bold text-[#0F2942] dark:text-slate-100 leading-tight">
                Pasang EduRaport
              </h4>
              <p class="text-xs text-[#475569] dark:text-slate-400 mt-0.5 leading-snug">
                Buka langsung dari layar utama HP.
              </p>
            </div>
          </div>

          <button
            type="button"
            @click="dismissPrompt"
            class="text-[#64748B] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-slate-200 min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-lg hover:bg-[#EFECE4] dark:hover:bg-[#1A202B] transition cursor-pointer shrink-0"
            aria-label="Tutup"
          >
            <X :size="18" />
          </button>
        </div>

        <!-- Action Buttons -->
        <div class="flex items-center gap-2 pt-0.5">
          <button
            type="button"
            @click="dismissPrompt"
            class="flex-1 py-2.5 px-3 text-xs font-semibold text-[#475569] dark:text-slate-300 bg-[#F7F6F1] dark:bg-[#1A202B] hover:bg-[#EFECE4] dark:hover:bg-[#252D3D] border border-[#DEDAD0] dark:border-[#2C3545] rounded-lg transition text-center cursor-pointer min-h-[44px]"
          >
            Nanti
          </button>
          <button
            type="button"
            @click="installApp"
            class="flex-1 py-2.5 px-4 text-xs font-bold text-white bg-[#0F2942] hover:bg-[#163A5C] dark:bg-[#1D4ED8] dark:hover:bg-[#2563EB] rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer min-h-[44px] active:scale-[0.99] select-none"
          >
            <Download :size="14" />
            <span>Pasang</span>
          </button>
        </div>
      </div>
    </Transition>

    <!-- 2. STEP-BY-STEP INSTRUCTION MODAL (For iOS Safari or Chrome Fallback) -->
    <div
      v-if="showInstructions"
      class="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div
        class="bg-[#FDFCF9] dark:bg-[#131820] rounded-xl border border-[#DEDAD0] dark:border-[#252D3D] shadow-xl w-full max-w-sm p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom,0px))] space-y-4 animate-in slide-in-from-bottom duration-200"
      >
        <div class="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-zinc-800">
          <div class="flex items-center gap-2">
            <div class="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950/60 text-blue-900 dark:text-blue-300 flex items-center justify-center">
              <Smartphone :size="18" />
            </div>
            <div>
              <h4 class="font-bold text-sm text-slate-900 dark:text-zinc-100 leading-tight">
                Cara Pasang di HP
              </h4>
              <p class="text-[11px] text-slate-400">
                {{ isIos ? 'Panduan Safari iOS (iPhone)' : 'Panduan Browser Chrome / Android' }}
              </p>
            </div>
          </div>
          <button
            type="button"
            @click="dismissPrompt"
            aria-label="Tutup panduan"
            class="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-[#64748B] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-slate-200 rounded-lg cursor-pointer"
          >
            <X :size="18" />
          </button>
        </div>

        <!-- iOS Instructions -->
        <div v-if="isIos" class="space-y-3 text-xs text-slate-700 dark:text-zinc-300">
          <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/50 border border-slate-100 dark:border-zinc-800">
            <span class="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-200 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
            <div>
              <p class="font-semibold text-slate-900 dark:text-zinc-100">Ketuk Tombol Bagikan (Share)</p>
              <p class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 flex items-center gap-1">
                Pilih ikon <Share2 :size="12" class="inline text-blue-600 dark:text-blue-400" /> di bilah navigasi bawah Safari.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/50 border border-slate-100 dark:border-zinc-800">
            <span class="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-200 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
            <div>
              <p class="font-semibold text-slate-900 dark:text-zinc-100">Tambah ke Layar Utama</p>
              <p class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 flex items-center gap-1">
                Gulir ke bawah dan ketuk <span class="font-bold text-slate-800 dark:text-zinc-200">"Add to Home Screen"</span> <PlusSquare :size="12" class="inline" />.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/50 border border-slate-100 dark:border-zinc-800">
            <span class="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-200 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</span>
            <div>
              <p class="font-semibold text-slate-900 dark:text-zinc-100">Ketuk "Tambah" (Add)</p>
              <p class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                Ketuk di pojok kanan atas. Ikon EduRaport akan langsung muncul di beranda HP Anda!
              </p>
            </div>
          </div>
        </div>

        <!-- Android / Other Instructions -->
        <div v-else class="space-y-3 text-xs text-slate-700 dark:text-zinc-300">
          <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/50 border border-slate-100 dark:border-zinc-800">
            <span class="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-200 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">1</span>
            <div>
              <p class="font-semibold text-slate-900 dark:text-zinc-100">Ketuk Menu Titik Tiga</p>
              <p class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5 flex items-center gap-1">
                Ketuk ikon <MoreVertical :size="12" class="inline text-slate-700 dark:text-zinc-300" /> di pojok kanan atas browser Chrome.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/50 border border-slate-100 dark:border-zinc-800">
            <span class="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-200 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">2</span>
            <div>
              <p class="font-semibold text-slate-900 dark:text-zinc-100">Pilih "Instal Aplikasi"</p>
              <p class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                Pilih opsi <span class="font-bold text-slate-800 dark:text-zinc-200">"Instal Aplikasi"</span> atau <span class="font-bold text-slate-800 dark:text-zinc-200">"Tambahkan ke Layar Utama"</span>.
              </p>
            </div>
          </div>

          <div class="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-zinc-800/50 border border-slate-100 dark:border-zinc-800">
            <span class="w-5 h-5 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-900 dark:text-blue-200 flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">3</span>
            <div>
              <p class="font-semibold text-slate-900 dark:text-zinc-100">Selesai!</p>
              <p class="text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                Aplikasi EduRaport terpasang dan dapat dibuka kapan saja layaknya aplikasi native.
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          @click="dismissPrompt"
          class="w-full min-h-[44px] py-2.5 px-4 text-xs font-bold text-white bg-[#0F2942] hover:bg-[#163A5C] dark:bg-[#1D4ED8] dark:hover:bg-[#2563EB] rounded-lg transition cursor-pointer text-center"
        >
          Mengerti
        </button>
      </div>
    </div>
  </ClientOnly>
</template>
