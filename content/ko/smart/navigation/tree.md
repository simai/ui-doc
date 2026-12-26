---
title: "트리"
description: "폴더 또는 섹션의 계층 구조를 보여주고, 키보드를 사용하여 분기 및 관리 기능을 제공합니다."
---

# 트리

:badge[sf-tree]{value=2.7.0 variant=outline scheme=on-surface size=1/2} :badge[sf-tree-item]{value=1.4.0 variant=outline scheme=on-surface size=1/2}

다음과 같은 방식으로 트리 구조를 보여주는 목록입니다: 폴더와 파일, 웹사이트 섹션, 카탈로그 카테고리. 항목들은 마우스와 키보드를 사용하여 확장 및 축소할 수 있으며, 각 항목은 [나무의 단](#나무의-연결-부위) `<sf-tree-item>`로 구성됩니다. 간단한 평면 목록의 경우 일반 목록을 사용하고, 현재 페이지로의 경로의 경우 [이동 경로](/ko/smart/navigation/breadcrumbs/)을 사용합니다.

동일한 사항은 클래스에서 – [트리](/ko/components/navigation/tree/): 디자인은 일반적인 트리와 동일하며, JavaScript 없이 정적 레이블에 사용될 수 있습니다.

## 예제

:::example {id="smart-components/tree/overview" label="결과" preview=sandbox log="sf-tree-open sf-tree-select sf-tree-toggle sf-tree-move sf-tree-attach sf-tree-window" log_console=true log_open=false}
:::

## 마크업

나무는 이름과 특징이 필요합니다.

```html
<sf-tree aria-label="프로젝트 폴더">
  <sf-tree-item label="문서" open>
    <sf-tree-item label="계약서"></sf-tree-item>
    <sf-tree-item label="청구서"></sf-tree-item>
  </sf-tree-item>
  <sf-tree-item label="보관함"></sf-tree-item>
</sf-tree>
```

항목들은 상위 `<sf-tree-item>`, 중첩된 형태로 마치 나무의 가지처럼 존재합니다. 나무는 연결 시 한 번 데이터를 읽고 삭제하며, 자체적으로 기록을 생성합니다. 항목의 내용, 링크, 유형 및 상태는 각각의 속성을 정의하며, 이러한 속성은 [나무의 연결 부위](#나무의-연결-부위) 섹션에서 설명되어 있습니다.

### 나무의 연결 부위

`<sf-tree-item>` 노드는 하위 항목이 있는 폴더, 파일 또는 섹션 링크 등 트리의 항목 하나입니다. `<sf-tree>` 안에 있는 노드는 데이터로 한 번 읽은 뒤 제거하고 행은 트리가 직접 그립니다. 트리 밖에서는 노드가 자신의 행과 펼쳐진 하위 노드를 직접 그립니다.

`label`은 노드의 레이블입니다. 생략하면 `<sf-tree-item>` 내부 텍스트가 레이블이 됩니다. `value`은 트리 이벤트에서 전달하는 노드 코드입니다. 모든 노드 속성은 [참조 자료](#속성-1)에서 확인할 수 있으며 [`items`](#데이터-포인트)의 레코드 필드로도 전달할 수 있습니다.

:::example {id="smart-components/tree-item/overview" label="지침서의 섹션" preview=sandbox log="sf-tree-open sf-tree-toggle" log_console=true log_open=false}
:::

#### 폴더 또는 파일

`kind` • 기본값 `folder` • [참조 문서](#속성-1)

내부 폴더에는 펼침 화살표와 폴더 열림/닫힘 아이콘이 표시되며, 파일은 문서 아이콘으로 표시되고 절대 열리지 않습니다. 다른 유형의 기록 및 확장 아이콘은 [뱃지](#뱃지) 섹션에 있습니다.

:::example {id="smart-components/tree-item/kind" label="폴더와 파일"}
:::

#### 노드 아이콘

`icon`, `open-icon`, `closed-icon` • [참조 문서](#속성-1)

`icon="false"`은 노드 아이콘을 숨겨 파일 트리 대신 섹션 트리처럼 표시합니다. `open-icon`와 `closed-icon`은 폴더 아이콘을, `chevron-open-icon`와 `chevron-closed-icon`는 펼침 화살표를 바꿉니다.

:::example {id="smart-components/tree-item/icons" label="아이콘 없이, 그리고 자신만의 아이콘"}
:::

#### 링크 (또는, 링크 첨부)

`href`, `target`, `rel` • [참조 문서](#속성-1)

`href`을 링크로 만들고, `target`과 `rel`은 이에 접속합니다. `Enter` 이러한 지점에서 링크를 엽니다.

:::example {id="smart-components/tree-item/link" label="연결 링크"}
:::

#### 노드 상태

`open`, `selected`, `active`, `disabled` • [참조 문서](#속성-1)

`open`은 가지를 펼칩니다. 트리에서 선택을 허용하면(`selection`) `selected`가 선택한 노드를 표시합니다. `active`는 현재 페이지의 노드를 강조하고 `aria-current="page"`를 지정합니다. `disabled`은 노드를 비활성화합니다. 해당 노드를 펼치거나 링크를 열 수 없고 클릭해도 동작하지 않습니다.

:::example {id="smart-components/tree-item/states" label="페이지가 로드되지 않았거나, 선택된 페이지, 현재 페이지 표시 중 오류 발생"}
:::

#### 코드 내의 연결

노드 동작은 다음 결과로 이어집니다: `{outcome: "applied"}` 또는 `{outcome: "refused"}` (오류: `leaf`) 파일 또는 노드에 적용되거나, 비활성화된 노드에 적용되는 `disabled`.

| 작업 | 동작 |
|:---|:---|
| `expand()` | 가지 않는 길을 드러낸다 |
| `collapse()` | 가지 않는 길 |
| `toggleOpen()` | 구겨진 가지를 펼쳐 보여주고, 펼쳐진 가지를 다시 접습니다. |
| `activate()` | 원문과 같이, `Enter`에 링크를 열거나 `sf-tree-item-open`를 보냅니다. |
| `focusItem()` | 초점은 노드 행으로 이동합니다. |

내부 `<sf-tree>`에서는 나무의 사건들을 관찰하고 `sf-tree-open`와 `sf-tree-toggle`([이벤트](#이벤트) 참조); 예시로, 시작 부분에서 이들을 기록합니다. 나무 외부의 노드는 다음을 보냅니다: `sf-tree-item-open` `{id, value}` 및 `sf-tree-item-toggle` `{id, open, value}`.

## 변형

### 뱃지

`icons`, `file-types` • 기본값 `all` • [참조 문서](#속성)

각 행에는 펼침 화살표와 유형 아이콘이 있습니다. 먼저 레코드의 `icon`을 사용합니다. 없으면 `kind`의 12가지 값(`folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, `link`) 중 하나를 사용합니다. 그다음 파일 확장자를 확인하고(예를 들어 견적.xlsx는 스프레드시트), 마지막으로 폴더 또는 파일을 사용합니다. 가지는 열리거나 닫힌 폴더로, 자식과 `kind="folder"`이 없는 레코드는 파일로 표시됩니다.

`icons="all"`(기본값)은 모든 행에 아이콘을 표시하고 `icons="branches"`는 폴더에만 표시합니다. `icons="none"`은 아이콘을 숨기고 화살표만 남깁니다. `file-types="none"`은 확장자로 유형을 판별하지 않습니다.

:::example {id="smart-components/tree/icons" label="종류의 배지"}
:::

### 레이아웃 크기 및 간격

`size` • 기본값 `1` • [참조 문서](#속성)

`size` – `1/2`, `1` (기본값) 또는 `2`: 이는 줄의 높이, 텍스트, 화살표 및 아이콘을 결정합니다. 중첩 레벨의 들여쓰기는 모든 트리에서 동일한 규칙을 적용합니다. 부모 아이콘 아래에서 자식의 이름이 표시됩니다. 줄 간격과 화살표의 간격을 사용하여 레벨을 나타냅니다. 잎은 화살표 위치를 차지하므로, 같은 레벨의 이름은 정확하게 정렬됩니다.

:::example {id="smart-components/tree/sizes" label="세 가지 크기 단계"}
:::

### 밀도

`data-sf-density` • [밀도](/ko/guide/size-and-type/density/)

조밀한 밀도(화면 또는 패널의 루트에 `data-sf-density="compact"`)에서는 트리의 행이 버튼, 필드와 함께 한 단계 내려갑니다. 별도의 밀도 속성은 없으며, 명시한 `size`가 밀도보다 우선합니다. 휴대전화에서는 밀도가 적용되지 않으므로 두 예시가 같습니다.

:::example {id="smart-components/tree/density" label="기본과 조밀" preview=inline}
:::

### 정체된 나무

`static` • [참조 문서](#속성)

`static`은 문서 본문에 모든 계층을 펼친 중첩 목록을 표시합니다. 펼침 화살표, `Tab` 키 정지점, 포인터 오버 효과가 없습니다. 행 높이는 본문 한 줄과 같고 이름은 고정폭 글꼴을 사용합니다. 계층당 들여쓰기 폭은 아이콘 너비와 간격의 합입니다.

:::example {id="smart-components/tree/static" label="프로젝트 폴더 구조"}
:::

## 동작

### 소스의 데이터

`data-sf-source` • `data-sf-fields`

`data-sf-source` 속성이 있으면 트리가 서버의 소스를 직접 읽고, 새 읽기로 가지를 펼칩니다. 첫 데이터를 불러오는 동안 ‘불러오는 중…’ 행과 `aria-busy`가 표시됩니다. 읽기에 실패하면 ‘다시 시도’(`{id: null}`이 있는 이벤트 `sf-tree-retry`)가 있는 ‘트리를 불러오지 못했습니다’, ‘접근 권한이 없습니다’ 또는 서버의 문구를 표시합니다. 레코드 없는 응답은 오류가 아니라 빈 트리입니다. 소스가 없으면 `loading` 설정과 `loadFailed()` 메서드로 같은 상태를 켭니다. 자세한 내용은 [페이지 데이터](/ko/guide/smart-components/data/#페이지-데이터-data-sf-source)를 참고하세요.

```html
<sf-tree aria-label="섹션" data-sf-source="sections" data-sf-endpoint="/data"></sf-tree>
```

### 데이터 포인트

`items` 속성은 레코드 배열을 받습니다. 레코드 필드는 `id`, `label`, `value`, `href`, `target`, `rel`, `kind`(`folder` 또는 `file`), `open`, `selected`, `active`, `disabled`, `icon`, `open-icon`, `closed-icon`, `chevron-open-icon`, `chevron-closed-icon`, `open-label`, `close-label`, `revision`이며 `children`에는 하위 레코드 배열을 넣습니다. camelCase 필드(`openIcon`)와 `kind`의 별칭 `type`도 읽습니다. 레코드 코드는 `id`을 사용하며 없으면 `value`, 둘 다 없으면 트리 내 위치를 사용합니다. 태그가 등록된 후 `items`를 설정하세요.

:::example {id="smart-components/tree/files" label="결과"}
:::

### 클래스 및 긴 트리

트리는 레코드를 [평범한 나무](/ko/components/navigation/tree/)과 같은 클래스 마크업(`.sf-tree-item[role=treeitem][data-value]`, `.sf-tree-item-container`, `.sf-tree-item-name`)을 사용하는 평면적인 행 목록으로 렌더링하며 `aria-level`, `aria-setsize`, `aria-posinset`을 지정합니다. 트리 안에는 `<sf-tree-item>` 요소가 없으며 아이콘은 `<sf-icon>` 대신 아이콘 글꼴의 글리프로 표시합니다.

- 이 문장은 `id`에 따른 기록과 관련되어 있습니다. `items`는 하나의 기록이 변경되었으며, 해당 줄을 직접 대체하여 수정됩니다. 가지의 깊이는 새로운 `items`에 의해 확장됩니다.
- 300개 이상의 화면에 표시된 내용이 있는 경우, 가장 가까운 스크롤 영역 내에서 보이는 줄만 그려지고, `sf-tree-window {first, last}`에 해당하는 이벤트가 어떤 줄이 그려지고 있는지 알려줍니다. 따라서 10,000개의 노드를 가진 트리는 2,000개의 노드와 동일한 속도로 그려집니다. 첫 번째 렌더링은 정지 상태에서 두 프레임 안에 완료되고, 선택 항목 및 화살표 이동도 두 프레임 안에 한두 줄이 업데이트됩니다.
- 페이지 코드에서 `sf-tree-item` 내의 요소를 검색하고, `.sf-tree-item[data-value]` 내의 줄을 찾습니다.

### 선택

`selection`은 항목을 누를 때의 동작을 지정합니다.

| 값 | 클릭 |
|:---|:---|
| `none`(기본값) | 다음 내용을 확인하세요: 그의 링크 또는 이벤트 `sf-tree-open` |
| `one` | 하나의 항목을 선택합니다. |
| `many` | 각 항목을 개별적으로 선택을 변경합니다. |

`selected` 값은 현재 항목의 코드입니다. `many`에서는 `selected-ids`가 선택한 모든 항목을 레코드 순서대로 담습니다. 항목의 `selected` 속성 또는 레코드의 `selected: true` 필드로 초기 선택을 지정합니다.

:::example {id="smart-components/tree/selection" label="결과"}
:::

### 이벤트

| 이벤트 | 발생 시점 | `event.detail` |
|:---|:---|:---|
| `sf-tree-open` | 서명 또는 `Enter`이 시트에서 언급 없이 작성되었습니다. | `id`, `value` |
| `sf-tree-select` | 선택이 바뀌었습니다. | `ids` – 모든 선택, `id` – 선택된 항목, `selected` |
| `sf-tree-toggle` | 가지거나 접힌 상태 | `id`, `open`, `value` |
| `sf-tree-move` | 목록의 레코드를 항목에 놓음(`accept-records`) | `ids`, `parent`, `before`, `source` |
| `sf-tree-attach` | 파일을 항목에 놓음(`accept-files`) | `files`, `parent` |
| `sf-tree-window` | 오래된 나무로 만든 창이 바뀌었습니다. | `first`, `last` |

이 사건들은 `<sf-tree>`에서 발생합니다. `detail`에서는 단순히 데이터만 존재합니다: 기록 코드 뿐, 다른 요소는 없습니다. `onToggle(handler)`은 `sf-tree-toggle`를 감지하고, 처리기에 문자 요소의 데이터를 첫 번째 인자로 전달합니다.

```js
const tree = document.querySelector('sf-tree[selection="one"]');

tree.addEventListener('sf-tree-select', (event) => {
  saveTarget(event.detail.id);
});

tree.addEventListener('sf-tree-toggle', (event) => {
  if (event.detail.open) loadChildren(event.detail.id);
});

await customElements.whenDefined('sf-tree');
tree.items = await fetchFolders();
```

### 액션

`expand({id})`과 `collapse({id})`은 분기(branch)를 확장하고 축소하며, `focusEntry({id})`은 강조(focus)를 특정 항목으로 이동하고, 창이 해당 항목을 유지하지 않는 경우 처음으로 그 항목을 표시합니다. 각 동작은 결과에 대응하며, `{outcome: "applied"}` 또는 `{outcome: "refused"}`은 알 수 없는 코드, 페이지 또는 비활성화된 항목에 해당합니다.

### 노드로 이동

나무는 끌어올려진 내용을 표시할 수 있습니다. 예를 들어, 파일 관리자에서 그렇습니다. 나무 자체는 아무것도 이동하거나 로드하지 않습니다. 대신, 어떤 내용이 어디로 옮겨졌는지 알려주고, 그 후에는 해당 애플리케이션이 동작합니다. 현재 끌어올려지고 있는 노드는 강조 표시됩니다.

- `accept-records` — 항목이 목록에서 이동된 경우, 예를 들어 [표](/ko/sets/view/table/)에서 `drag-rows` 항목이 이동된 경우, 항목을 수집합니다. 항목을 놓으면, `sf-tree-move`와 `{ids, parent, before, source}`가 나타납니다: `ids` - 항목, `parent` - 노드, `source` - 어디에서 가져옴. 이는 이동 요청입니다. 항목을 호스트로 이동합니다.
- `accept-files` — 파일이 컴퓨터에서 도착합니다. `sf-tree-attach`로부터 `{files, parent}` — 파일들을 이 노드에 첨부해 달라는 요청이 있습니다.

### 초급 단계

파일이 도착하기 전까지는, 나무는 예시 이미지를 기반으로 한 뼈대(선)를 표시합니다. 기존 줄과 동일한 높이의 선이 표시됩니다. 이후 도착하는 파일들은 manifest 파일에 명시된 대로 처리됩니다 (`"presentation": {"skeleton": {"late": ["items"]}}`); 자세한 내용은 [첫 번째 장면과 느린 로딩](/ko/guide/smart-components/first-paint/)를 참조하세요.

## 접근성

- 나무는 접근 가능한 이름을 필요로 합니다: `aria-label` 또는 `aria-labelledby`, `<sf-tree>`에 위치한 것입니다. 이는 호스트의 속성이며, 역할은 항상 `tree`입니다.
- 트리는 `Tab` 키 순서에서 한 번만 멈춥니다. 위아래 화살표는 보이는 항목 사이를 이동하며 `Home`와 `End`은 각각 처음과 마지막 항목으로 이동합니다. 오른쪽 화살표는 가지를 펼치거나 이미 펼쳐졌으면 첫 번째 하위 항목으로 이동합니다. 왼쪽 화살표는 가지를 접거나 부모로 이동합니다. 글자를 입력하면 그 글자로 레이블이 시작하는 항목으로 포커스가 이동합니다.
- `Enter`은 가지를 펼치며 말단 노드에서는 링크를 열거나 `sf-tree-open` 이벤트를 보냅니다. `selection="one"` 또는 `many` 모드에서는 `Space` 키로 항목을 선택합니다. 포커스와 선택은 독립적이므로 화살표로 포커스를 이동해도 선택은 바뀌지 않습니다.
- 노드는 트리 항목(`treeitem`)이며 레이블이 접근 가능한 이름입니다. 비활성 노드는 `aria-disabled="true"`, 현재 페이지의 노드는 `aria-current="page"`을 제공합니다.
- ’버튼의 펼치기 기능은 페이지 언어의 단어 파일에서 가져온 ’펼치기’와 ’접기’라는 단어로 표시됩니다. 다른 레이블은 해당 항목 또는 기록에 ’`open-label`’ 및 ’`close-label`’로 지정됩니다. 이 페이지의 예는 이러한 레이블을 명확하게 보여줍니다.
- 선택 시, 항목들은 `aria-selected`을 알려주지만, `selection="many"`에서는 나무가 정보를 제공하고 `aria-multiselectable`.

## 참조

### `<sf-tree>`

#### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `selection` | 문자열 | `none` | `none`, `one`, `many`, `check` | 눌렀을 때: ’none’은 해당 항목을 선택하거나 링크로 이동합니다. ’one’은 하나의 항목을 선택합니다. ’many’는 각 항목을 전환합니다. ’check’는 각 행에 체크 표시를 합니다 – 전체를 선택하고 ’부분적으로 선택됨’을 표시합니다 (선택된 부분이 있을 때). |
| `icons` | 문자열 | `all` | `all`, `branches`, `none` | 아이콘 종류는 다음과 같습니다: ‘모든’, ‘각 행에’, ‘폴더에만’, ‘어디에도 없음 (모든 아이콘은 사라짐)’ |
| `file-types` | 문자열 | `name` | `name`, `none` | 이름: ’스메타.xlsx’와 같은 이름의 시트(표)는 엑셀 파일에서 추출된 이름으로 표시됩니다. 다른 시트는 단순히 파일입니다. |
| `size` | 문자열 | `1` | `1/2`, `1`, `2` | 행렬 크기 단계의 행 단계: 셸론 열과 타입 기호 – 해당 단계의 기호, 행 – 요소의 높이, 이름 – 해당 텍스트; 레벨 단계는 이러한 요소 뒤에 옵니다 (열 + 행 내의 간격). |
| `static` | 예/아니요 | 아니요 | — | 문서 본문용 중첩 목록입니다. tree 역할 없이 전체 계층을 표시하며 펼침 화살표, Tab 키 정지점, 포인터 오버 효과가 없습니다. 행 높이는 본문 한 줄이며 고정폭 이름 뒤에 설명을 표시합니다. CSS 클래스는 .sf-tree--static입니다. |
| `reorder` | 예/아니요 | 아니요 | — | 이 기록을 다른 나무의 위치로 이동할 수 있습니다: 줄의 앞 또는 뒤, 또는 폴더 또는 페이지의 어느 곳으로든. 나무는 move {ids, parent, before} 이벤트로 요청하지만, 실제로 아무것도 이동하지 않습니다. |
| `loading` | 예/아니요 | 아니요 | — | 첫 읽기 진행 중: 빈 트리 대신 ‘불러오는 중…’ 행(sf-empty-state processing inline, 용어 `loading`)과 `aria-busy`를 표시합니다. `items`와 `load-failed`가 이 상태를 끝냅니다. sf.data 소스(`data-sf-source`)는 직접 이 상태를 설정합니다. |
| `accept-records` | 예/아니요 | 아니요 | — | 이전에 목록에서 이동된 데이터를 기록합니다 (application/x-sf-records+json). |
| `accept-files` | 예/아니요 | 아니요 | — | 컴퓨터에서 끌어올린 파일을 수용합니다. |
| `selected` | 문자열 | 비어 있음 | — | 현재 기록 ID; `selection` 여러 번 누르면 마지막으로 누른 항목. |
| `aria-label` | 문자열 | 비어 있음 | — | — |
| `items` | 목록: 객체 | `[]` | — | 트리 데이터는 하위 항목을 포함한 레코드 목록입니다. 지정하지 않으면 마크업 안의 `sf-tree-item` 자식을 한 번 읽습니다. 레코드 ID는 id, value, 트리 내 위치 순으로 결정합니다. |
| `selected-ids` | 목록 | `[]` | — | 선택된 ID 순서대로, `selection` 많은 항목. |

##### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

#### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `expand(args: object)` | 객체 | 비밀 경로를 열거나, 알 수 없는 ID, 페이지 또는 비활성 데이터에 대한 거부. |
| `collapse(args: object)` | 객체 | 콜라ps |
| `focusEntry(args: object)` | 객체 | 그림을 먼저 그려서, 창에 이미지가 표시되지 않는 경우, 녹화에 집중합니다. |
| `expandAll()` | 객체 | 모든 열리지 않은 브랜치를 표시하고, 각 브랜치가 열릴 때마다 표시합니다. |
| `collapseAll()` | 객체 | 모든 열려있는 경로를 닫습니다. |
| `loadFailed(args: object)` | 객체 | 첫 읽기에 실패해 표시할 내용이 없습니다. 빈 트리 대신 sf-list와 같은 오류(sf-empty-state)를 표시합니다. `error`: 소스를 사용할 수 없음, ‘다시 시도’가 `retry {id: null}`을 보냄. `no-access`: 접근 권한 없음. `refused`: 호스트의 문구(`text`), 누를 버튼 없음. 다음 `items`가 오류를 없앱니다. sf.data 소스(`data-sf-source`)는 직접 이 메서드를 호출합니다. |
| `onToggle(handler: function, options?: object\|boolean)` | 객체 | 어떤 트리 노드의 어느 곳에서든 sf-tree-toggle를 위한 핸들러를 추가합니다. 핸들러는 (아이템, 세부 정보, 이벤트)와 함께 호출됩니다. |

#### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-tree-open` | `{ id: any, value: string }` | 기록 항목을 클릭하거나, 시트에서 엔터를 누르면 링크 없이. |
| `sf-tree-select` | `{ ids: array, id: any, selected: boolean }` | 선택이 변경되었습니다: ids는 전체 선택, id는 선택된 항목, selected는 현재 선택되었는지 여부. |
| `sf-tree-toggle` | `{ id: any, open: boolean, value: string }` | 가지 또는 닫혔습니다. |
| `sf-tree-retry` | `{ id: any, value: string }` | ‘다시 시도’(용어집 §5, `retry`): 지연 로딩 가지의 오류 행에서는 `{id, value}`이며, 가지가 다시 ‘불러오는 중…’을 표시하고 호스트가 하위 항목을 다시 불러와 새 `items`를 전달합니다. 트리 전체의 오류(`load-failed error`)에서는 `{id: null, value: null}`이며, 트리가 로딩 행을 표시하고 호스트가 트리를 다시 읽습니다(sf.data 소스는 두 경우 모두 직접 처리). 이벤트를 취소하면 오류 행 또는 오류가 그대로 남습니다. |
| `sf-tree-move` | `{ ids: array, parent: any, before: any, source: string }` | 이 목록에서 이동된 기록들은 트리의 기록에 추가되거나, 트리의 기록이 다른 위치로 이동됩니다. 이러한 기록들을 이동하려면, 상위 레벨(null) 또는 끝으로 이동해야 합니다. 트리는 자체적으로 이동하지 않습니다. |
| `sf-tree-attach` | `{ files: array, parent: any }` | 파일들을 녹음 파일로 옮겨서 보내주세요. 나무는 스스로 아무것도 업로드하지 않습니다. |
| `sf-tree-window` | `{ first: number, last: number }` | 300개 이상의 명확한 기록이 있는 경우, 그 중 어떤 것들이 그려져 있는지 알려주세요. |

#### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-tree>`, 계약 `smart.tree` 버전 `2.7.0` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드가 로딩되는 동안, 컴포넌트 위치에 ’메뉴’ 예시가 표시됩니다 (서버에서 `data-sf-skeleton="menu"`). 자세한 내용은 [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)를 참조하세요. |
| 접근성 | 이것은 나무처럼 읽힙니다. 서명을 요청하거나 `aria-label`을 사용하세요. 키보드에서: `Tab`, `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `스페이스`. 첫 글자 검색. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree` |

### `<sf-tree-item>`

#### 속성

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `label` | 문자열 | 비어 있음 | — | 노드 이름; 이 없으면 해당 노드의 내용. |
| `href` | 문자열 | 비어 있음 | — | — |
| `target` | 문자열 | 비어 있음 | — | — |
| `rel` | 문자열 | 비어 있음 | — | — |
| `kind` | 문자열 | 비어 있음 | `folder`, `file`, `page`, `document`, `image`, `code`, `data`, `table`, `archive`, `video`, `audio`, `link` | 이것은 파일 시스템의 노드 유형입니다. 아이콘을 보여줍니다. 비어있는 경우, 자식 폴더, 자식이 없는 경우, 파일 확장자를 나타내는 유형입니다. (자식 폴더는 비어 있습니다.) |
| `value` | 문자열 | 비어 있음 | — | 노드 ID: `data-value` 이 노드가 나타내는 이벤트의 ID |
| `disabled` | 예/아니요 | 아니요 | — | — |
| `has-children` | 예/아니요 | 아니요 | — | 로딩될 하위 요소가 없는 가지: 십자 모양이 보이고, 가지가 열리고, 그리고 이 가지의 토글 이벤트는 하위 요소를 로딩하는 신호입니다. |
| `open-icon` | 문자열 | `folder_open` | — | — |
| `closed-icon` | 문자열 | `folder` | — | — |
| `icon` | 문자열 | 비어 있음 | — | 노드 아이콘의 이름 또는 false는 아이콘 없음; 비어있으면, 아이콘은 유형, 파일 확장명 및 위치에 따라 선택됩니다. |
| `chevron-open-icon` | 문자열 | `keyboard_arrow_down` | — | — |
| `chevron-closed-icon` | 문자열 | `chevron_right` | — | — |
| `open-label` | 문자열 | — | — | “셸로나의 이름은 가지가 닫혀 있을 때까지.” |
| `close-label` | 문자열 | — | — | “셰브론의 이름, 가지가 열려 있을 때까지.” |
| `item-class` | 문자열 | 비어 있음 | — | 행 번호 영역. |
| `container-class` | 문자열 | 비어 있음 | — | 라인의 클래스. |
| `name-class` | 문자열 | 비어 있음 | — | 행 이름의 클래스. |
| `open` | 예/아니요 | 아니요 | — | 가지가 열렸습니다. |
| `selected` | 예/아니요 | 아니요 | — | — |
| `active` | 예/아니요 | 아니요 | — | 현재 페이지: `aria-current` |
| `items-data` | 목록: 객체 | `[]` | — | 아이들은 데이터의 형태로 기록됩니다 (기록 방식 `sf-tree`). 즉, 한 번 읽히는 내부적으로 기록된 데이터입니다. |

##### 모든 컴포넌트의 공통 항목

| 속성 | 타입 | 기본값 | 값 | 동작 |
|:---|:---|:---|:---|:---|
| `template` | 문자열 | `default` | — | 렌더링 템플릿 이름. `default`는 내장 템플릿입니다. |
| `root-class` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 CSS 클래스 |
| `root-style` | 문자열 | 비어 있음 | — | 렌더링된 요소에 적용할 사용자 지정 스타일. 예: `max-width: 20rem`. |

각 속성은 같은 이름을 camelCase로 표기한 요소 프로퍼티에 대응합니다. 예를 들어 `icon-start`은 `iconStart`에 대응합니다. `template` 속성의 프로퍼티 이름은 `templateName`입니다.

#### 메서드

| 메서드 | 반환값 | 동작 |
|:---|:---|:---|
| `expand()` | 객체 | 파일, 리스트 또는 비활성 노드에 대한 접근을 거부합니다. |
| `collapse()` | 객체 | 가지 않는 것을 막습니다. |
| `toggleOpen()` | 객체 | 닫힌 분기를 열고, 열린 분기를 닫습니다. |
| `activate()` | 객체 | Enter이 리스트에서 하는 동작: 해당 링크를 클릭하거나 open을 보냅니다. |
| `focusItem()` | 객체 | 초점은 특정 노드 행으로 이동합니다. |
| `setOpen(open?: boolean)` | 객체 | 가지거나 없애고, 그리고 `sf-tree-item-toggle` – `expand`, `collapse` 및 `toggle-open`의 동작을 실행합니다. 파일, 시트 또는 접근 불가능한 항목의 경우, 상태가 변경되지 않으면 이벤트 없이 실행됩니다. |
| `onToggle(handler: function, options?: object\|boolean)` | 객체 | sf-tree-item-toggle 핸들러를 추가합니다. 핸들러는 (open, detail, event)로 호출되며 함수가 아닌 값은 무시합니다. |

#### 이벤트

이벤트는 요소 자체에서 발생해 버블링합니다. 이름에 쓰는 동사는 [공통 어휘](/ko/guide/smart-components/names/)에서 가져옵니다. 기본 요소의 공통 이벤트는 [컴포넌트 모델](/ko/guide/smart-components/model/#기본-인터페이스)을 참조하세요.

| 이벤트 | `detail` | 발생 시점 |
|:---|:---|:---|
| `sf-tree-item-open` | `{ id: string, value: string }` | 링크 없는 시트에서 이름이나 엔터 키를 누르면 `{id}`이 열립니다. |
| `sf-tree-item-toggle` | `{ id: string, open: boolean, value: string }` | 분기(branch)가 열리거나 닫혔습니다. DOM 이름 `sf-tree-item-toggle`은 변경되지 않았습니다. |

#### 컴포넌트 정보

| | |
|:---|:---|
| 태그 | `<sf-tree-item>`, 계약 `smart.tree-item` 버전 `1.4.0` |
| 배포 | Framework 릴리스 `ui-87018fb0417e` |
| [준비 상태](/ko/guide/smart-components/quality/#컴포넌트-사용-준비-상태) | 시험 단계입니다. 이후 릴리스에서 바뀔 수 있습니다. 명세를 작성하고 컴포넌트 자체 시나리오를 검증했으며 제품에서의 검증은 아직 이루어지지 않았습니다. |
| 코드 로드 전 | 코드를 불러오는 동안 컴포넌트 위치에 ‘행’ 자리표시자가 표시됩니다(서버에서 `data-sf-skeleton="line"` 출력). 자세한 내용은 [코드 로드 전의 영역](/ko/guide/smart-components/first-paint/#코드가-도착하기-전에-확보하는-공간)를 참고하세요. |
| 접근성 | 이것은 나무의 항목처럼 읽힙니다. 서명 또는 `aria-label`이 필요합니다. 키보드에서: `↑`, `↓`, `←`, `→`, `Home`, `End`, `Enter`, `스페이스`. |
| 소스 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/smart/tree-item` |
| 클래스 규칙 | `simai/ui@87018fb0417e44798c45131c1a679827e6b441eb:distr/rule/rule.json#name=cl-tree-item` |

## 함께 보기

- [클래스에 있는 나무](/ko/components/navigation/tree/) — 동일한 나무, 정적 레이아웃에서.
- [이동 경로](/ko/smart/navigation/breadcrumbs/) — 현재 페이지까지의 경로입니다.
