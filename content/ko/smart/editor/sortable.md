---
title: "드래그 앤 드롭"
description: "마우스, 터치 또는 키보드로 항목 순서를 바꾸고 목록 간에 이동하거나 라이브러리에서 복사합니다."
---

# 드래그 앤 드롭

:badge[sf-sortable]{variant=outline scheme=on-surface size=1/2} :badge[1.7.6]{variant=outline scheme=on-surface size=1/2}

드래그로 목록의 항목을 재정렬하고 같은 그룹에 속한 다른 목록으로 옮기거나 라이브러리에서 복사할 수 있습니다. 마우스, 펜, 터치, 키보드를 지원합니다. 컴포넌트는 사용자의 의도를 알리고 페이지와 데이터는 앱이 변경합니다.

## 예제

:::example {id="smart-components/sortable/overview" label="두 열의 작업 목록"}
:::

## 마크업

목록에는 그룹, 음성 안내에 사용할 이름, `id`가 있는 항목이 필요합니다.

```html
<sf-sortable id="todo" group="tasks" label="할 일">
  <div data-sf-sortable-item="brief"><span data-sf-sortable-handle aria-hidden="true">⠿</span>요구 사항 정리</div>
  <div data-sf-sortable-item="layout"><span data-sf-sortable-handle aria-hidden="true">⠿</span>시안 그리기</div>
</sf-sortable>
```

목록 항목은 `data-sf-sortable-item="<id>"`가 있는 자손이며 `id` 값이 이벤트로 전달됩니다. 항목 안에 `data-sf-sortable-handle` 핸들을 두면 해당 위치에서만 드래그할 수 있고 터치 대상도 분명해집니다. `drag_indicator` 아이콘이 있는 `sf-button-icon`가 적합합니다. 핸들은 바로 드래그할 수 있고 드래그 없이 누르면 ‘위로 · 아래로 · 맨 앞으로 · 맨 뒤로’ 메뉴(`sf-menu-context`)가 열립니다. 메뉴 선택도 드래그와 같은 `sf-sortable-move`를 보내고 같은 문구로 안내합니다. 목록 양 끝에서 사용할 수 없는 항목은 비활성 상태로 자리를 유지합니다. 선택 후 포커스는 이동한 행의 핸들로 돌아갑니다.

핸들이 없으면 항목 전체를 드래그합니다. 마우스는 즉시, 터치는 0.5초간 길게 누른 후 시작합니다. 일반적인 손가락 이동은 페이지를 스크롤합니다. 나중에 추가한 항목도 자동으로 드래그할 수 있습니다. 페이지에 `sf-sortable`가 나타나면 SIMAI Framework 로더가 필요한 코드를 불러옵니다.

## 변형

### 놓을 위치 미리 보기

포인터로 항목을 끌면 기본적으로 목록에서 항목이 떠오르고 대상 위치에 그 크기의 윤곽이 나타나며 이웃 항목이 비켜납니다(`preview="silhouette"`). `preview="line"`는 목록을 유지하고 삽입 위치에 가는 선을 그립니다. 두 열의 필드처럼 그리드로 줄바꿈되는 목록에서는 읽는 순서에 따라 한 셀을 차지합니다. 키보드 이동과 외부 대상에는 항상 선을 표시합니다.

:::example {id="smart-components/sortable/preview" label="윤곽과 선"}
:::

### 방향

`orientation="horizontal"`는 항목이 가로로 나열되어 포인터 위치를 기준으로 삽입 위치를 가로 방향으로 계산한다는 뜻입니다. 실제 배치는 클래스가 지정합니다.

:::example {id="smart-components/sortable/orientation" label="가로 태그 행"}
:::

## 동작

### 그룹과 라이브러리

`group`는 `^[a-z][a-z0-9-]{0,31}$` 패턴을 따르는 목록 그룹 이름입니다. 같은 그룹의 목록 간에 항목을 옮길 수 있습니다. 다른 그룹에서도 받으려면 `accepts`에 그룹 이름을 공백으로 구분해 지정하세요.

`mode="copy"`는 목록을 라이브러리로 만듭니다. 항목은 원래 위치에 남고 이벤트가 `mode: 'copy'`를 전달합니다. 라이브러리는 드롭 대상이 아닙니다. 편집기 캔버스에서 복사본을 받으려면 [편집기 오버레이](/ko/smart/editor/composition-overlay/)의 `accepts` 속성을 사용합니다.

### `sf-sortable-move` 이벤트

항목을 놓으면 대상 목록이 `event.detail`를 담은 `sf-sortable-move`를 보냅니다.

| 필드 | 콘텐츠 |
|:---|:---|
| `item` | `data-sf-sortable-item`에서 가져온 항목의 `id` |
| `from` | 원본 목록의 `id`. `id`가 없으면 `group` |
| `to` | 대상 목록의 `id`. `id`가 없으면 `group` |
| `index` | 대상 목록에서의 최종 위치 |
| `mode` | `move` 또는 `copy` |

`index`는 이미 최종 위치입니다. 원본 목록에서 항목을 제거한 뒤 앱이 다시 계산할 필요가 없습니다. 앱이 변경을 거부하면 그대로 두세요. 컴포넌트는 DOM을 직접 변경하지 않습니다.

`sf-sortable-state`는 세션 상태 `{state, item}`를 알립니다. `state`는 항목을 집을 때 `picked`, 세션이 끝날 때 `dropped` 또는 `cancelled`입니다.

```js
document.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  // 예상 리비전을 확인해 자체 모델에 적용합니다. 거부되면 기존 상태를 유지합니다.
});
```

### 호스트에서 목록 다시 렌더링하기

컴포넌트가 의도를 전달하면 호스트가 목록을 다시 그립니다. 음성 안내와 포커스를 유지하려면 다음 사항을 지키세요.

1. **각 목록에 고유한 `id`를 지정하세요.** `from`와 `to`는 목록의 `id`입니다. `id` 없는 목록만 그룹 이름을 대신 전달하므로 그룹 이름으로 개별 목록을 찾을 수 없습니다.
2. **목록 전체가 아닌 항목만 다시 그리세요.** 목록의 자식에는 컴포넌트가 유지하는 `aria-live` 안내 영역과 항목이 `aria-describedby`로 참조하는 설명이 있습니다. `data-sf-sortable-item`가 있는 항목만 교체하세요. 호스트가 `replaceChildren()` 등으로 전체를 비우더라도 컴포넌트는 같은 설명 `id`를 사용해 두 노드를 복원합니다.
3. **키보드 조작 후 포커스는 자동으로 복원됩니다.** 키보드로 놓으면 두 프레임 뒤 대상 목록에서 같은 `id`를 가진 항목으로 포커스를 옮깁니다. 현재 포커스가 `body`일 때만 이렇게 하므로 호스트가 직접 지정한 포커스를 방해하지 않습니다.

```js
list.addEventListener('sf-sortable-move', (event) => {
  const {item, from, to, index, mode} = event.detail;
  if (!model.apply({item, from, to, index, mode})) return; // 거부됨: 변경하지 않음
  for (const element of list.querySelectorAll('[data-sf-sortable-item]')) element.remove();
  list.append(...model.items(to).map(renderItem));          // 안내 영역 유지
});
```

### 삽입 지점

`inserter-items` 또는 `inserterItems` 프로퍼티로 삽입 지점을 활성화합니다. 항목 사이와 목록의 처음과 끝에 있는 ‘+’를 누르면 지정한 유형을 검색하는 삽입기가 열립니다. 한 항목은 `{value, label, icon, caption, keywords, disabled}`이며 `{type: "heading", label}`와 `{type: "separator"}`로 그룹화합니다. 항목 선택 시 `index`, `item`, `to`를 담은 `sf-sortable-insert` 이벤트가 발생합니다. 앱이 항목을 생성해 목록을 다시 그립니다. `preventDefault()`를 호출하면 삽입을 거부하고 삽입기를 열린 채 유지합니다. `inserter-items`가 없으면 삽입 지점이 없습니다.

키보드에서 삽입 지점은 목록의 마지막 `Tab` 정지점입니다. 방향키로 위치를 옮기고 `Enter` 또는 `Space`로 삽입기를 엽니다. 포커스된 항목에서 `+`를 누르면 그 뒤 위치의 삽입기가 열립니다.

### 외부 대상

페이지의 모든 스마트 컴포넌트가 드래그 세션을 공유합니다. 목록이 아닌 대상은 `SF.Sortable.registerSortableDropTarget({resolve, drop})`로 등록합니다. `resolve(x, y, session)`는 포인터 아래 위치 또는 `null`를 반환하고 `drop(session, descriptor)`는 이동 의도를 보냅니다. 등록 호출은 대상을 해제하는 함수를 반환합니다. 편집기 오버레이도 이 방식으로 연결됩니다.

### 표 열: `SF.Sortable.attach`

표 머리글 셀은 `<sf-sortable>`로 감쌀 수 없고 열을 옮길 때 모든 행의 셀이 함께 이동해야 합니다. `SF.Sortable.attach(container, options)`는 원하는 컨테이너에 같은 포인터 드래그를 제공하고 해제 함수를 반환합니다. `SF.Sortable` 객체는 `sf-sortable` 스크립트와 함께 제공되므로 먼저 기다리세요(`await SF.whenDefined('sf-sortable')`).

```js
await SF.whenDefined('sf-sortable');
const detach = SF.Sortable.attach(table.tHead.rows[0], {
  items: 'th[data-key]',
  extent: table,
  cellsOf: (th) => [...table.rows].map((row) => row.cells[th.cellIndex]),
  groupOf: (th) => (th.dataset.pinned ? 'pinned' : 'loose'),
  canStart: (event) => !event.target.closest('.resizer'),
  label: '열',
  onIntent: ({item, index, group}) => saveColumnOrder(item, index, group),
});
```

| 매개변수 | 지정하는 내용 |
|:---|:---|
| `items` | 컨테이너 안에서 드래그할 항목의 선택자. 필수 |
| `extent` | 전체 높이에 윤곽을 그릴 요소(표). 기본값은 컨테이너 |
| `cellsOf` | 열과 함께 흐리게 표시할 셀. 기본값은 항목 자체 |
| `groupOf` | 항목 그룹. 같은 그룹 안에서만 순서를 바꿀 수 있음 |
| `canStart` | 이 포인터 입력으로 드래그를 시작할 수 있는지 여부 |
| `preview` | `column`(기본값)는 열 너비의 윤곽, `line`는 가는 선 |
| `label` | 음성 안내에 사용할 목록 이름 |
| `onIntent` | `{item, from, index, group}`를 받습니다. `index`는 드래그한 항목을 제외한 같은 그룹 안의 위치입니다 |

열을 끌면 모든 행에서 해당 열이 흐려지고 새 위치에는 점선 윤곽이 표시됩니다. 드래그를 끝내는 클릭은 머리글까지 전달되지 않으므로 놓을 때 열 정렬이 실행되지 않습니다. 순서는 앱이 `onIntent`에서 반영합니다. 키보드로 순서를 바꾸려면 표 설정의 열 목록처럼 일반 `<sf-sortable>`를 사용하세요.

## 접근성

- `label`로 ‘할 일’처럼 음성 안내에서 읽을 목록 이름을 지정하세요. 생략하면 `aria-label` 또는 그룹 이름을 사용합니다.
- 항목은 포커스를 받을 수 있고 조작 방법이 설명으로 연결됩니다. 항목 이름은 `aria-label` 또는 `aria-hidden="true"`가 있는 부분을 제외한 보이는 텍스트입니다. 핸들 아이콘에는 `aria-hidden`를 지정하세요.
- 자체 역할이 없는 항목은 버튼(핸들이나 다른 컨트롤을 포함하면 그룹) 역할과 페이지 언어로 된 ‘이동 가능’ 역할 설명을 받습니다. 핸들에는 `aria-haspopup="menu"`가 주어지고 누르면 이동 메뉴를 엽니다.
- `Space` 또는 `Enter`로 항목을 집고 위아래 방향키로 위치를 바꾸며 좌우 방향키로 인접 목록이나 외부 대상으로 이동합니다. `Space` 또는 `Enter`로 놓고 `Escape` 또는 `Tab`로 취소합니다.
- 각 단계는 라이브 영역을 통해 페이지 언어로 안내합니다.
- 드래그 중 스크롤 영역의 가장자리에 접근하면 자동으로 스크롤합니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `group` | 문자열 | 비어 있음 | 패턴 `^[a-z][a-z0-9-]{0,31}$` | 목록 그룹입니다. 같은 그룹의 목록 간에 항목을 옮길 수 있습니다. 이동할 항목이 있는 목록에서는 필수입니다. |
| `accepts` | 문자열 | 비어 있음 | — | 이 목록이 추가로 받아들일 그룹 이름을 공백으로 구분합니다. |
| `mode` | 문자열 | `move` | `move`, `copy` | copy는 라이브러리 목록입니다. 항목을 원본 위치에 두고 다른 곳으로 복사합니다. |
| `orientation` | 문자열 | `vertical` | `vertical`, `horizontal` | — |
| `label` | 문자열 | 비어 있음 | — | 음성 안내에 사용되는 목록 이름입니다. |
| `preview` | 문자열 | `silhouette` | `silhouette`, `line` | silhouette는 항목 크기의 간격을 열고 line은 선을 그립니다. |
| `inserter-items` | 문자열 | 비어 있음 | — | 삽입 지점이 제공할 항목입니다. JSON 또는 `inserterItems` 프로퍼티에 `{type: "heading", label}` 및 `{type: "separator"}` 문자열을 담은 `[{value, label?, icon?, caption?, keywords?, disabled?}]`를 전달합니다. `sf-sortable-insert`는 선택값을 `detail.item`로 전달합니다. 비우면 삽입 지점이 없습니다. |
| `aria-label` | 문자열 | 비어 있음 | — | — |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

공개 메서드가 없습니다.

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-sortable-move` | `{ item: string, from: string, to: string, index: number, mode: "move" \| "copy" }` | 항목을 지정 위치로 이동하거나 복사하는 요청입니다. 한 번의 수동 이동을 `{id, parent, position}`의 item, to, index로 전달하고 애플리케이션이 적용합니다. |
| `sf-sortable-state` | `{ state: "picked" \| "dropped" \| "cancelled", item: string }` | 항목을 집거나 놓거나 취소한 드래그 단계입니다. |
| `sf-sortable-insert` | `{ index: integer, item: string, to: string }` | 삽입기에서 팔레트의 새 항목을 지정한 위치에 넣어 달라는 요청이며 취소할 수 있습니다. |
| `sf-sortable-check` | `{ item: string, from: string, to: string, reason: string }` | 핸들의 ‘다음으로 이동’, 포인터 드래그, 키보드를 통해 항목이 이동하기 전 대상 목록에 대한 앱의 판단을 요청합니다. `preventDefault()`로 거부하고 `detail.reason`로 비활성 메뉴 행에 이유를 표시합니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-sortable>`, 계약 `smart.sortable` 버전 `1.7.6` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 별도 스크린 리더 역할은 없습니다. 레이블 또는 `aria-label`를 권장합니다. 키보드 조작은 `스페이스`, `Enter`, `↑`, `↓`, `←`, `→`, `Esc`, `Tab`, `+`, `Home`, `End`를 지원합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/sortable` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-sortable` |

## 함께 보기

- [편집기 오버레이](/ko/smart/editor/composition-overlay/) — 라이브러리 항목을 받는 캔버스.
- [블록과 섹션 이동](/ko/guide/layouts/editor/moving-blocks/) — 페이지 편집기의 이동 적용 방식.
