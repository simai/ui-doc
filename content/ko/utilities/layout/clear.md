---
title: "플로팅 요소 아래에서 시작하기"
description: "지정한 쪽에 있는 플로팅 요소 아래에서 블록을 시작해 요소와 나란히 배치되지 않게 합니다."
---

# 플로팅 요소 아래에서 시작하기

`clear-*` 클래스는 `clear` 속성을 설정합니다. 블록은 지정한 쪽에 먼저 배치된 플로팅 요소 아래에서 시작합니다. 그림이나 인용 상자에 [텍스트가 주위를 흐르는 이미지](/ko/utilities/layout/float/)를 적용한 뒤 다음 블록을 새 줄에서 시작할 때 사용하세요.

## 예제

각 예제에는 블록 앞에 플로팅 요소가 두 개 있습니다. 줄 시작 쪽에는 낮은 요소가, 줄 끝 쪽에는 높은 요소가 있습니다. 위쪽 레이블은 블록에 적용한 클래스입니다.

:::example {id="utilities/layout/clear" label="clear-none, clear-inline-start, clear-inline-end 및 clear-both"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `clear-inline-start` | `clear: inline-start` | — |
| `clear-inline-end` | `clear: inline-end` | — |
| `clear-both` | `clear: both` | — |
| `clear-none` | `clear: none` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:clear-inline-start`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 어느 쪽을 비울지 선택하기

- `clear-inline-start`: `float-inline-start`를 적용한 요소 아래에서 블록을 시작합니다.
- `clear-inline-end`: `float-inline-end`를 적용한 요소 아래에서 블록을 시작합니다.
- `clear-both`: 모든 플로팅 요소 아래에서 블록을 시작합니다.
- `clear-none`: 블록이 아래로 이동하지 않습니다. 다른 클래스가 설정한 줄바꿈을 해제하거나 좁은 화면에서 기본 흐름으로 되돌릴 때 사용합니다.

```html
<img class="float-inline-start w-e5 m-inline-end-2" src="photo.jpg" alt="사진">
<p>이미지 주변으로 흐르는 텍스트.</p>
<h2 class="clear-both">다음 섹션은 이미지 아래에서 시작합니다.</h2>
```

### 화면 너비에 따라 줄바꿈 적용하기

화면 너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다.

```html
<div class="clear-both md:clear-none"></div>
```

### 플로팅 요소를 감싸는 컨테이너

컨테이너 안의 플로팅 요소까지 높이에 포함하려면 끝에 `clear-both` 빈 블록을 추가하는 대신 컨테이너에 [`flow-root`](/ko/utilities/layout/display/)를 적용합니다.

## 제약 사항

- 텍스트 방향과 관계없이 `clear-inline-start`는 `clear: left`를, `clear-inline-end`는 `clear: right`를 설정합니다. 오른쪽에서 왼쪽으로 쓰는 문서(`dir="rtl"`)에서는 [`float-inline-start`](/ko/utilities/layout/float/) 및 `float-inline-end`와 방향이 일치하지 않으므로 `clear-both`를 사용합니다.
- Flex 또는 Grid 컨테이너의 직계 자식은 플로팅 배치에 참여하지 않으므로 `clear`가 적용되지 않습니다.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [플로팅 요소](/ko/utilities/layout/float/)
- [요소의 표시 방식](/ko/utilities/layout/display/)
