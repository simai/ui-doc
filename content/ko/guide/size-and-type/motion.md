---
title: "모션"
description: "전환 시간과 속도 곡선을 지정하는 변수와 유틸리티 클래스를 살펴보고 프로젝트 전체 또는 특정 영역의 모션 속도를 조절합니다."
---

# 모션

SIMAI Framework는 `:root`에 정의한 세 가지 지속 시간과 네 가지 속도 곡선으로 모션을 제어합니다. 전환 클래스, 애니메이션 클래스, 컴포넌트가 이 변수를 공유하므로 한 곳에서 속도를 조절할 수 있습니다.

## 언제 사용하나요?

요소의 상태를 부드럽게 전환하거나 인터페이스 전체의 동작을 빠르게 또는 느리게 만들 때 사용합니다. 프로젝트 자체 컴포넌트에도 Framework 컴포넌트와 같은 속도 곡선을 적용할 수 있습니다.

## 변수

| 변수 | 값 | 용도 |
| :--- | :--- | :--- |
| `--sf-duration-fast` | `0.1s` | 포인터를 올렸을 때의 색상 변화처럼 짧은 피드백 |
| `--sf-duration-normal` | `0.3s` | 일반적인 전환에 쓰이는 기본 시간 |
| `--sf-duration-slow` | `0.5s` | 이동 거리가 길거나 변화하는 영역이 클 때 |
| `--sf-animation` | `cubic-bezier(.25, .8, .25, 1)` | `animation` 클래스의 속도 곡선 |
| `--sf-ease-move` | `cubic-bezier(.65, 0, .35, 1)` | 화면 안에서 이동할 때 전환 클래스가 사용하는 곡선 |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` | 나타날 때 빠르게 시작해 부드럽게 멈추는 곡선 |
| `--sf-ease-exit` | `cubic-bezier(.65, 0, .4, 1)` | 사라질 때 지체 없이 빠져나가는 곡선 |

나타날 때와 사라질 때는 서로 다른 곡선을 씁니다. 레이어가 등장할 때와 같은 곡선으로 사라지면 실제보다 느리게 느껴집니다.

## 전환을 적용하는 클래스

코어는 모든 요소에 전환을 일괄 적용하지 않습니다. 기본적으로 속성 값은 즉시 바뀌며 다음 클래스로 전환이나 애니메이션을 적용합니다.

- `transition`, `transition-colors`, `transition-opacity`, `transition-transform` 등 [전환 속성 클래스](/ko/utilities/animation/animation-transition-property/)는 지속 시간으로 `--sf-duration-normal`, 속도 곡선으로 `--sf-ease-move`를 사용합니다.
- `duration-fast`, `duration-normal`, `duration-slow`는 해당 변수의 값으로 전환 시간을 지정합니다. 전환할 속성을 별도로 지정하지 않으면 모든 전환 가능한 속성이 대상입니다. 같은 요소에서 `transition-*` 클래스와 함께 사용하면 두 클래스 모두 지속 시간을 지정하므로 스타일시트 순서에 따라 결과가 달라집니다. 아래 예제처럼 변수를 재정의하세요.
- `animation`은 `--sf-duration-normal`과 `--sf-animation`을 사용해 요소를 서서히 나타냅니다. `animation-duration-fast`, `animation-duration-normal`, `animation-duration-slow`로 애니메이션 시간을 바꿀 수 있습니다.

알림이나 드로어처럼 나타났다가 사라지는 컴포넌트는 `--sf-ease-enter`와 `--sf-ease-exit`를 사용합니다. 이 두 곡선은 별도의 클래스 없이 프로젝트 CSS에서 직접 참조합니다.

운영체제의 ‘동작 줄이기’ 설정에 맞춰 모션을 끄려면 프로젝트 CSS에 규칙을 추가하세요. 마지막 예제에서 그 방법을 보여 줍니다.

## 예제

아래 세 영역에 차례로 포인터를 올려 보세요. 같은 색으로 바뀌지만 전환이 끝나는 시간이 다릅니다.

:::example {id="guide/fundamentals/motion" label="전환 시간 비교"}
:::

프로젝트 CSS에서도 같은 변수로 전환을 정의합니다.

```css
.project-panel {
    transition: transform var(--sf-duration-normal) var(--sf-ease-enter);
}
.project-panel--closing {
    transition-timing-function: var(--sf-ease-exit);
}
```

프로젝트 전체나 특정 영역에서 변수를 재정의하면 모션 속도가 바뀝니다. 다음 규칙은 온보딩 영역에서 `--sf-duration-normal`을 사용하는 동작을 느리게 만듭니다.

```css
.project-onboarding {
    --sf-duration-normal: var(--sf-duration-slow);
}
```

운영체제에서 동작 줄이기를 선택한 경우 다음과 같이 전환 시간을 0으로 설정할 수 있습니다.

```css
@media (prefers-reduced-motion: reduce) {
    :root {
        --sf-duration-fast: 0s;
        --sf-duration-normal: 0s;
        --sf-duration-slow: 0s;
    }
}
```
