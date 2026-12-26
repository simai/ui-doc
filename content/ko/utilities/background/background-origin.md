---
title: "배경 기준 영역"
description: "배경 이미지 위치를 계산할 기준을 테두리, 안쪽 여백, 콘텐츠 중에서 선택합니다."
---

# 배경 기준 영역

`bg-origin-*` 클래스는 배경 이미지의 크기와 위치를 어느 영역에서 계산할지 정하는 `background-origin`를 지정합니다. 이미지를 테두리 아래부터 표시하거나 콘텐츠처럼 여백 안에서 시작하게 할 때 사용하세요.

## 예제

세 예제 모두 파선 테두리, 안쪽 여백, 왼쪽 위에 반복되지 않는 이미지가 있습니다. 기준점만 다릅니다.

:::example {id="utilities/background/background-origin" label="bg-origin-border, bg-origin-padding 및 bg-origin-content"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `bg-origin-border` | `background-origin: border-box` | — |
| `bg-origin-padding` | `background-origin: padding-box` | — |
| `bg-origin-content` | `background-origin: content-box` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:bg-origin-border`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 배경의 기준점 |
| :--- | :--- |
| `bg-origin-border` | 테두리의 바깥 가장자리 |
| `bg-origin-padding` | 테두리의 안쪽 가장자리(브라우저 기본값) |
| `bg-origin-content` | 콘텐츠의 가장자리 |

배경색이 아닌 배경 이미지에 적용됩니다. 이미지가 반복되지 않거나 백분율 크기를 사용할 때 차이가 보입니다. 예를 들어 `bg-size-100`와 `bg-origin-content`를 함께 쓰면 이미지가 콘텐츠 영역까지 늘어납니다.

```html
<div class="p-4 border-2 bg-origin-content bg-repeat-none bg-size-100"
     style="background-image: url(/images/pattern.svg)">…</div>
```

너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다. 예: `md:bg-origin-border`.

## 제약 사항

- 테두리 아래의 이미지는 배경 클리핑으로 잘리지 않을 때만 보입니다. `bg-clip-padding` 또는 `bg-clip-content`를 적용한 상태에서 `bg-origin-border`는 이미지를 이동시키지만 테두리 아래쪽은 그리지 않습니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [배경 클리핑](/ko/utilities/background/background-clip/)
- [배경 위치](/ko/utilities/background/background-position/)
- [배경 크기](/ko/utilities/background/background-size/)
