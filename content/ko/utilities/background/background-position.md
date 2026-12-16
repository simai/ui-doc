---
title: "배경 위치"
description: "배경 이미지를 요소의 모서리, 가장자리 또는 중앙에 배치합니다."
---

# 배경 위치

위치 클래스는 `background-position`를 지정해 배경 이미지를 어느 모서리, 가장자리 또는 중앙에 놓을지 정합니다. 반복하지 않는 이미지, 요소보다 작은 이미지 또는 `bg-cover` 사용 시 남겨 둘 부분을 선택할 때 사용하세요.

## 예제

### 모서리, 가장자리, 중앙

반복하지 않은 이미지의 아홉 가지 위치입니다. 각 예제 아래에는 위치 클래스가 표시됩니다.

:::example {id="utilities/background/background-position" label="아홉 가지 위치"}
:::

### 별칭

`bg-top`와 `bg-bottom`는 이미지를 위쪽 또는 아래쪽 가장자리의 중앙에 놓습니다. `inline-start`와 `inline-end`가 붙은 클래스는 `left`와 `right`와 같은 위치를 지정합니다.

:::example {id="utilities/background/background-position-names" label="bg-top, bg-bottom 및 클래스 inline-start, inline-end"}
:::

### 화면 너비

너비 접두사는 지정한 너비부터 적용됩니다. 뷰포트를 넓히면 왼쪽 위의 이미지가 `md`부터 중앙으로, `xl`부터 오른쪽 아래로 이동합니다.

:::example {id="utilities/background/background-position-responsive" label="화면 너비별 배경 위치"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `bg-bottom` | `background-position: bottom` | — |
| `bg-center` | `background-position: center` | — |
| `bg-center-top` | `background-position: center top` | — |
| `bg-center-bottom` | `background-position: center bottom` | — |
| `bg-inline-start` | `background-position: left` | — |
| `bg-inline-start-bottom` | `background-position: left bottom` | — |
| `bg-inline-start-top` | `background-position: left top` | — |
| `bg-inline-start-center` | `background-position: left center` | — |
| `bg-inline-end` | `background-position: right` | — |
| `bg-inline-end-bottom` | `background-position: right bottom` | — |
| `bg-inline-end-top` | `background-position: right top` | — |
| `bg-inline-end-center` | `background-position: right center` | — |
| `bg-top` | `background-position: top` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:bg-bottom`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

| 클래스 | 이미지 위치 |
| :--- | :--- |
| `bg-left-top`, `bg-center-top`, `bg-right-top` | 위쪽 가장자리의 왼쪽, 중앙, 오른쪽 |
| `bg-left`, `bg-center`, `bg-right` | 세로 중앙의 왼쪽, 중앙, 오른쪽 |
| `bg-left-bottom`, `bg-center-bottom`, `bg-right-bottom` | 아래쪽 가장자리의 왼쪽, 중앙, 오른쪽 |
| `bg-top`, `bg-bottom` | 위쪽 또는 아래쪽 가장자리의 중앙 |
| `bg-inline-start…`, `bg-inline-end…` | `bg-left…` 및 `bg-right…`와 동일 |

### 표지의 중요한 부분 남기기

`bg-cover`에서는 이미지 가장자리가 잘립니다. 남길 부분에 맞춰 위치를 지정하세요. 인물 사진은 위쪽, 지평선은 아래쪽이 적합할 수 있습니다.

```html
<div class="bg-cover bg-center-top h-f0"
     style="background-image: url(/images/portrait.jpg)"></div>
```

### 입력 필드의 아이콘

입력 필드 가장자리에 반복하지 않는 작은 이미지를 놓은 예입니다.

```html
<input class="bg-repeat-none bg-right bg-size-b6 p-x-2"
       style="background-image: url(/icons/search.svg)">
```

## 제약 사항

- `bg-inline-start…`와 `bg-inline-end…`는 물리 방향 `left`와 `right`를 지정하므로 오른쪽에서 왼쪽으로 써도 위치가 바뀌지 않습니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [배경 크기](/ko/utilities/background/background-size/)
- [배경 반복](/ko/utilities/background/background-repeat/)
- [배경 기준 영역](/ko/utilities/background/background-origin/)
