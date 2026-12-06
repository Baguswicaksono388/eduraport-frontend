<script setup lang="ts">
import type { Component } from 'vue'

export interface NavItem {
  id: string
  label: string
  to?: string
  icon: Component
  badge?: string | number
  active?: boolean
}

defineProps<{
  items: NavItem[]
  modelValue?: string
}>()

const emit = defineEmits<{
  (e: 'select', item: NavItem): void
  (e: 'update:modelValue', id: string): void
}>()

const handleClick = (item: NavItem) => {
  emit('select', item)
  emit('update:modelValue', item.id)
}
</script>

<template>
  <nav
    class="fixed bottom-0 inset-x-0 z-40 lg:hidden bg-[#FDFCF9] dark:bg-[#131820] border-t border-[#DEDAD0] dark:border-[#252D3D] shadow-[0_-2px_8px_rgba(15,23,42,0.04)] pb-[env(safe-area-inset-bottom,0px)]"
    aria-label="Mobile Bottom Navigation"
  >
    <div class="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
      <button
        v-for="item in items"
        :key="item.id"
        type="button"
        @click="handleClick(item)"
        class="relative flex flex-col items-center justify-center flex-1 h-full min-h-[44px] min-w-[44px] px-1 py-1 rounded-lg transition-colors duration-150 active:scale-95 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        :class="[
          (modelValue === item.id || item.active)
            ? 'text-[#0F2942] dark:text-blue-400 font-bold'
            : 'text-[#64748B] hover:text-[#0F172A] dark:text-slate-400 dark:hover:text-slate-200 font-medium'
        ]"
      >
        <!-- Icon & Badge Container -->
        <div
          class="relative flex items-center justify-center w-8 h-7 rounded-md transition-colors"
          :class="[
            (modelValue === item.id || item.active)
              ? 'bg-[#0F2942]/10 dark:bg-blue-950/60'
              : 'group-hover:bg-[#EFECE4] dark:group-hover:bg-slate-800/60'
          ]"
        >
          <component
            :is="item.icon"
            :size="18"
            class="transition-transform group-active:scale-90"
            :class="[
              (modelValue === item.id || item.active)
                ? 'stroke-[2.25]'
                : 'stroke-[1.75]'
            ]"
          />

          <!-- Notification / Counter Badge -->
          <span
            v-if="item.badge"
            class="absolute -top-1 -right-1 flex items-center justify-center min-w-[16px] h-4 px-1 text-[9px] font-bold text-white bg-[#B91C1C] rounded-full border-2 border-[#FDFCF9] dark:border-[#131820] leading-none"
          >
            {{ item.badge }}
          </span>
        </div>

        <!-- Label -->
        <span class="text-[10px] tracking-tight leading-tight mt-0.5 truncate max-w-[64px]">
          {{ item.label }}
        </span>
      </button>
    </div>
  </nav>
</template>
