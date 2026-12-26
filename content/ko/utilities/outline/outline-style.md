---
title: "외곽선 스타일"
description: "외곽선을 실선, 파선, 점선 또는 이중선으로 만들거나 숨깁니다."
---

# 외곽선 스타일

`outline-{스타일}` 클래스는 외곽선의 선 모양인 `outline-style`를 지정합니다. 원하는 모양으로 표시하거나 외곽선을 제거할 때 사용하세요.

## 예제

각 예제 아래에 스타일 클래스를 표시했습니다. 색상과 간격은 `outline-primary outline-offset-2`로 지정했습니다.

:::example {id="utilities/outline/outline-style" label="외곽선 스타일"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `outline-solid` | `outline-style: solid` | — |
| `outline-dashed` | `outline-style: dashed` | — |
| `outline-dotted` | `outline-style: dotted` | — |
| `outline-double` | `outline-style: double` | — |
| `outline-hidden` | `outline-style: hidden` | — |
| `outline-none` | `outline-style: none` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

| 클래스 | 선 |
| :--- | :--- |
| `outline-solid` | 실선 |
| `outline-dashed` | 파선 |
| `outline-dotted` | 점선 |
| `outline-double` | 이중선: `outline-3` 이상에서 뚜렷하게 보임 |
| `outline-none` | 외곽선 없음 |

외곽선의 기본 스타일은 `none`입니다. 스타일 클래스나 코어의 `outline` 클래스가 없으면 그려지지 않습니다.

```html
<div class="outline-dashed outline-2 outline-outline outline-offset-4">삽입 위치</div>
```

## 제약 사항

- 이 릴리스에서 `outline-hidden`는 작동하지 않습니다. `hidden`가 `outline-style`의 유효한 값이 아니어서 브라우저가 선언을 무시합니다. 외곽선을 없애려면 `outline-none`를 사용하세요.
- 포커스를 받은 요소에 `outline-none`를 적용하면 포커스 표시가 사라집니다. 눈에 잘 띄는 다른 표시가 없다면 제거하지 마세요.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [외곽선 두께](/ko/utilities/outline/outline-width/)
- [외곽선 색상](/ko/utilities/outline/outline-color/)
- [포커스](/ko/guide/size-and-type/focus/)
