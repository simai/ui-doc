---
title: "회전"
description: "요소를 1°에서 180°까지 회전시켜 기울어진 레이블, 화살표, 아이콘을 만듭니다."
---

# 회전

`rotate-*` 클래스는 지정된 각도만큼 요소를 시계 방향으로 회전시킵니다. 방향을 바꾸는 화살표나 꺾쇠, 기울어진 레이블, 살짝 비스듬한 카드에 사용하세요.

## 예제

### 흐림 단계

점선은 회전 전 요소의 자리입니다. 중앙을 기준으로 회전하며 레이블은 적용한 클래스입니다.

:::example {id="utilities/transform/transform-rotate" label="회전 각도"}
:::

### 포인터를 올렸을 때

`hover:` 접두사를 붙이면 포인터가 요소 위에 있는 동안 회전합니다. 각 예제에 포인터를 올려 보세요. `transition-transform` 클래스는 움직임을 부드럽게 합니다.

:::example {id="utilities/transform/transform-rotate-hover" label="포인터를 올렸을 때 회전"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `rotate-0` | `transform: rotate(0deg)` | — |
| `rotate-1` | `transform: rotate(1deg)` | — |
| `-rotate-1` | `transform: rotate(-1deg)` | — |
| `rotate-2` | `transform: rotate(2deg)` | — |
| `-rotate-2` | `transform: rotate(-2deg)` | — |
| `rotate-3` | `transform: rotate(3deg)` | — |
| `-rotate-3` | `transform: rotate(-3deg)` | — |
| `rotate-5` | `transform: rotate(5deg)` | — |
| `-rotate-5` | `transform: rotate(-5deg)` | — |
| `rotate-15` | `transform: rotate(15deg)` | — |
| `-rotate-15` | `transform: rotate(-15deg)` | — |
| `rotate-45` | `transform: rotate(45deg)` | — |
| `-rotate-45` | `transform: rotate(-45deg)` | — |
| `rotate-90` | `transform: rotate(90deg)` | — |
| `-rotate-90` | `transform: rotate(-90deg)` | — |
| `rotate-180` | `transform: rotate(180deg)` | — |
| `-rotate-180` | `transform: rotate(-180deg)` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 접두사는 없으며 `hover:` 상태를 지원합니다. 예: `hover:rotate-0`.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 사용 방법

### 각도 선택하기

작은 각도 `rotate-1` … `rotate-5`는 요소를 살짝 기울이고, `rotate-15`와 `rotate-45`는 더 뚜렷하게 기울입니다. `rotate-90`와 `rotate-180`는 아이콘의 방향을 돌립니다. 클래스 이름의 숫자는 각도(도)입니다.

### 방향을 바꾸는 화살표

펼침 블록의 꺾쇠는 포인터를 올렸을 때 또는 스크립트가 클래스를 추가할 때 회전시킬 수 있습니다.

```html
<span class="sf-icon transition-transform hover:rotate-180" aria-hidden="true">expand_more</span>
```

회전 기준점은 [변형 기준점](/ko/utilities/transform/transform-origin/) 클래스로 지정합니다.

## 제약 사항

- 회전, 크기 배율, 기울이기, 이동 클래스는 모두 `transform` 속성 전체를 지정하므로 한 요소에서 하나만 적용됩니다. `rotate-45 scale-2`로 회전과 확대를 동시에 적용할 수 없습니다. `x`와 `y` 축 이동만 서로 조합할 수 있습니다.
- 변형해도 레이아웃은 바뀌지 않습니다. 이웃 요소는 그대로 있고 확대되거나 회전한 요소가 그 위를 덮을 수 있습니다.
- 음수 각도는 없습니다. 반시계 방향 회전은 프로젝트 스타일에서 지정하세요.
- 지원하는 접두사는 `hover:`뿐이며 화면 너비 접두사는 없습니다.

## 관련 문서

- [변형 기준점](/ko/utilities/transform/transform-origin/)
- [크기 배율](/ko/utilities/transform/transform-scale/)
- [공통 전환 속성](/ko/utilities/animation/animation-transition-property/)
