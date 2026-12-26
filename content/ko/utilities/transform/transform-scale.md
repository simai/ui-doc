---
title: "크기 배율"
description: "요소 전체 또는 한 축만 확대하거나 축소해 포인터 반응이나 등장 효과를 만듭니다."
---

# 크기 배율

`scale-*` 클래스는 요소 중앙을 기준으로 크기를 바꾸며 원래 레이아웃 공간은 유지합니다. 카드나 버튼에 포인터를 올렸을 때의 반응, 등장 효과 또는 한 축으로만 요소를 줄이는 데 사용하세요.

## 예제

### 흐림 단계

점선은 배율 적용 전 요소의 크기이고 레이블은 적용한 클래스입니다.

:::example {id="utilities/transform/transform-scale" label="배율 척도"}
:::

### 한 축에만 적용하기

`scale-x-*`와 `scale-y-*`는 각각 너비 또는 높이만 바꿉니다.

:::example {id="utilities/transform/transform-scale-axis" label="축별 크기 배율"}
:::

### 포인터를 올렸을 때

`hover:` 접두사를 붙이면 포인터가 요소 위에 있는 동안 크기가 바뀝니다. 예제에 포인터를 올려 보세요. `transition-transform` 클래스는 전환을 부드럽게 합니다.

:::example {id="utilities/transform/transform-scale-hover" label="포인터를 올렸을 때 확대·축소"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `scale-0` | `transform: scale(0)` | — |
| `scale-x-0` | `transform: scaleX(0)` | — |
| `scale-y-0` | `transform: scaleY(0)` | — |
| `scale-80` | `transform: scale(0.8)` | — |
| `scale-x-80` | `transform: scaleX(0.8)` | — |
| `scale-y-80` | `transform: scaleY(0.8)` | — |
| `scale-90` | `transform: scale(0.9)` | — |
| `scale-x-90` | `transform: scaleX(0.9)` | — |
| `scale-y-90` | `transform: scaleY(0.9)` | — |
| `scale-95` | `transform: scale(0.95)` | — |
| `scale-x-95` | `transform: scaleX(0.95)` | — |
| `scale-y-95` | `transform: scaleY(0.95)` | — |
| `scale-100` | `transform: scale(1)` | — |
| `scale-x-100` | `transform: scaleX(1)` | — |
| `scale-y-100` | `transform: scaleY(1)` | — |
| `scale-105` | `transform: scale(1.05)` | — |
| `scale-x-105` | `transform: scaleX(1.05)` | — |
| `scale-y-105` | `transform: scaleY(1.05)` | — |
| `scale-110` | `transform: scale(1.1)` | — |
| `scale-x-110` | `transform: scaleX(1.1)` | — |
| `scale-y-110` | `transform: scaleY(1.1)` | — |
| `scale-120` | `transform: scale(1.2)` | — |
| `scale-x-120` | `transform: scaleX(1.2)` | — |
| `scale-y-120` | `transform: scaleY(1.2)` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:scale-0`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 흐림 단계

단계 번호가 곧 배율은 아닙니다. 배율이 1보다 작으면 요소가 줄어들고 1보다 크면 커집니다.

| 단계 | 크기 배율 |
| :--- | ---: |
| `0` | 0 |
| `1/4` | 0,8 |
| `1/3` | 0,9 |
| `1/2` | 0,95 |
| `1` | 1 |
| `2` | 1,05 |
| `3` | 1,1 |
| `4` | 1,2 |

`scale-*`, `scale-x-*`, `scale-y-*`는 같은 단계를 사용합니다. 포인터 반응에는 `scale-2`나 `scale-3`면 충분하며 `scale-1/2`는 눌림 효과에 적합합니다.

```html
<div class="transition-transform hover:scale-2">카드</div>
```

### 숨기기와 표시하기

`scale-0`은 요소를 점 크기로 줄이지만 레이아웃과 접근성 트리에 남습니다. 완전히 제거하려면 [가시성](/ko/utilities/layout/visibility/)도 함께 적용하세요.

## 제약 사항

- 회전, 크기 배율, 기울이기, 이동 클래스는 모두 `transform` 속성 전체를 지정하므로 한 요소에서 하나만 적용됩니다. `rotate-45 scale-2`로 회전과 확대를 동시에 적용할 수 없습니다. `x`와 `y` 축 이동만 서로 조합할 수 있습니다.
- 변형해도 레이아웃은 바뀌지 않습니다. 이웃 요소는 그대로 있고 확대되거나 회전한 요소가 그 위를 덮을 수 있습니다.
- 이미 렌더링된 요소를 확대하므로 `scale-4`에서 작은 글자나 가는 선이 흐려질 수 있습니다.
- 지원하는 접두사는 `hover:`뿐이며 화면 너비 접두사는 없습니다.

## 관련 문서

- [변형 기준점](/ko/utilities/transform/transform-origin/)
- [회전](/ko/utilities/transform/transform-rotate/)
- [공통 전환 속성](/ko/utilities/animation/animation-transition-property/)
