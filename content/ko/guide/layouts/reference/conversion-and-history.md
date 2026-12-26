---
title: "텍스트 변환, 편집과 기록"
description: "Document를 Markdown과 Editor.js로 변환하고 다시 가져오는 방법, 순수 연산으로 편집하고 편집을 되돌리는 방법을 설명합니다."
---

# 텍스트 변환, 편집과 기록

[Editor.js](https://editorjs.io)는 SIMAI Framework에 포함되지 않은 오픈 소스 서드파티 블록 편집기입니다. `fromEditorJs`와 `toEditorJs`는 Editor.js의 JSON 형식을 SIMAI 컴포지션으로, 또 그 반대로 변환합니다.

컴포지션의 Document는 Markdown이나 Editor.js 출력에서 가져오고 다시 기록할 수 있으며, 순수 연산으로 편집하고 편집을 되돌릴 수 있습니다. 이 기능들은 `ui` 배포본의 기본 모듈 옆(`distr/core/js/composition/`)에 각각 별도의 ESM 모듈로 들어 있습니다. `SF.Composition`에는 포함되지 않으며 주소로 불러옵니다.

| 모듈 | 내용 |
|:---|:---|
| `markdown.mjs` | `fromMarkdown`, `toMarkdown` — Markdown을 Document로, 또 그 반대로 |
| `editorjs.mjs` | `fromEditorJs`, `toEditorJs` — Editor.js 출력을 Document로, 또 그 반대로 |
| `operations.mjs` | 편집 연산과 세션 `createSession` |
| `history.mjs` | 편집 기록 `createHistory` |

```js
const base = 'https://cdn.jsdelivr.net/npm/@simai-studio/ui@5.20261213.2224/distr/core/js/composition/';
const {fromMarkdown, toMarkdown} = await import(`${base}markdown.mjs`);
```

## 손실

어떤 변환도 데이터를 조용히 잃지 않습니다. 각 변환은 `{value, losses}`를 반환합니다. `value`는 결과, `losses`는 상대 형식이 기록할 수 없는 항목의 목록입니다. 손실은 `{code, path, what}`이며 `path`는 Document 안의 위치(`$.root.slots.default[2]`)입니다.

| `code` | 발생 조건 |
|:---|:---|
| `not_expressible` | 상대 형식에 이를 담을 자리가 없음: 블록 식별자, 서식, 해당 형식으로 기록할 수 없는 유형 |
| `form_normalized` | 소스가 같은 내용을 다른 방식으로 기록함(`*`로 쓴 목록, 불필요한 빈 줄). 기록할 때는 한 가지 형태로 씀 |
| `docara_alert_title_required` | 제목 없는 `content.alert`: Docara는 제목을 요구하며 변환이 제목을 만들어 내지 않음 |
| `foreign_hash_mismatch` | `content.foreign` 블록의 지문이 원본과 일치하지 않음. 이런 블록은 기록하지 않음 |

## Markdown

`fromMarkdown(text, {id})`는 Docara 형식의 Markdown을 읽습니다. GFM 표와 취소선이 있는 CommonMark와 Docara 지시문(`:::alert {type=warning}`, `:kbd[K]`)입니다. `toMarkdown(document, {ids})`는 Document 또는 노드 하나(텍스트 필드 하나)를 다시 출력합니다. 두 함수 모두 비동기입니다.

```js
const {value: document, losses} = await fromMarkdown(
  '# 뉴스\n\n[링크](https://example.com)가 있는 첫 번째 *문단*.\n\n* 항목\n* 두 번째\n',
  {id: 'news'},
);
// losses: [{code: 'form_normalized', path: '$.root.slots.default[2]', what: 'Markdown form'}]

const {value: text} = await toMarkdown(document);
// '# 뉴스\n\n[링크](https://example.com)가 있는 첫 번째 *문단*.\n\n- 항목\n- 두 번째\n'
```

Markdown은 교환 형식이 아니라 Document의 투영입니다. 블록 식별자는 기록되지 않으며(손실 `not_expressible`), `{ids: true}`를 지정해도 지시문 블록에만 기록합니다(`{#id}`). Docara의 이름은 SIMAI Framework 이름으로 바뀝니다. `content.alert`에서 `type` ↔ `status`, `variant` ↔ `appearance`, `clear`는 상태 없음, `danger` ↔ `error`, 첫 제목 ↔ `data.title`입니다.

Document가 정확히 담을 수 없는 Markdown 블록은 원래 바이트를 그대로 가진 `content.foreign`으로 저장됩니다. 그래서 `form_normalized` 손실 없이 `fromMarkdown`에서 돌아온 텍스트는 같은 바이트로 다시 출력됩니다.

## Editor.js

`fromEditorJs(output, {id})`는 Editor.js 출력(`{blocks}`)을 받고, `toEditorJs(document)`는 이를 반환합니다. 두 함수 모두 비동기입니다.

```js
const {value: document} = await fromEditorJs({blocks: [
  {id: 'p1', type: 'paragraph', data: {text: '안녕하세요, <b>세계</b>'}},
  {id: 'x1', type: 'checklist', data: {items: [{text: '구매하기', checked: true}]}},
]}, {id: 'post'});
// p1은 content.paragraph, x1은 content.foreign {source: 'editorjs', raw, hash}

const {value: output} = await toEditorJs(document);
// 두 블록 모두 들어온 그대로, 같은 id로 돌아옴
```

- 표준 도구 `paragraph`, `header`, `list`, `quote`, `code`, `delimiter`, `table`, `image`, `warning`, `raw`는 콘텐츠 유형이 됩니다.
- Document 노드는 표준 도구가 식별자까지 포함해 변경 없이 돌려줄 수 있을 때만 그 도구로 보냅니다. 그렇지 않으면 노드 자체를 데이터로 가진 `sf-<type>` 도구(`content.`를 뺀 유형)로 보냅니다. 그래서 Document → Editor.js → Document 경로는 같은 결과를 돌려줍니다.
- 그 밖의 Editor.js 블록은 `content.foreign`으로 저장되고 같은 값으로 돌아갑니다.
- 블록 텍스트에서는 `b`, `strong`, `i`, `em`, `s`, `strike`, `del`, `code`, `a href`, `br`와 HTML 엔터티를 인식합니다. 다른 태그는 텍스트만 남기고 손실에 기록됩니다.

## 외부 블록 `content.foreign`

`content.foreign`은 변환이 해석할 수 없는 내용을 담습니다. `data.source`는 블록의 출처(`markdown`, `editorjs`), `data.raw`는 원본 문자열, `data.hash`는 그 지문(`sha256:…`)입니다. 블록은 지문이 `raw`와 일치하는 동안에만 다시 기록됩니다. 변경된 블록은 기록되지 않고 `foreign_hash_mismatch` 손실로 기록됩니다. 다른 출처의 블록은 `sf-foreign` 도구로 Editor.js에 보냅니다.

편집기에서 외부 블록은 아일랜드입니다. 통째로 이동, 복사, 삭제되며 안에는 커서와 서식이 없습니다.

## 편집 연산

`operations.mjs`는 순수 함수로 Document를 편집합니다. 편집기 상태는 `{document, selection}`이며 `selection`은 `{block, text}`, 즉 선택한 블록과 텍스트 필드의 커서 위치(`{id, key, offset}`)입니다. 연산은 상태를 받아 새 상태 `{ok: true, state}` 또는 거부 `{ok: false, reason}`을 반환합니다. 이전 상태는 절대 바뀌지 않습니다.

| 연산 | 하는 일 |
|:---|:---|
| `select(state, id, key, offset)` | 블록을 선택하거나 필드에 커서를 둠 |
| `setText(state, id, key, content)` | 필드의 텍스트를 바꿈 |
| `insertBreak(state, id, key, offset)` | 텍스트에 줄바꿈 삽입 |
| `toggleMark(state, id, key, start, end, mark)` | 텍스트 표시(`strong`, `em`, …)를 켜고 끔 |
| `setLink(state, id, key, start, end, href)` | 링크를 설정하거나 제거함 |
| `splitBlock(state, id, offset)` | 커서 위치에서 텍스트 블록을 나눔 |
| `joinBack(state, id)` | 블록을 앞 블록에 합침 |
| `setBlockType(state, id, type, {level})` | 문단을 제목으로, 또 그 반대로 바꿈 |
| `insertNode(state, node, place)` | 노드를 삽입함 |
| `removeNode(state, id)` | 노드를 삭제함 |
| `moveNode(state, id, place)`, `moveBy(state, id, delta)` | 노드를 다른 위치나 이웃 위치로 옮김 |
| `copyNodes(state, ids)`, `cutNodes(state, ids)`, `pasteNodes(state, clipboard, place)` | 노드를 복사, 잘라내기, 붙여넣기 |
| `duplicateNode(state, id)` | 노드를 바로 옆에 복제함 |

모든 연산의 마지막 선택 인수는 컨텍스트입니다. `registry`(유형 등록부, 기본은 내장 유형), `lockOf(id)`와 `placeLock(parentId)`(사람이 바꿀 수 없는 노드와 위치), `idPrefix`(새 식별자의 접두사)입니다. 거부 이유와 설명은 `REFUSALS`에 있습니다. `place`(위치가 유형을 받지 않거나 가득 참), `required`(위치에 최소 개수보다 적게 남음), `island`(아일랜드는 통째로만 바뀜), `would-lose`(블록이 자기 텍스트보다 많은 내용을 담고 있으므로 명시적으로 삭제해야 함), `edge`, `first`, `empty` 등입니다.

## 세션과 기록

`createSession({document, selection, context, history})`는 상태, 하나의 기록, 연산을 묶습니다. `session.apply(이름, ...인수)`는 세션 컨텍스트로 연산을 실행하고 변경 전에 기록 단계를 남깁니다. 거부되면 아무것도 바뀌지 않습니다. `undo()`와 `redo()`는 같은 노드와 식별자를 가진 이전 상태 전체를 되돌립니다.

```js
const {createSession} = await import(`${base}operations.mjs`);
const session = createSession({document});

session.apply('setText', 'm2', 'content', [{type: 'text', value: '새 텍스트.'}]);
session.apply('removeNode', 'm1');
session.undo();            // 제목이 돌아옴
session.apply('moveBy', 'm1', -1);
// {ok: false, reason: 'edge'} — 더 위로 옮길 곳이 없음
```

`history.mjs`의 기록은 텍스트 입력과 구조 변경에 공통으로 쓰입니다.

- 구조나 서식 변경은 한 단계입니다.
- 한 필드에서의 입력은 연속 입력마다 한 단계입니다. 필드가 바뀌거나 일시 정지(`pause`, 기본값 `TYPING_PAUSE` — 800 ms) 후에 새 단계가 시작되며, `undo`와 `redo`는 연속 입력을 끝냅니다.
- 최대 `depth` 단계까지 저장합니다(기본값 `HISTORY_DEPTH`).

`createHistory({depth, pause})`는 `record(state, {group})`, `undo(current)`, `redo(current)`, `amend(state)`(사람의 두 편집을 한 단계로), `endRun()`, `clear()` 메서드와 `canUndo`, `canRedo` 속성을 가진 기록을 반환합니다. 편집기가 `createSession`을 쓰지 않는 경우 자체 기록이 필요합니다.

## 함께 보기

- [빌드 및 렌더링 API](/ko/guide/layouts/reference/api/) — `validate`, `normalize`, `render`.
- [구조화된 텍스트](/ko/guide/layouts/content-and-data/structured-text/) — Document에서 텍스트가 구성되는 방식.
- [블록 이동과 삽입](/ko/guide/layouts/editor/moving-blocks/) — 편집기에서의 같은 연산.
