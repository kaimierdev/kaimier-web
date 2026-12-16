<script lang="ts">
import MarkdownIt from 'markdown-it'
import hljs from 'highlight.js/lib/common'
import 'highlight.js/styles/github-dark.css'

const md = new MarkdownIt({ html: false, breaks: true })
md.disable('image')
md.renderer.rules.fence = (tokens, i) => {
  const { content, info } = tokens[i]
  const language = info.trim().split(/\s/)[0] || 'text'
  const html = hljs.getLanguage(language)
    ? hljs.highlight(content, { language, ignoreIllegals: true }).value
    : md.utils.escapeHtml(content)
  return (
    '<div class="snippet"><div>' +
    md.utils.escapeHtml(language) +
    '<button type="button">코드 복사</button></div><pre><code>' +
    html +
    '</code></pre></div>'
  )
}
</script>

<script setup lang="ts">
defineProps<{ text: string }>()
async function copyCode(event: MouseEvent) {
  const button = event.target
  if (!(button instanceof HTMLButtonElement)) return
  const code = button.closest('.snippet')?.querySelector('code')
  if (!code) return
  try {
    await navigator.clipboard.writeText(code.textContent || '')
    button.textContent = '복사됨'
  } catch {
    button.textContent = '복사 실패'
  }
  setTimeout(() => {
    button.textContent = '코드 복사'
  }, 1600)
}
</script>

<template>
  <div class="answer" @click="copyCode" v-html="md.render(text)" />
</template>

<style scoped>
.answer {
  line-height: 1.8;
  overflow-wrap: anywhere;
  overflow-x: auto;
}
.answer :deep(p),
.answer :deep(ol),
.answer :deep(ul) {
  margin-bottom: 0.8em;
}
.answer :deep(ol) {
  list-style: decimal;
  padding-left: 1.6em;
}
.answer :deep(ul) {
  list-style: disc;
  padding-left: 1.6em;
}
.answer :deep(:is(h1, h2, h3)) {
  font-size: 1.15em;
  font-weight: 650;
  margin-bottom: 0.5em;
}
.answer :deep(a) {
  color: var(--blue);
  text-decoration: underline;
}
.answer :deep(:not(pre) > code) {
  background: var(--hover);
  padding: 2px 5px;
  border-radius: 4px;
}
.answer :deep(.snippet) {
  background: #171c26;
  color: #f8fafc;
  border-radius: 10px;
  margin: 12px 0;
}
.answer :deep(.snippet > div) {
  display: flex;
  justify-content: space-between;
  padding: 9px 16px;
  font-size: 13px;
  background: #ffffff12;
}
.answer :deep(pre) {
  overflow-x: auto;
  padding: 16px;
  font-size: 14px;
}
</style>
