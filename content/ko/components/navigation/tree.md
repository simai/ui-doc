---
title: "트리"
description: "분기를 접고 펼쳐 섹션, 폴더, 범주의 계층을 표시합니다."
profile: reference
---

# 트리

:badge[sf-tree]{variant=outline scheme=on-surface size=1/2} :badge[1.6.1]{variant=outline scheme=on-surface size=1/2}

트리는 폴더, 섹션, 범주의 계층을 표시하며 분기를 접고 펼칠 수 있습니다. 사이트 페이지를 하위 메뉴로 탐색할 때는 [메뉴](/ko/components/navigation/menu/)를 사용하고 두 단계 구조라면 대개 [목록](/ko/smart/content/list-item/)으로 충분합니다.

## 예제

:::example {id="components/tree/overview" label="파일 트리"}
:::

## 마크업

위 예제의 구조는 `sf-tree` → 노드 `sf-tree-item` → 행 `sf-tree-item-container` 및 자식 노드 그룹 `sf-tree-group`입니다.

- 루트 `sf-tree`에 `aria-label`를 지정합니다. 루트와 노드는 세로로 배치되며 행 사이와 분기·자식 그룹 사이 간격은 4px입니다. `tree` 역할은 스크립트가 지정합니다.
- 노드 `sf-tree-item`는 루트나 그룹의 바로 아래 자식입니다. `flex items-cross-center` 유틸리티를 지정한 `sf-tree-item-container` 행 안에 펼침 컨트롤, 유형 아이콘 `sf-tree-node-icon`, 레이블 `sf-tree-item-name`를 둡니다.
- 자식 노드를 부모 안의 `sf-tree-group`로 묶습니다. 그룹이 단계별 들여쓰기와 `role="group"`를 제공합니다. 부모 바로 아래에 나열한 노드는 스크립트가 그룹으로 묶습니다.
- 행의 첫 요소는 분기 펼침 버튼 `sf-icon-button` 또는 화살표 `sf-tree-chevron`이며 화살표 아이콘 `chevron_right` 또는 `keyboard_arrow_down`를 넣습니다. 잎 노드는 같은 자리에 `sf-tree-toggle-spacer`를 둡니다.
- 레이블을 `<a href>` 링크로 만들면 노드에서 Enter를 눌러 이동할 수 있습니다.

### 트리 노드

`sf-tree-item` 노드는 분기 펼침 컨트롤, 아이콘, 레이블이 있는 행 하나입니다. 분기에서는 행 바로 뒤에 자식 그룹 `sf-tree-group`가 옵니다. 펼침, 역할, 키보드 조작은 루트 `sf-tree`가 제공하므로 노드를 트리 밖에서 단독으로 사용하지 마세요.

노드 속성 `open`는 열린 분기, `data-value`는 이벤트 값, `data-open-icon` 및 `data-closed-icon`는 열림·닫힘 유형 아이콘(기본 `folder_open` 및 `folder`), `aria-disabled="true"`는 비활성 노드를 뜻합니다.

:::example {id="components/tree-item/overview" label="분기와 잎 노드"}
:::

#### 노드 아이콘

`sf-icon sf-tree-node-icon` 유형 아이콘은 펼침 컨트롤과 레이블 사이에 놓입니다. 분기에는 폴더, 잎에는 페이지·파일·이미지 등 유형별 아이콘을 표시합니다. 기본은 차분한 색상이고 마우스 오버나 선택 상태는 레이블 색상을 따릅니다. 다른 색상은 `--sf-tree-item-icon-color` 변수로 지정합니다([변수](#변수)). 유형 아이콘을 쓰지 않으면 행은 화살표 하나로 시작합니다.

:::example {id="components/tree-item/icon" label="아이콘이 있는 노드"}
:::

#### 링크 레이블

노드가 페이지로 연결되면 레이블에 `<a class="sf-tree-item-name">` 링크를 사용하세요. Enter로 링크를 엽니다. 포커스는 노드 자체가 받으므로 `tabindex="-1"`로 링크를 `Tab` 순서에서 제외합니다.

:::example {id="components/tree-item/link" label="링크 레이블 예제"}
:::

## 변형

### 분기 펼침 컨트롤

스크립트가 `sf-icon-button` 버튼이나 `sf-tree-chevron` 화살표에 열린 분기는 `keyboard_arrow_down`, 닫힌 분기는 `chevron_right` 아이콘을 표시합니다. 이를 누르면 분기가 열리거나 닫힙니다. 나머지 행을 누르면 포커스가 이동하며 선택 모드가 아닌 트리에서는 분기를 펼치거나 잎을 엽니다. 분기 유형 아이콘도 열림 `folder_open`, 닫힘 `folder`로 바뀝니다. 체크박스 선택은 [스마트 트리](/ko/smart/navigation/tree/)가 제공합니다.

:::example {id="components/tree/toggle" label="버튼과 화살표"}
:::

### 크기

`sf-tree--size-1/2`, `sf-tree--size-2` • [참조](#클래스)

행 높이, 화살표·아이콘 열, 레이블은 같은 컨트롤 크기 단계를 따릅니다. 기본 크기 1은 40px(모바일 36px)입니다. 좁은 패널에는 `sf-tree--size-1/2`, 큰 표시에는 `sf-tree--size-2`를 사용합니다. 하위 단계는 화살표 열 너비와 간격만큼 들여써 자식 아이콘이 부모 레이블 아래에 놓입니다.

:::example {id="components/tree/sizes" label="크기 1/2, 1 및 2"}
:::

### 정적 트리

`sf-tree--static` • [참조](#클래스)

`sf-tree--static`는 프로젝트 파일이나 문서 섹션 같은 구조를 본문에 표시합니다. `sf-tree-group` 그룹으로 구성한 `ul`/`li` 목록이며 화살표, 클릭, 탭 이동, 강조가 없습니다. 일반 텍스트 행에 고정폭 이름을 표시하고 이름 뒤의 `sf-tree-item-note` 설명은 공간이 좁을 때 다음 줄로 넘어갑니다. 스크립트는 이 트리에 연결하지 않습니다.

:::example {id="components/tree/static" label="프로젝트 구조"}
:::

### 잎 노드 정렬

`sf-tree-toggle-spacer`는 잎에서 펼침 컨트롤 자리를 확보해 분기와 레이블을 정렬합니다. 펼칠 수 있는 노드가 하나도 없으면 루트에 `data-sf-tree-flat="true"`를 지정해 여백을 제거하세요.

:::example {id="components/tree/alignment" label="잎 노드 정렬"}
:::

## 상태

마우스를 올린 행만 `--sf-surface-container-hover` 색상으로 강조됩니다. 부모 행은 강조되지 않으며 별도 처리 없이 동작합니다.

### 펼침

노드에 `open` 클래스나 속성을 지정하면 그룹이 보입니다. 스크립트가 둘을 동기화하고 분기에 `aria-expanded`를 지정하며 아이콘을 갱신합니다. 잎에서는 `open`를 제거합니다.

:::example {id="components/tree/states" label="닫힌 분기와 열린 분기"}
:::

### 선택됨

루트의 `data-selection`가 선택을 활성화합니다. `single`는 단일 선택, `multiple`는 복수 선택이며 루트에 `aria-multiselectable`가 적용됩니다. 스페이스바나 행 클릭으로 선택하면 `aria-selected="true"`와 `active` 클래스 및 은은한 기본색 `--sf-primary-container`가 적용됩니다. 마우스 오버 시 같은 색의 한 단계 진한 배경을 사용합니다. `data-selection`가 없으면 스페이스바는 잎의 Enter처럼 노드를 활성화합니다.

:::example {id="components/tree/state-selected" label="선택한 노드"}
:::

### 현재 페이지

페이지 탐색 트리에서는 현재 페이지에 `aria-current="page"`를 지정하세요. 행을 기본색으로 채우고 굵은 레이블과 같은 색의 화살표·아이콘을 표시합니다. 현재 페이지를 포함하는 닫힌 분기는 배경 없이 굵은 레이블만 표시해 위치를 알려 줍니다.

:::example {id="components/tree/current" label="현재 페이지와 이를 포함한 닫힌 분기"}
:::

### 비활성

`aria-disabled="true"`는 노드를 흐리게 하고 마우스 오버 강조를 제거합니다. 비활성 잎은 Enter로 열리지 않습니다.

:::example {id="components/tree/state-disabled" label="비활성 노드"}
:::

### 포커스

포커스된 노드 행 안에는 `:focus-visible`에 따른 링이 나타납니다. 예제는 CSS가 의사 클래스와 같이 처리하는 `focus-visible` 클래스로 포커스를 표시합니다.

:::example {id="components/tree/state-focus" label="포커스된 노드"}
:::

## 접근성

스크립트가 루트에 `role="tree"`, 노드에 `role="treeitem"`, 그룹에 `role="group"`, 분기에 `aria-expanded`를 지정하고 탭 순서에는 노드 하나만 남깁니다. 루트에 `aria-label` 또는 `aria-labelledby`로 이름을 제공하세요.

위·아래 방향키는 인접한 보이는 노드로, Home과 End는 처음과 끝으로 이동합니다. 오른쪽 방향키는 분기를 열거나 이미 열렸다면 첫 자식으로 이동합니다. 왼쪽은 분기를 닫거나 부모로 이동합니다. Enter는 분기를 열거나 잎을 활성화하고 스페이스바는 선택합니다. 글자를 입력하면 해당 글자로 시작하는 레이블로 포커스가 이동합니다.

펼침 버튼은 마우스 사용자에게 방향키와 같은 기능을 제공합니다. 노드의 `aria-expanded`가 분기 상태를 이미 알리므로 버튼에는 `tabindex="-1"`와 `aria-hidden="true"`를 지정해 중복 포커스 및 이름 낭독을 방지하세요.

## JavaScript

스크립트는 나중에 추가된 요소까지 모든 `.sf-tree`에 자동으로 연결합니다. 스마트 컴포넌트 `<sf-tree>` 내부의 루트는 건너뜁니다.

| 함수 | 동작 |
|:---|:---|
| `SF.Tree.init(target)` | `target` 안의 트리를 초기화합니다. |
| `SF.Tree.sync(root)` | 마크업 변경 후 역할, 그룹, 아이콘을 갱신합니다. |
| `SF.Tree.open(item)`, `SF.Tree.close(item)`, `SF.Tree.toggle(item)` | 분기를 열거나 닫거나 전환합니다. 잎 노드에서는 `false`를 반환합니다. |

이벤트는 버블링하며 스마트 컴포넌트 `<sf-tree>`와 같은 이름을 사용합니다.

| 이벤트 | 발생 위치와 시점 | `event.detail` |
|:---|:---|:---|
| `sf-tree-toggle` | 노드에서 분기를 열거나 닫았을 때 | `id`, `open`, `value` |
| `sf-tree-open` | 링크가 없는 잎에서 Enter를 눌렀을 때 | `id`, `value` |
| `sf-tree-select` | 루트에서 선택이 변경되었을 때 | `ids`, `id`, `selected` |

`id`와 `value`는 노드의 `data-value` 속성입니다. `detail`는 데이터만 담고 실제 노드는 `event.target`입니다. `sf-tree-select`에서는 대상이 루트이므로 `id`로 노드를 찾으세요. 선택은 `data-selection`에 `single` 또는 `multiple`를 지정해 활성화합니다.

컴포넌트는 `Tree` 클래스를 등록합니다. `window`에서 `sf-loader-init` 이벤트가 발생할 때 `SF.Loader`를 사용할 수 있으며 `SF.Loader.ready('Tree', callback)`는 스크립트가 로드되면 `callback`를 호출합니다.

예제의 버튼은 코드로 분기를 열고 닫습니다. 파일에서 Enter를 누르면 `sf-tree-open`를 보내고 페이지에 열린 파일 이름이 표시됩니다.

:::example {id="components/tree/open" label="코드에서 트리 제어" preview=sandbox log="sf-tree-toggle sf-tree-open" log_open=true}
:::

## 클래스

**`sf-tree`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-tree` |
| 구성 요소 | `sf-tree-check`, `sf-tree-chevron`, `sf-tree-group`, `sf-tree-node-icon`, `sf-tree-toggle-spacer` |
| 수정자 | `sf-tree--static` |
| 크기 | `sf-tree--size-1/2`, `sf-tree--size-2` |

**`sf-tree-item`**

| 구분 | 클래스 |
|:---|:---|
| 블록 | `sf-tree-item` |
| 구성 요소 | `sf-tree-item-container`, `sf-tree-item-name`, `sf-tree-item-note`, `sf-tree-item-retry`, `sf-tree-item-spinner` |
| 수정자 | `sf-tree-item--error`, `sf-tree-item--hidden`, `sf-tree-item--holds-current`, `sf-tree-item--loading`, `sf-tree-item--mark`, `sf-tree-item--more` |

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전과 함께 갱신됩니다.

## 변수

### 사용자 설정

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`sf-tree-item, .sf-tree-item`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-tree-item-gap` | 화살표, 체크박스, 아이콘, 이름 사이의 간격입니다. 단계별 들여쓰기 sf-tree도 이 값을 따릅니다. | `var(--sf-space-1\/2)` |
| `--sf-tree-item-name-color` | 트리 바깥의 이름 색상입니다. 트리 안에서는 행 색상을 따릅니다. | `var(--sf-primary)` |
| `--sf-tree-item-icon-color` | 화살표 및 아이콘 색상입니다. | `var(--sf-on-surface-variant)` |
| `--sf-tree-item-drop-background-color` | 드래그 중인 항목을 놓을 대상 노드의 배경입니다. | `var(--sf-primary-container)` |
| `--sf-tree-item-drop-outline-color` | 드롭 대상 노드의 점선 링입니다. | `var(--sf-primary)` |

```css
sf-tree-item, .sf-tree-item {
  --sf-tree-item-gap: var(--sf-space-1\/2);
}
```

다음 변수는 컴포넌트의 공개 설정입니다. 이름은 안정적으로 유지되며 속성과 마찬가지로 이름을 바꾸거나 제거할 때는 변경 이력에 사전 안내가 필요합니다. 프레임워크가 값을 설정하지 않으므로 컴포넌트 자체(`sf-tree, .sf-tree`)나 상위 요소에서 지정할 수 있습니다. 이 변수는 기본 상태의 모양을 제어합니다. 호버, 포커스, 누름, 비활성 및 오류 상태는 그 위에 표시됩니다.

| 변수 | 설정 대상 | 기본값 |
|:---|:---|:---|
| `--sf-tree-gap` | 행 간격은 메뉴 열과 같은 4px입니다. | `var(--sf-space-1\/4)` |
| `--sf-tree-padding-inline` | 트리 양쪽의 내부 여백입니다. | `var(--sf-space-1)` |
| `--sf-tree-indent` | 단계별 들여쓰기입니다. 기본값은 첫 열 너비와 행 간격의 합이며 자식의 첫 열이 부모의 둘째 열 아래에 놓입니다. | `calc(var(--sf-icon-size-3) + var(--sf-tree-item-gap))` |
| `--sf-tree-radius` | 행의 모서리 반경입니다. | `var(--sf-radius--ui)` |
| `--sf-tree-color` | 행 텍스트 색상입니다. | `var(--sf-on-surface)` |
| `--sf-tree-selected-background-color` | 선택 또는 현재 행의 채우기입니다. | `var(--sf-primary-container)` |

```css
sf-tree, .sf-tree {
  --sf-tree-radius: 0;
}
```

### 내부 구조

나머지는 내부 변수입니다. 수정자가 값을 지정하고 구성 요소가 값을 읽습니다. 이름과 동작은 어느 버전에서나 바뀔 수 있으므로 프로젝트에서 직접 설정하지 마세요. 기본값은 블록의 기본 규칙(`.sf-tree`, `.sf-tree-item`)에서 가져옵니다. 기본값이 없는 변수는 수정자만 설정합니다.

| 변수 | 기본값 | 설정 대상 |
|:---|:---|:---|
| `--sf-tree--code-size` | `var(--sf-text-size-1/2)` | `font-size` |
| `--sf-tree--column` | `var(--sf-icon-size-3)` | `--sf-tree--indent`, `padding-top`, `padding-bottom`, `padding-block`, `flex`, `width`, `inline-size`, `height`, `block-size`, `--sf-icon--font-size`, `--sf-icon--width`, `--sf-icon--height`, `font-size`, `--sf-loader-svg-width`, `--sf-loader-svg-height` |
| `--sf-tree--indent` | `var(--sf-tree-indent, var(--sf-tree-item--nested-padding-inline-start, calc(var(--sf-tree--column) + var(--sf-tree--part-gap))))` | `margin-inline-start`, `padding-inline-start` |
| `--sf-tree--inset` | `var(--sf-space-1)` | `padding-left`, `padding-right`, `padding-inline` |
| `--sf-tree--part-gap` | `var(--sf-tree-item-gap, var(--sf-space-1/2))` | `--sf-tree--indent`, `-moz-column-gap`, `column-gap` |
| `--sf-tree--row` | `var(--sf-ui-1--control-height)` | `min-height`, `min-block-size`, `padding-top`, `padding-bottom`, `padding-block` |
| `--sf-tree--text-height` | `var(--sf-text-height-1)` | `line-height`, `min-height`, `min-block-size`, `--sf-icon--height` |
| `--sf-tree--text-size` | `var(--sf-text-size-1)` | `font-size` |
| `--sf-tree-item-icon--color` | 기본값 없음. 수정자가 설정합니다. 예를 들어 `.sf-tree:not(.sf-tree--static) .sf-tree-item:not([aria-disabled=true]):not([aria-current=page]):not(.active):not([aria-selected=true]) > .sf-tree-item-container:hover`의 값은 `currentColor`입니다. | — |

## 관련 문서

- [메뉴](/ko/components/navigation/menu/)
- [스마트 트리 컴포넌트](/ko/smart/navigation/tree/)
