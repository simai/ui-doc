---
title: "인쇄 시 요소 가시성"
description: "화면에서는 그대로 두고 인쇄할 때만 요소를 보이거나 숨깁니다."
---

# 인쇄 시 요소 가시성

`print-invisible` 및 `print-visible` 클래스는 인쇄할 때만 `visibility`를 지정합니다. 다른 요소의 배치를 유지하면서 인쇄물에서 메뉴, 버튼, 설명을 숨길 때 사용하세요.

## 예제

### 빈자리를 남기고 숨기기

화면에서는 모든 요소가 보입니다. 인쇄 미리보기(`Ctrl`+`P` 또는 `Cmd`+`P`)를 열면 `print-invisible`를 적용한 두 번째 요소가 사라지고 빈자리만 남습니다. 두 번째 예제에서는 `print-invisible`가 적용된 프레임이 사라지고 `print-visible`를 적용한 자손만 보입니다.

:::example {id="utilities/print/display-visibility" label="print-invisible 및 print-visible"}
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

### 인쇄할 때 숨기기

`print-hidden`는 인쇄물에서 요소와 자손을 숨깁니다. `print-visible-none`는 `print-invisible`의 별칭이며 값도 같습니다.

```html
<header>
  <nav class="print-hidden">사이트 메뉴</nav>
</header>
```

### 숨긴 블록의 자손 표시하기

`print-invisible`로 숨긴 블록의 자손에 `print-visible`를 적용하면 인쇄물에는 해당 자손만 보입니다.

```html
<aside class="print-invisible">
  <p>화면용 안내문</p>
  <p class="print-visible">인쇄용 문서 정보</p>
</aside>
```

## 제약 사항

- 보이지 않는 요소의 자리도 페이지에 남습니다. `display`를 바꾸는 같은 그룹의 클래스(`print-block` 등)는 화면에서 요소를 숨깁니다. [인쇄 시 요소 표시 방식](/ko/utilities/print/display-print/)를 참고하세요.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [인쇄 시 요소 표시 방식](/ko/utilities/print/display-print/)
- [요소 가시성](/ko/utilities/layout/visibility/)
