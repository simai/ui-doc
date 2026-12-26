---
title: "그리드 행 시작선"
description: "항목을 지정된 번호의 행에 배치합니다."
---

# 그리드 행 시작선

`row-start-*` 클래스는 항목이 세로 방향으로 시작하는 선인 `grid-row-start`를 설정합니다. 마크업 순서와 관계없이 원하는 행에 배치할 때 사용하세요.

## 예제

### 선 번호

세 열 그리드입니다. `1`가 첫 번째 행의 위 경계이므로 `row-start-2`는 항목을 두 번째 행에 놓고 나머지 항목은 그 주위를 채웁니다.

:::example {id="utilities/grid/grid-row-start" label="row-start-2 및 row-start-3 col-start-2"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `row-start-1` | `grid-row-start: 1` | — |
| `grid-row-start-1` | `grid-row-start: 1` | — |
| `row-start-2` | `grid-row-start: 2` | — |
| `grid-row-start-2` | `grid-row-start: 2` | — |
| `row-start-3` | `grid-row-start: 3` | — |
| `grid-row-start-3` | `grid-row-start: 3` | — |
| `row-start-4` | `grid-row-start: 4` | — |
| `grid-row-start-4` | `grid-row-start: 4` | — |
| `row-start-5` | `grid-row-start: 5` | — |
| `grid-row-start-5` | `grid-row-start: 5` | — |
| `row-start-6` | `grid-row-start: 6` | — |
| `grid-row-start-6` | `grid-row-start: 6` | — |
| `row-start-7` | `grid-row-start: 7` | — |
| `grid-row-start-7` | `grid-row-start: 7` | — |
| `row-start-auto` | `grid-row-start: auto` | — |
| `grid-row-start-auto` | `grid-row-start: auto` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:row-start-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `row-start-1` … `row-start-7`는 항목이 시작되는 선 번호입니다.
- `row-start-auto`는 레이아웃이 위치를 선택하게 합니다. 다른 화면 너비에서 지정한 `row-start-*`를 해제할 때 사용합니다.

`row-span-*`와 함께 쓰면 시작과 높이를, [`row-end-*`](/ko/utilities/grid/grid-row-end/)와 함께 쓰면 시작과 끝을 지정합니다. [`col-start-*`](/ko/utilities/grid/grid-column-start/)도 적용하면 특정 셀에 놓을 수 있습니다.

### 번호로 셀 지정하기

```html
<div class="grid grid-col-3 gap-2">
  <div class="row-start-2 col-start-3">두 번째 행, 세 번째 열</div>
</div>
```

### 별칭

각 클래스에는 `grid-` 접두사가 붙은 별칭 `grid-row-start-2`, `grid-row-start-auto`가 있습니다. 값은 같습니다. 마크업에는 열 클래스인 `col-start-*`에 대응하는 짧은 이름을 사용하세요.

## 제약 사항

- 행 수보다 큰 번호를 쓰면 해당 선에 이르기까지 빈 행이 추가됩니다.
- 그리드는 행을 명시한 요소를 먼저 배치하므로 시각적 순서가 키보드 포커스와 스크린 리더가 따르는 마크업 순서와 달라질 수 있습니다.

## 관련 문서

- [그리드 행 끝선](/ko/utilities/grid/grid-row-end/)
- [그리드 항목 행 범위](/ko/utilities/grid/grid-row/)
- [그리드 열 시작선](/ko/utilities/grid/grid-column-start/)
