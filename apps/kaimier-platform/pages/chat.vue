<script setup lang="ts">
import {
  ArrowUp,
  Check,
  CodeXml,
  Copy,
  FileText,
  Lightbulb,
  PanelLeft,
  Pencil,
  PenLine,
  Plus,
  Search,
  Square,
  SquarePen,
  Trash2,
  X,
  SlidersHorizontal,
  ChevronDown,
  MessageSquare,
  Settings2,
} from 'lucide-vue-next'
import { starters, useChatPreview } from '../composables/useChatPreview'

useSeoMeta({ title: 'Kaimier AI | 채팅' })
const { threads, active, warning, busy, select, remove, send, stop, save } = useChatPreview()
const icons = [CodeXml, PenLine, Lightbulb, FileText]
const colors = ['#3876f6', '#a562eb', '#e69b15', '#19a883']
const collapsed = ref(false)
const drawer = ref(false)
const query = ref('')
const draft = ref('')
const menu = ref('')
const copied = ref(-1)
const input = ref<HTMLTextAreaElement>()
const log = ref<HTMLElement>()
const visible = computed(() =>
  threads.value.filter((t) =>
    [t.title, ...t.turns.flatMap((turn) => [turn.question, turn.answer])].some((s) =>
      s.toLowerCase().includes(query.value.trim().toLowerCase()),
    ),
  ),
)
function toggleSide() {
  if (matchMedia('(max-width: 760px)').matches) drawer.value = !drawer.value
  else collapsed.value = !collapsed.value
}
function scroll() {
  if (log.value) log.value.scrollTop = log.value.scrollHeight
}
function openChat(id = '') {
  select(id)
  draft.value = query.value = menu.value = ''
  drawer.value = false
  copied.value = -1
  nextTick(scroll)
}
function submit() {
  if (!draft.value.trim() || busy.value) return
  send(draft.value.trim())
  draft.value = menu.value = ''
  nextTick(scroll)
}
function keydown(e: KeyboardEvent) {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) {
    e.preventDefault()
    submit()
  }
}
watch(draft, async () => {
  await nextTick()
  if (!input.value) return
  input.value.style.height = 'auto'
  input.value.style.height = input.value.scrollHeight + 'px'
})
watch(
  () => active.value?.turns.at(-1)?.answer,
  () => {
    const el = log.value
    if (el && el.scrollHeight - el.scrollTop - el.clientHeight < 90) nextTick(scroll)
  },
)
function fill(text: string) {
  draft.value = text
  menu.value = ''
  input.value?.focus()
}
async function copy(text: string, i: number) {
  try {
    await navigator.clipboard.writeText(text)
    copied.value = i
    setTimeout(() => (copied.value = -1), 1500)
  } catch {
    alert('복사할 수 없습니다.')
  }
}
function edit(id: string) {
  const t = threads.value.find((t) => t.id === id)!
  const title = window.prompt('대화 이름 변경', t.title)?.trim()
  if (title) {
    t.title = title
    save()
  }
}
function discard(id: string) {
  if (confirm('이 대화를 삭제할까요?')) remove(id)
}
function closeMenus() {
  menu.value = ''
  drawer.value = false
}
function clearHistory() {
  if (!threads.value.length || !confirm('모든 대화를 삭제할까요?')) return
  openChat()
  threads.value = []
  save()
}
</script>

<template>
  <main
    class="studio"
    :class="{ collapsed, drawer }"
    lang="ko"
    @click="menu = ''"
    @keydown.esc="closeMenus"
  >
    <button v-if="drawer" class="veil" aria-label="닫기" @click="drawer = false" />
    <aside>
      <div class="brandline">
        <strong>대화 기록</strong>
        <button title="사이드바 닫기" @click="toggleSide"><PanelLeft /></button>
      </div>
      <button class="new" @click="openChat()"><SquarePen />새 채팅</button>
      <label class="search"
        ><Search /><input v-model="query" placeholder="채팅 검색" aria-label="채팅 검색" /><button
          v-if="query"
          title="검색 지우기"
          @click="query = ''"
        >
          <X /></button
      ></label>
      <h2>{{ query ? '검색 결과' : '최근 대화' }}</h2>
      <section class="history">
        <div v-for="t in visible" :key="t.id" class="row" :class="{ chosen: t.id === active?.id }">
          <button class="pick" @click="openChat(t.id)">
            <MessageSquare /><span>{{ t.title }}</span>
          </button>
          <button class="act" title="이름 변경" @click="edit(t.id)"><Pencil /></button>
          <button class="act" title="삭제" @click="discard(t.id)"><Trash2 /></button>
        </div>
        <small v-if="!visible.length">{{
          query ? '검색 결과가 없습니다' : '최근 대화가 없습니다'
        }}</small>
      </section>
      <div class="profile">
        <span>G</span>
        <div>게스트<small>로컬 대화</small></div>
        <button title="설정" @click.stop="menu = menu === 'settings' ? '' : 'settings'">
          <Settings2 />
        </button>
        <div v-if="menu === 'settings'" class="pop">
          <button @click="clearHistory"><Trash2 />모든 대화 삭제</button>
        </div>
      </div>
    </aside>
    <section class="workspace">
      <div class="chat-tools">
        <button class="expand" title="사이드바 열기" @click="toggleSide"><PanelLeft /></button>
        <strong>Kaimier AI</strong><span class="preview">미리보기</span>
        <button v-if="active" title="새 채팅" @click="openChat()"><SquarePen /></button>
      </div>
      <section v-if="active" ref="log" class="log">
        <article v-for="(turn, i) in active.turns" :key="i">
          <p class="question">{{ turn.question }}</p>
          <div class="author"><img src="/kaimier-ai.svg" alt="" />Kaimier AI</div>
          <ChatMarkdown :text="turn.answer || (busy ? '…' : '응답이 중지되었습니다.')" />
          <button v-if="turn.answer" title="답변 복사" @click="copy(turn.answer, i)">
            <component :is="copied === i ? Check : Copy" :size="16" />
          </button>
        </article>
      </section>
      <div class="dock" :class="{ welcome: !active }">
        <template v-if="!active">
          <img class="mark" src="/kaimier-ai.svg" alt="" />
          <h1>무엇을 도와드릴까요?</h1>
        </template>
        <form @submit.prevent="submit">
          <textarea
            ref="input"
            v-model="draft"
            rows="1"
            placeholder="무엇이든 물어보세요"
            aria-label="메시지"
            @keydown="keydown"
          />
          <div class="bar">
            <button
              type="button"
              class="plus"
              title="예시 질문 추가"
              @click.stop="menu = menu === 'templates' ? '' : 'templates'"
            >
              <Plus />
            </button>
            <button type="button" class="tools" @click.stop="menu = menu === 'tools' ? '' : 'tools'">
              <SlidersHorizontal />도구<ChevronDown :size="14" />
            </button>
            <div v-if="menu === 'tools' || menu === 'templates'" class="pop">
              <button
                v-for="([label, text], i) in starters"
                :key="label"
                type="button"
                @click="fill(menu === 'tools' ? label + ': ' : text)"
              >
                <component :is="icons[i]" :color="colors[i]" />{{ menu === 'tools' ? label : text }}
              </button>
            </div>
            <button v-if="busy" type="button" class="send" title="중지" @click="stop">
              <Square fill="currentColor" :size="14" />
            </button>
            <button v-else class="send" title="전송" :disabled="!draft.trim()">
              <ArrowUp :size="22" />
            </button>
          </div>
        </form>
        <div v-if="!active" class="ideas">
          <button v-for="([label, text], i) in starters" :key="label" @click="fill(text)">
            <component :is="icons[i]" :color="colors[i]" />{{ label }}
          </button>
        </div>
      </div>
      <footer>{{ warning || 'Kaimier AI 미리보기에서는 예시 답변이 제공됩니다.' }}</footer>
    </section>
  </main>
</template>

<style scoped src="../assets/css/chat.css"></style>
