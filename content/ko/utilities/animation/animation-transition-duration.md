---
title: "전환 지속 시간"
description: "요소의 상태가 바뀔 때 전환을 빠르게, 보통 속도로 또는 느리게 재생하도록 설정합니다."
---

# 전환 지속 시간

`duration-*` 클래스는 세 가지 시간 토큰 중 하나로 `transition-duration`을 설정합니다. 포인터를 올리거나 포커스를 주거나 클래스를 바꿀 때 요소가 변하는 속도를 조절할 수 있습니다.

## 예제

트랙 위에 포인터를 올리거나 Tab 키로 포커스를 옮겨 보세요. 점이 이동하는 거리는 같고 걸리는 시간만 다릅니다. 레이블은 점에 적용한 클래스입니다.

:::example {id="utilities/animation/animation-transition-duration" label="세 가지 전환 지속 시간"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `duration-fast` | `transition-duration: var(--sf-duration-fast); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-normal` | `transition-duration: var(--sf-duration-normal); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |
| `duration-slow` | `transition-duration: var(--sf-duration-slow); (prefers-reduced-motion: reduce): transition-duration: 0.01ms` | — |

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-duration-fast` | `0.1S` |
| `--sf-duration-normal` | `0.3S` |
| `--sf-duration-slow` | `0.5S` |

## 사용 방법

### 지속 시간 선택하기

| 클래스 | 토큰 | 값 |
| :--- | :--- | :--- |
| `duration-fast` | `--sf-duration-fast` | 0.1초 |
| `duration-normal` | `--sf-duration-normal` | 0.3초 |
| `duration-slow` | `--sf-duration-slow` | 0.5초 |

짧은 전환은 포인터를 올리거나 누를 때의 피드백에, 보통 전환은 색상이나 그림자 변화에, 긴 전환은 이동 거리가 큰 요소에 적합합니다.

### 타이밍 함수 및 지연과 함께 사용하기

`transition-*` 클래스가 없으면 모든 속성이 전환 대상입니다(`transition-property`의 기본값은 `all`입니다). 곡선과 지연은 `ease-*`와 `delay-*`로 추가합니다.

```html
<a class="duration-fast ease-enter hover:color-primary" href="#">링크</a>
```

### transition-* 클래스의 지속 시간

[전환 속성](/ko/utilities/animation/animation-transition-property/) 클래스는 `--sf-duration-normal` 토큰으로 지속 시간을 지정합니다. 해당 요소나 조상 요소에서 토큰을 재정의하면 지속 시간을 바꿀 수 있습니다.

```css
.my-panel {
  --sf-duration-normal: var(--sf-duration-slow);
}
```

## 제약 사항

- `duration-*`와 `transition-*` 클래스는 같은 명시도로 같은 속성을 지정합니다. 스타일시트의 순서에 따라 적용되는 값이 달라지므로 한 요소에 함께 쓰지 말고 위 예제처럼 토큰을 사용하세요.
- 이 클래스는 시스템의 모션 감소 설정(`prefers-reduced-motion`)을 반영하지 않습니다.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [공통 전환 속성](/ko/utilities/animation/animation-transition-property/)
- [전환 타이밍 함수](/ko/utilities/animation/animation-transition-timing-function/)
- [전환 지연](/ko/utilities/animation/animation-transition-delay/)
- [애니메이션 지속 시간](/ko/utilities/animation/animation-duration/)
