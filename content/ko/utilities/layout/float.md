---
title: "플로팅 요소"
description: "요소를 줄의 시작이나 끝에 붙여 반대쪽으로 텍스트가 흐르게 합니다."
---

# 플로팅 요소

`float-*` 클래스는 `float` 속성을 지정합니다. 요소가 일반 흐름에서 빠져 줄의 시작이나 끝에 붙고, 텍스트와 인라인 요소가 그 옆으로 흐릅니다. 본문에 이미지나 보충 설명을 삽입할 때 사용하세요.

## 예제

### 요소를 띄울 방향

각 예제 위의 레이블은 이미지에 적용한 클래스입니다.

:::example {id="utilities/layout/float" label="float-inline-start, float-inline-end 및 float-none"}
:::

### 화면 너비에 따른 텍스트 배치

화면 너비 접두사를 붙이면 지정한 너비부터 클래스가 적용됩니다. 뷰포트 너비를 조절해 보세요. `md` 미만에서는 이미지가 텍스트 위에 놓이고, `md`부터는 텍스트가 이미지 옆으로 흐릅니다.

:::example {id="utilities/layout/float-responsive" label="float-none 및 md:float-inline-start"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `float-inline-end` | `float: inline-end` | — |
| `float-inline-start` | `float: inline-start` | — |
| `float-none` | `float: none` | — |

적용 조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 `sm:`, `md:`, `lg:`, `xl:`, `xxl:`을 지원합니다. 상태 접두사는 지원하지 않습니다. 예: `sm:float-inline-end`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 논리 방향

`float-inline-start`는 요소를 줄의 시작에, `float-inline-end`는 끝에 붙입니다. 왼쪽에서 오른쪽으로 쓰는 문서에서는 각각 왼쪽과 오른쪽이고, 오른쪽에서 왼쪽으로 쓰는 문서(`dir="rtl"`)에서는 반대입니다. 텍스트와 맞닿는 쪽에 논리 여백을 주세요. `float-inline-start`에는 `m-inline-end-*`를, `float-inline-end`에는 `m-inline-start-*`를 사용합니다.

```html
<img class="float-inline-start w-e5 m-inline-end-2 m-bottom-1" src="photo.jpg" alt="사진">
<p>텍스트가 이미지 옆으로 흐르다가 이미지 아래로 이어집니다.</p>
```

### 넓은 화면에서만 요소 띄우기

좁은 화면에서 이미지를 띄우면 텍스트에 남는 공간이 부족합니다. 기본값으로 `float-none`을 사용하고 필요한 너비부터 이미지를 띄우세요.

```html
<img class="float-none md:float-inline-start w-e8" src="photo.jpg" alt="사진">
```

### 컨테이너와 다음 블록

플로팅 요소는 부모의 높이를 늘리지 않습니다. 컨테이너가 플로팅 요소를 감싸도록 컨테이너에 [`flow-root`](/ko/utilities/layout/display/)을 적용하세요. 다음 블록이 플로팅 요소 아래에서 시작하도록 하려면 해당 블록에 [`clear-*`](/ko/utilities/layout/clear/) 클래스를 적용하세요.

## 제약 사항

- `float`는 플렉스 컨테이너나 그리드 컨테이너의 직계 자식에 영향을 주지 않습니다. 열을 배치할 때는 [플렉스](/ko/utilities/layout/display/)나 그리드를 사용하고, 텍스트를 요소 옆으로 흐르게 할 때는 `float`를 사용하세요.
- 이 유틸리티에는 상태 접두사가 없습니다.

## 관련 문서

- [플로팅 요소 아래에서 시작하기](/ko/utilities/layout/clear/)
- [요소의 표시 방식](/ko/utilities/layout/display/)
- [바깥 여백](/ko/utilities/indents/margin/)
