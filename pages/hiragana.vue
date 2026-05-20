<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <Navbar />
    <main class="px-4 py-10 sm:px-6 lg:px-10">
      <FlashcardsSection
        title="Flashcards Hiragana"
        description="Nhấp vào mỗi thẻ để lật và xem romaji."
        label="Học bảng chữ cái Hiragana bằng flashcard"
        apiPath="/api/hiragana"
        dataKey="hiragana"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '#imports'
import Navbar from '~/components/organisms/Navbar.vue'
import FlashcardsSection from '~/components/organisms/FlashcardsSection.vue'

useHead({
  title: 'Flashcards Hiragana - Học bảng chữ cái tiếng Nhật',
  meta: [
    { name: 'description', content: 'Học bảng chữ cái Hiragana với flashcard lật đơn giản và hiện đại.' },
  ],
})
</script>
