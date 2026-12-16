<template>
  <footer class="mt-16 border-t border-[var(--edge)] pt-6 text-sm text-[var(--muted)]">
    <p>© {{ year }} Kaimier · AI API 자동화 플랫폼</p>
    <a class="mt-1 inline-block text-[var(--blue)] hover:underline" href="mailto:hi@kaimier.com">
      hi@kaimier.com
    </a>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>
