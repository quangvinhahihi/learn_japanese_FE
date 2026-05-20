<template>
  <button
    type="button"
    class="group perspective w-full max-w-[220px] mx-auto"
    @click="flipped = !flipped"
    :aria-pressed="flipped"
  >
    <div
      class="relative h-48 rounded-3xl border border-slate-200 bg-white shadow-xl transition-transform duration-500 will-change-transform"
      :style="{
        transformStyle: 'preserve-3d',
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }"
    >
      <div
        class="absolute inset-0 flex items-center justify-center rounded-3xl bg-gradient-to-br from-slate-900 via-slate-700 to-slate-800 p-4 text-center text-white shadow-inner"
        style="backface-visibility: hidden;"
      >
        <div>
          <p class="text-xs uppercase tracking-[0.35em] text-slate-300 mb-2">Hiragana</p>
          <p class="text-[3.5rem] leading-none sm:text-[4.5rem]">{{ kana }}</p>
        </div>
      </div>

      <div
        class="absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-white p-4 text-center text-slate-900 shadow-inner"
        style="backface-visibility: hidden; transform: rotateY(180deg);"
      >
        <p class="text-xs uppercase tracking-[0.35em] text-slate-500 mb-2">Romaji</p>
        <p class="text-2xl font-semibold mb-3">{{ romaji }}</p>
        <p class="text-sm text-slate-500">{{ pronunciation }}</p>
      </div>
    </div>
  </button>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// props nhận dữ liệu từ component cha
const props = defineProps({
  kana: { type: String, required: true },
  romaji: { type: String, required: true },
  pronunciation: { type: String, required: true },
})

// flipped: true nếu thẻ đang ở mặt sau, false nếu là mặt trước
const flipped = ref(false)
</script>
