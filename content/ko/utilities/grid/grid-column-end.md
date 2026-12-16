---
title: "그리드 열 끝선"
description: "항목이 끝나는 그리드 선을 지정합니다."
---

# 그리드 열 끝선

`col-end-*` 클래스는 항목이 끝나는 선인 `grid-column-end`를 지정합니다. 너비보다 시작선과 끝선을 지정하는 편이 간단하면 [`col-start-*`](/ko/utilities/grid/grid-column-start/)와 함께 사용하세요.

## 예제

### 선 번호

열 여섯 개로 된 그리드입니다. 맨 위 행에 번호가 표시됩니다. `7` 선은 여섯 번째 열의 오른쪽 끝이므로 `col-start-1 col-end-7`가 행 전체를 차지합니다.

:::example {id="utilities/grid/grid-column-end" label="col-end-4, col-start-2 col-end-6, col-start-1 col-end-7"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `col-end-1` | `grid-column-end: 1` | — |
| `col-end-2` | `grid-column-end: 2` | — |
| `col-end-3` | `grid-column-end: 3` | — |
| `col-end-4` | `grid-column-end: 4` | — |
| `col-end-5` | `grid-column-end: 5` | — |
| `col-end-6` | `grid-column-end: 6` | — |
| `col-end-7` | `grid-column-end: 7` | — |
| `col-end-8` | `grid-column-end: 8` | — |
| `col-end-9` | `grid-column-end: 9` | — |
| `col-end-10` | `grid-column-end: 10` | — |
| `col-end-11` | `grid-column-end: 11` | — |
| `col-end-12` | `grid-column-end: 12` | — |
| `col-end-13` | `grid-column-end: 13` | — |
| `col-end-auto` | `grid-column-end: auto` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:col-end-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `col-end-1` … `col-end-13`는 항목이 끝나는 선 번호입니다. `col-start-*`가 없으면 해당 선 바로 앞의 열 하나를 차지합니다.
- `col-end-auto`는 레이아웃이 끝선을 정하게 합니다. 다른 화면 너비에 적용한 `col-end-*`를 해제할 때 사용하세요.

### 시작과 끝

```html
<div class="grid grid-col-6 gap-2">
  <div class="col-start-2 col-end-6">두 번째 열부터 다섯 번째 열까지</div>
</div>
```

## 제약 사항

- 템플릿의 선 수보다 큰 번호를 사용하면 오른쪽에 열이 추가됩니다.
- 선 번호는 쓰기 방향을 따릅니다. `dir="rtl"`에서는 마지막 선이 그리드 왼쪽 끝입니다.

## 관련 문서

- [그리드 열 시작선](/ko/utilities/grid/grid-column-start/)
- [그리드 항목 열 범위](/ko/utilities/grid/grid-column/)
- [그리드 행 끝선](/ko/utilities/grid/grid-row-end/)
