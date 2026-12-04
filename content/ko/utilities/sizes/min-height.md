---
title: "최소 높이"
description: "요소가 부모, 뷰포트 또는 콘텐츠보다 낮아지지 않도록 하며 플렉스 레이아웃의 자동 최소 높이를 해제할 수 있습니다."
---

# 최소 높이

최소 높이 클래스는 `min-height`를 지정합니다. 요소는 더 커질 수 있지만 지정한 값보다 작아지지 않습니다. 부모나 창 높이 이상을 유지하면서 콘텐츠가 늘면 함께 커지는 블록에 사용하세요.

## 예제

### 부모 높이

점선 프레임은 `h-e6` 높이의 부모입니다. `min-h-full`는 요소를 부모 높이로 늘리며 요소 자체의 높이 `h-c0`보다 우선합니다.

:::example {id="utilities/sizes/min-height" label="min-h-full"}
:::

### 콘텐츠 높이

예제의 높이는 모두 텍스트보다 낮은 `h-a8`입니다. 최솟값이 없으면 텍스트가 배경 밖으로 넘칩니다. `min-h-min`, `min-h-max`, `min-h-fit`는 요소를 콘텐츠 높이로 늘립니다.

:::example {id="utilities/sizes/min-height-content" label="min-h-min, min-h-max 및 min-h-fit"}
:::

### 플렉스 열 내부 스크롤

플렉스 항목은 기본적으로 콘텐츠보다 낮아지지 않아 중첩 목록이 스크롤되지 않고 프레임에서 잘립니다. `min-h-0`로 이 최솟값을 해제하면 항목이 남은 공간을 차지하고 안쪽 목록이 스크롤됩니다.

:::example {id="utilities/sizes/min-height-flex" label="min-h-0 플렉스 열 안에서"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `min-h-full` | `min-height: 100%` | — |
| `min-h-screen` | `min-height: 100vh` | — |
| `min-h-min` | `min-height: -webkit-min-content; min-height: -moz-min-content; min-height: min-content` | — |
| `min-h-max` | `min-height: -webkit-max-content; min-height: -moz-max-content; min-height: max-content` | — |
| `min-h-fit` | `min-height: -webkit-fit-content; min-height: -moz-fit-content; min-height: fit-content` | — |
| `min-h-0` | `min-height: 0` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:min-h-full`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 값 선택하기

- 콘텐츠에 따라 커지면서 최소한 뷰포트 높이를 채우는 페이지나 첫 화면: `min-h-screen`.
- 높이가 정해진 부모보다 낮아지면 안 되는 블록: `min-h-full`.
- 콘텐츠를 안에서 스크롤하는 플렉스 또는 그리드 항목: `min-h-0`.
- 고정 높이가 있어도 텍스트를 자르면 안 되는 요소: `min-h-fit`.

```html
<body class="flex flex-col min-h-screen">
  <header>…</header>
  <main class="flex-1">…</main>
  <footer>…</footer>
</body>

<div class="flex flex-col h-screen">
  <header>…</header>
  <div class="flex-1 min-h-0 flex flex-col">
    <div class="flex-1 overflow-auto">스크롤 영역</div>
  </div>
</div>
```

### 화면 너비에 따른 하한

화면 너비 접두사가 있으면 지정한 너비부터 클래스가 적용됩니다.

```html
<section class="md:min-h-screen">첫 화면</section>
```

## 제약 사항

- 이 그룹에는 크기 척도 단계가 없습니다. 정확한 높이는 [높이](/ko/utilities/sizes/height/) 클래스로 지정하세요.
- 부모 높이가 지정되지 않으면 `min-h-full`는 적용되지 않습니다.
- `min-h-screen`는 뷰포트 높이(`100vh`)입니다. 모바일 브라우저의 주소 표시줄이 보일 때는 실제 보이는 영역보다 클 수 있습니다.
- 최소 높이는 높이와 최대 높이보다 우선합니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [높이](/ko/utilities/sizes/height/)
- [최대 높이](/ko/utilities/sizes/max-height/)
- [최소 너비](/ko/utilities/sizes/min-width/)
- [넘치는 콘텐츠 처리](/ko/utilities/layout/overflow/)
