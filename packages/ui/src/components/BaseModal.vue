<script setup lang="ts">
import { X } from 'lucide-vue-next'
import { computed } from 'vue'

const props = withDefaults(defineProps<{
  show?: boolean
  modelValue?: boolean
  title?: string
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | '5xl' | 'full'
  hideClose?: boolean
}>(), {
  show: undefined,
  modelValue: undefined,
  size: 'lg',
  hideClose: false,
  title: ''
})

const isOpen = computed(() => {
  if (props.show !== undefined) return props.show
  if (props.modelValue !== undefined) return props.modelValue
  return false
})

const sizeClass = computed(() => {
  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-lg',
    xl: 'max-w-xl',
    '2xl': 'max-w-2xl',
    '3xl': 'max-w-3xl',
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    full: 'max-w-[95vw] h-[95vh] flex flex-col',
  }
  return sizes[props.size] || sizes.lg
})

const emit = defineEmits(['close', 'update:modelValue'])

const handleClose = () => {
  emit('close')
  emit('update:modelValue', false)
}
</script>

<template>
  <Teleport to="body">
    <Transition
      enter-active-class="duration-200 ease-out"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="duration-150 ease-in"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div v-if="isOpen" class="fixed inset-0 bg-[#0F172A]/45 z-[100] flex items-center justify-center p-4" @click.self="handleClose">
        <div
          class="bg-[#FDFCF9] dark:bg-[#131820] w-full rounded-lg border border-[#DEDAD0] dark:border-[#252D3D] shadow-xl overflow-visible"
          :class="sizeClass"
          @click.stop
        >
          <!-- Header -->
          <div v-if="title || !hideClose" class="px-6 py-4 border-b border-[#EBE8DF] dark:border-[#1F2736] flex items-center justify-between rounded-t-lg bg-[#F7F5EE]/60 dark:bg-[#181E29]/60">
            <h3 class="font-bold text-base tracking-tight text-[#0F2942] dark:text-slate-100">{{ title }}</h3>
            <button
              v-if="!hideClose"
              @click="handleClose"
              class="p-2 hover:bg-[#EFECE4] dark:hover:bg-[#1F2736] rounded-md transition-colors text-[#64748B] hover:text-[#0F172A] dark:hover:text-slate-100"
            >
              <X :size="18" />
            </button>
          </div>

          <!-- Content -->
          <div class="p-6">
            <slot />
          </div>

          <!-- Footer -->
          <div v-if="$slots.footer" class="px-6 py-4 bg-[#F7F5EE]/70 dark:bg-[#181E29]/50 border-t border-[#EBE8DF] dark:border-[#1F2736] flex items-center justify-end rounded-b-lg">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
