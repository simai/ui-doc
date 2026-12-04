---
title: "채팅 메시지"
description: "채팅 메시지 하나를 표시합니다. 서식과 출처, 평가가 있는 도우미의 답변, 첨부파일이 있는 사용자의 질문, 사용자 간 대화에 사용합니다."
---

# 채팅 메시지

:badge[sf-chat-message]{variant=outline scheme=on-surface size=1/2} :badge[1.8.2]{variant=outline scheme=on-surface size=1/2}

`<sf-chat-message>` 챗 메시지를 생성합니다: 보조 아지의 레이블, 출처, 검증 표시 및 평가와 함께, 사용자의 파일과 함께. 템플릿 `person`에 따라, 사람들의 대화 메시지를 생성합니다. 이 메시지는 서버로 아무것도 보내지 않으며, 어떤 해결도 이루지 않습니다. 모든 행동은 이벤트이며, 그 의미는 호스트에 의해 부여됩니다.

**`chat` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI Chat](/ko/sets/chat/) 세트(`simai/ui-chat`, npm `@simai-studio/chat`)에서 제공되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 이 페이지의 예제와 레퍼런스는 사이트에서 연결한 세트 릴리스를 기준으로 합니다. 배지는 해당 릴리스의 컴포넌트 버전을 표시합니다. 세트에 포함된 모든 컴포넌트의 버전은 [채팅](/ko/sets/chat/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/chat-message/overview" label="답변, 출처 및 평가"}
:::

## 마크업

마크업에는 `<sf-chat-message>` 태그, 메시지, 그리고 `display` 및 `features`이 호스트 속성 또는 JSON 설정 섬과 함께 전달됩니다.

- `message` — 이 메시지는 자체적으로 존재합니다. 이 메시지가 없으면 해당 요소는 비어 있습니다. 동일한 객체의 새로운 설치는 메시지를 다시 그립니다.
- `display` – 호스트가 알고 서버가 모르는 것들: 대기, 작업, 평가, 반복, 공개된 자료, 초안; `person`를 위한 템플릿 – 이것이 호스트의 메시지인지, 그룹 내의 첫 번째 및 마지막 메시지인지, 수정 및 삭제에 대한 질문.
- `features` - 표면이 제공하는 것 : 평가, 변경 제안, 메모리, 작업 명확화.
- 서버 응답 요소의 레이아웃을 브라우저에서 다시 정리합니다: 단락, 목록, 인용, 코드, 표, 세 가지 크기의 제목 및 루트 링크 `http`, `https`, `mailto`.

## 변형

### 사용자 간 대화

템플릿 `person` 사람들의 대화 메시지를 그려: 저자, 이웃과 그룹, 오른쪽, 시간, 메모 "변경", 파일, 정리 및 삭제.

:::example {id="smart-components/chat-message/person" label="대화 상대와 그들의"}
:::

## 상태

### 답변 작성 중

답변이 준비되는 동안, 메시지는 진행 단계 표시를 보여줍니다 – “지식 기반 검색 중”, “답변 작성 중”. 네트워크 연결이 없거나 대기 상태일 때, “업데이트”가 나타납니다.

:::example {id="smart-components/chat-message/waiting" label="단계의 흐름"}
:::

### 답변을 받지 못한 상태

거부, 닫힌 대화, 오류 및 요청의 한계는 호스트의 말에 표시됩니다. "다시"는 마지막 실패한 답변이 반복 될 때까지만 있습니다 : 채팅 창은 `sf-chat-message--last` 클래스로 그러한 답변을 표시하고, 개별 메시지에이 클래스는 페이지를 설정합니다. 업데이트 시간의 한계는 서버가 `limit_resets_at`로 전달 한 경우 두 번째 라인입니다.

:::example {id="smart-components/chat-message/failed" label="오류 및 요청의 한계"}
:::

## 사용 방법

### 페이지의 단일 메시지

```html
<sf-chat-message></sf-chat-message>
<script type="module">
  const message = document.querySelector('sf-chat-message');
  message.message = {id: 'msg_03', role: 'assistant', status: 'completed',
                     text: '연간 휴가 — 28 일정일.'};
  message.addEventListener('sf-chat-message-rate', (event) => rate(event.detail.id, event.detail.value));
</script>
```

### 피드 안의 메시지

윈도우는 메시지를 입력합니다. [렌트](/ko/smart/content/list-feed/) 그녀를 통해 `renderMessage`채팅 테이프 자체는 아무것도 모른다. 한 메시지를 필요로하는 페이지 - 예를 들어, 사전 검토 - 요소는 스스로 설정됩니다.

```js
log.renderMessage = (message, {view}) => {
  const node = document.createElement('sf-chat-message');
  node.features = features;
  node.display = view ?? {};
  node.message = message;
  return node;
};
```

### 출처와 평가

텍스트의 `[n]` 링크는 코드 내부가 아닌 출처가 있는 곳에서 버튼이됩니다; "출처 · N" 행동 라인에서 목록을 열고 링크는 출처에서 그것을 열어줍니다. 160 문자 이상의 링크는 두 줄로 변환됩니다. "유용한"과 "유용하지 않은"의 평가는 "답변과 잘못된 것은 무엇입니까?" - 원인과 코멘트 - 및 이벤트 `rate`, `cancel` 및 `drafted`로 이동합니다.

### 사용자 간 메시지

모든 것이 필드와 `display`으로 표시되며, 호스트에서 제공되는 것들입니다. 이 요소들이 없어도 메시지는 동일하게 유지됩니다.

| 필드 또는 설정 | 이게 뭐죠? |
|:---|:---|
| `message.reactions` | `[{emoji, count, mine}]`, 두 가지 템플릿: 메시지와 함께 약, 클릭 - 이벤트 `react {id, emoji, on}`. 메시지는 자체적으로 카운터를 변경하지 않습니다. |
| `message.reply_to` | `{id, author: {name}, text, is_deleted?}`, 두 템플릿 : 위로 인용, 압력 - `open {id, kind: quote, target}`. |
| `message.speaker` | `{kind: assistant\|agent\|bot, name}`템플릿 `default`누가 말하는가. |
| `message.asked_by` | `{name}`“이름을 주는 것처럼” (호스트는 “안나”를 주는 것처럼) |
| `display.document` | 불투명한 문서, 전체 컬럼에 적용, 복사 및 평가가 항상 표시됩니다. `display.showAuthor: false` – 표기 없이, 개인적인 (일대일). |
| `display.canReact`, `canReply` | “반응” 및 “답변” 버튼; `person` “변경” 및 “삭제” 버튼은 “⋯”으로 통합됩니다. 이 두 가지 버튼이 모두 없는 경우, 이전의 두 버튼이 나타납니다. |
| `display.reacting` | 이모지가 전송 중이면 칩이 대기 상태가 되고 다시 누를 수 없습니다. |
| `display.picker` | 6개 중 선택이 열려 있으며, 폐쇄 및 개방은 `toggle {kind: react, open, quiet?}`입니다. |
| `display.replyLoaded: false`, `replyDeleted` | 원본이 피드에 없습니다: 아무것도 움직이지 않아요. 삭제되었습니다: "메시지가 삭제되었습니다." |
| `display.canStop` | “문제에 대한 응답을 중단하십시오” 문서를 기다리는 동안, 사건 `stop {id}`. |
| `display.fold_open` | 긴 글이 공개되었습니다. `toggle {kind: fold, open}`. |

문서 텍스트는 열의 줄 높이 기준으로 약 14줄을 넘으면 두 줄의 여유를 두고 접습니다. 표는 줄 수에 포함하지 않으며 계속 표시합니다. 후속 제안은 텍스트 밖에 배치합니다. 사람의 아바타는 `sf-avatar`을 사용합니다(`inert`. 피드의 Tab 순서에는 들어가지 않습니다. 이미지를 불러오지 못하면 이름을 바탕으로 낮은 채도의 색으로 이니셜을 표시합니다). 사람이 아닌 작성자의 표시는 `avatars` 마크업과 `sf-icon`로 그립니다. `sf-avatar`에는 아이콘 설정이 없습니다. 이름 옆의 문구는 `sf-badge`입니다. 런타임 없이 렌더링하는 위젯이나 파일럿에서는 이전의 글자와 아이콘을 표시하며 `ctx.avatar`은 제공하지 않습니다.

### 표시 방식

읽기 위한 변수는 사용되지만, 컴포넌트에서 정의되지는 않습니다: `--sf-chat-message-width` (열 너비), `--sf-chat-message-text-color`, `--sf-chat-message-muted-color`, `--sf-chat-message-bubble-color` 및 `--sf-chat-message-border-color`.

## 접근성

- 메시지 — `article` 본인 이름으로: “도움”, “당신”, 그리고 템플릿 `person`의 저자. 답변을 기다리는 사람은 `aria-busy="true"`입니다.
- 복사, 평가, 출처 및 참고 버튼이 명시되었습니다. 복사 및 평가 결과는 정중하고 생생한 영역에서 알려지며, 오류 및 연결 오류는 `role="alert"`으로 표시됩니다.
- “‘무엇이 잘못되었나요?’ Enter는 추가하고, Escape는 제거합니다. 템플릿 편집기에서 `person` Enter는 저장하고, Shift+Enter는 줄을 이동시키고, Escape는 취소합니다. ‘취소’에 집중하는 것은 삭제에 대한 질문입니다.”

## API 레퍼런스

이 절은 Framework 릴리스 `ui-da57c86bfa12`를 기반으로 한 `chat` 패키지의 `chat-781e310b0302` 릴리스에 포함된 컴포넌트 매니페스트에서 생성되며 패키지 릴리스와 함께 갱신됩니다. 설명을 고치려면 매니페스트를 수정하세요.

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `search-placeholder` → `searchPlaceholder`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

| | |
|:---|:---|
| 태그 | `<sf-chat-message>` |
| 용도 | 한 채팅 메시지 : 메시지, 출처, 검사 메시지, 메시지, 변경 제안, 평가 및 명확한 작업 - 또는 그의 기대; 파일을 가진 사람의 질문; 템플릿 `person` - 사람들의 대화 메시지. 메시지는 사람이 한 것을보고; 그것은 무엇을 의미하는 애플리케이션을 결정합니다. |
| 계약 | `smart.chat-message`, 버전 `1.8.2` |
| 배포 | `chat` 패키지(`SF_BOOT_CONFIG.packages.chat`) |
| [수명 주기](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 실험 단계: 릴리스 간에 API가 바뀔 수 있습니다. |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | `host-required` |

### 속성

- `template` – `string`, 기본적으로 `default`. `default` – 챗봇의 답변 또는 사용자의 질문 (API.md 메시지); `person` – 사용자 간의 대화 메시지.
- `root-class` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 CSS 클래스입니다.
- `root-style` — `string`, 기본값은 비어 있습니다. 렌더링한 요소에 적용할 사용자 정의 스타일입니다. 예: `max-width: 20rem`.
- `message` — `object`. 설명: 속성 또는 JSON 섬; 텍스트는 텍스트로 표시되고, HTML은 제거됩니다. Between (1.4.0): 반응, 답변; 작성자 문서의 경우 - 질문받은.
- `display` - `object`, 기본적으로 `{}`. 애플리케이션을 알고 있지만 서버가 아닙니다 (비디오 0.3) : wait, busy, feedback, retried, note, code, sources_open, steps_open, brief, brief_draft; for person - own, first, last, showName, editing, askDelete, conflict (1.2.0); divider (1.2.0); day, editLimit (1.3.0). 사람들 사이 (1.4.0): canReact, canReply, reacting, picker, replyLoaded, replyDeleted; document, showAuthor, canStop, askDelete, fold_open.
- `features` – `object`, 기본적으로 `{"feedback":true,"proposals":true,"memory":true,"brief":false}`. 표면에서 제공하는 것은 평가, 변경 제안, 메모, 작업 명확화입니다.

### 메서드

- `focus(options?: object)` - 돌아오는 `null`기본 요소의 초점
- `focusField(blockId: string, key?: string)` - 반환 `boolean`. 카드 필드를 표시하고 초점을 옮기고 (`x-blocks`, 1.7.0): 문서가 부족한 것은 카드 블록과 필드 키의 `id`에 따라 이름을 지정합니다.
- `settleBlock(blockId: string, result: object)` - 반환 `null`. 카드의 전송에 대한 응답 (`x-blocks`, 1.6.0): 응용 `{block}`, conflict 또는 refused 필드 오류, 이유 closed (카드 버튼을 잃어 버린) 또는 애플리케이션의 메시지.

### 이벤트

모든 이벤트는 요소에서 발생하고 버블링합니다. 이벤트 이름의 동사는 [이름과 공통 용어](/ko/guide/smart-components/names/)에 정의되어 있습니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델 → 기본 인터페이스](/ko/guide/smart-components/model/#기본-인터페이스)를 참고하세요.

- `sf-chat-message-retry` - `detail` : `{ id?: any, key?: string, kind?: string }`. "다시" : 실패한 대답 `{id}`; 사람의 메시지 `{key}` (그의 고객 코드); 실패한 사람의 파일 `{id, key, kind: file}`.
- `sf-chat-message-check` - `detail` : `{ id: any }`. "제한, 억제 또는 잃어버린 기다림에 따라"갱신 : 응답이 도착했는지 물어보십시오 (사용자 채팅 구절 `check`).
- `sf-chat-message-rate` — `detail`: `{ id: any, value: string, reason?: string|null, note?: string }`. “유용한” 또는 “유용하지 않은” `{id, value: up|down}`; “전송” 버튼에 “무엇이 잘못되었는지” `{id, value: down, reason, note}`. 버튼은 즉시 평가를 보여줍니다; 앱은 이를 `display.feedback`에 보관합니다.
- `sf-chat-message-cancel` - `detail`: `{ id: any, kind: string }`. "지금은 아니"또는 "어떤 것이 잘못되었는지" 카드에서 탈출 `{id, kind: rate}`: 단순한 "쓸모가 없습니다"는 남아 있습니다.
- `sf-chat-message-drafted` — `detail`: `{ id: any, reason: string|null, note: string }`. “무엇이 잘못되었는지” 카드에서 `{id, reason, note}` (사실; 초안이 유지되고 `display.feedback.draft`에서).
- `sf-chat-message-toggle` — `detail`: `{ id: any, kind: string, open: boolean, quiet?: boolean }`. 내부 영역을 펼치거나 접었습니다. 출처 목록 {kind: sources}는 display.sources_open, 답변 단계 {kind: steps}는 display.steps_open(1.1.0)에 저장합니다. person 템플릿의 편집기 {kind: edit}와 삭제 확인 {kind: delete}는 애플리케이션에서 display.editing과 display.askDelete에 저장합니다. 사용자 간 메시지(1.4.0)에서는 반응 선택 {kind: react}과 긴 텍스트 접기 {kind: fold}도 지원합니다.
- `sf-chat-message-open` - `detail`: `{ id: any, kind: "preview" | "quote" | "thread" | "document", source?: object, target?: any, document?: object }`. 답변의 출처 또는 파일은 사전 검토를 요청합니다: {id, kind: preview, source}. 그것을 표시하는 애플리케이션은 이벤트를 취소합니다; 그렇지 않으면 링크는 출처 목록을 열어줍니다 (파일은 새로운 탭입니다). 인용문을 누르십시오: {id, kind: quote, target}. 메시지에 대해 논의하십시오: {id, kind: thread}. 문서에서 "열기" {id, kind: document, document}.
- `sf-chat-message-copied` - `detail` : `{ id: any, done: boolean }`. 답변은 출처 목록과 함께 복사됩니다 `{id, done}`; 행동의 라인은 친절하게 말합니다.
- `sf-chat-message-submit` - `detail` : `{ id: any, text: string, kind: string, block_id: any, action: string, revision: string, values: object }`. 작업을 명확히하는 대답은 메시지 (API.md v1.2): 옵션, 자신의 사람의 말, 몇 가지 대답을 통해 ";"에서 "-"를 놓친 또는 "예" 카드에. 또는 보존 또는 카드 취소 (1.6.0, `x-blocks`): `{id, kind: block, block_id, action, revision, values}`, `values` - 변경 된 필드, 숫자 필드의 값 - 라인; 창은 `settleBlock`를 통해 대답합니다.
- `sf-chat-message-save` - `detail` : `{ id: any, values: object }`. 템플릿 `person` : 변경된 메시지 `{id, values: {body}}` (포트 `message.edit`). 변경되지 않은 또는 빈 텍스트는 대신 `toggle {kind: edit, open: false}`.
- `sf-chat-message-delete` - `detail` : `{ ids: array }`. 템플릿 `person` : "제거"는 확인 된 `{ids: [id]}` (포트 `message.delete`).
- `sf-chat-message-react` — `detail`: `{ id: any, emoji: string, on: boolean }`. 반응 선택 또는 반응 선택: {id, 이모지, on}. 앱이 반응을 추적하며, "반응이 진행 중"이라고 표시합니다.
- `sf-chat-message-reply` — `detail`: `{ id: any }`. “응답”: {id}. 이 앱은 필드가 무엇에 응답해야 하는지 결정합니다.
- `sf-chat-message-stop` — `detail`: `{ id: any }`. 문서 대기 중 정지, display.canStop: {id}이 허용하는 경우.

### 접근성

- 이 글은 (`article`).
- 접근성 이름: 내부에서 제공됩니다.
- 키: `Tab`, `Enter`, `Escape`, `Shift+Enter`
- 초점: 메시지 - `article` 이름 "보조"또는 "당신" (템플릿 `person` - 저자 또는 "당신"); 기다리는 대답은 `aria-busy`를 가지고 있습니다. 복사, 평가, 출처 및 링크 - 일반 이름 버튼; 링크는 출처에 출처 목록을 열고 초점을 번역; 복사 및 평가 결과는 행동 라인에 친절한 영역을보고; 오류 및 통신 붕괴 - `role=alert`. 카드에서 "어떤 것이 잘못되었는지" Enter는 보내, 탈출; "당신의 옵션"에서 Enter 작업을 정확히 설명하는 경우 응답; 링크 템플릿에서 `person` Enter는 저장, Shift+Enter는 스크립트를 전송; 질문은 "중점에서 링크"를 변경합니다.

### 최소 마크업

```html
<sf-chat-message></sf-chat-message> with element.message = {id: 'msg_03', role: 'assistant', status: 'completed', text: '연간 휴가 — 28 일정일.'}
```

### 소스

- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-message`
- `simai/ui-chat@781e310b0302b8ed7d459b5afc17e95be9c29276:package/src/smart/chat-message/rule.js#name=cl-chat-message`

## 참고 항목

- [피드](/ko/smart/content/list-feed/) — 메시지가 표시되는 피드입니다.
- [채팅 입력 필드](/ko/sets/chat/chat-composer/) - 질문 및 파일 필드.
- [변경 확인](/ko/smart/actions/confirm-change/) - 답변 내부에 있는 제안 카드
