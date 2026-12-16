type Thread = { id: string; title: string; turns: { question: string; answer: string }[] }
const key = 'kaimier.chat.v1'

export const starters = [
  [
    '코드 작성',
    'JavaScript로 배열의 중복 값을 제거하는 함수를 작성해 줘.',
    '중복을 없애려면 **Set**을 사용하면 돼요.\n\n```javascript\nfunction unique(items) {\n  return [...new Set(items)];\n}\n\nunique([1, 2, 2, 3]); // [1, 2, 3]\n```\n처음 등장한 값의 순서는 유지됩니다.',
  ],
  [
    '글쓰기',
    '새로운 개발자 플랫폼을 소개하는 짧은 글을 써 줘.',
    '### 첫 아이디어부터 첫 배포까지\n\nKaimier에서 API를 시험하고, 코드 예제를 살펴보고, 팀에 필요한 문서를 작성하세요.',
  ],
  [
    '아이디어',
    '개발자를 위한 사이드 프로젝트 아이디어 3개를 추천해 줘.',
    '1. **API 일기** — API의 변화를 기록합니다.\n2. **코드 북마크** — 코드를 언어별로 분류합니다.\n3. **릴리스 노트** — 커밋을 변경 기록으로 정리합니다.',
  ],
  [
    '요약하기',
    '다음 내용을 한 문장으로 요약해 줘.\n\n이번 업데이트에서 채팅 기록 검색과 다크 모드를 추가했고, 모바일 화면의 입력창도 개선했습니다.',
    '채팅 검색과 다크 모드가 추가되고 모바일 입력 환경이 개선되었습니다.',
  ],
]
const samples = [
  [
    'REST API 설계 가이드',
    '프로젝트 목록 조회 API를 설계해 줘.',
    '### 프로젝트 목록 조회\n\n**GET** `/api/projects`로 목록을 가져옵니다.\n\n```javascript\nconst res = await fetch("/api/projects?limit=10");\nif (!res.ok) throw new Error("요청 실패");\nconst projects = await res.json();\n```',
  ],
  [
    '테스트 자동화 전략',
    '배포 전에 어떤 테스트를 자동화하면 좋을까?',
    '1. 입력 검증은 **단위 테스트**로 확인합니다.\n2. API 응답 형식은 **통합 테스트**로 검증합니다.\n3. 주요 흐름은 **브라우저 테스트**로 확인합니다.',
  ],
  [
    'SDK 시작 가이드 작성',
    'SDK 시작 가이드의 목차를 작성해 줘.',
    '### 빠른 시작\n\n- **설치** — 지원 환경과 설치 명령어\n- **설정** — 환경 변수와 초기화 방법\n- **첫 요청** — 실행 예제와 예상 결과',
  ],
]

export function useChatPreview() {
  const threads = ref<Thread[]>(
    samples.map(([title, question, answer], i) => ({
      id: 'sample' + i,
      title,
      turns: [{ question, answer }],
    })),
  )
  const current = ref('')
  const active = computed(() => threads.value.find((t) => t.id === current.value))
  const warning = ref('')
  const busy = ref(false)
  let timer: ReturnType<typeof setInterval>
  onMounted(() => {
    try {
      const data = JSON.parse(localStorage.getItem(key) || 'null')
      if (Array.isArray(data?.threads)) {
        threads.value = data.threads
      }
    } catch {
      warning.value = '저장된 대화를 불러올 수 없습니다.'
    }
  })
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify({ threads: threads.value }))
      warning.value = ''
    } catch {
      warning.value = '이 브라우저에 대화를 저장할 수 없습니다.'
    }
  }
  function stop() {
    if (!busy.value) return
    clearInterval(timer)
    busy.value = false
    save()
  }
  onBeforeUnmount(stop)
  function select(id = '') {
    stop()
    current.value = id
  }
  function remove(id: string) {
    if (id === current.value) select()
    threads.value = threads.value.filter((t) => t.id !== id)
    save()
  }
  function send(question: string) {
    if (!question || busy.value) return
    const thread = active.value || { id: String(Date.now()), title: question.slice(0, 50), turns: [] }
    threads.value = [thread, ...threads.value.filter((t) => t.id !== thread.id)]
    current.value = thread.id
    const turns = active.value!.turns
    turns.push({ question, answer: '' })
    const turn = turns[turns.length - 1]
    const reply =
      [...starters, ...samples].find((s) => s[1] === question)?.[2] ||
      (/코드|代码|javascript|function|python/i.test(question)
        ? '**코드 응답 예시**\n\n' + starters[0][2]
        : '현재 **미리보기 모드**입니다. 실제 AI 답변은 아직 제공되지 않습니다.\n\n예시 질문을 사용해 보세요.\n\n- ' +
          starters[0][1] +
          '\n- ' +
          starters[2][1])
    busy.value = true
    save()
    timer = setInterval(() => {
      turn.answer = reply.slice(0, turn.answer.length + 4)
      if (turn.answer === reply) stop()
    }, 33)
  }
  return { threads, active, warning, busy, select, remove, send, stop, save }
}
