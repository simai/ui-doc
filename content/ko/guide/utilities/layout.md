---
title: "레이아웃"
description: "Flex와 Grid로 요소를 배치하고 페이지 컨테이너, 간격, 화면 너비에 따른 표시 여부를 설정하는 방법을 설명합니다."
---

# 레이아웃

SIMAI Framework에서는 마크업의 유틸리티 클래스로 요소를 행, 열 또는 그리드에 배치합니다. 여기서는 Flex와 Grid, 페이지 컨테이너, 요소 사이의 간격과 표시 여부를 다룹니다.

## 컴포넌트의 배치는 마크업에서 정하기

**컴포넌트 CSS는 각 부분의 모양을 정합니다.** 색상, 크기, 테두리와 모서리의 둥글기는 컴포넌트에서 가져오고, 각 부분을 배치할 플렉스 컨테이너는 마크업에 유틸리티로 지정합니다. 같은 부분을 여러 조합에서 재사용할 수 있도록, 페이지를 구성하는 사람이 위치를 정합니다.

클래스를 빠뜨려도 오류는 발생하지 않습니다. 다만 요소가 컨테이너로 동작하지 않거나 그 안의 항목이 한쪽 모서리에 몰릴 수 있습니다.

```html
<span class="sf-radio-button-box flex">…</span>
<span class="sf-radio-button-box flex content-main-center items-cross-center">…</span>
```

첫 번째 줄에서는 라디오 버튼의 점이 원의 모서리에 놓이고, 두 번째 줄에서는 가운데에 놓입니다.

스마트 컴포넌트는 직접 마크업을 생성하므로 이 문제가 발생하지 않습니다. [마크업과 템플릿](/ko/guide/smart-components/markup/)을 참고하세요. 프로젝트 템플릿이나 예제, 페이지 마크업을 직접 작성할 때는 배치 클래스를 확인하세요.

**CSS 소스에서 힌트 읽기.** 배치가 필요한 컴포넌트 규칙 위에는 디자인에서 사용한 유틸리티를 열거한 `utility-hint` 주석이 있습니다. 기본값인 `flex-row`, `flex-nowrap`, `justify-start`는 생략해도 됩니다. 반면 `flex` 자체, 열 방향, 줄바꿈, 시작점 이외의 정렬은 명시해야 합니다. 주석에는 교차축 가운데 정렬이 `.items-center`로 표시되어 있지만, 컴포넌트 마크업에는 레퍼런스의 예처럼 `items-cross-center`를 쓰세요. `items-center`는 두 축을 모두 가운데 정렬하는 별도 클래스입니다(`place-items: center`).

```css
/* utility-hint: display/flex (.flex) flex-direction/row (.flex-row)
   flex-wrap/nowrap (.flex-nowrap) justify-content/center (.justify-center)
   align-items/center (.items-center) */
.sf-radio-button .sf-radio-button-box { … }
```

**브라우저에서 배치 확인하기.** 계산된 값은 유틸리티, 프로젝트 CSS, 인라인 스타일 또는 컴포넌트 수정자에서 올 수 있습니다. 배포 CSS에는 중첩된 `@supports`, `@layer`, `:where()`도 들어갑니다. 브라우저에서 실제로 적용된 값을 확인하려면 개발 페이지에 다음 검사 도구를 추가하세요.

```html
<script src="/ko/assets/tools/layout-check.js"></script>
```

파일 내용을 콘솔에 붙여 넣어도 됩니다. `sfLayoutCheck()`는 결과를 콘솔에 표시하고 배열로 반환합니다. 특정 영역만 검사하려면 해당 루트 요소를 인수로 넘기세요. 검사는 페이지를 변경하지 않고 데이터를 전송하지 않습니다. 운영 빌드에서는 제외하세요.

검사 도구는 다음 두 가지 경우를 보고합니다.

- 요소가 컨테이너이지만 정렬이 기본값에 머물러 디자인에서 지정한 정렬이 적용되지 않았습니다.
- 요소에 `gap`을 지정했지만 컨테이너가 아니어서 항목 사이에 간격이 생기지 않습니다.

`sf-menu--horizontal`처럼 메뉴를 가로로 배치하는 수정자는 의도한 설정으로 취급합니다. 도구는 해당 부분의 수정자를 잠시 제거해 값이 달라지는지 확인합니다. 값이 달라지면 원래 설정을 존중합니다. `text-align`, 여백, 부모 그리드 등 다른 방법으로 같은 결과를 낸 경우까지 오류로 처리하지 않습니다. 화면에 보이지 않는 요소와 자식 요소가 없는 레이블은 건너뜁니다.

## Flex로 행과 열 배치하기

요소를 한 방향으로 나열할 때는 플렉스 컨테이너를 사용합니다.

| 작업 | 유틸리티 |
|:---|:---|
| Flex 적용 | `flex`, `inline-flex` |
| 방향 | `flex-row`, `flex-col`, `flex-row-reverse`, `flex-col-reverse` |
| 줄바꿈 | `flex-wrap`, `flex-nowrap`, `flex-wrap-reverse` |
| 항목 사이의 간격 | `gap-*`, `gap-x-*`, `gap-y-*` |
| 주축 정렬 | `justify-start`, `justify-center`, `justify-between` 등 |
| 교차축 정렬 | `items-cross-start`, `items-cross-center`, `items-cross-stretch` 등 |
| 두 축을 함께 정렬 | `center-center`, `start-center`, `end-end` 등 |
| 개별 항목의 크기 조정 | `flex-1`, `flex-none`, `grow`, `shrink-none`, `basis-1/3` |
| 개별 항목 정렬 | `self-cross-center`, `self-main-end` |

```html
<div class="flex items-cross-center content-main-between gap-1">
  <span>제목</span>
  <button type="button" class="sf-button sf-button--default sf-button--primary sf-button--size-1">
    <span class="sf-button-text-container">실행</span>
  </button>
</div>
```

**주축과 교차축.** `main`은 항목이 흐르는 방향의 주축이고 `cross`는 그에 수직인 교차축입니다. `flex-col`에서는 주축이 세로가 되므로 `justify-center`는 항목을 세로로 가운데 정렬합니다. `items-cross-*`와 `self-cross-*`라는 이름에서도 어느 축을 사용하는지 알 수 있습니다.

주축 정렬에는 `justify-*`를 사용합니다. 두 축을 한꺼번에 지정하는 약식 이름(`center-center` 등)은 주축, 교차축 순서로 읽습니다. 예를 들어 `start-center`는 주축 시작점과 교차축 가운데에 맞춥니다.

## Grid로 행과 열 함께 배치하기

두 축에 걸쳐 항목을 정렬해야 할 때는 그리드를 사용합니다.

| 작업 | 유틸리티 |
|:---|:---|
| Grid 적용 | `grid`, `inline-grid` |
| 열 개수 | `grid-col-1`부터 `grid-col-12`, `grid-col-none`, `grid-col-subgrid` |
| 항목 위치와 범위 | `col-span-2`, `col-span-full`, `col-start-3`, `row-span-2` |
| 자동 생성 트랙 | `auto-cols-fr`, `auto-rows-min`, 배치 흐름은 `grid-flow-*` |
| 간격 | `gap-*`, `col-gap-*`, `row-gap-*` |

`grid-col-3`은 콘텐츠 때문에 너비가 늘어나지 않는 동일한 너비의 열 세 개를 만듭니다(`repeat(3, minmax(0, 1fr))`). `subgrid`를 사용하면 중첩된 그리드를 부모의 열에 맞춰 정렬할 수 있습니다.

```html
<ul class="grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
  <li>…</li>
  <li class="md:col-span-2">…</li>
</ul>
```

## 페이지 컨테이너

`container`는 사용 가능한 너비를 채우면서 양쪽에 안쪽 여백을 두는 블록으로, 본문을 감쌀 때 사용합니다. 중단점마다 최대 너비와 양쪽 여백이 커집니다. 바깥 여백을 지정하지 않으므로 가운데에 놓으려면 `m-inline-auto`를 추가하세요.

`sm:container`, `md:container`처럼 조건을 붙이면 해당 중단점에 도달하기 전까지는 전체 너비를 차지합니다. 중단점부터는 그 단계의 너비로 제한되고 이후에도 더 커지지 않습니다.

조상 요소에 `max-container-1`부터 `max-container-8`까지의 클래스 중 하나를 지정하면 데스크톱에서 그 안의 모든 `container` 너비를 제한합니다. 각 단계는 `--sf-h5`부터 `--sf-i4`까지의 크기 척도를 참조합니다. 따라서 바깥 요소의 클래스 하나로 섹션 전체의 본문 너비를 정할 수 있습니다.

```html
<body class="max-container-3">
  <main class="container m-inline-auto">…</main>
</body>
```

머리글과 사이드바를 포함한 전체 페이지의 영역 구성은 [레이아웃과 구성](/ko/guide/layouts/) 및 [페이지 영역](/ko/guide/layouts/building/slots/#페이지-영역)에서 설명합니다. 배치 유틸리티는 이 영역들을 구성하는 데 쓰입니다.

### 예제: 머리글, 첫 화면, 카드 목록

별도의 구성 문서가 없는 간단한 페이지라면 유틸리티와 기존 컴포넌트만으로 구성할 수 있습니다.

```html
<header class="border-bottom-1 border-outline-variant">
  <div class="container m-inline-auto p-y-2 flex flex-wrap items-cross-center content-main-between gap-2">
    <a href="/">프로젝트 이름</a>
    <nav aria-label="주 메뉴">
      <ul class="list-none m-0 p-0 flex flex-wrap gap-2">
        <li><a href="/catalog/">카탈로그</a></li>
        <li><a href="/contacts/">문의</a></li>
      </ul>
    </nav>
  </div>
</header>

<main class="container m-inline-auto flex flex-col gap-4 p-y-4">
  <section class="flex flex-col gap-2 md:w-2/3">
    <h1 class="sf-h-1 m-0">첫 화면 제목</h1>
    <p class="sf-body-large m-0 color-on-surface-variant">방문자가 얻을 수 있는 내용을 한 문장으로 소개합니다.</p>
    <a href="/start/" class="sf-button sf-button--default sf-button--primary sf-button--size-2 self-cross-start">
      <span class="sf-button-text-container">시작하기</span>
    </a>
  </section>

  <ul class="list-none m-0 p-0 grid grid-col-1 md:grid-col-2 lg:grid-col-3 gap-3">
    <li class="p-2 radius-surface bg-surface-container flex flex-col gap-1">
      <h2 class="sf-h-4 m-0">첫 번째 카드</h2>
      <p class="m-0 color-on-surface-variant">간단한 설명입니다.</p>
    </li>
    <!-- 나머지 카드 -->
  </ul>
</main>
```

가운데 정렬된 컨테이너 안에서 좁은 화면의 머리글 메뉴는 다음 줄로 넘어갑니다. 첫 화면의 소개 영역은 `md`부터 너비의 3분의 2를 차지합니다. 카드 목록은 휴대전화에서 한 열, `md`부터 두 열, `lg`부터 세 열입니다. 안쪽 여백과 항목 사이 간격은 인터페이스 척도를 사용해 데스크톱에서 자동으로 커집니다. 시작 버튼은 다른 페이지로 이동하므로 링크에 버튼 클래스를 적용했습니다. [컴포넌트와 접근성](/ko/guide/components/surfaces-and-accessibility/)

좁은 화면에서 메뉴를 버튼으로 접으려면 동작을 구현해야 합니다. 이를 위해 프로젝트 스크립트나 컴포넌트를 사용하세요. 예를 들어 [사이드 패널](/ko/smart/overlays/drawer/) 안에 메뉴를 넣을 수 있습니다.

## 간격 지정 방법

인접한 요소 사이의 거리는 배치 방식에 따라 다음 세 가지 방법으로 지정합니다.

- **`gap-*`**은 Flex와 Grid에서 기본으로 사용하는 방법입니다. 컨테이너에 `gap-*`, `gap-x-*`, `gap-y-*`를 지정하면 자식 요소마다 여백을 설정할 필요가 없습니다.
- **`space-x-*`, `space-y-*`**는 Flex나 Grid가 아닌 일반 흐름에 사용합니다. 첫 번째 자식을 제외한 각 자식에 여백을 줍니다.
- **`m-*`**은 간격이 행 전체의 규칙이 아니라 특정 요소의 속성일 때 그 요소에 사용합니다.

## 표시 여부와 인쇄

`hidden`은 요소를 레이아웃에서 제거합니다. `invisible`은 요소의 자리를 유지하면서 보이지 않게 합니다. 화면 너비 조건과 조합할 수도 있습니다. `hidden lg:block`인 요소는 데스크톱에서만 나타납니다.

`sr-only`는 요소를 시각적으로 숨기지만 스크린 리더에서는 읽을 수 있게 합니다. `not-sr-only`는 다시 보이게 합니다. 인쇄할 때는 `print-hidden`, `print-block`, `print-flex`를 사용합니다.

**함께 보기:** [컴포넌트의 구조](/ko/guide/components/what-is/#루트-부분-수정자와-상태), [마크업과 템플릿](/ko/guide/smart-components/markup/), [페이지 영역](/ko/guide/layouts/building/slots/#페이지-영역).
