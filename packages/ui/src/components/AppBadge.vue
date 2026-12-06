<script setup lang="ts">
interface Props {
  variant?: 'neutral' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
  size?: 'xs' | 'sm' | 'md'
  dot?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'neutral',
  size: 'sm',
  dot: false
})
</script>

<template>
  <span
    class="inline-flex items-center font-semibold transition-colors"
    :class="[
      {
        'bg-[#EFECE4] text-[#334155] border border-[#D6D2C7] dark:bg-[#1A202B] dark:text-slate-300 dark:border-[#2C3545]': variant === 'neutral',
        'bg-[#EFF6FF] text-[#0F2942] border border-[#BFDBFE] dark:bg-blue-950/50 dark:text-blue-200 dark:border-blue-800/60': variant === 'primary',
        'bg-[#ECFDF5] text-[#065F46] border border-[#A7F3D0] dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-800/60': variant === 'success',
        'bg-[#FFFBEB] text-[#92400E] border border-[#FDE68A] dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-800/60': variant === 'warning',
        'bg-[#FEF2F2] text-[#991B1B] border border-[#FECACA] dark:bg-rose-950/50 dark:text-rose-200 dark:border-rose-800/60': variant === 'danger',
        'bg-[#F0F9FF] text-[#075985] border border-[#BAE6FD] dark:bg-sky-950/50 dark:text-sky-200 dark:border-sky-800/60': variant === 'info',
      },
      {
        'text-[10px] px-1.5 py-0.5 rounded gap-1': size === 'xs',
        'text-xs px-2 py-0.5 rounded gap-1.5': size === 'sm',
        'text-xs px-2.5 py-1 rounded gap-1.5': size === 'md',
      }
    ]"
  >
    <span
      v-if="dot"
      class="w-1.5 h-1.5 rounded-full shrink-0"
      :class="{
        'bg-[#64748B] dark:bg-slate-400': variant === 'neutral',
        'bg-[#1D4ED8] dark:bg-blue-400': variant === 'primary',
        'bg-[#047857] dark:bg-emerald-400': variant === 'success',
        'bg-[#B45309] dark:bg-amber-400': variant === 'warning',
        'bg-[#B91C1C] dark:bg-rose-400': variant === 'danger',
        'bg-[#0369A1] dark:bg-sky-400': variant === 'info',
      }"
    />
    <slot />
  </span>
</template>
