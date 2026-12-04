---
title: "메일 속성 패널"
description: "애플리케이션 데이터로 메일 편집기의 작업 버튼이 있는 헤더, 탐색 경로, 탭, 섹션과 필드를 표시합니다."
---

# 메일 속성 패널

:badge[sf-mail-inspector]{variant=outline scheme=on-surface size=1/2} :badge[1.1.5]{variant=outline scheme=on-surface size=1/2}

특성 패널은 편집자의 오른쪽 열이며, 사람이 선택한 블록을 설정합니다 : 작업 제목, 경로, 탭, 섹션 및 편집자의 모든 종류의 필드.이 형식은 데이터에서 그려집니다. `<sf-mail-inspector>` 패널은 편지, 저장소, 주소 규칙을 모르고 아무것도 확인하지 않습니다 : 애플리케이션은 사람의 언어로 모든 것을 전달합니다 - 의미, 오류, 힌트 및 각 필드의 채우기 - 사람이 한 것을 듣고 양식을 반환합니다.

**`mail` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI Mail](/ko/sets/mail/) 세트(`simai/ui-mail`, npm `@simai-studio/mail`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트 릴리스의 컴포넌트별 버전은 [메일](/ko/sets/mail/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/mail-inspector/overview" label="버튼 : 모든 종류의 필드"}
:::

## 마크업

레이아웃에는 태그와 속성만 사용되며, 데이터는 사람이 이해할 수 있는 방식으로 스크립스로 전달됩니다.

## 변형

### 메일: 탭과 첫 탭의 입력 필드

:::example {id="smart-components/mail-inspector/letter" label="메일: 탭과 첫 탭의 입력 필드"}
:::

### 목록 항목: 경로와 상위 단계

:::example {id="smart-components/mail-inspector/item" label="목록 항목: 경로와 상위 단계"}
:::

## 동작

### 데이터

```js
panel.setAttribute('heading', '버튼');
panel.setAttribute('heading-icon', 'smart_button');
panel.setAttribute('form-key', 'b7');        // 이건 어떤 형태인가: id 블록
panel.headActions = ['duplicate', 'delete']; // 또는 ['replace'] 헤더와 푸터에서
panel.levels = [{text: '버튼'}, {text: '고급'}];
panel.notice = {text: '수신 사유와 구독 취소 링크는 메일 설정에 있습니다..', action: '메일 설정 열기'};
panel.sections = [
  {key: 'button:content', title: '콘텐츠', fields: [
    {kind: 'text', path: '/text', label: '텍스트', value: '자세히', required: true},
    {kind: 'link', path: '/url', label: '링크', value: 'htt', placeholder: 'https://', error: '주소가 필요합니다. https://'},
  ]},
  {key: 'button:look', title: '스타일', fields: [
    {kind: 'select', path: '/tone', label: '톤', value: '', options: [{value: '', text: '— 아니요. —'}, {value: 'accent', text: '강조'}]},
  ]},
];
```

`path`의 길은 필드 주소이며, 이벤트가 발생합니다; 요소는 이해하지 못합니다. 형식은 새로운 덩어리로 전달됩니다 : 그래서 요소는 호스트가 대답 한 것을 알게됩니다.

### 필드

일반 : `kind`, `path`, `label`, `value`, `error`, `hint`, `placeholder`, `required`, `disabled`.

| `kind` | 이게 뭐죠? | 자신의 |
|:---|:---|:---|
| `text` | `sf-input` | `inputmode`, `inheritedValue`, `ariaLabel` |
| `multiline` | `sf-input-textarea`2개에서 12개까지 늘어난다. | `inheritedValue`, `ariaLabel` |
| `link` | `sf-input` 주소를 위한 | 마치 U `text` |
| `number` | `sf-input` 디지털 키보드 | 마치 U `text`; `inputmode: 'decimal'` 가격에 대하여 |
| `select` | `sf-dropdown` | `options: [{value, text}]`; `value: ''` ‘아무것도’ 선택 |
| `switch` | `sf-switch` | `value` - 논리적 |
| `group` | 이름으로 한 쪽의 밭, 가격으로 한 쪽의 밭 | `rows: [[필드 , 필드], [필드]]`두 개의 숫자는 쌍으로 나온다. |
| `image` | `sf-input-image` | `value: {value, label, mime, size, href}` 또는 `null`, `accept`, `emptyText`, `ariaLabel`, `choices: [{value, text}]`, `chooseLabel`, `choosePlaceholder` |
| `items` | 목록에 대한 `sf-sortable` | `items: [{label, problem, fields}]`, `open`, `min`, `max` |

`hint` — 이 텍스트는 화면의 필드 안에서 브랜드의 의미를 전달합니다. 빈 필드 안에서의 브랜드 의미는 `inheritedValue` 입니다.

### 입력한 텍스트

요소의 중요성은 확인되지 않습니다 : `change` 호스트가 그것을 받아들이지 않았다면, 그는이 필드에 전달합니다. `error`땅은 사람을 빼앗아가는 것을 지키고, `error` 촬영하지 않습니다. 촬영은 사람이 인쇄하는 필드를 만지지 않습니다 : 초점과 코어가 위치에 남아 있으며 초점을 유지하는 필드는 전혀 기록되지 않습니다. 사람이 실수없이 필드를 떠날 때 필드는 호스트의 값을 표시합니다. `value` 필요하지 않습니다 : 흑인 형태 (다른 블록 및 반대로)보다 오랫동안 흑인을 보관하는 호스트는 그것을 전달합니다. `value` 함께 와 `error`.

`form-key` — 이것은 어떤 형태인가요. 형태가 변하면 새로운 형태가 그려지고, 이전의 내용은 사라지므로, 하나의 블록의 `/title` 필드는 다른 필드에 적용되지 않습니다.

### 섹션

한 섹션은 단순한 필드, 제목이 없습니다. 몇 가지 공개 - 유형의 상태 : 요소는 그것을 스스로 만들고, 보고 `toggle` 닫힌 목록을 유지하고 있습니다. `closedSections`메모리 - 섹션의 열쇠, 그래서 열쇠는 `button:look` 모든 버튼을 닫는 것을 기억합니다; 더 오래 기억하는 호스트는 목록을 다시 전달합니다.

### 탭과 호스트 패널

`tabs: [{id, label, slot}]`, 표시 - `tab`; 사람의 선택 요소는 `tab`에 기록하고 이벤트를보고 호스트는 다른 이름을 할 수 있습니다. `slot`없이 삽입은 형태를 보여줍니다 (`sections`). `slot`의 삽입은 호스트 패널을 보여줍니다 : "브랜드", "그림" 및 "버전" 삽입 내용은이 요소의 필드가 아니라 편집자 패널입니다.

```html
<sf-mail-inspector id="panel">
  <div slot="brand" class="brand-panel">…</div>
</sf-mail-inspector>
```

새로운 패널은 `panel.setSlot('brand', node)`를 통해 전송됩니다.

### 경로와 Escape 키

`levels` - 위에서 아래로의 길, 마지막 수준 - 사람은 지금. 두 레벨 이상이 길을 그려; 하나는 그리지 않고, 그에게 제목이있다. 형태의 탈출은 마지막보다 높은 레벨을 요구합니다 : 한 레벨에서 `index`는 `-1`, "그림을 넘어" (블록에서 - 편지 매개 변수). 레벨 없이는 탈출 처리되지 않습니다. 열린 목록, 메뉴, 창 및 탐색은 탈출 자신을 차지합니다.

### 이미지

필드는 아무것도 다운로드하지 않습니다. `attach` 호스트는 파일을 저장하고 보존 된 `value`를 전송합니다; 파일이 도착하지 않으면 - 이전 `value` 및 `error`, 필드는 다시 이전 이미지를 표시합니다. 필드에있는 버튼이 있으므로 항목은 이미지를 반환하고 왜, 그리고 이벤트가 헬트가되지 않습니다. 잘못된 형식 항목은 또한 설명합니다. `choices`에서 선택하는 것은 선택한 의미를 가진 `change`입니다.

### 이벤트

| 이벤트 | 발생 시점 | `detail` |
|:---|:---|:---|
| `change` | 필드; `typed` — 키보드로 입력됨. 소중한 이름이 가장 중요한 위치로 전송됨. 자체 `input` 및 `change` 필드는 외부로 출력되지 않습니다. | `{path, value, typed}` |
| `sf-mail-inspector-attach` | 파일이 선택되거나 이미지에 던져진다. | `{path, files}` |
| `sf-mail-inspector-detach` | ‘필요 없는 이미지’에서 삭제 | `{path}` |
| `sf-mail-inspector-toggle` | 닫힌 또는 열려 있는 섹션 | `{key, open}` |
| `sf-mail-inspector-level` | 도로를 눌러, 탈출 | `{index}` |
| `sf-mail-inspector-tab` | 선택된 기부 | `{id}` |
| `sf-mail-inspector-notice-action` | 메시지 버튼 | `{}` |
| `sf-mail-inspector-duplicate` | 제목으로 ‘두 번’ | `{}` |
| `sf-mail-inspector-delete` | 제목으로 ‘제거’ | `{}` |
| `sf-mail-inspector-replace` | ‘변경’은 제목으로 바뀌는 것이다. | `{}` |
| `sf-mail-inspector-item-toggle` | 첨부 파일 : 호스트가 전달 `open` 다시 돌아오는 | `{path, index, open}` |
| `sf-mail-inspector-item-add` | “제목 추가” | `{path}` |
| `sf-mail-inspector-item-move` | 끌어 놓기, Alt+방향키, ⋯ | `{path, from, to}` |
| `sf-mail-inspector-item-duplicate` | ‘두 번’ 하다 | `{path, index}` |
| `sf-mail-inspector-item-delete` | 밑으로 ‘내가’ | `{path, index}` |

### 작업

| 행동 | 동작 | 답변 |
|:---|:---|:---|
| `duplicate`, `delete`, `replace` | 제목의 버튼처럼 | `applied`; `refused unknown` |
| `level-up` | 탈출하는 방법 | `applied`; `refused top` |
| `go-to-level {index}` | 길을 걷는 것처럼 | `applied`; `refused unknown` |
| `open-tab {id}` | 기부금을 요청합니다. | `applied`; `refused unknown` |
| `toggle-section {key}` | 제목으로 섹션 | `applied`; `refused unknown` |
| `item-toggle {path, index}` | 요소를 밝히는 방법 | `applied`; `refused unknown` |
| `item-add {path}` | ‘제품을 추가하는 방법’ | `applied`; `refused unknown`, `full` |
| `item-move {path, index, to}` 또는 `{path, index, by}` | 이동하라고 요청합니다. | `applied`; `refused unknown`, `unchanged` |
| `item-duplicate {path, index}` | 복사본을 요청합니다. | `applied`; `refused unknown`, `full` |
| `item-delete {path, index}` | 삭제하시기 바랍니다. | `applied`; `refused unknown`, `least` |
| `focus-item {path, index}` | 렌더링한 뒤 요소에 포커스를 둡니다. | `applied`; `refused unknown` |

## 접근성

항목에서 Enter 또는 스페이스 키로 열고, Alt+방향키로 위치를 바꾸면 상태 줄에서 새 위치를 알려 줍니다. Shift+F10으로 ⋯ 메뉴를 엽니다. 목록 작업 후 호스트가 목록을 다시 전달하면 변경된 항목으로 포커스가 이동합니다. ⋯에는 ‘항목 작업: &lt;이름&gt;’이라는 이름이 있으므로 항목마다 구별해서 들을 수 있습니다.

## 레퍼런스

### 속성

| 아트리브 | 종류 | 기본값 | 중요성 | 동작 |
|:---|:---|:---|:---|:---|
| `heading` | 줄 | 텅 비어 있습니다. | — | 편집 대상은, 인간의 언어로 말하면, 패널의 제목입니다. |
| `heading-icon` | 줄 | 텅 비어 있습니다. | — | 제목 앞에 있는 아이콘 |
| `form-key` | 줄 | 텅 비어 있습니다. | — | 이 형태(예: 블록 ID)가 변경되면, 해당 형태는 다시 그려지고, 이전 형태에 입력된 텍스트는 사라집니다. |
| `tab` | 줄 | 텅 비어 있습니다. | — | 빈 탭은 ID로 표시되며, 빈 탭은 첫 번째입니다. |
| `levels` | 목록 : 객체 | `[]` | — | 상향 진행: [{text}], 현재 위치를 나타내는 마지막 레벨. 두 개 이상을 경로로 표시합니다. 하나는 표시되지 않지만, Escape는 그 위에 있는 것을 요청합니다. |
| `head-actions` | 목록 | `[]` | — | 제목과 관련된 작업, 순서대로: 중복, 삭제, 대체 중 하나를 선택 |
| `notice` | 객체 | `{}` | — | "{텍스트, 동작}. 동작과 함께, 이 이름으로 된 버튼이 있으며, 이 버튼은 notice-action을 전송합니다." |
| `tabs` | 목록 : 객체 | `[]` | — | 플래그: {id, 레이블, 슬롯}. 슬롯에 해당하는 플래그는 해당 슬롯의 앱 패널을 표시합니다. 그렇지 않으면 폼(섹션)을 표시합니다. 비어 있으면 폼 없이 폼을 표시합니다. |
| `sections` | 목록 : 객체 | `[]` | — | 형식: {키, 제목, 필드}. 특정 필드는 별도로 표시되며, 다른 필드는 자체적으로 표시됩니다. 필드: {종류, 경로, 레이블, 값, 오류, 힌트, 자리 표시, 필수, 비활성 등}; 각 종류는 x-registry.contracts.field에서 정의됩니다. |
| `closed-sections` | 목록 | `[]` | — | 해당 사용자가 닫은 섹션의 키. 이 요소는 목록을 자동으로 업데이트합니다. 두 형태 모두에 공통으로 사용되는 키는 양쪽 모두 기억합니다. |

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
| `duplicate()` | 객체 | 동일한 기능인 “복제”를 수행하지만, 머리 관련 동작이 제안되지 않는 경우. |
| `delete()` | 객체 | 동일한 기능인 "삭제"를 수행하지만, 필요한 경우에만 적용합니다. |
| `replace()` | 객체 | 동일한 기능인 “옵션 변경…”을 거부합니다. 만약 이 기능이 제공되지 않는 경우. |
| `levelUp()` | 객체 | Escape와 같습니다. 위 단계가 없으면 refused top을 반환합니다. |
| `goToLevel(args: object)` | 객체 | 경로를 누른 것과 같습니다. 없으면 refused unknown을 반환합니다. |
| `openTab(args: object)` | 객체 | 알 수 없는 상태에서, 탭을 요청하고, 누르듯이 전송하지만, 앱은 다시 탭을 반환합니다. |
| `toggleSection(args: object)` | 객체 | 해당 섹션을 열거나 닫고, 제목과 동일하게 작동합니다. (알 수 없는 경우). |
| `itemToggle(args: object)` | 객체 | 원칙은 ‘Refused Unknown’이다. |
| `itemAdd(args: object)` | 객체 | 는 "제목을 추가"; refused unknown, full. |
| `itemMove(args: object)` | 객체 | 요소의 위치를 변경하거나 몇 칸 이동하도록 요청했지만, 결과는 알 수 없었고 그대로 유지되었습니다. |
| `itemDuplicate(args: object)` | 객체 | ⋯의 ‘복제’와 같습니다. refused unknown 또는 full을 반환할 수 있습니다. |
| `itemDelete(args: object)` | 객체 | ⋯의 ‘삭제’와 같습니다. refused unknown 또는 least를 반환할 수 있습니다. |
| `focusItem(args: object)` | 객체 | 렌더링 후 특정 요소를 집중적으로 보여주기; 경로 정보가 없는 경우. |

### 이벤트

이벤트는 그 자체 요소에 와서 발생; 이름의 구문 - [일반 사전](/ko/guide/smart-components/names/). 기본 요소의 일반적인 이벤트 - [구성 요소 모델](/ko/guide/smart-components/model/#기본-인터페이스)의 장에서.

| 이벤트 | `detail` | 그가 올 때 |
|:---|:---|:---|
| `change` | `{ path: string, value: string, typed: boolean }` | 이 필드의 값은 {path, value, typed}입니다. |
| `sf-mail-inspector-attach` | `{ path: string, files: array }` | 이 필드에 대한 파일을 저장하십시오: {path, files}. |
| `sf-mail-inspector-detach` | `{ path: string }` | 이 필드의 이미지를 삭제하십시오 : {path}. |
| `sf-mail-inspector-toggle` | `{ key: any, open: boolean }` | 이 섹션은 이제 열려 있거나 닫혀 있습니다: {key, open}. |
| `sf-mail-inspector-level` | `{ index: number }` | 이 길을 가는 길은 이 길을 가는 길이다. |
| `sf-mail-inspector-tab` | `{ id: any }` | 이 문서가 선택되었습니다 : {id} |
| `sf-mail-inspector-notice-action` | 빈 객체 | 메시지 버튼을 누릅니다. |
| `sf-mail-inspector-duplicate` | 빈 객체 | 편집되는 것에 대한 복사본을 작성합니다. |
| `sf-mail-inspector-delete` | 빈 객체 | 편집되는 것을 삭제합니다. |
| `sf-mail-inspector-replace` | 빈 객체 | 다른 편집을 하시는 분이 계시다. |
| `sf-mail-inspector-item-toggle` | `{ path: string, index: number, open: boolean }` | 이 항목을 열거나 닫습니다: {path, index, open}. |
| `sf-mail-inspector-item-add` | `{ path: string }` | 이 목록에 항목을 추가하십시오 : {path}. |
| `sf-mail-inspector-item-move` | `{ path: string, from: number, to: number }` | 이 목록에 있는 항목을 이동하십시오: {path, from, to}. |
| `sf-mail-inspector-item-duplicate` | `{ path: string, index: number }` | 이 항목의 복사본을 작성하십시오: {path, index}. |
| `sf-mail-inspector-item-delete` | `{ path: string, index: number }` | 이 항목을 제거하십시오 : {path, index} |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-mail-inspector>`, 계약 `smart.mail-inspector` 버전 `1.1.5` |
| 배포 | `mail` 패키지(`SF_BOOT_CONFIG.packages.mail`) |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 임시: 향후 버전에서 변경될 수 있습니다. 앱을 포트를 통해 연결했을 때만 작동합니다. |
| 접근성 | 롤 `form`; 구성 요소의 이름은 스스로 설정; 키보드에서: `Tab`, `Esc`, `Enter`, `실패`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Shift+F10`. |
| 소스 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector` |
| 클래스 규칙 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-inspector/rule.js#name=cl-mail-inspector` |
