---
title: "요소 뒤에서 단 나누기"
description: "요소 뒤에서 새 단이나 새 페이지를 시작할지 정합니다."
---

# 요소 뒤에서 단 나누기

`break-after-*` 클래스는 `break-after` 속성으로 요소 바로 뒤에서 단이나 페이지를 나누도록 허용하거나, 피하거나, 강제합니다. 다단 블록([`layout-col-*`](/ko/utilities/layout-break/column/))이나 인쇄물에서 섹션이 끝날 때 단이나 페이지를 바꾸려면 이 클래스를 사용하세요.

## 예제

### 단 나누기

왼쪽은 단이 자동으로 채워집니다. 오른쪽은 두 번째 요소에 `break-after-column`를 적용해 세 번째 요소가 두 번째 단에서 시작합니다.

:::example {id="utilities/layout-break/break-after" label="break-after-column"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `break-after-auto` | `-webkit-column-break-after: auto; -moz-column-break-after: auto; break-after: auto` | — |
| `break-after-avoid` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid` | — |
| `break-after-all` | `-webkit-column-break-after: all; -moz-column-break-after: all; break-after: all` | — |
| `break-after-avoid-page` | `-webkit-column-break-after: avoid; -moz-column-break-after: avoid; break-after: avoid-page` | — |
| `break-after-page` | `-webkit-column-break-after: page; -moz-column-break-after: page; break-after: page` | — |
| `break-after-left` | `-webkit-column-break-after: left; -moz-column-break-after: left; break-after: left` | — |
| `break-after-right` | `-webkit-column-break-after: right; -moz-column-break-after: right; break-after: right` | — |
| `break-after-column` | `-webkit-column-break-after: column; -moz-column-break-after: column; break-after: column` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:break-after-auto`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 단

`break-after-column`는 요소 뒤에서 단을 끝냅니다. 현재 단에 공간이 남아 있어도 다음 요소는 새 단에서 시작합니다.

```html
<div class="layout-col-2">
  <section class="break-after-column">첫 번째 부분</section>
  <section>새 단에서 시작하는 두 번째 부분</section>
</div>
```

### 인쇄

`break-after-page`는 요소 뒤에서 새 페이지를 시작합니다. 양면 인쇄 시 `break-after-left`와 `break-after-right`는 한두 페이지를 넘겨 다음 페이지가 왼쪽이나 오른쪽에 오도록 합니다. `break-after-all`는 중첩된 단과 페이지를 한꺼번에 나눕니다. 인쇄 미리보기에서 확인할 수 있습니다.

```html
<section class="break-after-page">장 1</section>
<section>장 2 — 새 페이지에서 시작</section>
```

### 나누지 않도록 요청하기

`break-after-avoid`는 요소 뒤에서 단과 페이지를 나누지 않도록 요청합니다. 예를 들어 제목 아래에 본문이 오도록 할 때 사용합니다. `break-after-avoid-page`는 페이지 나누기만 피하고, `break-after-auto`는 브라우저가 판단하도록 되돌립니다.

```html
<h2 class="break-after-avoid">섹션 제목</h2>
<p>섹션의 첫 문단</p>
```

## 제약 사항

- 다단 블록이나 인쇄할 때만 적용됩니다. 플렉스나 그리드 컨테이너에서는 단이 나뉘지 않습니다.
- 나누지 말라는 설정은 브라우저에 보내는 요청입니다. 공간이 부족하면 나뉠 수 있습니다. 다단 레이아웃에서 `avoid`를 지원하는 정도는 브라우저마다 다릅니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [요소 앞에서 나누기](/ko/utilities/layout-break/break-before/)
- [요소 내부에서 나누기](/ko/utilities/layout-break/break-inside/)
- [단](/ko/utilities/layout-break/column/)
- [인쇄 시 요소 표시 방식](/ko/utilities/print/display-print/)
