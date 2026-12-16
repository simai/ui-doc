---
title: "요소 앞에서 나누기"
description: "요소가 새 단이나 페이지에서 시작할지 정합니다."
---

# 요소 앞에서 나누기

`break-before-*` 클래스는 `break-before` 속성으로 요소 앞에서 단이나 페이지를 나누도록 허용하거나, 피하거나, 강제합니다. 다단 블록([`layout-col-*`](/ko/utilities/layout-break/column/))이나 인쇄물에서 섹션을 새 단이나 페이지로 시작하려면 이 클래스를 사용하세요.

## 예제

### 단 나누기

왼쪽은 단이 자동으로 채워집니다. 오른쪽은 두 번째 요소에 `break-before-column`를 적용해 해당 요소와 그 뒤의 요소가 두 번째 단으로 넘어갑니다.

:::example {id="utilities/layout-break/break-before" label="break-before-column"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `break-before-auto` | `-webkit-column-break-before: auto; -moz-column-break-before: auto; break-before: auto` | — |
| `break-before-avoid` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid` | — |
| `break-before-all` | `-webkit-column-break-before: all; -moz-column-break-before: all; break-before: all` | — |
| `break-before-avoid-page` | `-webkit-column-break-before: avoid; -moz-column-break-before: avoid; break-before: avoid-page` | — |
| `break-before-page` | `-webkit-column-break-before: page; -moz-column-break-before: page; break-before: page` | — |
| `break-before-left` | `-webkit-column-break-before: left; -moz-column-break-before: left; break-before: left` | — |
| `break-before-right` | `-webkit-column-break-before: right; -moz-column-break-before: right; break-before: right` | — |
| `break-before-column` | `-webkit-column-break-before: column; -moz-column-break-before: column; break-before: column` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:break-before-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 단

`break-before-column`는 앞 단에 공간이 남아 있어도 이 요소부터 새 단을 시작합니다.

```html
<div class="layout-col-2">
  <section>첫 번째 부분</section>
  <section class="break-before-column">새 단에서 시작하는 두 번째 부분</section>
</div>
```

### 인쇄

`break-before-page`는 요소를 새 페이지에서 시작합니다. 양면 인쇄 시 `break-before-left`와 `break-before-right`는 한두 페이지를 넘겨 요소가 왼쪽 페이지나 오른쪽 페이지에서 시작하도록 합니다. `break-before-all`는 중첩된 단과 페이지를 한꺼번에 나눕니다. 인쇄 미리보기에서 확인할 수 있습니다.

```html
<section>장 1</section>
<section class="break-before-page">장 2 — 새 페이지에서 시작</section>
```

### 나누지 않도록 요청하기

`break-before-avoid`는 요소 앞에서 단과 페이지를 나누지 않도록 요청합니다. 예를 들어 그림과 그 아래 설명을 함께 표시할 때 사용합니다. `break-before-avoid-page`는 페이지 나누기만 피하고, `break-before-auto`는 브라우저가 판단하도록 되돌립니다.

```html
<figure>
  <img src="chart.png" alt="차트">
  <figcaption class="break-before-avoid">차트 설명</figcaption>
</figure>
```

## 제약 사항

- 다단 블록이나 인쇄할 때만 적용됩니다. 플렉스나 그리드 컨테이너에서는 단이 나뉘지 않습니다.
- 나누지 말라는 설정은 브라우저에 보내는 요청입니다. 공간이 부족하면 나뉠 수 있습니다. 다단 레이아웃에서 `avoid`를 지원하는 정도는 브라우저마다 다릅니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [요소 뒤에서 단 나누기](/ko/utilities/layout-break/break-after/)
- [요소 내부에서 나누기](/ko/utilities/layout-break/break-inside/)
- [단](/ko/utilities/layout-break/column/)
- [인쇄 시 요소 표시 방식](/ko/utilities/print/display-print/)
