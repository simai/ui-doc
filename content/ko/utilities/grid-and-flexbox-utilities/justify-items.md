---
title: "셀의 주축에서 전체 항목 정렬"
description: "셀 안에서 모든 그리드 항목을 가로로 정렬합니다."
---

# 셀의 주축에서 전체 항목 정렬

`items-main-*` 클래스는 `justify-items`를 지정해 그리드 항목을 셀의 가로 시작, 중앙, 끝에 놓거나 너비 전체로 늘립니다. 항목이 열보다 좁고 늘어나지 않아야 할 때 사용하세요.

## 예제

### 값

세 열 그리드에서 항목은 텍스트 너비를 따릅니다. 레이블은 컨테이너 클래스입니다.

:::example {id="utilities/grid-and-flexbox-utilities/justify-items" label="items-main-start, center, end, stretch"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `items-main-start` | `justify-items: start` | — |
| `items-main-end` | `justify-items: end` | — |
| `items-main-center` | `justify-items: center` | — |
| `items-main-stretch` | `justify-items: stretch` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:items-main-start`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `items-main-stretch`는 셀의 너비를 채우는 기본값입니다. 다른 화면 너비에서 기본값을 복원할 때 사용하세요.
- `items-main-start`, `items-main-center`, `items-main-end`는 항목 너비를 유지하면서 셀의 시작, 중앙, 끝에 놓습니다.

### 각 열 중앙의 버튼

```html
<div class="grid grid-col-3 items-main-center gap-2">
  <button type="button">하나</button>
  <button type="button">둘</button>
  <button type="button">셋</button>
</div>
```

개별 항목은 [`self-main-*`](/ko/utilities/grid-and-flexbox-utilities/justify-self/) 클래스로, 두 축은 [`items-*`](/ko/utilities/grid-and-flexbox-utilities/place-items/) 클래스로 정렬합니다.

## 제약 사항

- 그리드에서만 적용됩니다. 플렉스 컨테이너에는 `justify-items`가 적용되지 않으므로 주축 항목 배치에 [`justify-*`](/ko/utilities/grid-and-flexbox-utilities/justify-content/) 클래스를 사용하세요.
- 셀 시작은 쓰기 방향을 따릅니다. `dir="rtl"`에서는 `items-main-start`가 오른쪽 가장자리에 맞춥니다.

## 관련 문서

- [셀의 주축에서 개별 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/justify-self/)
- [교차축에서 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/align-items/)
- [두 축의 전체 항목 정렬](/ko/utilities/grid-and-flexbox-utilities/place-items/)
