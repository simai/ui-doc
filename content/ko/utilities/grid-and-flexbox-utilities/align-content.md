---
title: "교차축 콘텐츠 정렬"
description: "공간이 남을 때 여러 줄로 된 플렉스 컨테이너나 그리드의 행을 교차축에 배치합니다."
---

# 교차축 콘텐츠 정렬

`content-cross-*` 클래스는 `align-content`를 설정합니다. 컨테이너가 행 전체보다 높을 때 줄바꿈된 플렉스 행이나 그리드 행을 어디에 놓고 남는 공간을 어떻게 나눌지 결정합니다. 높이가 정해져 있고 항목이 줄바꿈되는 블록에 사용하세요.

## 예제

### 값

높이가 고정된 `flex-wrap` 플렉스 컨테이너에 항목 다섯 개가 두 줄로 배치되어 있습니다. 레이블은 컨테이너 클래스입니다.

:::example {id="utilities/grid-and-flexbox-utilities/align-content" label="content-cross-start … content-cross-stretch"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `content-cross-start` | `align-content: flex-start` | — |
| `content-cross-end` | `align-content: flex-end` | — |
| `content-cross-center` | `align-content: center` | — |
| `content-cross-between` | `align-content: space-between` | — |
| `content-cross-around` | `align-content: space-around` | — |
| `content-cross-evenly` | `align-content: space-evenly` | — |
| `content-cross-stretch` | `align-content: stretch` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:content-cross-start`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `content-cross-start`, `content-cross-center`, `content-cross-end`는 행을 시작, 중앙, 끝에 모아 배치합니다.
- `content-cross-between`, `content-cross-around`, `content-cross-evenly`는 [`justify-between`, `justify-around`, `justify-evenly`](/ko/utilities/grid-and-flexbox-utilities/justify-content/)처럼 행 사이에 남은 공간을 나눕니다.
- `content-cross-stretch`는 행을 늘려 높이를 나눕니다. 플렉스 컨테이너의 기본값입니다.

### 높이가 지정된 블록 안의 태그

```html
<div class="flex flex-wrap content-cross-start gap-1 h-f0">
  <span>태그</span>
  <span>태그</span>
  <span>태그</span>
</div>
```

## 제약 사항

- 플렉스 컨테이너에서는 [`flex-wrap`](/ko/utilities/flex/flex-wrap/) 또는 `flex-wrap-reverse`와 함께 써야 적용됩니다.
- 여분의 높이가 필요합니다. 높이를 지정하지 않은 컨테이너에서는 행이 높이 전체를 차지하므로 정렬할 여지가 없습니다.
- `content-cross-*` 클래스는 행 전체를 옮깁니다. 행 안에서 개별 항목을 정렬하려면 [`items-cross-*`](/ko/utilities/grid-and-flexbox-utilities/align-items/)를 사용하세요.

## 관련 문서

- [교차축에서 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/align-items/)
- [두 축의 콘텐츠 정렬](/ko/utilities/grid-and-flexbox-utilities/place-content/)
- [플렉스 줄바꿈](/ko/utilities/flex/flex-wrap/)
