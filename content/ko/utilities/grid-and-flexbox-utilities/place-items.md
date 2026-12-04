---
title: "두 축의 전체 항목 정렬"
description: "한 클래스로 그리드 항목을 셀 안에서 가로와 세로에 함께 정렬합니다."
---

# 두 축의 전체 항목 정렬

`items-*` 클래스는 `align-items`와 `justify-items`를 한 값으로 정하는 `place-items`를 설정합니다. 각 항목을 셀 중앙에 놓으려면 `items-center`를 사용하세요.

## 예제

### 값

높이가 지정된 세 열 그리드입니다. 레이블은 컨테이너 클래스입니다.

:::example {id="utilities/grid-and-flexbox-utilities/place-items" label="items-start, items-center, items-end, items-stretch"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `items-start` | `align-items: start; justify-items: start; place-items: start` | — |
| `items-end` | `align-items: end; justify-items: end; place-items: end` | — |
| `items-center` | `align-items: center; justify-items: center; place-items: center` | — |
| `items-stretch` | `align-items: stretch; justify-items: stretch; place-items: stretch` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:items-start`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `items-start`, `items-center`, `items-end`는 자체 크기를 유지하며 셀의 두 축에서 시작, 중앙, 끝에 정렬합니다.
- `items-stretch`는 셀을 채우는 그리드 기본값입니다.

### 셀 중앙의 아이콘

```html
<div class="grid grid-col-4 auto-rows-fr items-center gap-1">
  <img src="1.svg" alt="첫 번째">
  <img src="2.svg" alt="두 번째">
  <img src="3.svg" alt="세 번째">
  <img src="4.svg" alt="네 번째">
</div>
```

축별로는 [`items-cross-*`](/ko/utilities/grid-and-flexbox-utilities/align-items/)와 [`items-main-*`](/ko/utilities/grid-and-flexbox-utilities/justify-items/) 클래스를 사용합니다.

## 제약 사항

- 플렉스 컨테이너에서는 교차축 부분만 적용됩니다. `flex items-center`는 `items-cross-center`처럼 교차축 항목을 정렬합니다. 주축에는 [`justify-*`](/ko/utilities/grid-and-flexbox-utilities/justify-content/)를 사용하세요.

## 관련 문서

- [교차축에서 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/align-items/)
- [셀의 주축에서 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/justify-items/)
- [두 축에서 개별 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/place-self/)
