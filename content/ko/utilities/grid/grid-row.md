---
title: "그리드 항목 행 범위"
description: "항목이 차지하는 행 수를 지정합니다."
---

# 그리드 항목 행 범위

`row-span-*` 클래스는 항목이 차지하는 행 수인 `grid-row`를 지정합니다. 카드, 이미지, 사이드 블록을 이웃한 여러 항목의 높이에 걸쳐 배치할 때 사용하세요.

## 예제

### 행 수

세 열 그리드입니다. 강조한 항목에 적용한 클래스가 표시됩니다. `row-span-full`는 행 템플릿이 있는 그리드에서 동작하며, 예제의 템플릿은 `grid-row-3`입니다.

:::example {id="utilities/grid/grid-row" label="row-span-2, row-span-3 및 row-span-full"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `row-auto` | `grid-row: auto` | — |
| `row-span-1` | `grid-row: span 1 / span 1` | — |
| `row-span-2` | `grid-row: span 2 / span 2` | — |
| `row-span-3` | `grid-row: span 3 / span 3` | — |
| `row-span-4` | `grid-row: span 4 / span 4` | — |
| `row-span-5` | `grid-row: span 5 / span 5` | — |
| `row-span-6` | `grid-row: span 6 / span 6` | — |
| `row-span-full` | `grid-row: 1 / -1` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:row-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `row-span-1` … `row-span-6`는 레이아웃이 배치한 위치에서 시작해 지정된 수의 행을 차지합니다.
- `row-span-full`는 [`grid-row-*`](/ko/utilities/grid/grid-template-rows/) 템플릿의 첫 행부터 마지막 행까지 차지합니다.
- `row-auto`는 범위를 해제하여 한 행을 차지하게 합니다.

항목의 시작과 끝은 [`row-start-*`](/ko/utilities/grid/grid-row-start/)와 [`row-end-*`](/ko/utilities/grid/grid-row-end/) 클래스로 지정합니다.

### 갤러리의 큰 카드

```html
<div class="grid grid-col-3 gap-2">
  <figure class="row-span-2">대표 사진</figure>
  <figure>사진</figure>
  <figure>사진</figure>
  <figure>사진</figure>
  <figure>사진</figure>
</div>
```

### 별칭

각 클래스에는 `grid-` 접두사를 붙인 별칭 `grid-row-span-2`, `grid-row-span-full`, `grid-row-auto`가 있습니다. 값은 같습니다. 마크업에는 열 클래스인 `col-span-*`에 대응하는 짧은 이름을 사용하세요.

## 제약 사항

- `row-span-full`는 템플릿의 행만 포함합니다. 템플릿이 없는 그리드에서는 한 행만 차지합니다.
- `row-span-2`와 `grid-row-2`를 구분하세요. 두 번째 클래스는 개별 항목의 범위가 아니라 컨테이너의 행 템플릿을 정합니다.

## 관련 문서

- [그리드 행 템플릿](/ko/utilities/grid/grid-template-rows/)
- [그리드 행 시작선](/ko/utilities/grid/grid-row-start/)
- [그리드 행 끝선](/ko/utilities/grid/grid-row-end/)
- [그리드 항목 열 범위](/ko/utilities/grid/grid-column/)
