<script setup lang="ts">
defineProps<{
  modelValue?: string | number
  type?: string
  placeholder?: string
  label?: string
  error?: string
  prefix?: string
  class?: string
}>()

defineEmits(['update:modelValue'])
defineOptions({ inheritAttrs: false })
</script>

<template>
  <div class="flex flex-col gap-1.5 w-full">
    <label v-if="label" class="text-[11px] font-bold text-[#475569] dark:text-slate-400 uppercase tracking-wider px-0.5">
      {{ label }}
    </label>
    <div class="relative group">
      <div v-if="prefix" class="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B] font-semibold text-sm">
        {{ prefix }}
      </div>
      <input
        v-bind="{ ...$attrs, class: undefined }"
        :value="modelValue"
        @input="$emit('update:modelValue', type === 'number' ? Number(($event.target as HTMLInputElement).value) : ($event.target as HTMLInputElement).value)"
        :type="type || 'text'"
        :placeholder="placeholder"
        class="w-full bg-[#FDFCF9] dark:bg-[#0D1117] border border-[#D6D2C7] dark:border-[#2C3545] rounded-md px-3.5 py-2 text-sm font-medium focus:ring-2 focus:ring-[#1D4ED8]/20 focus:border-[#0F2942] dark:focus:border-[#60A5FA] outline-none transition-colors duration-150 placeholder:text-[#94A3B8] dark:placeholder:text-slate-500 text-[#0F172A] dark:text-slate-100 min-h-[44px]"
        :class="[
          prefix ? 'pl-10' : '',
          error ? 'border-[#B91C1C] focus:border-[#B91C1C] focus:ring-[#B91C1C]/15' : '',
          $attrs.class
        ]"
      />
    </div>
    <p v-if="error" class="text-xs font-medium text-[#B91C1C] dark:text-rose-400 px-0.5">
      {{ error }}
    </p>
  </div>
</template>
