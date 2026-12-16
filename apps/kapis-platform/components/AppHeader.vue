<script setup lang="ts">
import { Menu, Moon, Sun, X, MessagesSquare, SquareTerminal, House } from 'lucide-vue-next'
defineProps<{ dark: boolean }>()
defineEmits(['toggle'])
const open = ref(false)
const route = useRoute()
watch(() => route.fullPath, () => { open.value = false })
const links = [
  { path: '/', label: '홈', icon: House },
  { path: '/playground', label: 'API 플레이그라운드', icon: SquareTerminal },
  { path: '/chat', label: 'AI 채팅', icon: MessagesSquare },
]
</script>

<template>
  <header class="top" @keydown.esc="open=false">
    <NuxtLink class="logo" to="/" @click="open=false"><img src="/kaimier-ai.svg" alt="">Kaimier</NuxtLink>
    <button v-if="open" class="scrim" aria-label="닫기" @click="open=false" />
    <nav id="platform-nav" :class="{ open }" aria-label="메인 메뉴">
      <NuxtLink v-for="link in links" :key="link.path" :to="link.path" @click="open=false">
        <component :is="link.icon" :size="17" />{{ link.label }}
      </NuxtLink>
    </nav>
    <button class="theme" :title="dark?'라이트 모드':'다크 모드'" @click="$emit('toggle')">
      <component :is="dark?Sun:Moon" :size="19" />
    </button>
    <NuxtLink to="/login" @click="open=false">로그인</NuxtLink>
    <NuxtLink class="primary" to="/signup" @click="open=false">회원가입</NuxtLink>
    <button class="menu" title="메뉴" aria-controls="platform-nav" :aria-expanded="open" @click="open=!open">
      <component :is="open?X:Menu" :size="21" />
    </button>
  </header>
</template>

<style scoped>
.top,nav,a,button{display:flex;align-items:center}
.top{height:var(--top);position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--edge);padding:0 28px;gap:18px;font-size:14px;font-weight:500}
.logo{font-size:21px;font-weight:700;gap:8px;margin-right:20px}
.logo img{width:29px}
.theme{margin-left:auto}
button{width:35px;height:35px;justify-content:center;color:var(--muted);border-radius:8px}
nav{gap:5px}
nav a{padding:9px 13px;gap:7px;border-radius:8px;color:var(--muted)}
button:hover,nav a:hover{background:var(--hover)}
nav .router-link-exact-active{background:var(--accent)}
a:not(.primary):is(:hover,.router-link-exact-active){color:var(--blue)}
.logo.router-link-exact-active:not(:hover){color:var(--ink)}
.menu,.scrim{display:none}
@media(max-width:850px){
  .top{gap:10px;padding:0 12px;font-size:13px}
  .logo{font-size:18px;margin:0;gap:5px}
  .logo img{width:24px}
  .primary{padding:8px 10px}
  .menu,.scrim{display:flex}
  .scrim{position:fixed;inset:var(--top) 0 0;height:auto;width:100%;background:#0004;border-radius:0}
  nav{display:none;position:absolute;top:100%;left:0;right:0;padding:10px;background:var(--bg);border-block:1px solid var(--edge)}
  nav.open{display:grid}
}
@media(max-width:365px){.top{gap:5px;padding:0 6px}.logo{font-size:16px}}
</style>
