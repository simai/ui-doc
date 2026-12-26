---
title: "그리드 행 끝선"
description: "세로 방향에서 항목이 끝나는 그리드 선을 정합니다."
---

# 그리드 행 끝선

`row-end-*` 클래스는 세로 끝선인 `grid-row-end`를 지정합니다. 높이보다 시작선과 끝선을 정하는 편이 간단하면 [`row-start-*`](/ko/utilities/grid/grid-row-start/)와 함께 사용하세요.

## 예제

### 시작과 끝

세 열 그리드에서 `row-start-1 row-end-3`는 첫 번째와 두 번째 행을 차지합니다. `3` 선은 두 번째 행의 아래쪽 경계입니다.

:::example {id="utilities/grid/grid-row-end" label="row-start-1 row-end-3 및 row-start-2 row-end-4"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `row-end-1` | `grid-row-end: 1` | — |
| `grid-row-end-1` | `grid-row-end: 1` | — |
| `row-end-2` | `grid-row-end: 2` | — |
| `grid-row-end-2` | `grid-row-end: 2` | — |
| `row-end-3` | `grid-row-end: 3` | — |
| `grid-row-end-3` | `grid-row-end: 3` | — |
| `row-end-4` | `grid-row-end: 4` | — |
| `grid-row-end-4` | `grid-row-end: 4` | — |
| `row-end-5` | `grid-row-end: 5` | — |
| `grid-row-end-5` | `grid-row-end: 5` | — |
| `row-end-6` | `grid-row-end: 6` | — |
| `grid-row-end-6` | `grid-row-end: 6` | — |
| `row-end-7` | `grid-row-end: 7` | — |
| `grid-row-end-7` | `grid-row-end: 7` | — |
| `row-end-auto` | `grid-row-end: auto` | — |
| `grid-row-end-auto` | `grid-row-end: auto` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:row-end-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `row-end-1` … `row-end-7`는 항목이 끝나는 선 번호입니다. `row-start-*`가 없으면 해당 선 바로 앞의 행 하나를 차지합니다.
- `row-end-auto`는 레이아웃이 끝선을 정하게 합니다. 다른 화면 너비에 적용한 `row-end-*`를 해제할 때 사용하세요.

### 세 행을 차지하는 사이드 블록

```html
<div class="grid grid-col-3 gap-2">
  <aside class="row-start-1 row-end-4">사이드 블록</aside>
  <div>1</div>
  <div>2</div>
  <div>3</div>
  <div>4</div>
  <div>5</div>
  <div>6</div>
</div>
```

### 별칭

각 클래스에는 `grid-` 접두사가 붙은 별칭 `grid-row-end-3`, `grid-row-end-auto`가 있습니다. 값은 같습니다. 마크업에는 열 클래스인 `col-end-*`에 대응하는 짧은 이름을 사용하세요.

## 제약 사항

- 행 수보다 큰 번호를 쓰면 해당 선에 이르기까지 빈 행이 추가됩니다.

## 관련 문서

- [그리드 행 시작선](/ko/utilities/grid/grid-row-start/)
- [그리드 항목 행 범위](/ko/utilities/grid/grid-row/)
- [그리드 열 끝선](/ko/utilities/grid/grid-column-end/)
