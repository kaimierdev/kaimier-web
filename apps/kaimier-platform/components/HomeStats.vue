<template>
  <section class="mt-5 grid grid-cols-3 border-y border-[var(--edge)] py-6 text-center">
    <article
      v-for="item in stats"
      :key="item.label"
      class="px-2"
    >
      <p class="text-2xl md:text-3xl font-semibold text-[var(--blue)]">{{ item.value }}</p>
      <p class="mt-1 text-xs md:text-sm text-[var(--muted)]">{{ item.label }}</p>
    </article>
  </section>
</template>

<script setup>
defineProps({
  stats: {
    type: Array,
    required: true,
  },
})
</script>
