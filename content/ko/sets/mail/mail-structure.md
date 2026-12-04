---
title: "메일 구조"
description: "메일 설정, 메일에 표시되는 순서에 따른 블록 행과 블록을 추가할 수 있는 수단을 제공합니다. 메일 수정은 애플리케이션이 수행합니다."
---

# 메일 구조

:badge[sf-mail-structure]{variant=outline scheme=on-surface size=1/2} :badge[1.1.2]{variant=outline scheme=on-surface size=1/2}

이 구조는 편지 편집기에서 편지를 목록 형태로 보여줍니다: 편지의 파라미터, 각 블록의 순서, 그리고 블록을 추가하는 방법. 이 구조 `<sf-mail-structure>`은 편지를 저장하거나 변경하지 않습니다. 대신, 사용자가 요청한 내용을 알려주고, 애플리케이션이 해당 내용을 실행하고 결과를 반환합니다.

**`mail` 세트 컴포넌트입니다.** SIMAI Framework 릴리스와 별도로 [SIMAI Mail](/ko/sets/mail/) 세트(`simai/ui-mail`, npm `@simai-studio/mail`)에 포함되며 [Pro](/ko/sets/licence/) 라이선스가 적용됩니다. 세트 릴리스의 컴포넌트별 버전은 [메일](/ko/sets/mail/#세트-릴리스)에서 확인할 수 있습니다.

## 예제

:::example {id="smart-components/mail-structure/overview" label="선택된 제목"}
:::

## 마크업

레이아웃에는 태그와 속성만 사용되며, 데이터는 사람이 이해할 수 있는 방식으로 스크립스로 전달됩니다.

## 변형

### 메일 설정을 선택한 상태

:::example {id="smart-components/mail-structure/settings" label="메일 설정을 선택한 상태"}
:::

## 상태

### 블록이 없는 메일

:::example {id="smart-components/mail-structure/empty" label="블록이 없는 메일"}
:::

## 동작

### 데이터

```js
structure.rows = [
  {id: 'b1', title: '헤더 · 로고', icon: 'image', family: 'header'},
  {id: 'b2', title: '제목', summary: '가을 뉴스레터', icon: 'title'},
  {id: 'b5', title: '푸터 · 기본', icon: 'view_agenda', family: 'footer'},
];
structure.setAttribute('selected', 'b2');
structure.inserterItems = [{type: 'heading', label: '기본'}, {value: 'text', label: '텍스트', icon: 'notes'}];
```

`selected` 빈 - 편지 매개 변수가 선택되었습니다. `inserterItems` 라인 사이에 삽입점이 없습니다.

### 헤더와 푸터

`family`의 라인은 고정되어 있습니다 : 그것은 핸드백 대신 벨이, 그것은 움직이지 않습니다, 복사하지 않고 제거되지 않습니다, 그리고 행동은 `refused pinned`에 해당하고 상태 라인에 대해 말합니다. 아무것도 헤더 앞과 지하철 후에 서있다 : 끌기 또는 삽입이 그곳을 목표로하는 경우, `index` 이벤트 - 가장 가까운 허용 장소. 다른 블록이없는 경우, "첫 번째 블록을 추가"카드는 지하철 앞에 서 있고 별도의 라인 "블록을 추가"가 없습니다.

### 이벤트

| 이벤트 | 발생 시점 | `detail` |
|:---|:---|:---|
| `sf-mail-structure-select` | 문자열 또는 이메일의 매개변수; 빈 `id` — 매개변수, `keyboard` — 키보드 단축키로 선택 | `{id, keyboard}` |
| `sf-mail-structure-move` | 끌어 놓기, Alt+방향키, ⋯ | `{id, index}` |
| `sf-mail-structure-insert` | 라인 사이의 삽입점 | `{type, index}` |
| `sf-mail-structure-add` | “블록 추가”; 장소는 호스트를 선택합니다. | `{}` |
| `sf-mail-structure-duplicate` | ‘두 번’ 하다 | `{id}` |
| `sf-mail-structure-delete` | ⋯ 메뉴의 ‘삭제’ 또는 Delete 키 | `{ids: [id], id}` |
| `sf-mail-structure-replace` | “바닥을 바꾸어라”는 헤더 또는 헤더로 | `{family}` |

### 작업

| 행동 | 동작 | 답변 |
|:---|:---|:---|
| `select {id}` | 라인으로 선택하는 방법 | `applied`; `refused unknown` |
| `move {id, index}` 또는 `{id, by}` | 이동하라고 요청합니다. | `applied`; `refused unknown`, `pinned`, `unchanged` |
| `insert {type, index}` | 새로운 블록을 요구합니다. | `applied`; `refused unknown` |
| `add` | ‘블록을 추가하는 방법’ | `applied` |
| `duplicate {id}` | 복사본을 요청합니다. | `applied`; `refused unknown`, `pinned` |
| `delete {id}` | 삭제하시기 바랍니다. | `applied`; `refused unknown`, `pinned` |
| `replace {id}` | 다른 장소를 요청합니다. | `applied`; `refused unknown`, `not-pinned` |

## 접근성

처음에는 파라미터 행이 표시되고, 그 뒤에는 — 선택된 행에 대한 Tab 키 하나. 화살표, Home 및 End 키는 행을 이동합니다. Enter 키와 스페이스바는 선택하고, Alt 키와 화살표는 이동시키고, Delete 키는 삭제하며, Shift+F10 키는 ⋯를 표시합니다. ⋯의 이름은 “블록과의 작업”입니다.
<제목>», 따라서 두 문장은 완전히 다르게 들립니다. 선택된 문장이 표시되었습니다.
`aria-current`뿐만 아니라 색깔이 아니다.

## 레퍼런스

### 속성

| 아트리브 | 종류 | 기본값 | 중요성 | 동작 |
|:---|:---|:---|:---|:---|
| `selected` | 줄 | 텅 비어 있습니다. | — | 선택된 블록; 빈 - 편지 매개 변수가 선택되었습니다. |
| `rows` | 목록 : 객체 | `[]` | — | 블록들이 작성 순서대로 표시되며, 각 블록 내의 정보는 다음과 같습니다: {id, 제목, 요약, 아이콘, 가족}. “가족”은 각 편지에 존재하는 헤더와 푸터의 위치를 나타내며, 이는 이동하지 않고 다른 내용과 겹치지 않습니다. |
| `inserter-items` | 목록 : 객체 | `[]` | — | 삽입 지점을 sf-sortable 형태로 제공하는 형식: {값, 레이블, 아이콘, 설명, 키워드}와 {type: 'heading', 레이블}. 빈 경우, 삽입 지점 없음. |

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
| `select(id: any)` | 객체 | 선택하는 블록은 해당 문자열에 따라; ID가 없는 경우, 이메일의 파라미터를 선택합니다. 알 수 없는 블록에 대한 데이터에 없는 블록의 경우. |
| `move(id: any, index: number, by: number)` | 객체 | 블록을 index 또는 by 값으로 이동하면서, 고정된 위치 사이를 유지합니다. 특정 위치의 경우, 고정된 상태로 유지하며 변경되지 않습니다. |
| `insert(type: any, index: number)` | 객체 | 새로운 블록을 요청하며, 제시된 것들 중 없는 형태를 사용하기 위함으로 거부됨. |
| `add()` | 객체 | 블록을 추가하는 방법을 요청합니다. |
| `duplicate(id: any)` | 객체 | 블록의 복사본을 요청; 장소 - refused pinned. |
| `delete(id: any)` | 객체 | 삭제 요청: "delete" 명령을 보냈습니다. 위치에 대한 요청은 거부되었습니다. |
| `replace(id: any)` | 객체 | 다른 방식으로 고정된 위치를 요청합니다. (블록에 대한 요청: 고정되지 않은 상태) |

### 이벤트

이벤트는 그 자체 요소에 와서 발생; 이름의 구문 - [일반 사전](/ko/guide/smart-components/names/). 기본 요소의 일반적인 이벤트 - [구성 요소 모델](/ko/guide/smart-components/model/#기본-인터페이스)의 장에서.

| 이벤트 | `detail` | 그가 올 때 |
|:---|:---|:---|
| `sf-mail-structure-select` | `{ id: any, keyboard?: boolean }` | 선택된 블록: {id, 키보드}. 빈 id는 이메일의 파라미터입니다. |
| `sf-mail-structure-move` | `{ id: any, index: number }` | 이 블록을 이곳으로 이동하십시오: {id, index}. |
| `sf-mail-structure-insert` | `{ type: any, index: number }` | 이 위치에 같은 종류의 새로운 블록을 추가합니다: {type, index}. |
| `sf-mail-structure-add` | 빈 객체 | 블록을 요청; 위치는 애플리케이션을 선택합니다. |
| `sf-mail-structure-duplicate` | `{ id: any }` | 이 블록의 복사본을 작성하십시오 : {id}. |
| `sf-mail-structure-delete` | `{ ids: array, id: any }` | 이 블록을 제거하십시오 : {ids: [id], id}. |
| `sf-mail-structure-replace` | `{ family: any }` | 이 장소의 다른 옵션을 요청했습니다 : {family}. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-mail-structure>`, 계약 `smart.mail-structure` 버전 `1.1.2` |
| 배포 | `mail` 패키지(`SF_BOOT_CONFIG.packages.mail`) |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 임시: 향후 버전에서 변경될 수 있습니다. 앱을 포트를 통해 연결했을 때만 작동합니다. |
| 접근성 | 다음과 같이 표시됩니다: 목록 형식으로 읽어집니다. 각 구성 요소는 자동으로 제목을 지정합니다. 키보드에서: `Tab`, `Enter`, `실패`, `↑`, `↓`, `Home`, `End`, `Alt+ArrowUp`, `Alt+ArrowDown`, `Delete`, `Shift+F10`. |
| 소스 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure` |
| 클래스 규칙 | `simai/ui-mail@2cc3c5454ba2af6c0604aff9d0d92797ba6a6bec:package/src/smart/mail-structure/rule.js#name=cl-mail-structure` |
