---
title: "요소 내부에서 나누기"
description: "단이나 페이지 사이에서 요소를 나눌 수 있는지 지정합니다."
---

# 요소 내부에서 나누기

`break-inside-*` 클래스는 `break-inside` 속성으로 요소가 단이나 페이지 사이에서 나뉘도록 허용하거나 나뉘는 것을 피합니다. 다단 블록([`layout-col-*`](/ko/utilities/layout-break/column/))이나 인쇄물에서 카드, 표, 그림을 한 덩어리로 유지할 때 사용하세요.

## 예제

### 나뉘지 않는 카드

클래스가 없으면 높이가 큰 두 번째 카드가 두 단에 걸쳐 나뉩니다. `break-inside-avoid` 또는 `break-inside-avoid-column`를 적용하면 카드 전체가 다음 단으로 넘어갑니다.

:::example {id="utilities/layout-break/break-inside" label="break-inside-avoid 및 break-inside-avoid-column"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `break-inside-auto` | `-webkit-column-break-inside: auto; -moz-column-break-inside: auto; break-inside: auto` | — |
| `break-inside-avoid` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid` | — |
| `break-inside-avoid-page` | `break-inside: avoid-page` | — |
| `break-inside-avoid-column` | `-webkit-column-break-inside: avoid; -moz-column-break-inside: avoid; break-inside: avoid-column` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:break-inside-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 값 선택하기

- `break-inside-avoid`: 단과 페이지 사이에서 모두 나누지 않도록 합니다.
- `break-inside-avoid-column`: 단 사이에서 나누지 않도록 합니다. 인쇄할 때는 페이지가 바뀌며 요소가 나뉠 수 있습니다.
- `break-inside-avoid-page`: 인쇄 시 페이지 사이에서 나누지 않도록 합니다. 단 사이에서는 나뉠 수 있습니다.
- `break-inside-auto`: 브라우저가 결정합니다. 클래스를 지정하지 않았을 때의 동작입니다.

### 다단 레이아웃의 카드

```html
<div class="layout-col-3">
  <article class="break-inside-avoid">카드 1</article>
  <article class="break-inside-avoid">카드 2</article>
  <article class="break-inside-avoid">카드 3</article>
</div>
```

### 인쇄 시 표

```html
<table class="break-inside-avoid-page">
  <!-- 표의 행 -->
</table>
```

## 제약 사항

- 다단 레이아웃이나 인쇄 시에만 적용됩니다.
- 나누지 말라는 설정은 브라우저에 보내는 요청입니다. 단이나 페이지보다 높은 요소는 여전히 나뉩니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [요소 앞에서 나누기](/ko/utilities/layout-break/break-before/)
- [요소 뒤에서 단 나누기](/ko/utilities/layout-break/break-after/)
- [단](/ko/utilities/layout-break/column/)
