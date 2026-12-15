<template>
  <section class="mt-14">
    <h2 class="text-2xl font-semibold">핵심 기능</h2>
    <div class="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="(feature,i) in features"
        :key="feature.title"
        class="rounded-lg border border-[var(--edge)] bg-[var(--side)] p-5"
      >
        <component :is="icons[i]" :size="21" class="text-[var(--blue)] mb-3" />
        <h3 class="text-base font-semibold">{{ feature.title }}</h3>
        <p class="mt-2 text-sm leading-6 text-[var(--muted)]">{{ feature.desc }}</p>
      </article>
    </div>
  </section>
</template>

<script setup>
import { CodeXml, ListChecks, BookOpen, Activity, KeyRound, Workflow } from 'lucide-vue-next'
const icons = [CodeXml, ListChecks, BookOpen, Activity, KeyRound, Workflow]

defineProps({
  features: {
    type: Array,
    required: true,
  },
})
</script>
