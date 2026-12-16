---
title: "콘텐츠 위치"
description: "이미지나 동영상이 요소 영역과 정확히 맞지 않을 때 어느 부분을 표시할지 선택합니다."
---

# 콘텐츠 위치

`object-*` 클래스는 영역 안에서 이미지나 동영상의 기준점을 정하는 `object-position` 속성을 설정합니다. 자를 때 원하는 부분을 남기려면 `object-cover` 또는 `object-none`와 함께 사용하세요.

## 예제

### 기준점

크기가 같은 각 영역에 동일한 이미지를 원래 크기(`object-none`)로 배치했습니다. 위치 클래스에 따라 보이는 부분이 달라집니다. 예제 위 레이블은 적용한 위치 클래스입니다.

:::example {id="utilities/objects/object-position" label="아홉 가지 기준점"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `object-bottom` | `object-position: bottom` | — |
| `object-center` | `object-position: center` | — |
| `object-inline-start` | `object-position: left` | — |
| `object-inline-start-bottom` | `object-position: left bottom` | — |
| `object-inline-start-top` | `object-position: left top` | — |
| `object-inline-end` | `object-position: right` | — |
| `object-inline-end-bottom` | `object-position: right bottom` | — |
| `object-inline-end-top` | `object-position: right top` | — |
| `object-top` | `object-position: top` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:object-bottom`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

기본값 `object-center`는 이미지를 영역 중앙에 놓습니다. 하나 이상의 축에서 이미지가 영역보다 클 때 위치 차이가 드러납니다. `object-cover`와 함께 사용하면 잘리는 가장자리를 정하고, `object-none`와 함께 사용하면 표시할 부분을 선택합니다.

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="인물 사진">
<img class="w-e6 h-e6 object-none object-inline-start-bottom" src="map.png" alt="지도">
```

화면 너비 접두사를 붙이면 지정한 너비부터 위치가 바뀝니다. 예: `object-center md:object-top`.

## 제약 사항

- `inline-start`와 `inline-end`는 논리 방향입니다. 왼쪽에서 오른쪽으로 쓰면 각각 왼쪽, 오른쪽이며 `dir="rtl"`에서는 반대입니다. `object-inline-start`는 이미지를 줄의 시작에 붙입니다.
- 이 클래스는 `<img>`, `<video>` 같은 대체 요소에 적용됩니다. `object-fill`를 쓰면 이미지가 영역 전체를 채우므로 위치를 바꿔도 차이가 없습니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [콘텐츠 맞춤](/ko/utilities/objects/object-fit/)
