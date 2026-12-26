---
title: "요소의 표시 방식"
description: "요소를 블록, 인라인, Flex나 Grid 컨테이너, 표의 일부로 배치하거나 레이아웃에서 숨깁니다."
---

# 요소의 표시 방식

표시 방식 유틸리티는 `display` 속성을 설정합니다. 태그의 기본 배치 방식을 바꾸거나 화면 너비에 따라 요소를 표시하거나 숨길 때 사용하세요.

## 예제

### 블록과 인라인

문단 안에 너비와 안쪽 여백을 지정한 같은 요소를 세 번 배치했습니다. 각 예제 위에 적힌 클래스에 따라 줄바꿈과 너비가 어떻게 달라지는지 비교해 보세요.

:::example {id="utilities/layout/display" label="inline, inline-block, block 비교"}
:::

### Flex와 Grid

`flex`와 `grid`는 바로 아래의 자식 요소를 배치합니다. `inline-` 변형도 자식을 같은 방식으로 배치하지만 컨테이너 자체는 텍스트와 같은 줄에 놓입니다.

:::example {id="utilities/layout/display-flex-grid" label="Flex 컨테이너와 Grid 컨테이너"}
:::

### 플로트와 감싸는 요소

`flow-root`는 플로트 요소를 자신의 영역 안에 포함합니다. `content`는 감싸는 요소의 박스를 없애 그 자식들이 바깥 부모의 직접적인 자식처럼 배치되게 합니다. 빨간 테두리는 클래스를 적용하지 않았을 때 하나의 플렉스 항목으로 남는 요소를 나타냅니다.

:::example {id="utilities/layout/display-flow" label="flow-root와 content"}
:::

### 표

표 관련 클래스는 일반 블록을 행과 열로 배치합니다. 각 열의 너비는 그 열에서 가장 넓은 셀에 맞춰집니다.

:::example {id="utilities/layout/display-table" label="표 형식의 배치"}
:::

### 화면 너비에 따라 표시하거나 숨기기

`hidden`은 요소를 레이아웃에서 제거합니다. 화면 너비 접두사를 붙인 클래스는 지정한 너비 이상에서 적용됩니다. 미리보기 너비를 바꿔 보세요. `md`부터 일부 항목은 나타나고 일부는 사라지며 마지막 그룹은 가로로 배치됩니다.

:::example {id="utilities/layout/display-responsive" label="hidden과 화면 너비 조건"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `block` | `display: block` | — |
| `inline-{값}` | `display: inline-{값}` | `block`, `flex`, `table`, `grid` |
| `inline` | `display: inline` | — |
| `flex` | `display: flex` | — |
| `table` | `display: table` | — |
| `display-table` | `display: table` | — |
| `table-{값}` | `display: table-{값}` | `caption`, `cell`, `column`, `row` |
| `table-{값}-group` | `display: table-{값}-group` | `column`, `footer`, `header`, `row` |
| `flow-root` | `display: flow-root` | — |
| `grid` | `display: grid` | — |
| `content` | `display: contents` | — |
| `list-item` | `display: list-item` | — |
| `hidden` | `display: none` | — |

[적용 조건](/ko/guide/utilities/conditions/): 화면 너비는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 조건은 없습니다. 예: `sm:block`.

클래스와 변수는 배포본의 CSS에서 가져오며 해당 버전과 함께 갱신됩니다.

## 사용 방법

### 블록과 인라인

`block`은 새 줄에서 시작해 사용 가능한 줄 너비를 채웁니다. `inline`은 텍스트 흐름 안에 놓이며 너비를 지정해도 적용되지 않습니다. 세로 여백도 줄 사이를 벌리지 않습니다. `inline-block`은 같은 줄에 놓이면서도 블록처럼 크기와 여백을 지정할 수 있습니다. `list-item`은 블록을 마커가 있는 목록 항목으로 표시합니다.

```html
<span class="inline-block p-1">같은 줄에 놓이며 여백도 적용됨</span>
```

### Flex와 Grid

`flex`와 `grid`는 배치 방식을 활성화합니다. 방향, 줄바꿈, 정렬과 열의 개수는 각각을 담당하는 유틸리티로 지정하세요.

```html
<div class="flex gap-1">
  <span class="flex-1">항목 1</span>
  <span class="flex-1">항목 2</span>
</div>

<div class="grid grid-col-3 gap-1">
  <!-- 그리드 항목 -->
</div>
```

### 표 형식의 배치

`table`, `table-row-group`, `table-row`, `table-cell` 같은 클래스는 일반 요소를 표처럼 배치합니다. `display-table`은 `table`과 같은 값을 지정하는 다른 이름입니다. 표 형식의 데이터에는 HTML의 `<table>`을 사용하세요. CSS 클래스로 모양을 바꾸어도 요소에 표의 의미가 생기지는 않습니다.

```html
<div class="table w-full">
  <div class="table-row-group">
    <div class="table-row">
      <div class="table-cell">셀 1</div>
      <div class="table-cell">셀 2</div>
    </div>
  </div>
</div>
```

### 자체 박스가 없는 요소

`content` 클래스는 `display: contents`를 지정합니다. 감싸는 요소가 별도의 박스를 만들지 않으므로 그 안의 요소가 바깥 부모의 직접적인 자식처럼 배치됩니다.

```html
<div class="flex gap-1">
  <div class="flex-1">1</div>
  <div class="content">
    <div class="flex-1">2</div>
    <div class="flex-1">3</div>
  </div>
  <div class="flex-1">4</div>
</div>
```

### 화면 너비에 따라 표시 방식 바꾸기

기본 클래스와 화면 너비 조건이 붙은 클래스를 조합하세요.

```html
<nav class="hidden md:block">md 이상에서 표시</nav>
<button type="button" class="md:hidden">md 미만에서 표시</button>
```

## 제약 사항

- `content`를 적용한 요소는 자체 박스가 없어 배경, 테두리, 안쪽 여백이 그려지지 않습니다. 버튼, 목록, 표의 머리글처럼 의미가 있는 요소에는 이 클래스를 적용하지 마세요. 보조 기술이 해당 역할을 인식하지 못할 수 있습니다.
- `hidden`은 스크린 리더에서도 요소를 숨깁니다. 시각적으로만 텍스트를 숨기려면 [`sr-only`](/ko/utilities/interactivity/sr-only/)를 사용하세요.
- 이 유틸리티 계열에는 상태 조건이 없습니다. 예를 들어 `hover:hidden`은 지원하지 않습니다.

## 관련 문서

- [플렉스 항목의 크기 조정](/ko/utilities/flex/flexibility/)
- [그리드 열 템플릿](/ko/utilities/grid/grid-template-columns/)
- [플로트](/ko/utilities/layout/float/)
- [요소의 가시성](/ko/utilities/layout/visibility/)
- [시각적으로 숨긴 콘텐츠](/ko/utilities/interactivity/sr-only/)
