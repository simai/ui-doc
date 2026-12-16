---
title: "콘텐츠 맞춤"
description: "이미지나 동영상을 지정된 크기의 영역 안에 맞춥니다. 전체 표시, 잘라 채우기, 늘리기 또는 원래 크기 유지를 선택할 수 있습니다."
---

# 콘텐츠 맞춤

`object-*` 클래스는 `<img>`, `<video>` 같은 대체 요소의 `object-fit` 속성을 지정합니다. 이미지 영역의 너비와 높이가 고정되어 있고 원본 파일과 영역의 가로세로 비율이 다를 때 사용하세요.

## 예제

### 콘텐츠를 영역에 맞추는 방법

같은 크기의 가로로 긴 영역에 동일한 4:3 이미지를 넣고 클래스만 바꿨습니다. 점선은 요소의 경계를 표시합니다.

:::example {id="utilities/objects/object-fit" label="contain, cover, fill, none, scale-down"}
:::

### 화면 너비

너비 접두사가 붙은 클래스는 지정한 너비부터 적용됩니다. 뷰포트 너비를 조절해 보세요. `md` 미만에서는 이미지 전체가 보이고, 그 이상에서는 일부를 잘라 영역을 채웁니다.

:::example {id="utilities/objects/object-fit-responsive" label="object-contain md:object-cover"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `object-contain` | `object-fit: contain` | — |
| `object-cover` | `object-fit: cover` | — |
| `object-fill` | `object-fit: fill` | — |
| `object-none` | `object-fit: none` | — |
| `object-scale-down` | `object-fit: scale-down` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:object-contain`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 선택 기준

- `object-cover`는 표지, 미리보기, 아바타에 적합합니다. 비율을 유지하면서 영역을 채우고 넘치는 부분을 자릅니다.
- `object-contain`는 잘리면 안 되는 로고, 도식, 상품 사진에 적합합니다. 전체 이미지를 표시하고 남는 가장자리는 여백으로 둡니다.
- `object-fill`은 영역 크기에 맞춰 이미지를 늘리므로 원래 가로세로 비율이 달라질 수 있습니다.
- `object-none`은 원래 크기로 이미지를 표시합니다. 보이는 부분은 [콘텐츠 위치](/ko/utilities/objects/object-position/) 클래스로 선택합니다.
- `object-scale-down`은 `object-contain`처럼 큰 이미지를 줄이지만 작은 이미지를 원래 크기보다 확대하지 않습니다.

이 클래스의 효과를 보려면 요소의 너비와 높이를 모두 지정하세요.

```html
<img class="w-full h-e6 object-cover" src="cover.jpg" alt="기사 표지">
<img class="w-e6 h-e6 object-contain" src="logo.svg" alt="로고">
```

### 위치와 함께 사용하기

기본적으로 이미지는 영역의 중앙에 놓입니다. 이미지를 자를 때 중요한 부분을 남기려면 위치 클래스를 추가하세요.

```html
<img class="w-full h-e6 object-cover object-top" src="portrait.jpg" alt="인물 사진">
```

## 제약 사항

- 이 클래스는 `<img>`, `<video>`, `<object>` 같은 대체 요소에 적용됩니다. 배경 이미지와 일반 블록에는 적용되지 않습니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [콘텐츠 위치](/ko/utilities/objects/object-position/)
