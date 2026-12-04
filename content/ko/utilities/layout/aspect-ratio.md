---
title: "가로세로 비율"
description: "요소의 너비와 높이 사이의 비율을 정사각형이나 16:9 등으로 고정합니다."
---

# 가로세로 비율

`aspect-{너비}x{높이}` 클래스는 CSS 속성 `aspect-ratio`를 설정합니다. 한쪽 치수를 지정하면 브라우저가 다른 쪽 치수를 계산합니다. 화면 너비가 달라져도 모양을 유지해야 하는 이미지, 동영상, 카드, 자리표시자에 사용합니다.

## 예제

### 정사각형과 직사각형

모든 예제의 너비는 같습니다. 각 도형의 높이는 위에 표시된 클래스에 따라 달라집니다.

:::example {id="utilities/layout/aspect-ratio" label="가로세로 비율 비교"}
:::

### 화면 너비에 따른 비율

화면 너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다. 미리보기의 너비를 바꿔 보세요. 영역은 `sm` 미만에서 정사각형이고 `sm`부터 16:9가 됩니다.

:::example {id="utilities/layout/aspect-ratio-responsive" label="aspect-1x1과 sm:aspect-16x9"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `aspect-1x1` | `aspect-ratio: 1 / 1` | — |
| `aspect-4x3` | `aspect-ratio: 4 / 3` | — |
| `aspect-3x2` | `aspect-ratio: 3 / 2` | — |
| `aspect-16x9` | `aspect-ratio: 16 / 9` | — |
| `aspect-21x9` | `aspect-ratio: 21 / 9` | — |
| `aspect-3x4` | `aspect-ratio: 3 / 4` | — |
| `aspect-auto` | `aspect-ratio: auto` | — |

이전 클래스 이름과 대체 이름은 [프로젝트 업데이트 가이드](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인할 수 있습니다.

[적용 조건](/ko/guide/utilities/conditions/)으로 화면 너비 접두사 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`를 사용할 수 있습니다. 예를 들어 `sm:aspect-1x1`은 `sm`부터 적용됩니다. 상태 접두사는 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 한쪽 치수만 지정하기

예를 들어 `w-full`로 너비를 지정하고 높이는 자동으로 두면 브라우저가 높이를 계산합니다. 이미지나 동영상이 지정한 영역을 왜곡 없이 채우도록 하려면 [`object-cover`](/ko/utilities/objects/object-fit/)를 추가합니다.

```html
<img class="w-full aspect-1x1 object-cover" src="avatar.jpg" alt="프로필 사진">
<video class="w-full aspect-16x9" controls></video>
```

### 비율 선택하기

- `aspect-1x1`은 프로필 사진, 아이콘, 카탈로그 타일에 적합합니다.
- `aspect-4x3`과 `aspect-3x2`는 가로 사진에 사용합니다.
- `aspect-16x9`는 동영상과 표지 이미지에 적합합니다.
- `aspect-21x9`는 가로로 긴 배너나 띠 모양 영역에 사용합니다.
- `aspect-3x4`는 인물 사진이나 책 표지에 적합합니다.
- `aspect-auto`는 고정 비율을 해제합니다. 예를 들어 좁은 화면에서 사용할 수 있습니다.

이미지에도 같은 비율을 사용할 수 있습니다. 이전 클래스인 `aspect-1x2`, `aspect-2x1`, `aspect-2x3`, `aspect-3x1`, `aspect-4x1`, `aspect-9x16`은 2027-01-01까지 사용할 수 있습니다.

### 화면 너비에 따라 비율 바꾸기

```html
<div class="w-full aspect-1x1 sm:aspect-16x9"></div>
```

## 제약 사항

- 너비와 높이를 모두 지정하면 비율이 적용되지 않습니다. `aspect-ratio`는 자동으로 설정된 치수만 계산합니다.
- 콘텐츠가 계산된 높이보다 크면 요소가 늘어날 수 있습니다. 비율을 유지하려면 [`overflow-hidden`](/ko/utilities/layout/overflow/) 또는 [`min-h-0`](/ko/utilities/sizes/min-height/)을 추가합니다.
- 지원하는 비율은 정해져 있습니다. 다른 비율이 필요하면 프로젝트의 CSS에서 `aspect-ratio`를 지정합니다.

## 관련 문서

- [이미지와 동영상 채우기](/ko/utilities/objects/object-fit/)
- [너비](/ko/utilities/sizes/width/)
- [높이](/ko/utilities/sizes/height/)
