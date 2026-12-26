---
title: "암시적 그리드 행 높이"
description: "템플릿 없이 그리드가 자동으로 만드는 행의 높이를 지정합니다."
---

# 암시적 그리드 행 높이

`auto-rows-*` 클래스는 항목 추가에 따라 자동 생성되는 행의 높이인 `grid-auto-rows`를 지정합니다. 행의 높이를 맞추거나 컨테이너 높이에 맞춰 늘어나지 않도록 할 때 사용하세요.

## 예제

### 행 높이

높이가 지정된 블록 안에 열 세 개가 있습니다. 두 번째 항목의 텍스트는 두 줄입니다. 예제 위에 컨테이너 클래스를 표시했습니다.

:::example {id="utilities/grid/grid-auto-rows" label="auto-rows, auto-rows-min, auto-rows-max, auto-rows-fr"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `auto-rows` | `grid-auto-rows: auto` | — |
| `auto-rows-min` | `grid-auto-rows: -webkit-min-content; grid-auto-rows: min-content` | — |
| `auto-rows-max` | `grid-auto-rows: -webkit-max-content; grid-auto-rows: max-content` | — |
| `auto-rows-fr` | `grid-auto-rows: minmax(0, 1fr)` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:auto-rows`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `auto-rows`는 콘텐츠 높이를 기준으로 하고 남은 컨테이너 높이를 행 사이에 나눕니다. 기본값입니다.
- `auto-rows-min`와 `auto-rows-max`는 콘텐츠 높이만큼만 배치하므로 남은 공간이 아래에 있습니다.
- `auto-rows-fr`는 가장 높은 행에 맞춰 모든 행의 높이를 같게 합니다.

### 높이가 같은 카드

```html
<div class="grid grid-col-1 md:grid-col-3 auto-rows-fr gap-2">
  <article>짧은 카드</article>
  <article>설명이 여러 줄인 카드</article>
  <article>카드</article>
</div>
```

## 제약 사항

- [`grid-row-*`](/ko/utilities/grid/grid-template-rows/) 템플릿 밖의 행에만 적용됩니다.

## 관련 문서

- [암시적 그리드 열 너비](/ko/utilities/grid/grid-auto-columns/)
- [그리드 행 템플릿](/ko/utilities/grid/grid-template-rows/)
- [그리드 자동 배치](/ko/utilities/grid/grid-auto-flow/)
