---
title: "두 축의 콘텐츠 정렬"
description: "줄바꿈하는 플렉스나 그리드의 콘텐츠를 한 클래스로 가로와 세로에 함께 정렬합니다."
---

# 두 축의 콘텐츠 정렬

`content-*` 클래스는 `align-content`와 `justify-content`를 한 값으로 지정하는 `place-content`를 설정합니다. 그리드에서는 열과 행을, 줄바꿈하는 플렉스에서는 행 안의 항목과 행 자체를 배치합니다. 고정 높이 블록 중앙에 콘텐츠를 놓으려면 `content-center`를 사용하세요.

## 예제

### 값

높이가 지정된 `flex-wrap` 플렉스 컨테이너입니다. 레이블은 컨테이너 클래스입니다.

:::example {id="utilities/grid-and-flexbox-utilities/place-content" label="content-start … content-stretch"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `content-center` | `align-content: center; justify-content: center; place-content: center` | — |
| `content-start` | `align-content: start; justify-content: start; place-content: start` | — |
| `content-end` | `align-content: end; justify-content: end; place-content: end` | — |
| `content-between` | `align-content: space-between; justify-content: space-between; place-content: space-between` | — |
| `content-around` | `align-content: space-around; justify-content: space-around; place-content: space-around` | — |
| `content-evenly` | `align-content: space-evenly; justify-content: space-evenly; place-content: space-evenly` | — |
| `content-stretch` | `align-content: stretch; justify-content: stretch; place-content: stretch` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:content-center`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `content-start`, `content-center`, `content-end`는 두 축 모두에서 콘텐츠를 시작, 중앙, 끝에 모읍니다.
- `content-between`, `content-around`, `content-evenly`는 두 축에서 남은 공간을 항목 및 행 사이에 나눕니다.
- `content-stretch`는 행끼리 높이를 나눕니다. 플렉스 컨테이너에서 항목은 가로축 시작에 남습니다.

### 블록 중앙에 콘텐츠 놓기

```html
<div class="grid content-center h-f0">
  <p>두 축을 모두 가운데 정렬</p>
</div>
```

축별로는 [`justify-*`](/ko/utilities/grid-and-flexbox-utilities/justify-content/)와 [`content-cross-*`](/ko/utilities/grid-and-flexbox-utilities/align-content/) 클래스를 사용합니다.

## 제약 사항

- [`flex-wrap`](/ko/utilities/flex/flex-wrap/)가 없는 플렉스 컨테이너에서는 클래스의 세로 정렬 부분이 적용되지 않습니다.
- 여분의 높이가 필요합니다. 높이를 정하지 않은 블록에서는 세로로 옮길 공간이 없습니다.
- `content-*`와 `content`를 구분하세요. 후자는 `display: contents`를 설정하며 [요소의 표시 방식](/ko/utilities/layout/display/)에서 설명합니다.

## 관련 문서

- [주축 콘텐츠 정렬](/ko/utilities/grid-and-flexbox-utilities/justify-content/)
- [교차축 콘텐츠 정렬](/ko/utilities/grid-and-flexbox-utilities/align-content/)
- [두 축의 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/place-items/)
