<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success'
  size?: 'sm' | 'md' | 'lg' | 'icon'
  type?: 'button' | 'submit' | 'reset'
  loading?: boolean
  disabled?: boolean
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  loading: false,
  disabled: false
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    class="inline-flex items-center justify-center rounded-md font-semibold tracking-tight transition-colors duration-150 ease-out active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]/40"
    :class="[
      {
        'bg-[#0F2942] text-white hover:bg-[#163A5C] shadow-[0_1px_2px_rgba(15,41,66,0.16)] dark:bg-[#1D4ED8] dark:hover:bg-[#1E40AF]': variant === 'primary',
        'bg-[#EFECE4] text-[#0F172A] hover:bg-[#E5E0D5] dark:bg-[#1A202B] dark:text-slate-100 dark:hover:bg-[#252D3D]': variant === 'secondary',
        'border border-[#D6D2C7] dark:border-[#2C3545] bg-[#FDFCF9] dark:bg-[#131820] text-[#0F172A] dark:text-slate-200 hover:bg-[#F2EFE7] dark:hover:bg-[#1A202B]': variant === 'outline',
        'bg-transparent hover:bg-[#EFECE4]/80 dark:hover:bg-[#1A202B] text-[#334155] dark:text-slate-300': variant === 'ghost',
        'bg-[#B91C1C] text-white hover:bg-[#991B1B] shadow-[0_1px_2px_rgba(185,28,28,0.18)] dark:bg-rose-700 dark:hover:bg-rose-800': variant === 'danger',
        'bg-[#047857] text-white hover:bg-[#065F46] shadow-[0_1px_2px_rgba(4,120,87,0.18)] dark:bg-emerald-700 dark:hover:bg-emerald-800': variant === 'success',
      },
      {
        'px-3 py-1.5 text-xs min-h-[34px]': size === 'sm',
        'px-4 py-2 text-sm min-h-[44px]': size === 'md',
        'px-6 py-2.5 text-base min-h-[48px]': size === 'lg',
        'p-2.5 min-h-[44px] min-w-[44px]': size === 'icon',
      }
    ]"
  >
    <slot v-if="!loading" />
    <span v-else class="flex items-center gap-2">
      <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" />
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
      </svg>
      Loading...
    </span>
  </button>
</template>
