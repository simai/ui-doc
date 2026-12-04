---
title: "메일 캔버스"
description: "코드를 실행하지 않는 프레임에서 완성된 메일을 보여 주며 너비 전환, 메모와 블록 선택 레이어를 제공합니다."
---

# 메일 캔버스

:badge[sf-mail-canvas]{variant=outline scheme=on-surface size=1/2} :badge[1.1.10]{variant=outline scheme=on-surface size=1/2}

캔버스에는 편지 편집기에서 편지가 표시된 모습으로 나타납니다: 프레임 안에 담긴 완성된 편지, 그 위에 위치한 너비 조절 스위치, 편지에 대한 두 가지 메모 (“과기”, “무거운”) 그리고 상단에는 프레임 블록, 액션 패널 및 키보드용 트리 (`sf-editor-overlay`). 캔버스 (`<sf-mail-canvas>`)는 편지와 렌더러에 대한 정보가 없습니다. 애플리케이션은 렌더링된 HTML과 그에 대한 정보를 제공하며, 요소는 사용자가 수행한 작업을 알려줍니다.

**`mail` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI Mail](/ko/sets/mail/) 세트(`simai/ui-mail`, npm `@simai-studio/mail`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트 릴리스의 컴포넌트별 버전은 [메일](/ko/sets/mail/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/mail-canvas/overview" label="넓은 편지 600"}
:::

이 페이지의 예제들은 문서 환경에서 작동합니다. 삽입된 프레임은 이메일 문서에 접근할 수 없기 때문에, 여기서 블록과 프레임 선택이 표시되지 않습니다. 하지만 앱에서는 자동으로 나타납니다.

## 마크업

레이아웃에는 태그와 속성만 사용되며, 데이터는 사람이 이해할 수 있는 방식으로 스크립스로 전달됩니다.

## 변형

### 휴대전화 너비

:::example {id="smart-components/mail-canvas/phone" label="휴대전화 너비"}
:::

### 메모: 오래된 메일과 무거운 메일

:::example {id="smart-components/mail-canvas/notes" label="메모: 오래된 메일과 무거운 메일"}
:::

## 동작

### 데이터

```js
canvas.setAttribute('mark-attribute', 'data-ui-mail-block');
canvas.setAttribute('box-attribute', 'data-ui-mail-box');
canvas.setAttribute('paper', '.email');
canvas.widths = [
  {value: '600', label: '데스크톱 600', icon: 'desktop_windows', frame: 680},
  {value: '375', label: '휴대전화 375', icon: 'smartphone'},
  {value: '320', label: '좁은 화면 320', icon: 'phone_iphone'},
];
canvas.setAttribute('width', '600');
canvas.items = [
  {id: 'b1', label: '헤더 · 로고'},
  {id: 'b2', label: '제목'},
];
canvas.actions = [{id: 'up', label: '위로 이동'}, {id: 'remove', label: '삭제'}];
canvas.setAttribute('selected', 'b2');
canvas.html = renderedLetter;
```

| 사용자 설정 | 의미 |
|:---|:---|
| `html` | 단일 줄의 메시지; 속성 (읽을 수 있지만, 기록될 때까지는 변경되지 않음) |
| `mark-attribute` | 메일에서 특정 블록을 표시하는 속성은 기본적으로 `data-block`으로 설정됩니다. 값은 `id`입니다. |
| `box-attribute` | 상자 내부의 속성: 그 안에 오버레이가 둘러싸고, 비어있는 경우: 그 자체의 상자 |
| `paper` | 편지 내부에 있는 종이 선택기의 그림은, 프레임이 편지보다 넓을 때 그림자처럼 보입니다. |
| `widths`, `width` | 폭 `{value, label, icon, frame, icon-only, aria-label}` 및 현재 값; `frame` – 프레임의 폭 (그것이 다른 경우), `value` |
| `selected` | 선택된 블록; 빈 - 아무것도 선택되지 않습니다 |
| `stale` | "프리뷰 정보가 오래되었습니다; 이미지는 그대로입니다." |
| `weight` | `{bytes, max}` 킬로바이트 - 무게 경고; 빈 - 메모 없음 |
| `items` | 오버레에 대한 편지에 무엇이 있습니까: `{id, label, kind, parent, editable, rect}` |
| `actions` | 선택된 블록의 작업 패널: `{id, label, icon, shortcut, disabled, tone}`, 최대 16 (참조: `sf-editor-overlay`) |
| `accepts` | 메일로 끌어다 놓을 수 있는 `sf-sortable` 그룹을 공백으로 구분합니다. |
| `overlay-target` | `id` 호스트가 다른 페이지에 배치한 오버레 |

`widths`과 해당 라벨은 호스트 데이터입니다. 휴대전화에서 아이콘만 표시할지(`icon-only`)도 호스트가 결정합니다. 프레임 라벨, 메모, 레이어 이름은 컴포넌트의 `lang/`에서 페이지 언어로 제공합니다.

### 신뢰할 수 없는 메일 콘텐츠

`sandbox="allow-same-origin"` 이상으로 제한되며, 이 스크립트는 이메일 내에서 실행되지 않고 페이지에 접근하지 못합니다. 대신 페이지는 이메일을 읽어 내용을 분석하고 표시합니다. 이는 테스트를 통해 확인됩니다. 이메일 내에 `id`가 존재할 경우, `items`에 따라 이메일을 호스트에 전달할 수 없습니다.

블록 상자 배경 및 퇴각을 포함한 편지 스타일은 호스트의 일입니다 : 그것은 `html`의 일부입니다. 요소는 문서 프레임에 하나의 자신의 잎을 추가합니다 : 블록 위의 표시 및 종이의 그림자. 지시 및 선택의 색조가 없습니다 : 블록은 오버레의 프레임을 표시하고, 그림자는 편지의 모양을 변경합니다. 블록 선택은 편지를 다시 시작하지 않습니다.

### 블록 단위로 메일 갱신

새로운 `html`는 문서에 위치한 프레임에 적용됩니다 : 블록은 `mark-attribute`의 속성에 따라 위치하고 있으며, 변경되지 않은 문자는 접촉하지 않습니다. 프레임은 재로드되지 않으므로 흔들림이 없으며 회전이 유지됩니다. 블록은 부드럽게 새로운 장소에 도착합니다. 전체 기록은 문서의 헤드가 변경되었을 때만 필요합니다 : doctype, `<html>` 또는 `<head>`의 속성. 지금 문서에 지배하는 텍스트는 접촉하지 않습니다.

### 마지막으로 정상 표시된 미리보기

빈 `html`는 아무것도 바꾸지 않습니다, 프레임은 청소되지 않습니다. 완전한 기록 후 문서가 충전되지 않을 때까지, 이전 그림이 표시됩니다, 요소는 `data-sf-drawing`입니다. `stale`는 단지 메모를 보여줍니다 : 편지가 부정되지 않은 호스트는 단순히 새로운 `html`를 전달하지 않습니다. 회전은 재그림과 폭을 변경할 때 유지됩니다. 홀스트를 청소하면 빈 문서를 줄로 전달 할 수 있습니다.

### 이벤트

| 이벤트 | 발생 시점 | `detail` |
|:---|:---|:---|
| `sf-mail-canvas-select` | 블록 또는 마이모에 꼬리, 나무 오버레아; 빈 `id` - 아무것도 선택되지 않습니다 | `{ids, id}` |
| `sf-mail-canvas-hover` | 녹음기 다른 블록으로 이동; 빈 `id` 어떤 것에 대해서도 | `{id}` |
| `change` | 넓이를 변경; 요소는 이미 그것을 사용 | `{value, previous}` |
| `sf-mail-canvas-apply` | 패널의 작용 | `{action, scope, ids}` |
| `sf-mail-canvas-insert` | * 편지 또는 편지에 대한 "+" `accepts` | `{parent, slot, index, item, from, mode}` |
| `sf-mail-canvas-move` | 오버레아 손으로 콧수염을 옮기기 | `{ids, id, parent, position, slot}` |
| `sf-mail-canvas-edit` | 서면 텍스트 수정; 취소 가능하며, 취소 시 텍스트는 원래대로 돌아갑니다. | `{id, value, previous}` |
| `sf-mail-canvas-draw` | 새로운 이메일이 업로드되었거나 첨부되었습니다. 여전히 크기가 측정되지 않았습니다. | `{}` |

`draw` 호스트는 `canvas.frameDocument`를 통해 문서를 수정할 수 있습니다. 프레임의 높이는 이 작업 후에도 계산됩니다. 오버레이의 이벤트는 계속 표시됩니다. 요소의 이벤트를 들으세요.

### 작업

| 행동 | 동작 | 답변 |
|:---|:---|:---|
| `select {id}` | 블록을 클릭한 것과 같습니다. `id`이 없으면 선택을 해제합니다. | `applied`; `refused unknown` |
| `set-width {value}` | 넓은 버튼처럼 | `applied`; `refused unknown`, `unchanged` |
| `reveal {id}` | 홀스테에 블록을 표시; `id` 없음 - 선택 | `applied`; `refused unknown`, `unchanged` |
| `refresh` | 새롭게 프레임을 재측정하고 오버레이를 업데이트합니다. 예를 들어 `transform`이 나타난 후 | `applied` |

히터: `canvas.frame` - 프레임, `canvas.frameDocument` - 문서, `canvas.overlay` - 오버레이, `setDropFilter`, `setMessages`, `setInsertionTarget` 및 `edit`.

### 오버레이 위치

내 레이어는 스크롤 영역 안에, 프레임 앞에 위치합니다. 프레임과 패널은 텍스트와 함께 이동합니다. 텍스트 영역 내에는 패널을 위한 간격이 있어, 패널이 텍스트 위에 위치하고 첫 번째 블록 위에 정렬됩니다. `contain: layout` 이전 버전과의 충돌은 없습니다.

오버레이는 다른 페이지의 위치에도 배치할 수 있지만, 요소 밖에서는 스크롤과 동기화되면서 1프레임의 지연이 적용됩니다. 따라서 `overlay-target`은 오버레이가 반드시 요소 밖에서 존재해야 할 경우에만 필요합니다.

```html
<main>
  <sf-mail-canvas overlay-target="canvas-overlay"></sf-mail-canvas>
</main>
<section aria-label="편집자 위의 글">
  <sf-editor-overlay id="canvas-overlay" label="사전 검토"></sf-editor-overlay>
</section>
```

`overlay-target`의 오버레는 표시되지 않습니다 : 요소는 호스트 오버레의 프레임에 연결하고, 그에게 노드, 행동 및 선택을 전달하고 자신의 이벤트를 전송합니다. `id` 페이지에 그런 경우, 콘솔에 경고가 없으며, 요소는 다음 거부에서 오버레를 찾을 수 있습니다.

## 접근성

먼저 스위치 폭, 그 다음 나무 오버레이; 탭 순서에 문자 프레임과 링크가 포함되지 않습니다. 나무와 패널 키 - `sf-editor-overlay` (그 문서를 참조하십시오): 화살표, 홈 및 끝, 패널 또는 방향으로 입력, 탈출. 문자 포인트 후 같은 키가 작동하고 프레임 내부. 무게 메모 - 상태 라인. 프레임과 레이어는 페이지 언어의 이름이 있습니다.

## 레퍼런스

### 속성

| 아트리브 | 종류 | 기본값 | 중요성 | 동작 |
|:---|:---|:---|:---|:---|
| `html` | 줄 | 텅 비어 있습니다. | — | 준비된 이메일의, 프레임에서 보여지는 줄. 비어있으면 마지막으로 좋은 이미지가 유지됩니다. |
| `selected` | 줄 | 텅 비어 있습니다. | — | 선택된 블록; 빈 - 아무것도 선택되지 않습니다. |
| `width` | 줄 | 텅 비어 있습니다. | — | 현재 너비 값; 비거나 알 수 없는 경우, 첫 번째 너비 값입니다. 사용자가 너비를 설정하면, 해당 요소가 너비를 변경합니다. |
| `stale` | 예 / 아니오 | 아니요. | — | 그림은 오래되었고, 그림은 남아있다. |
| `accepts` | 줄 | 텅 비어 있습니다. | — | sf-sortable의 그룹들은, 이 그룹의 요소들을 편지에 투사하여, 공백을 통해 적용할 수 있습니다. |
| `mark-attribute` | 줄 | `data-block` | — | 특성으로, 이 편지에 있는 블록을 표시하는 것; 그 값은 해당 항목의 ID입니다. data-의 이름. |
| `box-attribute` | 줄 | 텅 비어 있습니다. | — | 그 안에 블록의 프레임을 표시하는 속성 : 이 프레임을 통해 오버레 라인이 통과합니다. `data-`. |
| `paper` | 줄 | 텅 비어 있습니다. | — | 편지 내의 종이 선택 시, 프레임이 편지보다 넓을 때 종이가 그림자를 드리웁니다. 반대로, 프레임이 편지보다 좁을 때는 프레임이 그림자를 드리웁니다. |
| `overlay-target` | 줄 | 텅 비어 있습니다. | — | 애드오버레이 sf-editor-overlay, 앱에서 다른 페이지 위치에 설정된 것. 부모 요소 외부에 위치하며, contain (simai/ui-source#58)을 포함합니다. |
| `widths` | 목록 : 객체 | `[]` | — | 제안된 너비 형식: `sf-segmented`: `{value, label, icon, icon-only, aria-label}`. `value` – 편지 너비, `frame` – 픽셀 단위로 프레임 너비 (해당하는 경우 `value`와 다름). 비어 있으면, 전환이 없으며, 프레임이 모든 공간을 차지합니다. |
| `weight` | 객체 | `{}` | — | HTML 이메일의 크기가, 최대 {bytes, max} 킬로바이트로 증가할 때, 데이터 손실 위험에 가까워질수록, 기록이 없는 경우입니다. |
| `items` | 목록 : 객체 | `[]` | — | 오버레이 템에 포함되는 항목과 블록으로 간주되는 항목은 다음과 같습니다: {id, 레이블, 종류, 상위 요소, 편집 가능 여부, 사각형}. 어떤 id가 없는 템의 레이블은 블록으로 간주되지 않습니다. |
| `actions` | 목록 : 객체 | `[]` | — | 선택된 블록의 작업 패널: 최대 16 `{id, label, icon, shortcut, disabled, tone}`, 자체 오버레이 검사 기능. |

#### 모든 컴포넌트의 공통 항목

| 아트리브 | 종류 | 기본값 | 중요성 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 줄 | `default` | — | 이름의 샘플 녹음; `default` 내장된 것 입니다. |
| `root-class` | 줄 | 텅 비어 있습니다. | — | 그림을 그리는 요소에 대한 CSS 수업. |
| `root-style` | 줄 | 텅 비어 있습니다. | — | 예를 들면, 그림에 대한 자신의 스타일, 예를 들어 `max-width: 20rem`. |

HTML 속성에는 같은 이름의 camelCase 요소 프로퍼티가 대응합니다. 예: `icon-start` → `iconStart`. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 방법 | 돌아오는 것 | 동작 |
|:---|:---|:---|
| `select(id: any)` | 객체 | 선택 기능을, 클릭과 유사하게 구현합니다. ID를 제거하면 선택 기능이 작동하지 않습니다. 알 수 없는 블록에 대한 선택은 항목에서 적용되지 않습니다. |
| `setWidth(value: string)` | 객체 | 너의 너비 설정을 변경하는 기능; 제시된 너비 중 다른 너비를 선택했을 경우, 이미 선택된 너비를 유지합니다. |
| `reveal(id: any)` | 객체 | 캔버스에 표시되는 블록, ID 없이 – 선택된 블록, 알 수 없는 경우, 변경되지 않음. |
| `refresh()` | 객체 | 변경 사항이 발생하면, 프레임을 다시 측정하고 오버레이를 업데이트합니다 (변경 사항을 알리지 않은 경우). |

### 이벤트

이벤트는 그 자체 요소에 와서 발생; 이름의 구문 - [일반 사전](/ko/guide/smart-components/names/). 기본 요소의 일반적인 이벤트 - [구성 요소 모델](/ko/guide/smart-components/model/#기본-인터페이스)의 장에서.

| 이벤트 | `detail` | 그가 올 때 |
|:---|:---|:---|
| `sf-mail-canvas-select` | `{ ids: array, id: any }` | 선택된 블록: {ids, id}. 선택되지 않은 경우, id는 비어 있습니다. |
| `sf-mail-canvas-hover` | `{ id: any }` | 이 블록 위에 표시: {id}. {id}이 없는 경우, 아무것도 표시되지 않습니다. |
| `change` | `{ value: string, previous: string }` | 새 너비가 적용되었습니다. {value, previous}. |
| `sf-mail-canvas-apply` | `{ action: string, scope: any, ids: array }` | 이 블록에 대해 다음과 같은 작업이 선택되었습니다: {action, scope, ids}. |
| `sf-mail-canvas-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy" }` | 다음 위치에 블록을 요청했습니다: {부모, 슬롯, 인덱스, 아이템, 시작, 모드}. |
| `sf-mail-canvas-move` | `{ ids: array, id: any, parent: any, position: number, slot: string }` | 이 블록을 이 위치로 이동합니다: {ids, id, 부모, 위치, 슬롯}. |
| `sf-mail-canvas-edit` | `{ id: any, value: string, previous: string }` | 현재 이 노드의 텍스트는 다음과 같습니다: {id, value, 이전}. 취소하면 텍스트가 다시 돌아옵. |
| `sf-mail-canvas-draw` | 빈 객체 | 아직도 측정되지 않은 새 편지입니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-mail-canvas>`, 계약 `smart.mail-canvas` 버전 `1.1.10` |
| 배포 | `mail` 패키지(`SF_BOOT_CONFIG.packages.mail`) |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 임시: 향후 버전에서 변경될 수 있습니다. 앱을 포트를 통해 연결했을 때만 작동합니다. |
| 접근성 | 페이지 영역에서 읽히는 방식입니다. 컴포넌트가 자체적으로 이름을 설정합니다. 키보드에서: `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `Esc`. |
| 소스 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas` |
| 클래스 규칙 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-canvas/rule.js#name=cl-mail-canvas` |
