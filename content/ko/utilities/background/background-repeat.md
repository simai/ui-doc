---
title: "배경 반복"
description: "배경 이미지의 반복 여부와 반복할 축을 정합니다."
---

# 배경 반복

`bg-repeat*` 클래스는 `background-repeat`를 지정해 배경 이미지를 가로, 세로, 양쪽 축으로 반복하거나 한 번만 표시합니다. 타일 패턴이나 반복하지 않을 단일 이미지에 사용하세요.

## 예제

같은 타일에 서로 다른 반복 클래스를 적용했습니다. 예제 너비는 타일 너비의 배수가 아닙니다. `bg-repeat`는 가장자리 타일을 자르고 `bg-repeat-space`는 완전한 타일 사이 간격을 벌리며 `bg-repeat-round`는 크기를 조절합니다.

:::example {id="utilities/background/background-repeat" label="반복 클래스"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `bg-repeat` | `background-repeat: repeat` | — |
| `bg-repeat-none` | `background-repeat: no-repeat` | — |
| `bg-repeat-x` | `background-repeat: repeat-x` | — |
| `bg-repeat-y` | `background-repeat: repeat-y` | — |
| `bg-repeat-round` | `background-repeat: round` | — |
| `bg-repeat-space` | `background-repeat: space` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:bg-repeat`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

| 클래스 | 이미지 배치 방식 |
| :--- | :--- |
| `bg-repeat` | 양쪽 축으로 반복하며 가장자리 타일은 자름(브라우저 기본값) |
| `bg-repeat-x` | 가로 한 줄 |
| `bg-repeat-y` | 세로 한 열 |
| `bg-repeat-none` | 반복하지 않는 단일 이미지 |
| `bg-repeat-space` | 전체 타일 사이에 동일한 간격 |
| `bg-repeat-round` | 타일을 자르지 않고 늘리거나 줄여 영역을 채움 |

### 단일 이미지

일러스트나 아이콘에는 `bg-repeat-none`와 위치, 크기 클래스를 함께 사용하세요.

```html
<div class="bg-repeat-none bg-center bg-contain h-f0"
     style="background-image: url(/images/empty-state.svg)"></div>
```

너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다. 예: `md:bg-repeat-none`.

## 제약 사항

- 이미지가 요소보다 크면 `bg-repeat`와 `bg-repeat-space` 모두 하나의 타일이 잘려서 보입니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [배경 크기](/ko/utilities/background/background-size/)
- [배경 위치](/ko/utilities/background/background-position/)
- [배경 패턴](/ko/utilities/background/background-pattern/)
