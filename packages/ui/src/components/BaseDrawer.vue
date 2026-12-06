<script setup lang="ts">
import { X } from 'lucide-vue-next'

defineProps<{
  show: boolean
  title: string
}>()

defineEmits(['close'])
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="show" class="fixed inset-0 bg-[#0F172A]/45 z-[100] transition-opacity" @click="$emit('close')"></div>
    </Transition>

    <Transition
      enter-active-class="transition duration-200 ease-out transform"
      enter-from-class="translate-x-full"
      enter-to-class="translate-x-0"
      leave-active-class="transition duration-150 ease-in transform"
      leave-from-class="translate-x-0"
      leave-to-class="translate-x-full"
    >
      <div
        v-if="show"
        class="fixed inset-y-0 right-0 w-full max-w-md bg-[#FDFCF9] dark:bg-[#131820] shadow-2xl flex flex-col z-[101] border-l border-[#DEDAD0] dark:border-[#252D3D]"
        @click.stop
      >
        <!-- Header -->
        <div class="px-6 py-4 border-b border-[#EBE8DF] dark:border-[#1F2736] bg-[#F7F5EE]/70 dark:bg-[#181E29]/60 flex items-center justify-between shrink-0">
          <h3 class="font-bold text-base tracking-tight text-[#0F2942] dark:text-slate-100">{{ title }}</h3>
          <button
            @click="$emit('close')"
            class="p-2 -mr-2 text-[#64748B] hover:text-[#0F172A] dark:hover:text-slate-100 hover:bg-[#EFECE4] dark:hover:bg-[#1F2736] rounded-md transition-colors"
          >
            <X class="w-4 h-4" />
          </button>
        </div>

        <!-- Body -->
        <div class="flex-1 overflow-y-auto min-h-0">
          <slot />
        </div>

        <!-- Footer -->
        <div v-if="$slots.footer" class="px-6 py-4 border-t border-[#EBE8DF] dark:border-[#1F2736] bg-[#F7F5EE]/70 dark:bg-[#181E29]/50 shrink-0">
          <slot name="footer" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
