<script setup lang="ts">
interface Props {
  gradient?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
  stripe?: boolean
  overflow?: 'hidden' | 'visible'
}

withDefaults(defineProps<Props>(), {
  gradient: false,
  padding: 'md',
  stripe: false,
  overflow: 'visible'
})
</script>

<template>
  <div
    class="rounded-lg border transition-colors duration-150 relative"
    :class="[
      overflow === 'hidden' ? 'overflow-hidden' : 'overflow-visible',
      gradient
        ? 'bg-[#0F2942] border-[#1E3A5F] text-white shadow-sm'
        : 'bg-[#FDFCF9] dark:bg-[#131820] border-[#DEDAD0] dark:border-[#252D3D] shadow-[0_1px_2px_rgba(15,23,42,0.04)] dark:shadow-none',
    ]"
  >
    <!-- Header Slot -->
    <div
      v-if="$slots.header"
      class="px-5 py-3.5 border-b border-[#EBE8DF] dark:border-[#1F2736] bg-[#F7F5EE]/70 dark:bg-[#181E29]/60"
    >
      <slot name="header" />
    </div>

    <!-- Content Slot -->
    <div :class="[
      {
        'p-0': padding === 'none',
        'p-4': padding === 'sm',
        'p-5 sm:p-6': padding === 'md',
        'p-6 sm:p-8': padding === 'lg',
      }
    ]">
      <slot />
    </div>
  </div>
</template>
