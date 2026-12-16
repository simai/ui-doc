---
title: "그리드 열 시작선"
description: "항목을 지정한 번호의 그리드 열에 배치합니다."
---

# 그리드 열 시작선

`col-start-*` 클래스는 항목이 시작되는 선인 `grid-column-start`를 지정합니다. 왼쪽에 빈 열을 남기거나 마크업 순서와 관계없이 원하는 열에 배치할 때 사용하세요.

## 예제

### 선 번호

여섯 열 그리드의 맨 위 행에 번호가 있습니다. `1` 선이 첫 번째 열의 왼쪽 경계이므로 `col-start-3`를 적용하면 항목이 세 번째 열에 놓입니다.

:::example {id="utilities/grid/grid-column-start" label="col-start-3, col-start-2 col-span-4, col-start-5 col-span-2"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `col-start-1` | `grid-column-start: 1` | — |
| `col-start-2` | `grid-column-start: 2` | — |
| `col-start-3` | `grid-column-start: 3` | — |
| `col-start-4` | `grid-column-start: 4` | — |
| `col-start-5` | `grid-column-start: 5` | — |
| `col-start-6` | `grid-column-start: 6` | — |
| `col-start-7` | `grid-column-start: 7` | — |
| `col-start-8` | `grid-column-start: 8` | — |
| `col-start-9` | `grid-column-start: 9` | — |
| `col-start-10` | `grid-column-start: 10` | — |
| `col-start-11` | `grid-column-start: 11` | — |
| `col-start-12` | `grid-column-start: 12` | — |
| `col-start-13` | `grid-column-start: 13` | — |
| `col-start-auto` | `grid-column-start: auto` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:col-start-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `col-start-1` … `col-start-13`는 항목이 시작되는 선 번호입니다. 열이 열두 개면 선은 열세 개입니다.
- `col-start-auto`는 레이아웃이 위치를 선택하게 합니다. 다른 화면 너비에서 지정한 `col-start-*`를 해제할 때 사용합니다.

`col-span-*`와 함께 쓰면 시작과 너비를, [`col-end-*`](/ko/utilities/grid/grid-column-end/)와 함께 쓰면 시작과 끝을 정합니다.

### 그리드 중앙의 블록

```html
<div class="grid grid-col-12 gap-2">
  <article class="col-span-12 md:col-start-3 md:col-span-8">기사 본문</article>
</div>
```

## 제약 사항

- 템플릿의 선 수보다 큰 번호를 사용하면 오른쪽에 열이 추가됩니다.
- 선 번호는 쓰기 방향을 따릅니다. `dir="rtl"`에서는 `1` 선이 그리드 오른쪽 끝입니다.

## 관련 문서

- [그리드 열 끝선](/ko/utilities/grid/grid-column-end/)
- [그리드 항목 열 범위](/ko/utilities/grid/grid-column/)
- [그리드 행 시작선](/ko/utilities/grid/grid-row-start/)
