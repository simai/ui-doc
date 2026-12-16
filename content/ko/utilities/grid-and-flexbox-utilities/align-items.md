---
title: "교차축에서 전체 항목 정렬"
description: "플렉스 또는 그리드 항목 전체를 교차축의 시작, 중앙, 끝, 기준선에 맞추거나 높이를 채우도록 늘립니다."
---

# 교차축에서 전체 항목 정렬

`items-cross-*` 클래스는 `align-items`를 설정해 주축을 가로지르는 방향으로 항목을 정렬합니다. 가로 플렉스 행에서는 세로 방향으로, 그리드에서는 셀 안에서 세로로 정렬합니다. 아이콘과 레이블의 중앙을 맞추거나 카드가 이웃 카드 높이에 맞춰 늘어나지 않게 할 때 사용하세요.

## 예제

### 값

높이가 고정된 플렉스 컨테이너입니다. 두 번째 항목의 텍스트는 두 줄입니다. 레이블은 컨테이너 클래스입니다.

:::example {id="utilities/grid-and-flexbox-utilities/align-items" label="items-cross-start, center, end, stretch"}
:::

### 기준선

서로 다른 글자 크기를 비교합니다. 중앙 정렬은 항목의 중심을, 기준선 정렬은 안쪽 텍스트의 기준선을 맞춥니다.

:::example {id="utilities/grid-and-flexbox-utilities/align-items-baseline" label="items-cross-center 및 items-cross-baseline"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `items-cross-start` | `align-items: start` | — |
| `items-cross-end` | `align-items: end` | — |
| `items-cross-center` | `align-items: center` | — |
| `items-cross-baseline` | `align-items: baseline` | — |
| `items-cross-stretch` | `align-items: stretch` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:items-cross-start`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `items-cross-stretch`는 항목을 행 전체 높이로 늘리는 기본값입니다. 다른 화면 너비에서 기본값으로 되돌릴 때 사용하세요.
- `items-cross-start`, `items-cross-center`, `items-cross-end`는 자체 높이를 유지한 항목을 시작, 중앙, 끝에 정렬합니다.
- `items-cross-baseline`는 텍스트 기준선을 맞춥니다. 큰 숫자 옆의 레이블이나 레이블 크기가 다른 폼 필드에 적합합니다.

### 아이콘과 레이블

```html
<a class="flex items-cross-center gap-1" href="/profile">
  <img class="w-c0 h-c0" src="profile.svg" alt="">
  프로필
</a>
```

개별 항목을 정렬하려면 [`self-cross-*`](/ko/utilities/grid-and-flexbox-utilities/align-self/) 클래스, 두 축을 함께 정렬하려면 [`items-*`](/ko/utilities/grid-and-flexbox-utilities/place-items/) 클래스를 사용하세요.

## 제약 사항

- [`flex-col`](/ko/utilities/flex/flex-direction/)에서는 교차축이 가로 방향이므로 항목을 너비 방향으로 정렬합니다.
- `items-cross-stretch`는 높이가 이미 정해진 항목을 늘리지 않습니다.

## 관련 문서

- [교차축에서 개별 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/align-self/)
- [주축 콘텐츠 정렬](/ko/utilities/grid-and-flexbox-utilities/justify-content/)
- [두 축의 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/place-items/)
