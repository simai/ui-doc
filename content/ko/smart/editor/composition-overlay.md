---
title: "편집기 오버레이"
description: "렌더링된 페이지 위에 테두리, 레이블, 작업 도구 모음, 삽입 지점, 구조 트리를 표시하는 페이지 편집기 오버레이입니다."
---

# 편집기 오버레이

:badge[sf-editor-overlay]{variant=outline scheme=on-surface size=1/2} :badge[1.12.12]{variant=outline scheme=on-surface size=1/2}

편집기 오버레이로 별도 폼 없이 페이지에서 직접 편집할 수 있습니다. Composition Document로 렌더링한 페이지 위에 포인터 및 선택 테두리, 블록 레이블과 아이콘, 작업 도구 모음, 블록 사이 삽입 지점, 키보드용 구조 트리를 표시합니다. 오버레이는 페이지 자체를 변경하지 않으므로 편집기를 열거나 닫아도 게시될 콘텐츠의 모양은 같습니다.

## 예제

:::example {id="smart-components/composition-overlay/overview" label="블록 선택"}
:::

## 마크업

오버레이를 캔버스 앞에 놓고 `for` 속성으로 캔버스를 지정하세요.

```html
<sf-editor-overlay for="canvas" label="페이지 구조"></sf-editor-overlay>
<div id="canvas">
  <section data-sf-composition-id="page">
    <h3 data-sf-composition-id="title">회사 소개</h3>
  </section>
</div>
```

캔버스는 `SF.Composition.render`의 HTML을 담은 요소이며 각 Document 노드에는 `data-sf-composition-id` 속성을 표시합니다. `for` 속성은 캔버스의 `id`를 지정하고 `attach({canvas})` 메서드는 캔버스를 명시적으로 전달합니다. SIMAI Framework 로더는 `sf-editor-overlay` 태그가 있는 페이지에서만 오버레이 코드를 불러오므로 메서드를 호출하기 전에 `customElements.whenDefined('sf-editor-overlay')`를 기다리세요.

캔버스와 같은 스크롤 영역 안에서 캔버스 앞에 오버레이를 배치하세요. 트리가 `Tab` 순서에서 먼저 오고 테두리와 도구 모음이 콘텐츠와 함께 스크롤됩니다. 오버레이는 크기가 0인 블록이지만 `gap`(flex, grid)가 있는 부모에서는 `gap` 하나가 늘어납니다. 일반 블록을 부모로 쓰는 편이 좋습니다.

`setDocument({document, options: {describe}})`로 Document를 전달합니다. `describe(node)`는 노드의 레이블과 배지(`{label, badges}`)를 반환합니다. 여러 페이지에서 사용하는 블록은 `{label: '헤더', badges: ['공유']}`처럼 표시할 수 있습니다. 레이블이 없으면 노드의 `id`를 표시하며 배지는 최대 네 개입니다.

## 동작

### 액션

`setActions({actions})`로 선택한 노드에 최대 16개 작업을 지정합니다. 필수 값은 `^[a-z][a-z0-9-]{0,63}$` 패턴을 따르는 `id`와 `label`입니다.

도구 모음의 맨 앞에 `describe(node)`(`{label, icon}`)가 제공한 선택 블록의 아이콘과 이름을 표시하고 긴 이름은 말줄임표로 줄입니다. 테두리 위에는 레이블이 없습니다. ‘설정’ 같은 작업을 실행하면 앱의 사이드 패널에서 매개변수를 엽니다. 그 뒤에는 아이콘 작업이 그룹별로 배치됩니다. 인접한 작업의 `priority`가 같으면 같은 그룹이며 `drag_indicator` 핸들은 독립 그룹입니다. 버튼 간격은 4이고 그룹 사이에는 1px 구분선이 있습니다. 한 줄에 아이콘 작업을 최대 5개 표시하며 나머지 작업과 아이콘 없는 작업은 모두 마지막의 ⋯ ‘더 보기’에 넣습니다. 앱에서 빈번한 작업에 아이콘을 지정하고 앞에 배치하세요.

- `icon`는 아이콘 이름입니다. 버튼은 `1/2` 크기의 `sf-icon-button`(32px, 휴대전화에서는 44px)이고 `label`는 접근 가능한 이름입니다. 툴팁에는 `label`와 단축키를 표시합니다. 아이콘이 없으면 ‘더 보기’ 메뉴의 항목이 됩니다.
- `priority`는 공간이 부족할 때 ‘더 보기’로 그룹 전체를 옮기는 순서입니다. 지정하지 않은 그룹이 먼저, 숫자가 있으면 큰 값부터 이동합니다. `"pin"` 그룹과 핸들은 이동하지 않습니다.
- `shortcut`는 툴팁에 표시할 단축키입니다(`⌥↑`, `⌥↓`, `⌘D`, `⌫`, `Enter`). 트리, 도구 모음, 프레임에 포커스가 있을 때 선택된 노드에 버튼과 동일한 작업을 수행합니다. `⌘`는 Command 또는 Control, `⌫`는 Backspace 또는 Delete입니다.
- `disabled`는 버튼을 원래 자리에서 흐리게 표시합니다. 인접한 버튼은 이동하지 않고 단축키도 실행되지 않습니다.
- `tone: 'danger'`는 포인터를 올린 상태의 색만 바꿉니다.
- `drag_indicator` 아이콘이 있는 작업은 블록을 끌 수 있는 핸들입니다(‘삽입과 이동’ 참고).

휴대전화(`sm`, 즉 32rem 미만)에서는 화면 하단에 44px 버튼과 ‘+’가 있는 막대로 표시합니다. ‘+’는 선택한 블록 뒤에 블록을 추가하며 여기에는 드래그 핸들이 없습니다.

누르면 `{action, scope: 'entry', ids}`를 담은 `sf-editor-overlay-apply`를 보냅니다. 노드에 적용할 작업은 앱이 결정합니다. 도구 모음은 `id`를 기준으로 기존 위치에서 버튼을 갱신하므로 `setActions`를 반복 호출해도 포커스와 툴팁이 유지됩니다. 변경할 때마다 호출해도 됩니다.

`placement` 속성은 도구 모음의 위치입니다. 기본값 `top`는 블록 위 오른쪽 끝에 놓여 너비와 관계없이 선택한 블록을 가리지 않습니다. 첫 블록 위에도 공간이 있도록 스크롤 영역 위쪽에 도구 모음 높이(40px와 간격) 이상의 여백을 두세요. 부족하면 블록 아래에 놓입니다. `side`는 블록 옆 공간이 확보된 앱을 위한 배치입니다. 옆 공간이 부족하면 위에 표시합니다. 화면보다 높은 블록은 보이는 동안 도구 모음이 영역 가장자리에 고정됩니다.

단락을 선택한 뒤 도구 모음 버튼으로 이동, 복제, 삭제해 보세요. 키보드에서는 `⌥↑`, `⌥↓`, `⌘D`, `⌫`로 같은 작업을 실행합니다. 이동할 수 없는 방향의 버튼은 원래 위치에서 비활성화됩니다.

:::example {id="smart-components/composition-overlay/actions" label="선택한 블록의 작업 도구 모음" preview=sandbox log="sf-editor-overlay-apply" log_console=true log_open=false}
:::

### 노드 선택

마우스, 키보드, `select({id})` 메서드로 선택하면 `{ids, id}`를 담은 `sf-editor-overlay-select`를 보냅니다. 컴포지션 호스트에는 `node_id`도 전달됩니다. `null`는 선택 해제를 뜻합니다. 앱의 사이드 패널에서 선택한 경우처럼 이벤트 없이 선택하려면 `select({id, options: {emit: false}})`를 사용하세요. 포인터를 올린 블록은 1px, 선택한 블록은 2px 테두리로 표시합니다. 배경을 채우거나 물들이지 않으므로 콘텐츠는 게시될 때와 같은 모양입니다.

선택한 노드를 다시 클릭하거나 두 번 클릭하거나 트리의 선택 노드에서 `Enter`를 누르면 `sf-editor-overlay-open` 이벤트가 발생합니다. `trigger` 값은 `click`, `dblclick` 또는 `enter`입니다. 앱은 노드 속성이나 편집 화면을 엽니다.

선택과 선택 해제는 [페이지 첫 예제](#예제)에서 확인하세요.

### 삽입과 이동

한 번에 한 삽입 지점만 표시합니다. 포인터가 블록 경계에 오면 가는 선과 24px ‘+’ 버튼이 나타나고 포인터가 떠나도 버튼에 도달할 수 있도록 140ms 동안 유지됩니다. 버튼만 포인터 입력을 받으므로 선 아래 블록은 계속 클릭할 수 있습니다. 키보드로는 도구 모음 다음에 선택 블록 뒤의 삽입 지점이 옵니다. 지점을 선택하면 `{parent, slot, index}`를 담은 `sf-editor-overlay-insert`가 발생하며 컴포지션 호스트에서는 `parent_id`도 유지됩니다. 라이브러리에서 끌어오면 `{item, from, mode}`로 항목, 원본 목록, 모드가 전달됩니다. `accepts`에는 캔버스에 놓을 수 있는 [`sf-sortable`](/ko/smart/editor/sortable/) 그룹을 지정합니다. `drag_indicator` 아이콘이 붙은 작업을 잡고 드래그하면 블록이 흐려지고 선 하나가 놓을 위치를 표시합니다. 가장자리에서는 캔버스가 스크롤되며 `Escape`로 취소합니다. 이 작업이 없는 `for` 캔버스에서는 선택 노드의 레이블을 잡고 이동합니다. 이동 시 `{ids, id, parent, position, slot}`를 담은 `sf-editor-overlay-move`가 발생합니다. `position`는 해당 블록을 제외한 형제들 중 최종 위치입니다. 컴포지션 호스트에서는 `node_id`, `parent_id`, `index`도 유지됩니다. 움직이지 않고 누르기만 하면 이벤트가 발생하지 않습니다.

새 Document 또는 노드 목록으로 순서가 바뀌거나 노드가 추가·제거되면 블록과 테두리가 180ms 동안 새 위치로 이동합니다. `prefers-reduced-motion`이면 움직임이 없습니다.

`setDropFilter({filter: (place, item) => boolean})`는 앱이 거부할 지점을 숨깁니다. 최종 검증은 Document에서 수행합니다. `setInsertionTarget({target: {parent_id, slot, index}})`는 앱이 블록을 삽입할 위치를 캔버스에 표시하고 `{target: null}`는 표시를 지웁니다.

단락 경계에 포인터를 올리고 ‘+’를 눌러 단락을 추가하거나 단락을 선택한 뒤 핸들로 끌어 보세요. 삽입 및 이동 위치가 로그에 표시됩니다.

:::example {id="smart-components/composition-overlay/insert-move" label="단락 삽입과 이동" preview=sandbox log="sf-editor-overlay-insert sf-editor-overlay-move" log_console=true log_open=false}
:::

### 프레임 안의 캔버스

편집기 캔버스가 같은 출처의 프레임이면 `for` 대신 `frame` 속성에 프레임의 `id`를 지정하거나 `attachFrame({iframe})`를 호출하세요. 오버레이는 프레임 안의 문서를 직접 읽지 않습니다. 앱이 `setNodes({nodes, options: {describe}})` 메서드로 평면 노드 목록을 전달하며 `describe(node)`는 노드의 레이블과 배지를 반환합니다. 일반 캔버스처럼 프레임 위에 테두리, 작업 도구 모음, 삽입 지점, 키보드 트리가 표시됩니다. 최상위 목록에서는 `sf-editor-overlay-insert`의 `parent_id`가 비어 있고 `slot`는 `default`입니다.

편집 가능으로 표시한 노드는 트리에서 `Enter`를 누르거나 `edit({id})` 메서드로 직접 편집할 수 있습니다. 일반 문자열 편집으로 `Enter`는 저장하고 `Escape`는 취소합니다. 저장 결과는 `id`, `value`, `previous`가 포함된 `sf-editor-overlay-change` 이벤트로 오며 취소하면 이전 텍스트를 복원합니다. 앱이 프레임을 새로 로드하지 않고 문서를 수정하면 변경 후 `setNodes`를 호출하세요. 프레임 재로딩 없이 노드가 부드럽게 새 위치로 이동합니다. 프레임 안에서 스페이스 키로 드래그를 시작할 수 없습니다. 이동에는 앱이 지정한 작업 단축키(`⌥↑`, `⌥↓`)를 사용합니다.

이 페이지에는 실행 가능한 프레임 예제가 없습니다. 문서 예제가 격리된 프레임 안에서 실행되므로 오버레이가 중첩 프레임에 접근할 수 없습니다. 프레임 읽기를 제외한 동작은 위 예제와 같습니다.

### 변경은 애플리케이션에서 수행합니다

이벤트는 의도만 전달합니다. 앱이 Document를 수정하고 예상 리비전으로 저장하고 검증한 뒤 캔버스를 다시 그립니다. 그런 다음 Document를 오버레이에 다시 전달합니다.

로드 후 `SF.CompositionOverlay`는 `OVERLAY_EVENTS`(이벤트 이름), `overlayNodes(document)`(문서 순서대로 나열한 Document 노드), `checkOverlayActions(actions)`(오버레이에 전달하기 전 작업 검증)를 제공합니다.

### 레이블

트리, 도구 모음, 음성 안내 레이블은 페이지 언어(러시아어 또는 영어)를 따릅니다. `setMessages({messages})`로 자체 문구를 적용하세요.

```js
await customElements.whenDefined('sf-editor-overlay');
overlay.attach({canvas});
overlay.setDocument({document, options: {
  describe: (node) => ({label: titleOf(node), badges: node.shared ? ['공유'] : []}),
}});
overlay.setActions({actions: [
  {id: 'move', label: '이동', icon: 'drag_indicator'},
  {id: 'move-up', label: '위로', icon: 'arrow_upward', shortcut: '⌥↑'},
  {id: 'remove', label: '삭제', icon: 'delete', shortcut: '⌫', tone: 'danger'},
]});
overlay.setDropFilter({filter: (place, item) => place.slot === 'default'});
overlay.addEventListener('sf-editor-overlay-apply', (event) => {
  applyAction(event.detail.action, event.detail.ids[0]);
});
```

## 접근성

- 구조 트리(`role="tree"`)로 키보드에서 캔버스를 사용할 수 있습니다. `label`로 ‘페이지 구조’와 같은 이름을 지정하세요.
- 위아래 방향키로 문서 순서에 따라 노드를 이동합니다. 왼쪽은 부모, 오른쪽은 첫 자식, `Home`와 `End`는 양 끝으로 이동합니다. `Enter`로 도구 모음을 열고 `Escape`로 뒤로 돌아가거나 선택을 해제합니다.
- `Space`로 선택 노드의 이동을 시작하고 방향키로 위치를 고른 뒤 `Enter`로 놓거나 `Escape`로 취소합니다. 선택과 이동 과정의 각 단계가 음성으로 안내됩니다.
- 도구 모음 전체는 `Tab`로 한 번에 접근합니다. `Tab`는 마지막으로 사용한 작업으로 돌아가고 `Home`와 `End`는 양 끝으로 이동하며 방향키는 도구 모음을 따라 이동합니다.
- 작업 단축키(`shortcut`)를 위 키들보다 먼저 처리합니다.
- 오버레이는 서랍 패널과 모달 창 아래에 있고 테마 토큰에서 색을 가져옵니다. `prefers-reduced-motion`가 설정되면 애니메이션을 끕니다.

## 참조

### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `for` | 문자열 | 비어 있음 | — | 오버레이를 그릴 캔버스 요소의 ID입니다. |
| `frame` | 문자열 | 비어 있음 | — | `setNodes`가 데이터를 제공하는 같은 출처 iframe 캔버스의 ID입니다. |
| `accepts` | 문자열 | 비어 있음 | — | 캔버스에 놓을 수 있는 `sf-sortable` 그룹을 공백으로 구분합니다. |
| `label` | 문자열 | 비어 있음 | — | 구조 트리 이름입니다. 생략하면 언어 파일의 `runtime.tree`를 사용합니다. |
| `placement` | 문자열 | `top` | `top`, `side` | 작업 도구 모음의 위치입니다. `top`는 기본값으로 블록 위 오른쪽 끝에, `side`는 옆에 공간이 있으면 옆에, 없으면 위에 배치합니다. |
| `passive` | 예/아니요 | 아니요 | — | 활성화하면 캔버스 입력을 가로채지 않습니다. 클릭, 더블클릭, 키 입력, 포인터 이동, 드래그가 페이지 또는 앱이 선택 블록 안에 배치한 편집기로 전달됩니다. 선택 상태와 테두리는 유지되지만 도구 모음, 삽입 지점, 드래그 핸들은 사라지고 트리는 Tab 순서에서 제외됩니다. 해제하면 오버레이가 다시 입력을 받습니다. |
| `actions` | 목록 | `[]` | — | 선택한 노드의 작업을 최대 16개의 `{id, label}` 항목으로 지정합니다. 선택 필드는 `icon`, `shortcut`, `disabled`, `tone`, `priority`이며 `setActions`와 같은 검증을 거칩니다. 도구 모음은 아이콘 작업을 최대 다섯 개까지 그룹별로 표시합니다. 우선순위가 같은 인접 작업은 한 그룹이고 `drag_indicator` 핸들은 별도 그룹입니다. 나머지 항목과 아이콘 없는 작업은 ⋯ ‘더 보기’에 표시합니다. C155에 따라 `priority`는 1 이상의 정수(클수록 먼저 메뉴로 이동하며 값이 없으면 가장 먼저 이동) 또는 `"pin"`(이동하지 않음)입니다. |
| `messages` | 객체 | `{}` | — | 언어 파일의 문구를 대체할 앱 문구입니다. `setMessages`로 설정합니다. |
| `insertion-target` | 객체 | `{}` | — | 앱이 표시한 삽입 지점 `{parent_id, slot, index}`입니다. `setInsertionTarget`로 설정합니다. |

#### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `attach(args: object)` | — | 캔버스 요소 위에 그립니다. 캔버스 자체는 변경하지 않습니다. |
| `attachFrame(args: object)` | — | `set-nodes`가 데이터를 제공하는 같은 출처 iframe의 캔버스 위에 그립니다. |
| `setDocument(args: object)` | — | 페이지 문서의 블록을 읽습니다. |
| `setNodes(args: object)` | — | 프레임 모드용 평면 노드 목록을 읽습니다. |
| `setDropFilter(args: object)` | — | `filter({parent_id, slot, index}, item)`는 드롭할 수 없는 지점을 숨깁니다. |
| `setActions(args: object)` | — | 선택 노드의 작업(actions 설정)을 지정합니다. |
| `setMessages(args: object)` | — | 앱에서 사용할 자체 문구(messages 설정)를 지정합니다. |
| `setInsertionTarget(args: object)` | — | 표시할 삽입 지점(insertion-target 설정)을 지정합니다. |
| `select(args: object)` | — | 노드를 선택합니다(`{focus, emit}`). |
| `edit(args: object)` | 예/아니요 | 편집 가능한 노드에서 일반 문자열 편집을 시작합니다. |
| `refresh()` | — | 캔버스를 다시 측정합니다. |

### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-editor-overlay-select` | `{ ids: array, id: any, node_id: any }` | 노드를 선택했거나 선택을 해제했습니다. `detail`에는 `node_id`가 있습니다. |
| `sf-editor-overlay-apply` | `{ action: string, scope: any, ids: array }` | 선택한 노드의 도구 모음에서 해당 항목의 사용자 지정 작업을 골랐습니다. |
| `sf-editor-overlay-insert` | `{ parent: any, slot: string, index: integer, item?: string, from?: string, mode?: "move" \| "copy", parent_id: any }` | 삽입 지점을 선택했거나 라이브러리 항목을 캔버스에 놓았습니다. 위치 `{parent, slot, index}`와 드래그한 항목이 전달되고 `detail`에는 `parent_id`가 들어갑니다. |
| `sf-editor-overlay-move` | `{ ids: array, id: any, parent: any, position: number, slot: string, node_id: any, parent_id: any, index: integer }` | 마우스 또는 키보드로 노드를 이동했습니다. `{id, parent, position}`이며 `detail`에는 `node_id`, `parent_id`, `index`가 포함됩니다. |
| `sf-editor-overlay-change` | `{ id: any, value: string, previous: string }` | 일반 문자열 편집을 확정했습니다. 취소하면 편집 전의 텍스트가 표시됩니다. |
| `sf-editor-overlay-open` | `{ ids: array, id: any, node: any, point: object\|null, trigger: "click" \| "dblclick" \| "enter" }` | 사용자가 노드 열기를 요청했습니다. 선택된 노드를 다시 클릭하거나 두 번 클릭하거나 트리의 선택 노드에서 Enter를 눌렀을 때 발생합니다. 제스처당 한 번만 발생하고 수동 모드에서는 발생하지 않습니다. 프레임 캔버스의 편집 가능한 노드는 자체 문자열 편집기를 엽니다. |

### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-editor-overlay>`, 계약 `smart.editor-overlay` 버전 `1.12.12` |
| 배포 | Framework 릴리스 `ui-22467e65a6a9` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. Studio에서 동작하며 제품에서는 아직 검증하지 않았습니다. |
| 코드 로드 전 | 초기 마크업은 없습니다. [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)을 참조하세요. |
| 접근성 | 스크린 리더는 트리로 읽습니다. 레이블 또는 `aria-label`를 권장합니다. 키보드 조작은 `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `스페이스`, `Esc`를 지원합니다. |
| 소스 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/smart/editor-overlay` |
| 클래스 규칙 | `simai/ui@22467e65a6a9c6995d5157fc0ae0c2a9856d2d04:distr/rule/rule.json#name=cl-editor-overlay` |

## 함께 보기

- [드래그 앤 드롭](/ko/smart/editor/sortable/) — 캔버스로 항목을 끌어오는 블록 라이브러리.
- [인라인 편집기](/ko/smart/editor/inline-editor/) — 선택 노드의 텍스트 편집.
- [페이지 편집기의 구조](/ko/guide/layouts/editor/overview/#편집-의도-전달) — 편집기 구성 요소가 함께 동작하는 방식.
