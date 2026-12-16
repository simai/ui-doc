---
title: "그리드 행 템플릿"
description: "그리드 컨테이너에 높이가 같은 행의 수를 지정합니다."
---

# 그리드 행 템플릿

`grid-row-*` 클래스는 행 수인 `grid-template-rows`를 지정하며 각 행 높이를 같게 합니다. 항목을 열 방향으로 배치하거나(`grid-flow-col`), 높이가 고정된 블록을 같은 높이의 행으로 나눌 때 사용하세요.

## 예제

### 행 수

`grid-flow-col`에서는 위에서 아래로 한 열을 채운 뒤 행 템플릿에 따라 다음 열로 넘어갑니다. 컨테이너 높이가 고정되어 있으면 어느 한 행의 텍스트가 더 길어도 행마다 높이를 똑같이 나눕니다.

:::example {id="utilities/grid/grid-template-rows" label="grid-row-2, grid-row-3"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `grid-row-1` | `grid-template-rows: repeat(1, minmax(0, 1fr))` | — |
| `grid-row-2` | `grid-template-rows: repeat(2, minmax(0, 1fr))` | — |
| `grid-row-3` | `grid-template-rows: repeat(3, minmax(0, 1fr))` | — |
| `grid-row-4` | `grid-template-rows: repeat(4, minmax(0, 1fr))` | — |
| `grid-row-5` | `grid-template-rows: repeat(5, minmax(0, 1fr))` | — |
| `grid-row-6` | `grid-template-rows: repeat(6, minmax(0, 1fr))` | — |
| `grid-row-none` | `grid-template-rows: none` | — |
| `grid-row-subgrid` | `grid-template-rows: subgrid` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:grid-row-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `grid-row-1` … `grid-row-6`는 높이가 같은 행을 만듭니다.
- `grid-row-none`는 템플릿을 해제합니다. 콘텐츠에 따라 자동으로 생기는 행의 높이는 [`auto-rows-*`](/ko/utilities/grid/grid-auto-rows/)로 지정합니다.
- `grid-row-subgrid`는 중첩 블록이 부모의 행을 이어받게 합니다. 이 블록은 부모 그리드에서 여러 행을 차지해야 합니다.

### 열 방향 목록

```html
<ul class="grid grid-row-4 grid-flow-col gap-1">
  <li>항목 1</li>
  <li>항목 2</li>
  <li>항목 3</li>
  <li>항목 4</li>
  <li>항목 5</li>
</ul>
```

## 제약 사항

- `grid-row-2`와 `row-span-2`는 이름이 비슷하지만 첫 번째는 컨테이너의 행 템플릿을, 두 번째는 항목이 차지할 행 수를 정합니다. [그리드 항목 행 범위](/ko/utilities/grid/grid-row/)를 참고하세요.
- 행은 `minmax(0, 1fr)`로 정의됩니다. 블록 높이가 고정되어 있으면 행에 맞지 않는 콘텐츠가 밖으로 넘칩니다.

## 관련 문서

- [그리드 열 템플릿](/ko/utilities/grid/grid-template-columns/)
- [그리드 항목 행 범위](/ko/utilities/grid/grid-row/)
- [그리드 자동 배치](/ko/utilities/grid/grid-auto-flow/)
