---
title: "인쇄 시 요소 표시 방식"
description: "화면에서는 요소를 숨기고 인쇄할 때만 표시합니다."
---

# 인쇄 시 요소 표시 방식

`print-{값}` 클래스는 화면에서 요소를 숨기고(`display: none`), 인쇄할 때 `display`에 지정한 값을 적용합니다. 페이지 주소, 기관 정보, 서명란처럼 종이에서만 필요한 내용에 사용하세요.

## 예제

### 인쇄물에만 표시하기

화면에서는 프레임 안에 안내문만 보입니다. 인쇄 미리보기(`Ctrl`+`P` 또는 `Cmd`+`P`)를 열면 `print-hidden`가 적용된 안내문이 사라지고 `print-block`, `print-inline`, `print-flex`, `print-table`가 적용된 요소가 나타납니다.

:::example {id="utilities/print/display-print" label="print-block, print-inline, print-flex, print-table"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `print-visible` | `인쇄 시: visibility: visible` | — |
| `print-hidden` | `인쇄 시: display: none` | — |
| `print-invisible` | `인쇄 시: visibility: hidden` | — |
| `print-only` | `화면에서: display: none` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 값 선택하기

`print-` 뒤에 붙이는 값은 인쇄할 때 적용할 `display`입니다. 블록에는 `print-block`, 줄 안의 일부에는 `print-inline`나 `print-inline-block`, 여러 요소를 한 줄로 배치할 때는 `print-flex`나 `print-inline-flex`, 표 배치에는 `print-table`를 사용하세요.

```html
<footer class="print-block">사이트에서 인쇄한 문서 example.com</footer>

<p>페이지 주소<span class="print-inline">: https://example.com/order/42</span></p>
```

### 인쇄 시 숨기기

같은 그룹의 `print-visible`, `print-invisible`, `print-visible-none` 클래스는 인쇄할 때만 `visibility`를 바꾸며 화면에는 영향을 주지 않습니다. 자세한 내용은 [인쇄 시 요소 가시성](/ko/utilities/print/display-visibility/)를 참고하세요.

```html
<nav class="print-hidden">사이트 메뉴</nav>
```

## 제약 사항

- 이 클래스는 화면에서 요소를 항상 숨깁니다. 요소를 화면과 인쇄물에 모두 표시하면서 서로 다른 `display` 값을 주는 데 사용할 수 없습니다.
- 인쇄할 때 요소의 자리까지 없애려면 `print-hidden`를 사용하세요. 빈자리를 남기려면 `print-invisible`를 사용하세요.
- 화면에서 숨긴 콘텐츠는 스크린 리더로도 읽을 수 없습니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [인쇄 시 요소 가시성](/ko/utilities/print/display-visibility/)
- [요소의 표시 방식](/ko/utilities/layout/display/)
- [요소 앞에서 나누기](/ko/utilities/layout-break/break-before/)
