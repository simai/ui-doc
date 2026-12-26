---
title: "단"
description: "신문처럼 블록의 콘텐츠를 지정한 수의 단으로 나눕니다."
---

# 단

`layout-col-*` 클래스는 `column-count` 속성을 지정합니다. 신문 지면처럼 콘텐츠가 한 단에서 다음 단으로 이어집니다. 긴 텍스트, 목록, 높이가 다른 카드에 사용하세요. 행 단위로 셀을 배치하려면 [그리드](/ko/utilities/grid/grid-template-columns/)를 사용하세요.

## 예제

### 열 수

같은 항목 여섯 개를 두 단, 세 단, 네 단으로 배치한 예제입니다. 브라우저가 단 높이를 균등하게 맞춥니다.

:::example {id="utilities/layout-break/column" label="layout-col-2, layout-col-3, layout-col-4"}
:::

### 화면 너비

너비 접두사가 붙은 클래스는 지정한 너비부터 적용됩니다. 뷰포트 너비를 조절해 보세요. 좁은 화면에서는 한 단으로, `md`부터 두 단으로, `xl`부터 세 단으로 표시됩니다.

:::example {id="utilities/layout-break/column-responsive" label="화면 너비에 따른 단 수"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `layout-col-1` | `column-count: 1` | — |
| `layout-col-2` | `column-count: 2` | — |
| `layout-col-3` | `column-count: 3` | — |
| `layout-col-4` | `column-count: 4` | — |
| `layout-col-5` | `column-count: 5` | — |
| `layout-col-6` | `column-count: 6` | — |
| `layout-col-7` | `column-count: 7` | — |
| `layout-col-8` | `column-count: 8` | — |
| `layout-col-9` | `column-count: 9` | — |
| `layout-col-10` | `column-count: 10` | — |
| `layout-col-11` | `column-count: 11` | — |
| `layout-col-12` | `column-count: 12` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:layout-col-1`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 단 수와 간격

단 사이 간격은 [`col-gap-*`](/ko/utilities/layout-break/column-gap/)로, 나누는 위치는 [`break-before-*`](/ko/utilities/layout-break/break-before/), [`break-after-*`](/ko/utilities/layout-break/break-after/), [`break-inside-*`](/ko/utilities/layout-break/break-inside/)로 지정합니다.

```html
<div class="layout-col-1 md:layout-col-2 col-gap-4">
  <article class="break-inside-avoid">카드 1</article>
  <article class="break-inside-avoid">카드 2</article>
</div>
```

### 다단 해제

`layout-col-1`는 다시 한 단으로 표시합니다. 예를 들어 좁은 화면에 적용한 클래스 위에 화면 너비 접두사를 붙여 재정의할 수 있습니다.

```html
<div class="layout-col-2 lg:layout-col-1">
  <!-- 문단 -->
</div>
```

## 제약 사항

- `layout-col-auto`는 `column-count: auto`를 지정합니다. 단 너비(`column-width`)를 지정하지 않으면 브라우저가 단을 나누지 않아 콘텐츠가 한 단에 남습니다. 단 너비에는 별도 유틸리티가 없습니다.
- 콘텐츠는 첫 번째 단 위에서 아래로, 그다음에는 다음 단 위에서 아래로 읽힙니다. 행을 따라 읽는 카드라면 그리드를 사용하세요.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [열 간격](/ko/utilities/layout-break/column-gap/)
- [요소 내부에서 나누기](/ko/utilities/layout-break/break-inside/)
- [그리드 열 템플릿](/ko/utilities/grid/grid-template-columns/)
