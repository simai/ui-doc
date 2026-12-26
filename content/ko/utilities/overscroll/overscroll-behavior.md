---
title: "스크롤 동작"
description: "안쪽 스크롤 영역이 끝에 도달했을 때 페이지나 부모 영역으로 스크롤이 이어지지 않게 합니다."
---

# 스크롤 동작

`scroll-over-*` 클래스는 `overscroll-behavior`를 설정해 스크롤 영역의 끝에서 계속 스크롤하면 어떻게 동작할지 결정합니다. 모달, 사이드 패널, 채팅, 드롭다운에서 내부를 스크롤할 때 뒤의 페이지까지 움직이지 않도록 할 수 있습니다.

## 예제

마우스 휠이나 손가락으로 안쪽 블록을 끝까지 스크롤한 뒤 계속 스크롤해 보세요. `scroll-over-auto`는 부모 영역으로 이어지고 `contain`와 `none`는 안에서 멈춥니다. 버튼은 안쪽 블록을 맨 끝으로 이동시키며 카운터는 두 영역의 위치를 표시합니다.

:::example {id="utilities/overscroll/overscroll-behavior" label="스크롤 체인"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `scroll-over-auto` | `-ms-scroll-chaining: chained; overscroll-behavior: auto` | — |
| `scroll-over-x-auto` | `overscroll-behavior-x: auto` | — |
| `scroll-over-y-auto` | `overscroll-behavior-y: auto` | — |
| `scroll-over-contain` | `-ms-scroll-chaining: none; overscroll-behavior: contain` | — |
| `scroll-over-x-contain` | `overscroll-behavior-x: contain` | — |
| `scroll-over-y-contain` | `overscroll-behavior-y: contain` | — |
| `scroll-over-none` | `-ms-scroll-chaining: none; overscroll-behavior: none` | — |
| `scroll-over-x-none` | `overscroll-behavior-x: none` | — |
| `scroll-over-y-none` | `overscroll-behavior-y: none` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 값 선택하기

| 클래스 | 가장자리에서의 동작 |
| :--- | :--- |
| `scroll-over-auto` | 부모 영역으로 이어짐(브라우저 기본 동작) |
| `scroll-over-contain` | 영역 안에서 멈추며 튕김이나 빛 번짐 같은 가장자리 효과는 유지됨 |
| `scroll-over-none` | 영역 안에서 멈추며 가장자리 효과도 제거됨 |

대개 `scroll-over-contain`면 충분합니다. 창 뒤의 페이지는 움직이지 않고 가장자리에서 익숙한 피드백이 유지됩니다.

```html
<div class="max-h-f4 overflow-auto scroll-over-contain">
  <!-- 패널 내용 -->
</div>
```

### 한 축에만 적용하기

`scroll-over-x-*`와 `scroll-over-y-*` 클래스는 각각 가로축과 세로축에만 적용됩니다. 예를 들어 가로 피드를 스크롤할 때 페이지가 옆으로 움직이지 않게 하면서 세로 스크롤은 통과시킬 수 있습니다.

```html
<div class="flex overflow-auto scroll-over-x-contain">
  <!-- 피드 카드 -->
</div>
```

루트 요소에 `scroll-over-none`를 적용하면 모바일 브라우저의 당겨서 새로고침 제스처를 끕니다.

## 제약 사항

- 실제로 스크롤되는 요소에만 적용됩니다. `overflow-auto`나 `overflow-scroll`가 없으면 제한할 스크롤이 없습니다.
- 스크립트나 앵커 링크를 통한 스크롤에는 영향을 주지 않습니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [부드러운 스크롤](/ko/utilities/overscroll/overscroll-behavior-smooth/)
- [넘치는 콘텐츠](/ko/utilities/layout/overflow/)
