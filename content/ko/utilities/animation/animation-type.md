---
title: "애니메이션 종류"
description: "렌더링할 때 요소가 서서히 나타나거나 한쪽에서 이동해 나타납니다. 한 번 실행하거나 반복할 수 있습니다."
---

# 애니메이션 종류

`animation` 클래스는 브라우저가 요소를 렌더링할 때 투명한 상태에서 서서히 나타나게 합니다. 방향 클래스를 추가하면 왼쪽, 오른쪽 또는 아래에서 짧게 이동하며, `infinite`를 추가하면 계속 반복됩니다. 페이지에 나타나는 카드, 알림 등의 블록에 사용하세요.

## 예제

### 방향

움직임을 비교할 수 있도록 각 예제를 반복합니다. 레이블은 방향을 지정한 클래스입니다.

:::example {id="utilities/animation/animation-type" label="서서히 나타나기와 세 방향에서 들어오기"}
:::

### 한 번 실행하거나 반복하기

`infinite`가 없으면 요소를 렌더링할 때 한 번만 실행됩니다. ‘다시 재생’ 버튼은 왼쪽 예제에서 `animation` 클래스를 제거했다가 다시 적용합니다.

:::example {id="utilities/animation/animation-type-repeat" label="한 번 재생 및 무한 반복"}
:::

### 화면에 들어올 때 실행하기

`animation-on-view`를 적용하면 요소의 15% 이상이 화면에 보일 때까지 기다렸다가 한 번만 실행합니다. 영역을 스크롤하면 카드가 차례로 나타납니다.

:::example {id="utilities/animation/animation-on-view" label="화면에 들어올 때의 애니메이션"}
:::

## 클래스

| 클래스 | CSS | 값 |
|:---|:---|:---|
| `animation` | `animation-name: sf-animation-fade; animation-duration: var(--sf-duration-normal); animation-timing-function: var(--sf-ease-enter); animation-fill-mode: both; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `infinite` | `animation-iteration-count: infinite; (prefers-reduced-motion: reduce): animation-duration: 0.01ms; animation-iteration-count: 1` | — |
| `animation-on-view` (`.animation-on-view[data-sf-on-view=waiting]`) | `animation-play-state: paused; (prefers-reduced-motion: reduce): animation-play-state: running` | — |

이전 클래스 이름과 대체할 이름은 [프로젝트 업데이트 방법](/ko/guide/connection/updating/#이전-클래스-이름)에서 확인하세요.

조건([조건 설명](/ko/guide/utilities/conditions/)): 화면 너비 및 상태 접두사를 지원하지 않습니다.

클래스와 변수는 배포 버전의 CSS에서 추출하며 해당 버전에 맞춰 갱신합니다.

## 변수

이 클래스들은 테마의 토큰을 참조합니다. 토큰을 바꾸면 해당 토큰을 쓰는 클래스, 컴포넌트, 테마에 모두 적용됩니다. 개별 요소 대신 프로젝트 테마에서 값을 지정하세요. 전체 목록은 [모든 토큰](/ko/guide/colour/all-tokens/)에서 확인할 수 있습니다.

| 변수 | 기본값 |
|:---|:---|
| `--sf-duration-normal` | `0.3S` |
| `--sf-ease-enter` | `cubic-bezier(.19, 1, .22, 1)` |
| `--sf-b0` | `0.625rem` |

## 사용 방법

### 기본 클래스와 방향

`animation`는 애니메이션 이름, 지속 시간, 곡선, 채우기 방식을 지정합니다. `animation-from-*` 클래스는 이름만 바꾸므로 방향 클래스는 항상 기본 클래스와 함께 사용하세요. 기본 클래스가 없으면 지속 시간이 0이어서 움직이지 않습니다.

```html
<div class="animation">서서히 나타남</div>
<div class="animation animation-from-bottom">아래에서 올라옴</div>
```

이동 거리는 짧습니다. `1rem = 16px`일 때 10px(토큰 `--sf-b0`)입니다. 요소는 투명한 상태에서 원래 위치로 이동하며 나타납니다.

### 지속 시간

기본 지속 시간은 `--sf-duration-normal`(0.3초)입니다. 다른 지속 시간은 [애니메이션 지속 시간](/ko/utilities/animation/animation-duration/) 클래스로 지정하세요.

```html
<div class="animation animation-from-left animation-duration-slow">느리게</div>
```

### 반복

`infinite`는 애니메이션을 무한 반복합니다. 표시기나 데모에 적합합니다. 읽어야 하는 콘텐츠에 적용하면 끊임없는 움직임이 읽기를 방해합니다.

```html
<div class="animation infinite">반복 재생</div>
```

### 화면에 들어올 때 실행하기

`animation-on-view`는 `animation`와 함께 사용하고 필요하면 방향 클래스를 추가하세요. Framework 코어는 요소의 15% 이상이 보일 때 애니메이션을 시작합니다. 매우 높은 블록은 가장자리가 보이면 시작합니다. 한 번만 실행되므로 뒤로 스크롤해도 반복되지 않습니다. 나중에 페이지에 추가된 블록에도 같은 방식으로 적용됩니다.

```html
<div class="animation animation-from-bottom animation-on-view">스크롤할 때 나타남</div>
```

JavaScript가 꺼져 있거나 사용자가 시스템에서 모션 감소(`prefers-reduced-motion: reduce`)를 설정하면 블록은 기다리지 않고 즉시 표시됩니다. 이 클래스는 이전 Framework 버전의 `wow`를 대체합니다.

### 나중에 시작하기

클래스가 있는 요소를 문서에 삽입하거나 기존 요소에 클래스를 추가하면 애니메이션이 시작됩니다. 사용자 동작에 맞춰 블록을 표시하려면 스크립트로 클래스를 추가하세요. 다시 재생하려면 제거한 뒤 재적용하세요.

## 제약 사항

- `animation-on-view`가 없으면 뷰포트에 들어올 때까지 기다리지 않습니다. 첫 화면 아래의 블록도 페이지 로드 시 바로 나타나므로 사용자가 애니메이션을 보지 못합니다.
- 방향은 물리적입니다. `animation-from-left`는 오른쪽에서 왼쪽으로 쓰는 문서에서도 왼쪽에서 들어옵니다.
- 화면 진입을 기다리는 `animation-on-view`를 제외한 클래스는 시스템의 모션 감소 설정(`prefers-reduced-motion`)을 반영하지 않습니다. 움직임에 정보가 없다면 프로젝트 스타일에서 `prefers-reduced-motion: reduce` 미디어 쿼리로 끄세요.
- 이 클래스에는 화면 너비 및 상태 접두사가 없습니다.

## 관련 문서

- [애니메이션 지속 시간](/ko/utilities/animation/animation-duration/)
- [공통 전환 속성](/ko/utilities/animation/animation-transition-property/)
- [오프셋](/ko/utilities/transform/transform-translate/)
