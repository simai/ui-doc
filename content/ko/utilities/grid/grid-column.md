---
title: "그리드 항목 열 범위"
description: "그리드 항목이 차지할 열 수를 정합니다."
---

# 그리드 항목 열 범위

`col-span-*` 클래스는 항목이 차지할 열 수인 `grid-column`를 지정합니다. 카드, 폼 필드, 페이지 영역을 여러 열에 걸쳐 배치할 때 사용하세요.

## 예제

### 열 수

여섯 열 그리드입니다. 각 항목에 적용한 클래스를 표시했습니다.

:::example {id="utilities/grid/grid-column" label="col-span-2 … col-span-full 및 col-auto"}
:::

### 화면 너비

화면 너비 접두사가 붙으면 지정한 너비부터 적용됩니다. 뷰포트 너비를 변경하면 좁은 화면에서는 항목 하나가 행 전체를, `md`부터는 여섯 열 중 두 열을 차지합니다.

:::example {id="utilities/grid/grid-column-responsive" label="col-span-full md:col-span-2"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `col-auto` | `grid-column: auto` | — |
| `col-span-1` | `grid-column: span 1 / span 1` | — |
| `col-span-2` | `grid-column: span 2 / span 2` | — |
| `col-span-3` | `grid-column: span 3 / span 3` | — |
| `col-span-4` | `grid-column: span 4 / span 4` | — |
| `col-span-5` | `grid-column: span 5 / span 5` | — |
| `col-span-6` | `grid-column: span 6 / span 6` | — |
| `col-span-7` | `grid-column: span 7 / span 7` | — |
| `col-span-8` | `grid-column: span 8 / span 8` | — |
| `col-span-9` | `grid-column: span 9 / span 9` | — |
| `col-span-10` | `grid-column: span 10 / span 10` | — |
| `col-span-11` | `grid-column: span 11 / span 11` | — |
| `col-span-12` | `grid-column: span 12 / span 12` | — |
| `col-span-full` | `grid-column: 1 / -1` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:col-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `col-span-1` … `col-span-12`는 그리드가 지정한 시작 위치부터 해당 열 수만큼 차지합니다.
- `col-span-full`는 첫 열부터 마지막 열까지 차지합니다.
- `col-auto`는 지정한 범위를 해제해 항목이 한 열을 차지하게 합니다.

항목의 시작과 끝은 [`col-start-*`](/ko/utilities/grid/grid-column-start/)와 [`col-end-*`](/ko/utilities/grid/grid-column-end/) 클래스로 지정합니다.

### 전체 너비의 폼 필드

```html
<form class="grid grid-col-1 md:grid-col-2 gap-2">
  <label>이름 <input type="text"></label>
  <label>성 <input type="text"></label>
  <label class="md:col-span-full">의견 <textarea></textarea></label>
</form>
```

## 제약 사항

- `col-span-*`이 템플릿의 열 수보다 크면 오른쪽에 열이 추가되어 그리드가 예상보다 넓어집니다.
- `col-span-full`는 [`grid-col-*`](/ko/utilities/grid/grid-template-columns/) 템플릿에 지정된 열만 포함합니다. 템플릿이 없으면 한 열만 차지합니다.

## 관련 문서

- [그리드 열 템플릿](/ko/utilities/grid/grid-template-columns/)
- [그리드 열 시작선](/ko/utilities/grid/grid-column-start/)
- [그리드 열 끝선](/ko/utilities/grid/grid-column-end/)
- [그리드 항목 행 범위](/ko/utilities/grid/grid-row/)
