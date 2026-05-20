<template>
  <button
    type="button"
    :class="buttonClasses"
    v-bind="$attrs"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
// Đây là atom Button, dùng cho nút chung ở nhiều nơi
// variant: màu nút, size: kích thước nút
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'secondary'
    size?: 'sm' | 'md'
  }>(),
  {
    variant: 'primary',
    size: 'md',
  }
)

const baseClasses = 'rounded-full font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-400 disabled:opacity-50'
const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
} as const
const variantClasses = {
  primary: 'bg-slate-700 text-white hover:bg-slate-600',
  secondary: 'border border-slate-700 bg-slate-900/80 text-slate-100 hover:border-slate-500 hover:text-white',
} as const

const buttonClasses = `${baseClasses} ${sizeClasses[props.size]} ${variantClasses[props.variant]}`
</script>
