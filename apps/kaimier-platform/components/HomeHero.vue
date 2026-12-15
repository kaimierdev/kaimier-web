<script setup>
import { SquareTerminal, MessagesSquare } from 'lucide-vue-next'
</script>

<template>
  <section class="flex flex-col items-center text-center py-6 md:py-12">
    <img src="/kaimier-ai.svg" alt="" class="w-14 mb-6">
    <h1 class="text-3xl md:text-5xl font-bold">Kaimier</h1>
    <p class="mt-4 text-lg md:text-xl font-medium">AI 기반 API 개발 플랫폼</p>
    <p class="mt-3 text-[var(--muted)]">API 요청을 테스트하고, AI 채팅에서 코드와 문서 예제를 살펴보세요.</p>
    <div class="mt-7 flex flex-wrap justify-center gap-3 text-sm">
      <NuxtLink class="primary" to="/playground"><SquareTerminal :size="18" />API 플레이그라운드</NuxtLink>
      <NuxtLink class="inline-flex items-center gap-2 rounded-lg px-4 py-2 border border-[var(--edge)] hover:bg-[var(--hover)]" to="/chat">
        <MessagesSquare :size="18" />AI 채팅
      </NuxtLink>
    </div>
  </section>
</template>
