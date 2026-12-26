---
title: "그리드 자동 배치"
description: "위치를 지정하지 않은 항목을 행 또는 열 방향으로 배치하며 빈칸을 채울지 정합니다."
---

# 그리드 자동 배치

`grid-flow-*` 클래스는 `grid-auto-flow`를 지정해 명시적 위치가 없는 항목을 어느 방향으로 배치하고 빈칸을 채울지 결정합니다. 열 단위 배치나 너비가 다른 카드를 촘촘하게 배치할 때 사용하세요.

## 예제

### 행과 열

`grid-flow-row`에서는 한 행을 채운 뒤 다음 행으로 이동합니다. `grid-flow-col`에서는 열을 위에서 아래로 채웁니다. 예제는 두 행으로 구성된 그리드입니다.

:::example {id="utilities/grid/grid-auto-flow" label="grid-flow-row 및 grid-flow-col"}
:::

### 빈칸 채우기

두 번째와 세 번째 항목은 넓습니다. 촘촘하게 배치하지 않으면 행에 빈 셀이 남습니다. `grid-flow-row-dense`를 적용하면 뒤의 항목이 빈칸을 채워 화면에 보이는 순서가 달라집니다.

:::example {id="utilities/grid/grid-auto-flow-dense" label="grid-flow-row 및 grid-flow-row-dense"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `grid-flow-row` | `grid-auto-flow: row` | — |
| `grid-flow-col` | `grid-auto-flow: column` | — |
| `grid-flow-row-dense` | `grid-auto-flow: row dense` | — |
| `grid-flow-col-dense` | `grid-auto-flow: column dense` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:grid-flow-row`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `grid-flow-row`는 그리드 컨테이너의 기본 행 방향 배치입니다. 다른 화면 너비에서 기본값을 복원할 때 사용합니다.
- `grid-flow-col`는 열 방향 배치입니다. [`grid-row-*`](/ko/utilities/grid/grid-template-rows/) 템플릿으로 행 수를 지정하지 않으면 모든 항목이 한 행에 놓입니다.
- `grid-flow-row-dense`와 `grid-flow-col-dense`는 같은 방향으로 배치하되 넓은 항목이 남긴 빈칸을 채웁니다.

### 촘촘한 갤러리

```html
<div class="grid grid-col-4 grid-flow-row-dense gap-2">
  <figure class="col-span-2">가로로 넓은 사진</figure>
  <figure class="col-span-3">파노라마</figure>
  <figure>사진</figure>
  <figure>사진</figure>
</div>
```

## 제약 사항

- 빈칸을 채우면 화면 순서가 키보드 포커스와 스크린 리더가 따르는 마크업 순서와 달라집니다. 링크 목록, 폼, 단계처럼 순서가 중요한 경우에는 사용하지 마세요.

## 관련 문서

- [그리드 열 템플릿](/ko/utilities/grid/grid-template-columns/)
- [그리드 행 템플릿](/ko/utilities/grid/grid-template-rows/)
- [암시적 그리드 열 너비](/ko/utilities/grid/grid-auto-columns/)
