<script setup lang="ts">
const dark = ref(false)
const key = 'kaimier.theme'
onMounted(() => {
  try {
    const saved = localStorage.getItem(key)
    dark.value = saved ? saved === 'dark' : !!JSON.parse(localStorage.getItem('kaimier.chat.v1') || 'null')?.dark
  } catch { /* Storage can be unavailable in private browsing. */ }
})
function toggleTheme() {
  dark.value = !dark.value
  try {
    localStorage.setItem(key, dark.value ? 'dark' : 'light')
  } catch { /* Keep the current session theme. */ }
}
</script>

<template>
  <div lang="ko" class="platform" :class="{ dark }">
    <AppHeader :dark="dark" @toggle="toggleTheme" />
    <NuxtPage />
  </div>
</template>
