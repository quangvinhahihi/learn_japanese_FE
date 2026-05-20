<template>
  <section class="mx-auto max-w-6xl space-y-10">
    <header class="space-y-4 text-center">
      <p class="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-sm text-slate-300">
        {{ label }}
      </p>
      <div>
        <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">{{ title }}</h1>
        <p class="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          {{ description }}
        </p>
      </div>
      <div class="flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Button variant="primary" size="md" @click="shuffleCards">Trộn chữ</Button>
        <Button variant="secondary" size="md" @click="resetCards">Đặt lại theo thứ tự</Button>
      </div>
    </header>

    <section class="grid gap-4 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7">
      <FlashCardItem
        v-for="card in cards"
        :key="card.id"
        :kana="card.kana"
        :romaji="card.romaji"
        :pronunciation="card.pronunciation"
      />
    </section>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import FlashCardItem from '~/components/molecules/FlashCardItem.vue'
import Button from '~/components/atoms/Button.vue'

const props = defineProps<{
  title: string
  description: string
  label: string
  apiPath: string
  dataKey: string
}>()

type FlashcardCard = {
  id: number
  kana: string
  romaji: string
  pronunciation: string
}

const cards = ref<FlashcardCard[]>([])
const originalCards = ref<FlashcardCard[]>([])

const { data } = await useFetch<Record<string, FlashcardCard[]>>(props.apiPath)
const cardList = data.value?.[props.dataKey]
if (cardList) {
  cards.value = [...cardList]
  originalCards.value = [...cardList]
}

const shuffleCards = () => {
  cards.value = [...cards.value].sort(() => Math.random() - 0.5)
}

const resetCards = () => {
  cards.value = [...originalCards.value]
}
</script>
