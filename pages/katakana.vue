<template>
  <div class="min-h-screen bg-slate-950 text-slate-100">
    <Navbar />
    <main class="px-4 py-10 sm:px-6 lg:px-10">
      <FlashcardsSection
        title="Flashcards Katakana"
        description="Nhấp vào mỗi thẻ để lật và xem romaji."
        label="Học bảng chữ cái Katakana bằng flashcard"
        apiPath="/api/katakana"
        dataKey="katakana"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '#imports'
import Navbar from '~/components/organisms/Navbar.vue'
import FlashcardsSection from '~/components/organisms/FlashcardsSection.vue'

useHead({
  title: 'Flashcards Katakana - Học bảng chữ cái tiếng Nhật',
  meta: [
    { name: 'description', content: 'Học bảng chữ cái Katakana với flashcard lật đơn giản và hiện đại.' },
  ],
})
</script>
