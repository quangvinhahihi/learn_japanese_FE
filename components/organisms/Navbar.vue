<template>
  <nav class="border-b border-slate-800 bg-slate-950/90 backdrop-blur-sm">
    <div class="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
      <NuxtLink to="/" class="text-lg font-semibold text-white">Học Nhật</NuxtLink>
      <div class="flex flex-wrap items-center gap-3 text-sm text-slate-200">
        <NuxtLink to="/" class="rounded-full px-3 py-2 transition hover:bg-slate-800">Hiragana</NuxtLink>
        <NuxtLink to="/katakana" class="rounded-full px-3 py-2 transition hover:bg-slate-800">Katakana</NuxtLink>
        <NuxtLink to="/kanji" class="rounded-full px-3 py-2 transition hover:bg-slate-800">Kanji</NuxtLink>
        <NuxtLink to="/quiz" class="rounded-full px-3 py-2 transition hover:bg-slate-800">Quiz</NuxtLink>
      </div>
    </div>
  </nav>
</template>
