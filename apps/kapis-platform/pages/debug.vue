<template>
  <div class="account-page text-sm text-[var(--muted)]">
    API 플레이그라운드로 이동 중…
  </div>
</template>

<script setup>
await navigateTo('/playground', { replace: true })
</script>
